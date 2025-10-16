import { Request, Response, NextFunction } from "express";

export function verifyWebhookToken(req: Request, res: Response, next: NextFunction) {
  const headerToken = req.headers["x-webhook-token"];
  const expectedToken = process.env.WEBHOOK_TOKEN;

  if (!expectedToken) {
    console.error("TOKEN not set in environment");
    return res.status(500).json({ error: "Server misconfiguration" });
  }

  if (headerToken !== expectedToken) {
    return res.status(401).json({ error: "Invalid webhook token" });
  }

  next();
}
