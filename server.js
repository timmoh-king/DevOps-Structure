const express = require('express');
const app = express();
const PORT = 5005 || process.env.PORT;

app.get('/', (req, res) => {
  res.send('Hello from port 5005!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;
