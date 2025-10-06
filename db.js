const { DataSource } = require('typeorm');
const path = require('path');
const entitiesGlob = __dirname + '/entities/*.js';
const DB = new DataSource({
  type: process.env.DB_TYPE === 'postgres' ? 'postgres' : 'sqlite',
  url: process.env.DATABASE_URL || undefined,
  database: process.env.DB_PATH || path.join(__dirname,'../data/db.sqlite'),
  synchronize: true,
  logging: false,
  entities: [entitiesGlob]
});
async function initDB(){ await DB.initialize(); console.log('DB initialized'); }
module.exports = { DB, initDB };
