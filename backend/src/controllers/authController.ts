import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import db from '../db';
import { RegistrationSchema, LoginSchema } from '../schemas/auth';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

export const register = async (req: Request, res: Response) => {
    try {
        const validated = RegistrationSchema.parse(req.body);
        
        // Check if user exists
        const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(validated.email);
        if (existing) {
            return res.status(400).json({ error: 'User already exists' });
        }

        const userId = uuidv4();
        const passwordHash = await bcrypt.hash(validated.password, 10);

        // Transaction for user and profile
        const insertUser = db.prepare('INSERT INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)');
        const insertProfile = db.prepare('INSERT INTO profiles (user_id, first_name, last_name, rank, nationality) VALUES (?, ?, ?, ?, ?)');

        const transaction = db.transaction(() => {
            insertUser.run(userId, validated.email, passwordHash, validated.role);
            insertProfile.run(userId, validated.firstName, validated.lastName, validated.rank, validated.nationality);
        });

        transaction();

        res.status(201).json({ message: 'User registered successfully', userId });
    } catch (error: any) {
        if (error.name === 'ZodError') {
            return res.status(400).json({ error: error.errors });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const validated = LoginSchema.parse(req.body);

        const user: any = db.prepare('SELECT * FROM users WHERE email = ?').get(validated.email);
        if (!user || !(await bcrypt.compare(validated.password, user.password_hash))) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: false, // Set to false for localhost development
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000 // 24 hours
        });

        res.json({
            user: {
                id: user.id,
                email: user.email,
                role: user.role
            }
        });
    } catch (error: any) {
        if (error.name === 'ZodError') {
            return res.status(400).json({ error: error.errors });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const me = (req: any, res: Response) => {
    const user = req.user;
    if (!user) return res.status(401).json({ error: 'Unauthorized' });

    const profile: any = db.prepare('SELECT * FROM profiles WHERE user_id = ?').get(user.id);
    res.json({ user, profile });
};

export const logout = (req: Request, res: Response) => {
    res.clearCookie('token');
    res.json({ message: 'Logged out successfully' });
};
