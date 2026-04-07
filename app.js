// Load environment variables from .env file first
require('dotenv').config();

const express = require('express');
const { engine } = require('express-handlebars');
const session = require('express-session');

const app = express();

// Set up Handlebars as the view engine with '.hbs' as the extension
app.engine('hbs', engine({ extname: '.hbs', defaultLayout: 'main' }));
app.set('view engine', 'hbs');
app.set('views', './views');

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Middleware to parse form data from users
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
}));

//Test route - renders views/home.hbs inside views/layouts/main.hbs
app.get('/', (req, res) => {
    res.render('home');
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});