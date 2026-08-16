// This is the entry point - it starts the server and connects to the database
require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');

const PORT = process.env.PORT || 5000;

// sync() creates the tables automatically based on my models if they don't exist yet
sequelize.sync().then(() => {
  console.log('Database synced!');
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error('Failed to connect to database:', err);
});
