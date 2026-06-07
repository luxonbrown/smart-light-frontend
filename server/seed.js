const bcrypt = require('bcryptjs');
const db = require('./config/db');

async function seed() {
  try {
    const salt = await bcrypt.genSalt(12);
    const companyPass = await bcrypt.hash('company123', salt);
    const adminPass = await bcrypt.hash('admin123', salt);

    await db.query('SET FOREIGN_KEY_CHECKS = 0');
    await db.query('DELETE FROM notifications');
    await db.query('DELETE FROM activity_logs');
    await db.query('DELETE FROM feedback');
    await db.query('DELETE FROM rooms');
    await db.query('DELETE FROM houses');
    await db.query('DELETE FROM users');
    await db.query('ALTER TABLE users AUTO_INCREMENT = 1');
    await db.query('ALTER TABLE houses AUTO_INCREMENT = 1');
    await db.query('ALTER TABLE rooms AUTO_INCREMENT = 1');
    await db.query('SET FOREIGN_KEY_CHECKS = 1');

    await db.query(
      'INSERT INTO users (username, password, role, full_name, email) VALUES (?, ?, ?, ?, ?)',
      ['company', companyPass, 'company_admin', 'Company Admin', 'company@smartlight.com']
    );
    await db.query(
      'INSERT INTO users (username, password, role, full_name, email) VALUES (?, ?, ?, ?, ?)',
      ['admin', adminPass, 'admin', 'System Admin', 'admin@smartlight.com']
    );

    await db.query(
      'INSERT INTO houses (user_id, house_name, address) VALUES (?, ?, ?)',
      [2, 'My Smart Home', 'Kigali, Rwanda']
    );

    await db.query(
      'INSERT INTO rooms (room_name, room_type, number_of_bulbs, house_id, user_id, status) VALUES (?, ?, ?, ?, ?, ?)',
      ['Living Room', 'Living Room', 4, 1, 2, 'ON']
    );
    await db.query(
      'INSERT INTO rooms (room_name, room_type, number_of_bulbs, house_id, user_id, status) VALUES (?, ?, ?, ?, ?, ?)',
      ['Master Bedroom', 'Bedroom', 2, 1, 2, 'OFF']
    );
    await db.query(
      'INSERT INTO rooms (room_name, room_type, number_of_bulbs, house_id, user_id, status) VALUES (?, ?, ?, ?, ?, ?)',
      ['Kitchen', 'Kitchen', 3, 1, 2, 'ON']
    );

    console.log('Company admin: company / company123');
    console.log('Regular admin: admin / admin123');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
