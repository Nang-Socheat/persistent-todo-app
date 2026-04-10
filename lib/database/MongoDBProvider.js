const mongoose = require('mongoose');
const DatabaseProvider = require('./DatabaseProvider');
const { User, Todo } = require('./models/mongoModels');

class MongoDBProvider extends DatabaseProvider {
    async connect() {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');
    }

    // --- User Methods ---
    async createUser(username, hashedPassword) {
        const user = new User({ username, password: hashedPassword });
        return await user.save();
    }

    async findUserByUsername(username) {
        return await User.findOne({ username });
    }

    // --- Todo Methods ---
    async getTodos(userId) {
        return await Todo.find({ userId }).sort({ createdAt: -1 }).lean();
    }

    async createTodo(userId, text) {
        const todo = new Todo({ userId, text });
        return await todo.save();
    }

    async updateTodo(todoId, updates) {
        return await Todo.findByIdAndUpdate(todoId, updates, { new: true });
    }

    async deleteTodo(todoId) {
        return await Todo.findByIdAndDelete(todoId);
    }
}

module.exports = MongoDBProvider;