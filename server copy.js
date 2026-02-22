const express = require("express");
const app = express();
const PORT = 3000; // simple for now

// Middleware
app.use(express.json());

// GET / — homepage
app.get("/", (req, res) => {
  res.send("Server is working!");
});

// GET /user — shows your info
app.get("/user", (req, res) => {
  res.json({
    name: "Rejoice",
    email: "ruthjoice17@gmail.com"
  });
});

// GET /user/:id — optional extra
app.get("/user/:id", (req, res) => {
  const { id } = req.params;
  res.send(User ${id} profile);
});

// Start server
app.listen(PORT, () => {
  console.log(Server running on port ${PORT});
});