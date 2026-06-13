import { Router } from 'express';
import db from '../db';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/dashboard/stats', authenticate, (req, res) => {
    const activeVessels: any = db.prepare('SELECT COUNT(*) as count FROM vessels').get();
    const totalCrew: any = db.prepare('SELECT COUNT(*) as count FROM users WHERE role = "Seafarer"').get();
    const alerts: any = db.prepare('SELECT COUNT(*) as count FROM documents WHERE status IN ("Expired", "Expiring Soon")').get();
    const upcomingRotations: any = db.prepare('SELECT COUNT(*) as count FROM assignments WHERE status = "Active"').get(); // Mocked logic

    res.json([
        { label: 'Active Vessels', value: activeVessels.count.toString(), color: 'bg-blue-500' },
        { label: 'Total Crew', value: totalCrew.count.toString(), color: 'bg-green-500' },
        { label: 'Compliance Alerts', value: alerts.count.toString(), color: 'bg-red-500' },
        { label: 'Upcoming Rotations', value: upcomingRotations.count.toString(), color: 'bg-yellow-500' },
    ]);
});

export default router;
