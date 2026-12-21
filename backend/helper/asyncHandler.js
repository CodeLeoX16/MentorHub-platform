// Purpose: Provides reusable Async Handler helper behavior.
// Flow: Exports utility functions used by other modules.

module.exports = (execution) => (req, res, next) => {
  execution(req, res, next).catch(next);
};
      