const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
dotenv.config();

const generateTokens = (admin) => {
  const accessToken = jwt.sign(
    { adminId: admin._id, email: admin.email },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
  
  const refreshToken = jwt.sign(
    { adminId: admin._id },
    process.env.REFRESH_SECRET,
    { expiresIn: '7d' } 
  );
  
  return { accessToken, refreshToken };

};

module.exports = generateTokens;