const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const router = require('./rotues/route');

app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/student')
  .then(() => console.log('MongoDB connected'))
  .catch((error) => console.log(error));


app.get("/", (req, res) => {
  return res.sendFile(path.join(__dirname, "index.html"));
});

app.use('/api', router);

app.listen(3000, () => {
  console.log("Listening port 3000");
});