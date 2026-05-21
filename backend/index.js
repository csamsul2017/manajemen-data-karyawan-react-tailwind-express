require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });
const PORT = process.env.PORT || 5000;

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

// CREATE
app.post('/api/karyawan', async (req, res) => {
  console.log("-> [Endpoint Hit] POST /api/karyawan");
  console.log("-> Request Body:", req.body);
  try {
    const { nik, nama, jabatan, email } = req.body;
    const newKaryawan = await prisma.karyawan.create({
      data: { nik, nama, jabatan, email },
    });
    res.status(201).json(newKaryawan);
  } catch (error) {
    console.error('Error creating data:', error);
    res.status(400).json({ error: 'Failed to create data', details: error.message });
  }
});

// READ ALL
app.get('/api/karyawan', async (req, res) => {
  try {
    const data = await prisma.karyawan.findMany({
      orderBy: { nama: 'asc' },
    });
    res.json(data);
  } catch (error) {
    console.log('Error fetching data:', error);
    res.status(500).json({ error: 'Failed to fetch data' });
  }
});

// READ ONE
app.get('/api/karyawan/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await prisma.karyawan.findUnique({ where: { id } });
    if (!data) return res.status(404).json({ error: 'Data tidak ditemukan' });
    res.json(data);
  } catch (error) {
    console.error('Error fetching data by ID:', error);
    res.status(500).json({ error: 'Failed to fetch data' });
  }
});

// UPDATE
app.put('/api/karyawan/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nik, nama, jabatan, email } = req.body;
    const updated = await prisma.karyawan.update({
      where: { id },
      data: { nik, nama, jabatan, email },
    });
    res.json(updated);
  } catch (error) {
    console.error('Error updating data:', error);
    res.status(400).json({ error: 'Failed to update data' });
  }
});

// DELETE
app.delete('/api/karyawan/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.karyawan.delete({ where: { id } });
    res.json({ message: 'Data berhasil dihapus' });
  } catch (error) {
    console.error('Error deleting data:', error);
    res.status(400).json({ error: 'Failed to delete data' });
  }
});

// Catch-all route untuk melihat apakah ada salah URL
app.use((req, res, next) => {
  console.log(`[CATCH-ALL] Seseorang mencoba mengakses: ${req.method} ${req.originalUrl}`);
  res.status(404).send("Route tidak ditemukan");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
// trigger restart
