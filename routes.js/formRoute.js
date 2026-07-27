const express = require("express");
const { submitForm, getSubmissions } = require("../controllers.js/formController");

const router = express.Router();

router.post("/", submitForm);
router.get("/", getSubmissions);

module.exports = router;