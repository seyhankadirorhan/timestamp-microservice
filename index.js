const express = require('express');
const path = require('path');
const app = express();

// Ana sayfa → index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// API routes
app.get("/api", (req, res) => {
  const now = new Date();
  res.json({ unix: now.getTime(), utc: now.toUTCString() });
});

app.get("/api/:date", (req, res) => {
  let dateString = req.params.date;

  if (/^\d+$/.test(dateString)) {
    dateString = parseInt(dateString);
  }

  const date = new Date(dateString);

  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  return res.json({ unix: date.getTime(), utc: date.toUTCString() });
});

// Port
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`✅ Server running on port ${port}`);
});
