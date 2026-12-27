import { createApp } from "./app.js";
import { getConfig } from "./config.js";

const config = getConfig();
const { app, db } = await createApp({ config });

const server = app.listen(config.port, () => {
  console.log(`SYNOVO API listening on port ${config.port}`);
});

function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
