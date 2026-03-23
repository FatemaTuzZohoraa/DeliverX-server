/**
 * One-shot script: clears the riders collection.
 * Run from the server root: node scripts/clearRiders.js
 */
require('dotenv').config();
const { MongoClient, ServerApiVersion } = require('mongodb');

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.cxb1e0s.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
    serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true }
});

async function run() {
    try {
        await client.connect();
        const db = client.db('zap_shift_db');
        const result = await db.collection('riders').deleteMany({});
        console.log(`✅ Deleted ${result.deletedCount} rider(s). Collection is now empty.`);
    } catch (err) {
        console.error('❌ Error:', err.message);
    } finally {
        await client.close();
    }
}

run();
