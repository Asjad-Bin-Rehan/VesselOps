import { Router } from 'express';
import { getCrewUtilization, getNationalitySpread, getSuccessionMatrix } from '../services/analyticsService';
import { findPerfectMatches, findManningGaps } from '../services/manpowerService';
import { parseDocumentOCR } from '../controllers/ocrController';
import { authenticate } from '../middleware/auth';

const router = Router();

// Analytics
router.get('/analytics/utilization', authenticate, (req, res) => res.json(getCrewUtilization()));
router.get('/analytics/nationalities', authenticate, (req, res) => res.json(getNationalitySpread()));
router.get('/analytics/succession', authenticate, (req, res) => res.json(getSuccessionMatrix()));

// Manpower / Matching
router.get('/manpower/match', authenticate, (req, res) => {
    const { rank, cert } = req.query;
    res.json(findPerfectMatches(rank as string, cert as string));
});

router.get('/manpower/gaps/:vesselId', authenticate, (req, res) => {
    const { start, end } = req.query;
    res.json(findManningGaps(req.params.vesselId as string, start as string, end as string));
});

// OCR
router.post('/ocr/parse', authenticate, parseDocumentOCR);

export default router;
