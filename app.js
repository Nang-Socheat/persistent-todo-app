require('dotenv').config();

const express = require('express');
const { engine, create } = require('express-handlebars');
const session = require('express-session');
const createDatabaseProvider = require('./lib/database/createDatabaseProvider');

const app = express();

// Set up Handlebars as the view engine with '.hbs' as the extension
app.engine('hbs', engine({ extname: '.hbs', defaultLayout: 'main' }));
app.set('view engine', 'hbs');
app.set('views', './views');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
}));

// Start the app after connecting to the database
async function startApp() {
    try {
        const db = await createDatabaseProvider();

        // Mount routes, passing the db provider
        app.use('/auth', require('./routes/auth')(db));
        app.use('/todos', require('./routes/todos')(db));

        // Home route
        app.get('/', (req, res) => {
            res.render('home', { user: req.session.username });
        });

        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start app:', err);
        process.exit(1);
    }
}

startApp();