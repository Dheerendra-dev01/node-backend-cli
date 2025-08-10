export function serverTemplateTS(routing: string, mongodb: boolean) {
  return `import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";
${mongodb ? `import connectDB from "./config/db";` : ''}

dotenv.config();
const app: Application = express();

app.use(cors());
app.use(express.json());

import routes from "./routes/index";
app.use("/api", routes);

${mongodb ? 'connectDB();' : ''}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
`;
}