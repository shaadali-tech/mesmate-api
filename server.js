const express = require("express");
const app = express();
const PORT = 3000;

const messes = [
  { id: 1, name: "Sai Krupa Mess", location: "Wakad" },

  { id: 2, name: "Annapurna Veg", location: "Akurdi" },

  { id: 3, name: "HealthyBites", location: "Hinjewadi" },
];

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to MessMate API - powered by Express!");
});

app.get("/messes", (req, res) => {
  res.json(messes);
});

app.get("/messes/:id", (req, res) => {
  const messid = parseInt(req.params.id);
  const mess = messes.find((m) => m.id === messid);

  if (mess) {
    res.json(mess);
  } else {
    res.status(404).json({ message: "Mess not found" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
