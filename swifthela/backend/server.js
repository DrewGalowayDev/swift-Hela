const app = require('./src/app');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`[Swift Hela API] Server running on port ${PORT}`);
  console.log(`[Swift Hela API] Environment: ${process.env.NODE_ENV || 'development'}`);
});
