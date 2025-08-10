export function classControllerJS() {
  return `export default class HomeController {
  constructor() {}

  index(req, res) {
    res.json({ message: "Hello from API (class controller)" });
  }
}
`;
}