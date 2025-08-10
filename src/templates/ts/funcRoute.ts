export function funcRouteTS() {
  return `import { Router } from "express";
import homeController from "../controllers/home";
const router = Router();

router.get("/", homeController.getHome);

export default router;
`;
}