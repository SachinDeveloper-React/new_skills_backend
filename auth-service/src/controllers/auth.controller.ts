import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
const authService = new AuthService();

export class AuthController {
  async register(req: Request, res: Response) {
    try {
      const user = await authService.register(req.body);
      res.status(201).json({
        message: "User registered",
        data: { id: user._id, email: user.email, name: user.name },
      });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const tokens = await authService.login(email, password);
      res.json(tokens);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }

  async refresh(req: Request, res: Response) {
    try {
      const { refreshToken } = req.body;
      const tokens = await authService.refreshToken(refreshToken);
      res.json(tokens);
    } catch (err: any) {
      res.status(401).json({ error: err.message });
    }
  }

  async logout(req: Request, res: Response) {
    try {
      const { refreshToken } = req.body;
      await authService.logout(refreshToken);
      res.json({ message: "Logged out" });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }

  async me(req: Request, res: Response) {
    try {
      const userId = (req as any).userId;
      const u = await authService.me(userId);
      res.json({ data: u });
    } catch (err: any) {
      res.status(401).json({ error: err.message });
    }
  }
}
