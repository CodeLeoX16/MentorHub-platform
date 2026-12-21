// Purpose: Is an entry or export module.
// Flow: Initializes or collects modules and is loaded by the parent application.

const app = require("./app");
const config = require("./config");

app.listen(config.PORT, () => {
  console.log(`Server is running on ${config.PORT}`);
});
     