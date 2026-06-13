import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db';
import { z } from 'zod';

export const AssignmentSchema = z.object({
    userId: z.string(),
    vesselId: z.string(),
    startDate: z.string(),
    endDate: z.string().optional()
});

export const createAssignment = (req: Request, res: Response) => {
    try {
        const validated = AssignmentSchema.parse(req.body);

        // 1. Fetch Vessel Type
        const vessel: any = db.prepare('SELECT type FROM vessels WHERE id = ?').get(validated.vesselId);
        if (!vessel) return res.status(404).json({ error: 'Vessel not found' });

        // 2. Fetch User Documents
        const documents: any[] = db.prepare('SELECT * FROM documents WHERE user_id = ?').all(validated.userId);

        // 3. SECURE COMPLIANCE LOGIC
        // Example: Cannot assign to Tanker without Oil/Chem certification
        if (vessel.type.toLowerCase().includes('tanker')) {
            const hasTankerCert = documents.some(doc => 
                (doc.type.toLowerCase().includes('oil') || doc.type.toLowerCase().includes('chem')) &&
                new Date(doc.expiry_date) > new Date()
            );

            if (!hasTankerCert) {
                return res.status(400).json({ 
                    error: 'Compliance Violation: Seafarer lacks required Oil/Chem certification for Tanker assignment.' 
                });
            }
        }

        const id = uuidv4();
        db.prepare('INSERT INTO assignments (id, user_id, vessel_id, start_date, end_date) VALUES (?, ?, ?, ?, ?)')
            .run(id, validated.userId, validated.vesselId, validated.startDate, validated.endDate);

        res.status(201).json({ id, ...validated });
    } catch (error: any) {
        if (error.name === 'ZodError') {
            return res.status(400).json({ error: error.errors });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getAssignments = (req: Request, res: Response) => {
    try {
        const assignments = db.prepare(`
            SELECT a.*, v.name as vessel_name, p.first_name, p.last_name 
            FROM assignments a
            JOIN vessels v ON a.vessel_id = v.id
            JOIN profiles p ON a.user_id = p.user_id
        `).all();
        res.json(assignments);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
