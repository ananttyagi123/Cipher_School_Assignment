const express = require("express");
const router = express.Router();
const { executeQuery } = require("../controllers/query.controller");

router.post("/queries/execute", executeQuery);

module.exports = router;

