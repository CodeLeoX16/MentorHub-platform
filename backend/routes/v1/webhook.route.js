// Purpose: Defines the Webhook route HTTP routes and maps them to validation/controller modules.
// Flow: Imports route dependencies, registers endpoints, and exports the router or route table.

const express = require("express");
const router = express.Router();
const webhookController = require("../../controllers/webhook.controller");
const asyncHandler = require("../../helper/asyncHandler");
router.post("/razorpay", asyncHandler(webhookController.handleRazorpayWebhook));

module.exports = router;
     