const fs = require("fs");
const path = require("path");

const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] ${req.method} ${req.originalUrl}`;
  console.log(logEntry);
  fs.appendFile(path.join(__dirname, "../../access.log"), logEntry + "\n", () => {});
  next();
};

module.exports = logger;
