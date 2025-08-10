export function classRouteJS() {
  return `import express from "express";
import HomeController from "../controllers/HomeController.js";
const router = express.Router();

const controller = new HomeController();
router.get("/", controller.index.bind(controller));

export default router;
`;
}