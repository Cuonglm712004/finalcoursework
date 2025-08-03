const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access token required'
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    req.user = {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role
    };

    next();
  } catch (error) {
    const errorMessages = {
      JsonWebTokenError: 'Invalid token',
      TokenExpiredError: 'Token expired'
    };

    const message = errorMessages[error.name] || 'Server error';
    const status = error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError' ? 403 : 500;

    if (status === 500) console.error('Auth middleware error:', error);

    res.status(status).json({
      success: false,
      message
    });
  }
};

module.exports = auth;
