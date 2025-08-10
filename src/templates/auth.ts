export function authControllerJS(mongodb: boolean) {
  return `import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
${mongodb ? `import User from "../models/User.js";` : ''}
import { signToken } from "../utils/jwt.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    ${mongodb ? `const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "User exists" });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash });
    return res.json({ user, token: signToken({ id: user._id }) });` : `// Implement registration logic here`}
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    ${mongodb ? `const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Invalid credentials" });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: "Invalid credentials" });
    return res.json({ token: signToken({ id: user._id }) });` : `// Implement login logic here`}
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
`;
}

export function authControllerTS(mongodb: boolean) {
  return `import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
${mongodb ? `import User, { IUser } from "../models/User";` : ''}
import { Request, Response } from "express";
import { signToken } from "../utils/jwt";

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;
    ${mongodb ? `const existing = await User.findOne({ email });
    if (existing) { res.status(400).json({ error: "User exists" }); return; }
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash });
    res.json({ user, token: signToken({ id: user._id }) });` : `// Implement registration logic here`}
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    ${mongodb ? `const user = await User.findOne({ email });
    if (!user) { res.status(400).json({ error: "Invalid credentials" }); return; }
    const match = await bcrypt.compare(password, user.password);
    if (!match) { res.status(400).json({ error: "Invalid credentials" }); return; }
    res.json({ token: signToken({ id: user._id }) });` : `// Implement login logic here`}
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
`;
}