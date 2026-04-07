class DatabaseProvider {
	// User methods (for auth)
	async createUser(username, hashedPassword) {
		throw new Error('createUser() not implemented');
	}

	async findUserByUsername(username) {
		throw new Error('findUserByUsername() not implemented');
	}

	// Todo methods (CRUD)
	async getTodos(userId) {
		throw new Error('getTodos() not implemented');
	}q

	async createTodo(userId, text) {
		throw new Error('createTodo() not implemented');
	}

	async updateTodo(todoId, updates) {
		throw new Error('updateTodo() not implemented');
	}

	async deleteTodo(todoId) {
		throw new Error('deleteTodo() not implemented');
	}
}

module.exports = DatabaseProvider;
