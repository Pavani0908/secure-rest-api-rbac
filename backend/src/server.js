const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/internship_assignment';

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const connectWithRetry = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('Failed to connect to MongoDB. Retrying in 5s...', err.message || err);
    setTimeout(connectWithRetry, 5000);
  }
};

connectWithRetry();

