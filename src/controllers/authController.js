const admin = require('../firebase/firebaseAdmin');

/**
 * Register a new user with Firebase Authentication
 */
const register = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Create user in Firebase
    const userRecord = await admin.auth().createUser({
      email,
      password,
      emailVerified: false,
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      uid: userRecord.uid,
    });
  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle Firebase-specific errors
    if (error.code === 'auth/email-already-exists') {
      return res.status(400).json({
        success: false,
        message: 'Email already exists',
      });
    }

    next(error);
  }
};

/**
 * Login user and return custom token
 * Note: In production, client should use Firebase SDK to get ID token
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Get user by email
    const userRecord = await admin.auth().getUserByEmail(email);

    // Create custom token for the user
    const customToken = await admin.auth().createCustomToken(userRecord.uid);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token: customToken,
      uid: userRecord.uid,
      note: 'Use Firebase SDK on client to exchange this custom token for an ID token',
    });
  } catch (error) {
    console.error('Login error:', error);
    
    if (error.code === 'auth/user-not-found') {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    next(error);
  }
};

/**
 * Logout user (client-side operation, server just confirms)
 */
const logout = async (req, res, next) => {
  try {
    // In Firebase, logout is primarily client-side
    // Server can optionally revoke refresh tokens
    res.status(200).json({
      success: true,
      message: 'Logout successful',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  logout,
};
