require('dotenv').config();
const dbURI = process.env.MONGODB_URI;
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const mongoose = require('mongoose');


try {
  mongoose.connect(dbURI, { serverSelectionTimeoutMS: 5000 })
  .then(() => console.log('Mongoose is connected'))
  .catch((err) => console.log('Mongoose connection error:', err.message));
  
} catch (e) {
  console.log('could not connect');
}
require('./teams');
require('./users');