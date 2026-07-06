const express = require('express');
const quotes = require('quotesy')
const app = express();

app.get('/', (req, res) => {
    res.send(quotes.random());
});


const port = process.env.PORT || 3000; // You can use environment variables for port configuration


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

