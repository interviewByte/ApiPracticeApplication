const express = require("express");
const app = express();
const PORT = 8000;
const cors = require("cors");

// Use CORS middleware
app.use(cors());

// Use Express built-in JSON parser (no need for body-parser if you're on Express 4.16+)
app.use(express.json());
// What is req.params? Used for route (path) parameters Comes from the URL path Defined using :variableName in the route
// Example URL (params) http://localhost:8000/test/v1/login/6

// Example route
app.post("/test/v1/login/:id", (req, res) => {
  console.log(req.params);
  res.json({ message: "ok" });
});

// Example URL (query) What is req.query? Used for query string parameters Comes after ? in the URLused for filters, pagination, search, etc.
// http://localhost:8000/test/v1/login?id=6

// Example route
app.post("/test/v1/login", (req, res) => {
  console.log(req.query);
  res.json({ message: "ok" });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
