require('dotenv').config(); // .env dosyasını oku

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Ilan = require('./models/Ilan'); // İlan modelini import et
const authRoutes = require('./routes/auth'); // Auth route'larını import et
const ilanlarRoutes = require('./routes/ilanlar'); // İlanlar route'larını import et
const adminRoutes = require('./routes/admin'); // Admin route'larını import et

const app = express();

// CORS ayarları - Tüm origin'leri kabul et
app.use(cors({
  origin: true, // Tüm origin'leri kabul et
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Express middleware'leri
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Auth route'larını ekle
app.use('/', authRoutes);

// İlanlar route'larını ekle
app.use('/api/ilanlar', ilanlarRoutes);

// Admin route'larını ekle
app.use('/admin', adminRoutes);

// MongoDB bağlantısı

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  console.error('MONGODB_URI environment variable bulunamadı!')
  process.exit(1)
}

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
})
.then(() => {
  console.log('MongoDB Atlas bağlantısı başarılı')
  console.log('Bağlantı URL:', MONGODB_URI.replace(/\/\/[^:]+:[^@]+@/, '//****:****@'))
})
.catch(err => {
  console.error('MongoDB Atlas bağlantısı hatası:', err)
  console.error('Bağlantı URL:', MONGODB_URI.replace(/\/\/[^:]+:[^@]+@/, '//****:****@'))
})

// Test endpoint'i
app.get('/test', (req, res) => {
  res.json({ message: 'Server çalışıyor!' })
})

// İlan route'ları artık routes/ilanlar.js dosyasında tanımlı

// Port ayarı
const PORT = process.env.PORT || 5002

// Sunucuyu başlat
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server ${PORT} portunda çalışıyor`)
})