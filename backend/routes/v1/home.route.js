// Purpose: Defines the Home route HTTP routes and maps them to validation/controller modules.
// Flow: Imports route dependencies, registers endpoints, and exports the router or route table.

const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    message: "Hello from Server",
  });
});

module.exports = router;
    