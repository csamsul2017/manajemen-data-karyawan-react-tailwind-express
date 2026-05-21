require('dotenv').config();
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Mulai melakukan seeding data karyawan...");
  
  const dummyData = [
    { nik: "10001", nama: "Budi Santoso", jabatan: "Software Engineer", email: "budi@example.com" },
    { nik: "10002", nama: "Siti Aminah", jabatan: "Data Analyst", email: "siti@example.com" },
    { nik: "10003", nama: "Ahmad Dahlan", jabatan: "Product Manager", email: "ahmad@example.com" },
    { nik: "10004", nama: "Dewi Lestari", jabatan: "UI/UX Designer", email: "dewi@example.com" },
    { nik: "10005", nama: "Andi Wijaya", jabatan: "QA Engineer", email: "andi@example.com" },
    { nik: "10006", nama: "Rina Gunawan", jabatan: "HR Specialist", email: "rina@example.com" },
    { nik: "10007", nama: "Hendra Saputra", jabatan: "DevOps Engineer", email: "hendra@example.com" },
    { nik: "10008", nama: "Maya Sari", jabatan: "Marketing Manager", email: "maya@example.com" },
    { nik: "10009", nama: "Eko Prasetyo", jabatan: "Backend Developer", email: "eko@example.com" },
    { nik: "10010", nama: "Fitri Ramadhani", jabatan: "Frontend Developer", email: "fitri@example.com" },
    { nik: "10011", nama: "Gunawan Wibisono", jabatan: "System Administrator", email: "gunawan@example.com" },
    { nik: "10012", nama: "Lia Yuliana", jabatan: "Content Writer", email: "lia@example.com" },
    { nik: "10013", nama: "Rudi Hartono", jabatan: "IT Support", email: "rudi@example.com" },
    { nik: "10014", nama: "Sinta Nuraeni", jabatan: "Graphic Designer", email: "sinta@example.com" },
    { nik: "10015", nama: "Agus Salim", jabatan: "Business Analyst", email: "agus@example.com" },
    { nik: "10016", nama: "Tia Monica", jabatan: "Social Media Specialist", email: "tia@example.com" },
    { nik: "10017", nama: "Dedi Setiawan", jabatan: "Sales Executive", email: "dedi@example.com" },
    { nik: "10018", nama: "Indah Permatasari", jabatan: "Customer Service", email: "indah@example.com" },
    { nik: "10019", nama: "Bagas Pratama", jabatan: "Mobile Developer", email: "bagas@example.com" },
    { nik: "10020", nama: "Nadia Safitri", jabatan: "Scrum Master", email: "nadia@example.com" }
  ];

  for (const data of dummyData) {
    await prisma.karyawan.upsert({
      where: { nik: data.nik },
      update: {},
      create: data
    });
  }
  
  console.log(`Berhasil menambahkan ${dummyData.length} data karyawan!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
