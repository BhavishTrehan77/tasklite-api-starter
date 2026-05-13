require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json());

// TODO 1: Import taskRoutes

// TODO 2: Use routes → /api/tasks
app.use("/api/tasks", require("./routes/taskRoutes"));

app.get("/", (req, res) => {
  res.send("API Running");
});

// TODO 3: Add error handler (LAST)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
