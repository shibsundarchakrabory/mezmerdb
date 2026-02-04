const { MezmerDB } = require('./index');

// 1. Initialize DB
const db = new MezmerDB('test-database.json');

// 2. Get a collection
const users = db.collection('users');

console.log('--- Step 1: Inserting Users ---');
const user1 = users.insertOne({ name: 'Shib', role: 'developer' });
const user2 = users.insertOne({ name: 'Antigravity', role: 'AI Assistant' });
console.log('Inserted:', user1, user2);

console.log('\n--- Step 2: Finding Users ---');
const developers = users.find({ role: 'developer' });
console.log('Developers found:', developers);

console.log('\n--- Step 3: Updating User ---');
users.updateOne({ name: 'Shib' }, { role: 'Lead Developer' });
const updatedShib = users.findOne({ name: 'Shib' });
console.log('Updated User:', updatedShib);

console.log('\n--- Step 4: Deleting User ---');
users.deleteOne({ name: 'Antigravity' });
console.log('Count after delete:', users.count());

console.log('\n--- Database Content Check ---');
const fs = require('fs');
console.log('File Content:', fs.readFileSync('test-database.json', 'utf8'));

// Clean up
// fs.unlinkSync('test-database.json');
