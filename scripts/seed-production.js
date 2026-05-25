const mongoose = require('mongoose');
const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Please define MONGODB_URI in .env.local');
  process.exit(1);
}

const GuestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  name_lower: { type: String, required: true, index: true },
  table: { type: Number, required: true },
  reservedTable: { type: String, default: '' },
});

const Guest = mongoose.models.Guest || mongoose.model('Guest', GuestSchema);

async function seedFromCSV(filePath) {
  const guests = [];

  return new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        const name = row.name || row.Name || row.NAME || row.guest || row.Guest || row['Guest Name'];
        const table = parseInt(row.table || row.Table || row.TABLE || row.tableNumber || row['Table Number']);
        const reservedTable = row.reservedTable || row['Reserved Table'] || row.reserved || '';

        if (name && !isNaN(table)) {
          guests.push({
            name: name.trim(),
            name_lower: name.trim().toLowerCase(),
            table: table,
            reservedTable: reservedTable.trim(),
          });
        }
      })
      .on('end', () => resolve(guests))
      .on('error', reject);
  });
}

async function main() {
  try {
    console.log('Connecting to production MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✓ Connected to MongoDB');

    // Clear existing data
    await Guest.deleteMany({});
    console.log('✓ Cleared existing guests');

    // Load from CSV
    const csvPath = path.join(process.cwd(), 'guests.csv');
    console.log('Loading from guests.csv...');
    const guests = await seedFromCSV(csvPath);

    if (guests.length === 0) {
      console.log('No guests to insert');
      return;
    }

    await Guest.insertMany(guests);
    console.log(`✓ Seeded ${guests.length} guests successfully`);

    // Display sample
    console.log('\nSample entries:');
    const sample = await Guest.find().limit(5);
    sample.forEach((g) => console.log(`  ${g.name} → Table ${g.table}`));
  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n✓ Disconnected from MongoDB');
  }
}

main();
