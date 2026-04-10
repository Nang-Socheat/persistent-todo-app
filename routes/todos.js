const express = require('express');
const router = express.Router();

// Middleware to check if user is logged in
function requireAuth(req, res, next) {
    if (!req.session.userId) {
        return res.redirect('/auth/login');
    }
    next();
}

module.exports = function (db) {
    // All todo routes require authentication
    router.use(requireAuth);

    // Show all todos
    router.get('/', async (req, res) => {
        try {
            const todos = await db.getTodos(req.session.userId);
            const completedCount = todos.filter(t => t.completed).length;
            res.render('todos', {
                todos,
                username: req.session.username,
                totalCount: todos.length,
                completedCount
            });
        } catch (err) {
            res.render('todos', { todos: [], error: 'Failed to load todos' });
        }
    });

    // Create a new todo
    router.post('/', async (req, res) => {
        try {
            await db.createTodo(req.session.userId, req.body.text);
            res.redirect('/todos');

        } catch (err) {
            res.redirect('/todos');
        }
    });

    // Update a todo (mark complete / update text)
    router.post('/:id/update', async (req, res) => {
        try {
            const updates = {};
            if (req.body.text !== undefined) updates.text = req.body.text;
            if (req.body.completed !== undefined) updates.completed = req.body.completed === 'true';
            await db.updateTodo(req.params.id, updates);
            res.redirect('/todos');
        } catch (err) {
            res.redirect('/todos');
        }
    });

    // Delete a todo
    router.post('/:id/delete', async (req, res) => {
        try {
            await db.deleteTodo(req.params.id);
            res.redirect('/todos');
        } catch (err) {
            res.redirect('/todos');
        }
    });

    return router;
};