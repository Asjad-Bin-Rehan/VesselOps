import { Request, Response } from 'express';

const MOCK_REGULATIONS = [
    { id: '1', title: 'STCW Regulation I/9', summary: 'Medical standards and certification requirements for seafarers.', category: 'Medical' },
    { id: '2', title: 'MLC 2006 Regulation 1.4', summary: 'Recruitment and placement requirements to ensure protection of seafarers.', category: 'Recruitment' },
    { id: '3', title: 'STCW Regulation II/1', summary: 'Mandatory minimum requirements for certification of officers in charge of a navigational watch.', category: 'Certification' },
];

export const lookupRegulation = (req: Request, res: Response) => {
    const { query } = req.query;
    if (!query) return res.status(400).json({ error: 'Query is required' });

    const results = MOCK_REGULATIONS.filter(reg => 
        reg.title.toLowerCase().includes(String(query).toLowerCase()) || 
        reg.summary.toLowerCase().includes(String(query).toLowerCase())
    );

    res.json({
        assistant_note: "Based on Current STCW/MLC database, here are the relevant regulations.",
        results
    });
};

export const getRiskAssessment = (req: Request, res: Response) => {
    const { vesselId, crewIds } = req.body;
    
    // Logic to simulate risk assessment
    const riskLevel = Math.random() > 0.7 ? 'Moderate' : 'Low';
    const findings = [
        "Fatigue risk: 2 members nearing maximum sea service limit.",
        "Certification: All primary watch-keepers are fully compliant.",
        "Vessel Type: Familiarization training completed for 95% of crew."
    ];

    res.json({
        assessment_id: Math.random().toString(36).substring(7),
        riskLevel,
        findings,
        recommendation: riskLevel === 'Moderate' ? "Consider relief for Chief Officer within 14 days." : "Safe to proceed with current roster."
    });
};

export const getPortBriefing = (req: Request, res: Response) => {
    const { portName } = req.query;
    
    res.json({
        port: portName || "Rotterdam",
        securityLevel: "ISPS Level 1",
        notices: [
            "Local pilotage mandatory for vessels > 100m LOA.",
            "Revised emission control area (ECA) regulations in effect.",
            "Shore leave permitted with valid Seaman's Book."
        ],
        agentContacts: {
            name: "MainPort Agency B.V.",
            phone: "+31 10 123 4567"
        }
    });
};
