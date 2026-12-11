const express = require('express');
const { MongoClient } = require('mongodb');
const config = require('./data');

const app = express();
const PORT = 4000;
MongoClient.connect(config.DB).then(
    () => console.log('connected!!'),
    () => console.log('database is not connected')
);

app.get('/', (req, res) => {
    res.json("Our build will succeed!");
});

app.listen(PORT, () => {
    console.log('Your server is running on PORT:',PORT);
});
