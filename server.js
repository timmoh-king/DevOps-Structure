const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from port 5005!");
});

// Only start server if NOT in test
if (process.env.NODE_ENV !== "test") {
  app.listen(5005, () => {
    console.log("Server is running on http://localhost:5005");
  });
}

module.exports = app;