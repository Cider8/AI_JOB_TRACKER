const path = require('path');
const dotenv = require('dotenv');

/** Loads variables from server/.env into process.env (required before other server modules use them). */
dotenv.config({ path: path.join(__dirname, '..', '.env') });
