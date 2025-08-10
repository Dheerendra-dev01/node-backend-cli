export function funcControllerTS() {
  return `export default {
  getHome: (req: any, res: any) => {
    res.json({ message: "Hello from API (function controller)" });
  }
};
`;
}