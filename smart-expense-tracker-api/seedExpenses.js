// seedExpenses.js
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Expense = require('./models/Expense');
const Category = require('./models/Category');

const USER_ID = process.env.SEED_USER_ID;

if (!USER_ID) {
  console.error('❌ Please set SEED_USER_ID in .env');
  process.exit(1);
}

// Some sample categories
const baseCategories = [
  { name: 'Groceries', description: 'Food and household items' },
  { name: 'Rent', description: 'Monthly rent' },
  { name: 'Transport', description: 'Gas, transit, rides' },
  { name: 'Eating Out', description: 'Restaurants, cafes' },
  { name: 'Subscriptions', description: 'Streaming, apps' },
  { name: 'Utilities', description: 'Hydro, water, internet' },
  { name: 'Shopping', description: 'Clothes, gadgets' },
  { name: 'Health', description: 'Pharmacy, doctor, gym' }
];

// Random helpers
function randomBetween(min, max) {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Create a random date within last 3 years
function randomDateLast3Years() {
  const now = new Date();
  const past = new Date();
  past.setFullYear(now.getFullYear() - 3);

  const time = randomBetween(past.getTime(), now.getTime());
  return new Date(time);
}

async function seed() {
  try {
    await connectDB();

    console.log('✅ Connected to MongoDB');

    // Ensure categories exist (upsert-like)
    for (const cat of baseCategories) {
      const existing = await Category.findOne({ name: cat.name });
      if (!existing) {
        await Category.create(cat);
        console.log(`➕ Created category: ${cat.name}`);
      }
    }

    // Optional: clear existing expenses for that user
    const deleteResult = await Expense.deleteMany({ userId: USER_ID });
    console.log(`🧹 Removed ${deleteResult.deletedCount} old expenses for this user`);

    const docs = [];

    // ~1000 records across 3 years (~25–30 per month)
    const totalRecords = 1000;
    for (let i = 0; i < totalRecords; i++) {
      const category = randomChoice(baseCategories).name;
      const date = randomDateLast3Years();

      // Spend pattern: weekdays vs weekends a bit different
      const weekday = date.getDay(); // 0=Sun … 6=Sat
      let amount;
      if (category === 'Rent' || category === 'Utilities') {
        amount = randomBetween(50, 1800);
      } else if (category === 'Groceries') {
        amount = randomBetween(20, 150);
      } else if (category === 'Transport') {
        amount = randomBetween(5, 60);
      } else if (category === 'Shopping') {
        amount = randomBetween(15, 300);
      } else {
        amount = randomBetween(5, 100);
      }

      const titlesByCategory = {
        Groceries: ['Walmart', 'Costco', 'No Frills', 'Metro', 'Food Basics'],
        Rent: ['Monthly rent', 'Room rent', 'Apartment rent'],
        Transport: ['Uber trip', 'Gas station', 'Transit pass', 'Taxi'],
        'Eating Out': ['Restaurant', 'Cafe', 'Fast food', 'Pizza'],
        Subscriptions: ['Netflix', 'Spotify', 'YouTube Premium', 'iCloud'],
        Utilities: ['Hydro bill', 'Water bill', 'Internet bill', 'Phone bill'],
        Shopping: ['Clothes', 'Amazon order', 'Electronics', 'Shoes'],
        Health: ['Pharmacy', 'Doctor visit', 'Gym membership']
      };

      const title = randomChoice(
        titlesByCategory[category] || ['Expense']
      );

      docs.push({
        userId: USER_ID,
        title,
        amount,
        category,
        date,
        notes: ''
      });
    }

    await Expense.insertMany(docs);
    console.log(`✅ Inserted ${docs.length} expenses for user ${USER_ID}`);
  } catch (err) {
    console.error('❌ Seed error:', err);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Disconnected');
    process.exit(0);
  }
}

seed();
