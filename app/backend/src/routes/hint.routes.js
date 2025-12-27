const express = require("express");
const router = express.Router();
const { getHint } = require("../controllers/hint.controller");

router.get("/hints/:assignmentId", getHint);

module.exports = router;

