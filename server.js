// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(cors()); // Allows your HTML file to talk to this server
app.use(bodyParser.json());

// --- 1. Connect to MongoDB ---
// REPLACE THE STRING BELOW WITH YOUR ACTUAL MONGODB CONNECTION STRING
const MONGO_URI = "mongodb+srv://Imran_Ahmed:1344umar4f@cluster0.ywflfqn.mongodb.net/?appName=Cluster0";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch(err => console.log("❌ MongoDB Connection Error:", err));

// --- 2. Define Database Schema ---
const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  subject: String,
  message: String,
  date: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', ContactSchema);

// --- 3. Create the API Route ---
app.post('/submit-form', async (req, res) => {
  try {
    const newContact = new Contact(req.body);
    await newContact.save(); // Saves to MongoDB
    console.log("📩 New Message Saved:", req.body.name);
    res.status(200).json({ message: "Success" });
  } catch (error) {
    res.status(500).json({ message: "Error saving data" });
  }
});

// --- 4. Start Server ---
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});