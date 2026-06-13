import db from './index';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

const seed = async () => {
    // 1. Clear existing data
    db.exec('DELETE FROM users');
    db.exec('DELETE FROM profiles');
    db.exec('DELETE FROM vessels');
    db.exec('DELETE FROM documents');
    db.exec('DELETE FROM assignments');

    const passwordHash = await bcrypt.hash('password123', 10);

    // 2. Add Vessels
    const vessels = [
        ['1', 'MS Atlantic Star', 'Bulk Carrier', '9123456', 'Panama'],
        ['2', 'Gulf Explorer', 'Oil Tanker', '9654321', 'Marshall Islands'],
        ['3', 'Pacific Mariner', 'Container Ship', '9876543', 'Liberia'],
        ['4', 'North Sea Voyager', 'LPG Tanker', '9112233', 'Norway']
    ];

    const insertVessel = db.prepare('INSERT INTO vessels (id, name, type, imo_number, flag) VALUES (?, ?, ?, ?, ?)');
    vessels.forEach(v => insertVessel.run(...v));

    // 3. Add Global Admin
    db.prepare('INSERT INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)').run(
        'global-test-user', 'admin@marineos.com', passwordHash, 'Super Admin'
    );
    db.prepare('INSERT INTO profiles (user_id, first_name, last_name, rank, nationality) VALUES (?, ?, ?, ?, ?)').run(
        'global-test-user', 'System', 'Administrator', 'Super Admin', 'Maritime'
    );

    // 4. Add Mock Crew (Seafarers)
    const seafarers = [
        ['crew-1', 'captain@marineos.com', 'Marco', 'Polo', 'Master', 'Italian'],
        ['crew-2', 'second@marineos.com', 'James', 'Cook', 'Second Officer', 'British'],
        ['crew-3', 'engineer@marineos.com', 'Nikola', 'Tesla', 'Chief Engineer', 'Serbian']
    ];

    for (const [id, email, fName, lName, rank, nat] of seafarers) {
        db.prepare('INSERT INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)').run(
            id, email, passwordHash, 'Seafarer'
        );
        db.prepare('INSERT INTO profiles (user_id, first_name, last_name, rank, nationality) VALUES (?, ?, ?, ?, ?)').run(
            id, fName, lName, rank, nat
        );
    }

    // 5. Add Ongoing Assignments
    db.prepare('INSERT INTO assignments (id, user_id, vessel_id, start_date, status) VALUES (?, ?, ?, ?, ?)').run(
        uuidv4(), 'crew-1', '1', '2026-01-01', 'Active'
    );
    db.prepare('INSERT INTO assignments (id, user_id, vessel_id, start_date, status) VALUES (?, ?, ?, ?, ?)').run(
        uuidv4(), 'crew-2', '2', '2026-02-15', 'Active'
    );

    // 6. Add Mock Documents
    const documents = [
        [uuidv4(), 'global-test-user', 'STCW MEDICAL', '/uploads/med.pdf', '2028-12-31', 'Valid'],
        [uuidv4(), 'crew-1', 'STCW MASTER CERT', '/uploads/master.pdf', '2029-01-01', 'Valid'],
        [uuidv4(), 'crew-2', 'OIL/CHEM CERT', '/uploads/tanker.pdf', '2027-06-12', 'Valid']
    ];

    const insertDoc = db.prepare('INSERT INTO documents (id, user_id, type, file_path, expiry_date, status) VALUES (?, ?, ?, ?, ?, ?)');
    documents.forEach(d => insertDoc.run(...d));

    console.log('Seeding completed successfully with 3 Seafarers and 2 Active Assignments.');
};

seed();
