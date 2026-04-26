const { Pool } = require("pg");
const { env } = require("../shared/env");

const pool = new Pool({
  connectionString: env.DATABASE_URL
});

module.exports = { pool };
