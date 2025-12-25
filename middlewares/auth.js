// middlewares/auth.js
const jwt = require('jsonwebtoken');

const auth = async (req, res, next) => {
  try {
    // Get token from header (supports both 'x-auth-token' and 'Authorization: Bearer')
    const token = req.header('x-auth-token') || 
                 req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ 
        success: false,
        message: 'No token provided, authorization denied' 
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Attach admin data to request object
    req.admin = {
      id: decoded.adminId,
      email: decoded.email
    };
    
    next();
  } catch (err) {
    console.error('Token verification error:', err.message);
    
    let message = 'Token is not valid';
    if (err.name === 'TokenExpiredError') {
      message = 'Token has expired';
    } else if (err.name === 'JsonWebTokenError') {
      message = 'Invalid token';
    }
    
    res.status(401).json({ 
      success: false,
      message 
    });
  }
};

module.exports = auth;