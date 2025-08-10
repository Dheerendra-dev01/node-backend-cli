export function funcControllerJS() {
  return `export default {
  getHome: (req, res) => {
    res.json({ message: "Hello from API (function controller)" });
  }
};
`;
}