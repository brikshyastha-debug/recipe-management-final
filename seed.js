// Run this once with "npm run seed" to create the first admin user
// so you actually have a login for the app

require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, User } = require('./models');

async function seed() {
  await sequelize.sync();

  const existing = await User.findOne({ where: { username: 'admin' } });

  if (existing) {
    console.log('Admin user already exists, skipping.');
    process.exit();
  }

  const hashedPassword = await bcrypt.hash('admin123', 10);

  await User.create({
    username: 'admin',
    password: hashedPassword
  });

  console.log('Admin user created!');
  console.log('username: admin');
  console.log('password: admin123');
  process.exit();
}

seed();
