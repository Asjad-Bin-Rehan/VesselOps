import db from './db';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';

async function seed() {
    console.log('🌱 Seeding database...');

    const passHash = await bcrypt.hash('password123', 10);

    // 1. Seed Vessels
    const vessels = [
        { id: uuidv4(), name: 'MV Atlantic Star', type: 'Container Ship', imo: '9345210', flag: 'Liberia' },
        { id: uuidv4(), name: 'Pacific Mariner', type: 'Bulk Carrier', imo: '9877442', flag: 'Panama' },
        { id: uuidv4(), name: 'Gulf Explorer', type: 'Oil Tanker', imo: '9221003', flag: 'Marshall Islands' },
        { id: uuidv4(), name: 'Nordic Sun', type: 'LNG Carrier', imo: '9112233', flag: 'Norway' }
    ];

    const insertVessel = db.prepare('INSERT OR IGNORE INTO vessels (id, name, type, imo_number, flag) VALUES (?, ?, ?, ?, ?)');
    vessels.forEach(v => insertVessel.run(v.id, v.name, v.type, v.imo, v.flag));

    // 2. Seed Users & Profiles
    const users = [
        { id: uuidv4(), email: 'admin@marineos.com', role: 'Super Admin', first: 'Admin', last: 'User', rank: 'System Admin', nat: 'Global' },
        { id: uuidv4(), email: 'master@atlantic.com', role: 'Master', first: 'Jonathan', last: 'Reeve', rank: 'Captain', nat: 'British' },
        { id: uuidv4(), email: 'crew1@marine.com', role: 'Seafarer', first: 'Alisa', last: 'Volkova', rank: 'Second Officer', nat: 'Russian' }
    ];

    const insertUser = db.prepare('INSERT OR IGNORE INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)');
    const insertProfile = db.prepare('INSERT OR IGNORE INTO profiles (user_id, first_name, last_name, rank, nationality) VALUES (?, ?, ?, ?, ?)');

    users.forEach(u => {
        insertUser.run(u.id, u.email, passHash, u.role);
        insertProfile.run(u.id, u.first, u.last, u.rank, u.nat);
    });

    // 3. Seed Documents
    const insertDoc = db.prepare('INSERT OR IGNORE INTO documents (id, user_id, type, file_path, expiry_date, status) VALUES (?, ?, ?, ?, ?, ?)');
    insertDoc.run(uuidv4(), users[2].id, 'STCW CoC Unlimited', '/docs/coc1.pdf', '2028-12-31', 'Valid');
    insertDoc.run(uuidv4(), users[2].id, 'Medical ENG1', '/docs/med1.pdf', '2024-05-15', 'Expiring Soon');
    
    console.log('✅ Seeding complete.');
}

seed().catch(err => console.error('❌ Seeding failed:', err));
