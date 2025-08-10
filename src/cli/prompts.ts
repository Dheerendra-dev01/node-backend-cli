import inquirer from "inquirer";

export async function getUserInputs() {
  if (!process.stdin.isTTY) {
    console.warn("⚠ No TTY detected — using default answers");
    return {
      projectName: "my-backend",
      language: "JavaScript",
      routing: "Function-based",
      mongodb: true,
      auth: true
    };
  }

  return inquirer.prompt([
    { name: "projectName", message: "Project name:", default: "my-backend" },
    { type: "list", name: "language", message: "Language:", choices: ["JavaScript", "TypeScript"] },
    { type: "list", name: "routing", message: "Routing style:", choices: ["Function-based", "Class-based"] },
    { type: "confirm", name: "mongodb", message: "Include MongoDB (Mongoose) setup?", default: true },
    { type: "confirm", name: "auth", message: "Include JWT Auth (register/login) boilerplate?", default: true }
  ]);
}
