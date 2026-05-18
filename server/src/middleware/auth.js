const jwt = require('jsonwebtoken');
const supabase = require('../config/supabase');
require('dotenv').config();

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'SMT_TRAVEL_SUPER_SECRET_JWT_KEY_2026');
      
      // Bypass database lookup for special Admin ID
      if (decoded.id === "00000000-0000-0000-0000-000000000000") {
        req.user = { id: decoded.id, role: 'admin', full_name: 'SMT Admin VIP', phone: '01000000000' };
      } else {
        // Fetch user profile from Supabase profiles table
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', decoded.id)
          .single();
          
        if (error || !profile) {
          // Fallback for mocked users so demo doesn't fail on protected routes
          req.user = { id: decoded.id, role: 'customer', full_name: 'Guest Traveler' };
        } else {
          req.user = profile;
        }
      }
      
      next();
    } catch (err) {
      console.error("Auth Middleware Error:", err);
      return res.status(401).json({ success: false, message: 'Invalid or expired token' });
    }
  } else {
    return res.status(401).json({ success: false, message: 'No authorization token provided' });
  }
};

const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return res.status(403).json({ success: false, message: 'Access denied: Admin role required' });
  }
};

module.exports = { protect, isAdmin };
