import { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import db from '../db';
import { z } from 'zod';
import { AuthRequest } from '../middleware/auth';

export const DocumentSchema = z.object({
    type: z.string().min(2),
    expiryDate: z.string(), // ISO string
    userId: z.string().optional() // Crew Manager can specify userId
});

export const getDocuments = (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.role === 'Seafarer' ? req.user.id : req.query.userId || req.user?.id;
        
        const documents = db.prepare('SELECT * FROM documents WHERE user_id = ?').all(userId);
        
        // Enhance with expiry status logic
        const now = new Date();
        const enriched = documents.map((doc: any) => {
            const expiry = new Date(doc.expiry_date);
            const diffDays = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
            
            let status = 'Valid';
            if (diffDays <= 0) status = 'Expired';
            else if (diffDays <= 90) status = 'Expiring Soon';
            
            return { ...doc, complianceStatus: status, daysToExpiry: diffDays };
        });

        res.json(enriched);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const uploadDocument = (req: AuthRequest, res: Response) => {
    try {
        const validated = DocumentSchema.parse(req.body);
        const id = uuidv4();
        const userId = validated.userId || req.user?.id;

        // In a real app, file handling would be here. For MVP, we create a dummy file so previewer works.
        const fileName = `${id}_document.pdf`;
        const filePath = `/uploads/${fileName}`;
        const absolutePath = path.join(__dirname, '../../uploads', fileName);
        
        fs.writeFileSync(absolutePath, `MarineOS Authenticated Document\nType: ${validated.type}\nID: ${id}\nDate: ${new Date().toISOString()}`);

        db.prepare('INSERT INTO documents (id, user_id, type, file_path, expiry_date, status) VALUES (?, ?, ?, ?, ?, ?)')
            .run(id, userId, validated.type, filePath, validated.expiryDate, 'Valid');

        res.status(201).json({ id, userId, ...validated, filePath });
    } catch (error: any) {
        if (error.name === 'ZodError') {
            return res.status(400).json({ error: error.errors });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const deleteDocument = (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const userId = req.user?.id;

        // Verify ownership or admin role
        const doc: any = db.prepare('SELECT user_id FROM documents WHERE id = ?').get(id);
        if (!doc) return res.status(404).json({ error: 'Document not found' });
        
        if (doc.user_id !== userId && req.user?.role !== 'Super Admin') {
            return res.status(403).json({ error: 'Unauthorized to delete this document' });
        }

        db.prepare('DELETE FROM documents WHERE id = ?').run(id);
        res.json({ message: 'Document deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
