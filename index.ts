#!/usr/bin/env node
import path from "path";
import { fileURLToPath } from "url";
import { getUserInputs } from "./src/cli/prompts.js";
import { writeFile, createDirs } from "./src/core/fsUtils.js";
import { installDependencies } from "./src/core/installDeps.js";
import fs from "fs-extra";

// Templates
import { dbConfigJS, dbConfigTS } from "./src/templates/dbConfig.js";
import { funcRouteJS } from "./src/templates/js/funcRoute.js";
import { classRouteJS } from "./src/templates/js/classRoute.js";
import { funcControllerJS } from "./src/templates/js/funcController.js";
import { classControllerJS } from "./src/templates/js/classController.js";
import { funcRouteTS } from "./src/templates/ts/funcRoute.js";
import { classRouteTS } from "./src/templates/ts/classRoute.js";
import { funcControllerTS } from "./src/templates/ts/funcController.js";
import { classControllerTS } from "./src/templates/ts/classController.js";
import { serverTemplateJS } from "./src/templates/js/server.js";
import { serverTemplateTS } from "./src/templates/ts/server.js";
import { gitignore, envFile, getReadme, getPackageJson } from "./src/templates/shared.js"; 
import { userModelJS, userModelTS } from "./src/templates/sharedModels.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  console.log("🚀 Welcome to Create Node Backend CLI!\n");

 let answers;
try {
  answers = await getUserInputs();
  console.log("DEBUG answers raw:", answers, "Type:", typeof answers);
  
  if (!answers || typeof answers !== "object" || !answers.projectName) {
    console.error("❌ Invalid CLI inputs:", answers);
    process.exit(1);
  }
} catch (err) {
  console.error("❌ Error in getUserInputs:", err);
  process.exit(1);
}
  const isJS = answers.language === "JavaScript";

  const projectPath = path.join(process.cwd(), answers.projectName);
  fs.ensureDirSync(projectPath);

  // Pick js or ts template folder
  const langFolder = isJS ? "js" : "ts";
  const templateDir = path.join(__dirname, "src", "templates", langFolder);

  // Copy base templates
  fs.copySync(templateDir, projectPath, { overwrite: true });

  // Create extra directories
  createDirs(projectPath, ["controllers", "routes", "models", "config"]);

  // Base files
  writeFile(path.join(projectPath, ".gitignore"), gitignore);
  writeFile(path.join(projectPath, ".env"), envFile);
  writeFile(path.join(projectPath, "README.md"), getReadme(answers.projectName));

  // User model
  writeFile(
    path.join(projectPath, "models", `user.${isJS ? "js" : "ts"}`),
    isJS ? userModelJS() : userModelTS()
  );

  // DB config (MongoDB)
  if (answers.mongodb) {
    writeFile(
      path.join(projectPath, "config", `db.${isJS ? "js" : "ts"}`),
      isJS ? dbConfigJS() : dbConfigTS()
    );
  }

  // Routing & Controller
  if (answers.routing === "Function-based") {
    writeFile(
      path.join(projectPath, "routes", `home.${isJS ? "js" : "ts"}`),
      isJS ? funcRouteJS() : funcRouteTS()
    );
    writeFile(
      path.join(projectPath, "controllers", `home.${isJS ? "js" : "ts"}`),
      isJS ? funcControllerJS() : funcControllerTS()
    );
  } else {
    writeFile(
      path.join(projectPath, "routes", `home.${isJS ? "js" : "ts"}`),
      isJS ? classRouteJS() : classRouteTS()
    );
    writeFile(
      path.join(projectPath, "controllers", `home.${isJS ? "js" : "ts"}`),
      isJS ? classControllerJS() : classControllerTS()
    );
  }

  // Server file
  writeFile(
    path.join(projectPath, `server.${isJS ? "js" : "ts"}`),
    isJS
      ? serverTemplateJS(answers.routing, answers.mongodb)
      : serverTemplateTS(answers.routing, answers.mongodb)
  );

  // package.json
  writeFile(
    path.join(projectPath, "package.json"),
    JSON.stringify(getPackageJson(answers.language, answers.projectName), null, 2)
  );

  // Install dependencies
  await installDependencies(projectPath, answers);

  console.log(`\n✅ ${answers.projectName} is ready!`);
}

main().catch((err) => {
  console.error("❌ Uncaught error:", err);
  console.error("Raw JSON:", JSON.stringify(err, null, 2));
  process.exit(1);
});