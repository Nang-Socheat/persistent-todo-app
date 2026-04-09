const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();

module.exports = function (db) {
    // Show register page
    router.get('/register', (req, res) => {
        res.render('register');
    });

    // Handle register form
    router.post('/register', async (req, res) => {
        try {
            const { username, password } = req.body;
            const existingUser = await db.findUserByUsername(username);
            if (existingUser) {
                return res.render('register', { error: 'Username already taken' });
            }
            const hashedPassword = await bcrypt.hash(password, 10);
            const user = await db.createUser(username, hashedPassword);
            req.session.userId = user._id || user.id;
            req.session.username = username;
            res.redirect('/todos');
        } catch {
            res.render('register', { error: 'Something went wrong' });
        }
    });

    // Show login page
    router.get('/login', (req, res) => {
        res.render('login');
    });

    // Handle login form
    router.post('/login', async (req, res) => {
        try {
            const { username, password } = req.body;
            const user = await db.findUserByUsername(username);
            if (!user) {
                return res.render('login', { error: 'Invalid username or password' });
            }
            const match = await bcrypt.compare(password, user.password);
            if (!match) {
                return res.render('login', { error: 'Invalid username or password' });
            }
            req.session.userId = user._id || user.id;
            req.session.username = username;
            res.redirect('/todos');
        } catch (err) {
            res.render('login', { error: 'Something went wrong' });
        }
    });

    // Logout
    router.get('/logout', (req, res) => {
        req.session.destroy();
        res.redirect('/');
    });

    return router;
};