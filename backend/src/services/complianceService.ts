import db from '../db';

export interface ComplianceResult {
    rule: string;
    status: 'Green' | 'Red';
    message: string;
}

/**
 * 1. STCW Check: Is the certificate expired?
 */
export const checkSTCW = (expiryDate: string): ComplianceResult => {
    const isExpired = new Date(expiryDate) < new Date();
    return {
        rule: 'STCW Certification',
        status: isExpired ? 'Red' : 'Green',
        message: isExpired ? 'Certificate expired.' : 'Certificate is valid.'
    };
};

/**
 * 2. MLC Check: Is Rest Hours < 10 hours in any 24h period?
 */
export const checkMLC = (restHours: number): ComplianceResult => {
    const isCompliant = restHours >= 10;
    return {
        rule: 'MLC Rest Hours',
        status: isCompliant ? 'Green' : 'Red',
        message: isCompliant ? 'Rest hours meet MLC standards.' : 'Rest hours below minimum (10h).'
    };
};

/**
 * 3. SOLAS Check: Are there enough people on board? (Safe Manning)
 */
export const checkSOLAS = (currentCrew: number, minRequired: number): ComplianceResult => {
    const isCompliant = currentCrew >= minRequired;
    return {
        rule: 'SOLAS Safe Manning',
        status: isCompliant ? 'Green' : 'Red',
        message: isCompliant ? 'Vessel meets minimum manning.' : `Critical shortage: ${minRequired - currentCrew} crew missing.`
    };
};

/**
 * PSC Risk Calculator (Paris MOU weighted)
 */
export const calculatePSCRisk = (vessel: { 
    age: number, 
    flagStatus: 'White' | 'Grey' | 'Black', 
    deficienciesLastYear: number,
    lastInspectionDays: number 
}) => {
    let score = 0;
    
    // Age weights
    if (vessel.age > 12) score += 2;
    if (vessel.age > 20) score += 3;
    
    // Flag weights
    if (vessel.flagStatus === 'Black') score += 5;
    else if (vessel.flagStatus === 'Grey') score += 2;
    
    // Deficiency weights
    score += vessel.deficienciesLastYear * 1.5;
    
    // Recency weights
    if (vessel.lastInspectionDays > 180) score += 2;
    if (vessel.lastInspectionDays > 365) score += 4;

    let category: 'Low Risk' | 'Medium Risk' | 'High Risk' = 'Low Risk';
    if (score > 15) category = 'High Risk';
    else if (score > 7) category = 'Medium Risk';

    return { score, category };
};
