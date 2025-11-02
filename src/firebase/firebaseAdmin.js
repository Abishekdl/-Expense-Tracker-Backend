const admin = require('firebase-admin');

// Check if Firebase credentials are configured
const isFirebaseConfigured = 
  process.env.FIREBASE_PROJECT_ID && 
  process.env.FIREBASE_PRIVATE_KEY && 
  process.env.FIREBASE_CLIENT_EMAIL &&
  process.env.FIREBASE_PROJECT_ID !== 'your-project-id-here';

if (!isFirebaseConfigured) {
  console.warn('⚠️  Firebase credentials not configured!');
  console.warn('📝 Please update your .env file with Firebase credentials');
  console.warn('🔗 Get credentials from: https://console.firebase.google.com/');
  console.warn('   Project Settings > Service Accounts > Generate New Private Key');
  console.warn('');
  console.warn('⏸️  Server will start but authentication endpoints will not work.');
  console.warn('');
}

// Initialize Firebase Admin SDK only if configured
if (isFirebaseConfigured && !admin.apps.length) {
  try {
    const serviceAccount = {
      type: 'service_account',
      project_id: process.env.FIREBASE_PROJECT_ID,
      private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      client_email: process.env.FIREBASE_CLIENT_EMAIL,
    };

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    
    console.log('✅ Firebase Admin initialized successfully');
  } catch (error) {
    console.error('❌ Firebase initialization error:', error.message);
    console.warn('⚠️  Authentication endpoints will not work until Firebase is configured.');
  }
}

module.exports = admin;
