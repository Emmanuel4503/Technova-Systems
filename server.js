const express = require("express");
const path = require("path");
const formRoute = require("./routes.js/formRoute");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming form data (JSON and normal HTML form submissions)
const cors = require("cors");
// ...
app.use(cors("*"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve the frontend (public/index.html) as a static page
app.use(express.static(path.join(__dirname, "public")));

// Form routes -> POST /api/form (submit) and GET /api/form (list, for testing)
app.use("/api/form", formRoute);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});