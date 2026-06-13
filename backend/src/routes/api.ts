import { Router } from 'express';
import { getVessels, createVessel, getVesselById } from '../controllers/vesselController';
import { getDocuments, uploadDocument, deleteDocument } from '../controllers/documentController';
import { getAssignments, createAssignment } from '../controllers/assignmentController';
import { lookupRegulation, getRiskAssessment, getPortBriefing } from '../controllers/aiController';
import { parseDocumentOCR } from '../controllers/ocrController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Vessel Routes... (existing)

// AI Assistant Routes
router.get('/compliance/search', authenticate, lookupRegulation);
router.post('/compliance/risk-assessment', authenticate, authorize(['Super Admin', 'Fleet Operations', 'Compliance Officer']), getRiskAssessment);
router.get('/compliance/port-briefing', authenticate, getPortBriefing);

// Vessel Routes
router.get('/vessels', authenticate, getVessels);
router.post('/vessels', authenticate, authorize(['Super Admin', 'Crew Manager']), createVessel);
router.get('/vessels/:id', authenticate, getVesselById);

// Document Routes
router.get('/documents', authenticate, getDocuments);
router.post('/documents', authenticate, uploadDocument);
router.delete('/documents/:id', authenticate, deleteDocument);
router.post('/ocr/parse', authenticate, parseDocumentOCR);

// Assignment Routes
router.get('/assignments', authenticate, getAssignments);
router.post('/assignments', authenticate, authorize(['Super Admin', 'Crew Manager']), createAssignment);

export default router;
