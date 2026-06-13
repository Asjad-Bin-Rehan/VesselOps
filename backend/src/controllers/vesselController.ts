import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db';
import { z } from 'zod';

export const VesselSchema = z.object({
    name: z.string().min(2),
    type: z.string().min(2),
    imoNumber: z.string().min(5),
    flag: z.string().min(2)
});

export const getVessels = (req: Request, res: Response) => {
    try {
        const vessels = db.prepare('SELECT * FROM vessels').all();
        res.json(vessels);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const createVessel = (req: Request, res: Response) => {
    try {
        const validated = VesselSchema.parse(req.body);
        const id = uuidv4();

        db.prepare('INSERT INTO vessels (id, name, type, imo_number, flag) VALUES (?, ?, ?, ?, ?)')
            .run(id, validated.name, validated.type, validated.imoNumber, validated.flag);

        res.status(201).json({ id, ...validated });
    } catch (error: any) {
        if (error.name === 'ZodError') {
            return res.status(400).json({ error: error.errors });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getVesselById = (req: Request, res: Response) => {
    try {
        const vessel = db.prepare('SELECT * FROM vessels WHERE id = ?').get(req.params.id);
        if (!vessel) return res.status(404).json({ error: 'Vessel not found' });
        res.json(vessel);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
