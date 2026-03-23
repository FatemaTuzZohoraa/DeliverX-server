const admin = require("firebase-admin");

try {
    if (!process.env.FB_SERVICE_KEY) {
        throw new Error('FB_SERVICE_KEY is not set in .env');
    }
    const decoded = Buffer.from(process.env.FB_SERVICE_KEY, 'base64').toString('utf8');
    const serviceAccount = JSON.parse(decoded);
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
} catch (err) {
    console.warn('[Firebase] Warning: Firebase not initialized -', err.message);
}

module.exports = admin;

