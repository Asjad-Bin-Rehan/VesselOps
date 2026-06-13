import db from '../db';

/**
 * 2-Step Crew Matching Checklist
 * 1. Availability: Are they at home? (status='Available' or not assigned)
 * 2. Certificates: Do they have the exact license?
 */
export const findPerfectMatches = (requiredRank: string, requiredCertType: string) => {
    // 1. Get all available seafarers
    const available = db.prepare(`
        SELECT u.id, p.first_name, p.last_name, p.rank, p.nationality
        FROM users u
        JOIN profiles p ON u.id = p.user_id
        LEFT JOIN assignments a ON u.id = a.user_id AND a.status = 'Active'
        WHERE u.role = 'Seafarer' AND a.id IS NULL
    `).all();

    // 2. Filter by certificate
    const matches = available.filter((seafarer: any) => {
        const cert = db.prepare('SELECT 1 FROM documents WHERE user_id = ? AND type = ? AND expiry_date > DATE("now")')
            .get(seafarer.id, requiredCertType);
        return !!cert;
    });

    return matches;
};

/**
 * Predictive Manning Gap Finder
 * Detects immediate missing ranks and predictive mid-voyage gaps (expired certs/contracts during voyage)
 */
export const findManningGaps = (vesselId: string, startDate: string, endDate: string) => {
    // Mock Minimum Safe Manning Rules (this would normally be in a DB table)
    const requiredRanks = ['Captain', 'Chief Officer', 'Chief Engineer', 'Bosun'];
    
    const assignedCrew: any[] = db.prepare(`
        SELECT a.user_id, p.rank, u.email
        FROM assignments a
        JOIN profiles p ON a.user_id = p.user_id
        JOIN users u ON a.user_id = u.id
        WHERE a.vessel_id = ? AND a.status = 'Active'
    `).all(vesselId);

    const gaps: any[] = [];
    const predictiveGaps: any[] = [];

    // 1. Check for immediate gaps
    requiredRanks.forEach(rank => {
        if (!assignedCrew.some(c => c.rank === rank)) {
            gaps.push({ rank, type: 'Missing Component', severity: 'Critical' });
        }
    });

    // 2. Check for mid-voyage predictive gaps (Certificates expiring during voyage)
    assignedCrew.forEach(crew => {
        const expiringCerts = db.prepare(`
            SELECT type, expiry_date 
            FROM documents 
            WHERE user_id = ? AND expiry_date BETWEEN ? AND ?
        `).all(crew.user_id, startDate, endDate);

        if (expiringCerts.length > 0) {
            predictiveGaps.push({
                user: crew.email,
                rank: crew.rank,
                issue: 'Certificate Expiry during voyage',
                details: expiringCerts
            });
        }
    });

    return { gaps, predictiveGaps };
};
