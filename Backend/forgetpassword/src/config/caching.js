let Redis = require("ioredis");

let cacheInstance = new Redis({
  port: 18852,
  host: "megalight-part-cheese-12786.db.redis.io",
  password: "ro1pBlSV3OYJhKUrLHSx6pCqRRugAN0H",
});

module.exports = cacheInstance;
