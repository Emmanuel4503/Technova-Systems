const express = require("express");
const path = require("path");
const formRoute = require("./routes.js/formRoute");

const app = express();
const PORT = process.env.PORT || 3000;


const cors = require("cors");

app.use(cors("*"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(path.join(__dirname, "public")));


app.use("/api/form", formRoute);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
