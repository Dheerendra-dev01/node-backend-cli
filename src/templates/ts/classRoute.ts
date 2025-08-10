export function classRouteTS() {
  return `import { Router } from "express";
import HomeController from "../controllers/HomeController";
const router = Router();

const controller = new HomeController();
router.get("/", controller.index.bind(controller));

export default router;
`;
}