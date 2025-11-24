const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const uri = 'mongodb://localhost:27017/instagram';
const client = new MongoClient(uri);

async function connectDB() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err);
  }
}

connectDB();

app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password required' });
  }
  try {
    const db = client.db('instagram');
    const collection = db.collection('user');
    await collection.insertOne({ username, password });
    res.json({ message: 'Login details saved successfully' });
  } catch (err) {
    console.error('Error saving to database:', err);
    res.status(500).json({ message: 'Error saving to database' });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});