export function classControllerTS() {
  return `export default class HomeController {
  constructor() {}

  index(req: any, res: any) {
    res.json({ message: "Hello from API (class controller)" });
  }
}
`;
}