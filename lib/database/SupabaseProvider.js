const DatabaseProvider = require('./DatabaseProvider');
const { supabase } = require('./models/supabaseModels');

class SupabaseProvider extends DatabaseProvider {
	async connect() {
		console.log('Connected to Supabase');
	}

	// --- User Methods
	async createUser(username, hashedPassword) {
		const { data, error } = await supabase
			.from('users')
			.insert({ username, password: hashedPassword })
			.select()
			.single();
		if (error) throw error;
		return data;
	}

	async findUserByUsername(username) {
		const { data, error } = await supabase
			.from('users')
			.select('*')
			.eq('username', username)
			.single();
		if (error && error.code !== 'PGRST116') throw error;
		return data;
	}

	// --- Todo methods ---
	async getTodos(userId) {
		const { data, error } = await supabase
			.from('todos')
			.select('*')
			.eq('user_id', userId)
			.order('created_at', { ascending: false });
		if (error) throw error;
		return data;
	}

	async createTodo(userId, text) {
		const { data, error } = await supabase
			.from('todos')
			.insert({ user_id: userId, text, completed: false })
			.select()
			.single()
		if (error) throw error;
		return data;
	}

	async updateTodo(todoId, updates) {
		const { data, error } = await supabase
			.from('todos')
			.update(updates)
			.eq('id', todoId)
			.select()
			.single()
		if (error) throw error;
		return data;
	}

	async deleteTodo(todoId) {
		const { error } = await supabase
			.from('todos')
			.delete()
			.eq('id', todoId)
		if (error) throw error;
	}
}

module.exports = SupabaseProvider;
