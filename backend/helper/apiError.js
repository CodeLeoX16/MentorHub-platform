// Purpose: Provides reusable Api Error helper behavior.
// Flow: Exports utility functions used by other modules.

class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

module.exports = ApiError;
     