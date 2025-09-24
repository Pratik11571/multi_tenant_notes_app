require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

console.log('Environment Variables:');
console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'SET' : 'NOT SET');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'SET' : 'NOT SET');

const prisma = new PrismaClient();

async function testConnection() {
  try {
    console.log('\nTesting database connection...');
    const users = await prisma.user.findMany();
    console.log('✅ Database connection successful!');
    console.log(`Found ${users.length} users in database`);
    
    if (users.length > 0) {
      console.log('Sample user:', {
        id: users[0].id,
        email: users[0].email,
        role: users[0].role,
        tenantId: users[0].tenantId
      });
    }
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();