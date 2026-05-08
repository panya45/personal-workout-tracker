import { app } from "./app.js";
import { env } from "./lib/env.js";

app.listen(env.API_PORT, () => {
  console.log(`API server listening on http://localhost:${env.API_PORT}`);
});
