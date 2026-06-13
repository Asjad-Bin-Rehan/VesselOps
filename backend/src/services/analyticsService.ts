import db from '../db';

export const getCrewUtilization = () => {
    const totalCrew: any = db.prepare('SELECT COUNT(*) as count FROM users WHERE role = "Seafarer"').get();
    const onboardCrew: any = db.prepare('SELECT COUNT(DISTINCT user_id) as count FROM assignments WHERE status = "Active"').get();
    
    const percentage = totalCrew.count > 0 ? (onboardCrew.count / totalCrew.count) * 100 : 0;
    
    return {
        total: totalCrew.count,
        onboard: onboardCrew.count,
        available: totalCrew.count - onboardCrew.count,
        utilizationPercentage: Math.round(percentage)
    };
};

export const getNationalitySpread = () => {
    const data = db.prepare(`
        SELECT nationality, COUNT(*) as count 
        FROM profiles 
        GROUP BY nationality
    `).all();
    
    return data;
};

/**
 * Succession Planning Matrix
 * Identifies "Promotable Officers" whose certified qualification is higher than their current rank.
 */
export const getSuccessionMatrix = () => {
    // Logic: Look for seafarers whose profile rank is 'Second Officer' but have a 'Chief Officer CoC' document.
    const allSeafarers = db.prepare(`
        SELECT p.user_id, p.first_name, p.last_name, p.rank as current_rank, u.email
        FROM profiles p
        JOIN users u ON p.user_id = u.id
        WHERE u.role = 'Seafarer'
    `).all();

    const promotable = allSeafarers.map((s: any) => {
        // Mock rank hierarchy logic
        const certifications = db.prepare('SELECT type FROM documents WHERE user_id = ?').all(s.user_id);
        
        let targetRank = null;
        if (s.current_rank === 'Second Officer' && certifications.some((c: any) => c.type.includes('Chief Officer'))) {
            targetRank = 'Chief Officer';
        } else if (s.current_rank === 'Third Engineer' && certifications.some((c: any) => c.type.includes('Second Engineer'))) {
            targetRank = 'Second Engineer';
        }

        return targetRank ? { ...s, targetRank } : null;
    }).filter(Boolean);

    return promotable;
};
