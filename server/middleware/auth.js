const jwt = require('jsonwebtoken')
const User = require('../models/User')

module.exports = async (req, res, next) => {
  try {
    console.log('Auth middleware çalışıyor...')
    console.log('Headers:', req.headers)
    
    const token = req.header('Authorization')?.replace('Bearer ', '')
    console.log('Token:', token ? 'Mevcut' : 'Yok')
    
    if (!token) {
      console.log('Token bulunamadı')
      return res.status(401).json({ message: 'Yetkilendirme hatası' })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'pazarlio-super-secret-jwt-key-2024')
    console.log('Decoded token:', decoded)
    
    const user = await User.findById(decoded.userId)
    console.log('User bulundu:', user ? 'Evet' : 'Hayır')
    
    if (!user) {
      console.log('Kullanıcı bulunamadı')
      return res.status(401).json({ message: 'Kullanıcı bulunamadı' })
    }

    req.user = user
    console.log('Auth başarılı, user ID:', user._id)
    next()
  } catch (error) {
    console.error('Auth middleware hatası:', error)
    res.status(401).json({ message: 'Geçersiz token', error: error.message })
  }
} 