import { createApp } from "./server/app.js";

const app = createApp();
const port = Number(process.env.PORT) || 3000;

app.listen(port, () => {
  console.log(`Express server listening on http://localhost:${port}`);
});
