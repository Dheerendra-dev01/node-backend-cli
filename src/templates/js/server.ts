export function serverTemplateJS(routing: string, mongodb: boolean) {
  return `import express from "express";
import cors from "cors";
import dotenv from "dotenv";
${mongodb ? `import connectDB from "./config/db.js";` : ''}

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

import routes from "./routes/index.js";
app.use("/api", routes);

${mongodb ? 'connectDB();' : ''}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
`;
}