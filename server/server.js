require('dotenv').config();     // Must be at the very top   // ← must be first
const express  = require("express");
const cors     = require("cors");
const mongoose = require("mongoose");
const fs       = require("fs");

console.log('🏠  CWD:', process.cwd());
console.log('📄  .env present?', fs.existsSync(__dirname + '/.env'));
console.log('▶️  process.env.DBURL =', process.env.DBURL);

const userApp   = require('./Apis/user');
const rentalApp = require('./Apis/rental');
const ownerApp  = require('./Apis/owner');

const app = express();
app.use(express.json());
app.use(cors());

// ─── MOUNT ROUTERS ────────────────────────────────────────────────────────────
app.use('/user-api',   userApp);
app.use('/rental-api', rentalApp);
app.use('/owner-api',  ownerApp);

// ─── DEBUG: LIST ALL ROUTES ───────────────────────────────────────────────────
console.log('\n📦 Registered routes:');
app._router.stack
  .filter(r => r.route && r.route.path)
  .forEach(r => {
    const methods = Object.keys(r.route.methods)
      .map(m => m.toUpperCase()).join(',');
    console.log(`  ${methods.padEnd(6)} ${r.route.path}`);
  });
console.log('');

// ─── CONNECT & START ──────────────────────────────────────────────────────────
const port = process.env.PORT || 7800;
const dbURL = process.env.DBURL;
if (!dbURL) {
  console.error("❌  Missing DBURL in environment—check your .env file!");
  process.exit(1);
}

mongoose
  .connect(dbURL)
  .then(() => app.listen(port, () => console.log(`🚀  Server listening on port ${port}`)))
  .catch(err => console.error("❌  Error in DB connection:", err));
