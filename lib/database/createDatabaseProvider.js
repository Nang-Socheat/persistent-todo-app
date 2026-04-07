const { create } = require('express-handlebars');
const MongoDBProvider = require('./MongoDBProvider');
const SupabaseProvider = require('./SupabaseProvider');

async function createDatabaseProvider() {
    const dbType = process.env.DB_TYPE;

    let provider;

    if (dbType === 'mongodb') {
        provider = new MongoDBProvider();
    } else if (dbType === 'supabase') {
        provider = new SupabaseProvider();
    } else {
        throw new Error(`Unsupported DB_TYPE: ${dbType}. Use "mongodb" or "supabase".`);
    }

    await provider.connect();
    return provider;
}

module.exports = createDatabaseProvider;