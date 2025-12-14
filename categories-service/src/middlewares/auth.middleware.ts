import { NextFunction, Request, Response } from "express";
import { pendingRequests, publishEvent } from "../kafka";

interface AuthValidationResult {
    valid: boolean;
    user?: {
        sub: string;
        role: string;
        email: string;
    };
}


export const jwtAuthMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) return res.status(401).json({ message: "Unauthorized" });

    console.log("token", token)
    const correlationId = crypto.randomUUID();

    await publishEvent("auth.validate.request", {
        token,
        correlationId
    });

    const result = await new Promise<AuthValidationResult>((resolve) => {
        pendingRequests.set(correlationId, resolve);

        const timeout = setTimeout(() => {
            pendingRequests.delete(correlationId);
            resolve({ valid: false });
        }, 3000);

        // overwrite resolver to clear timeout safely
        pendingRequests.set(correlationId, (value: AuthValidationResult) => {
            clearTimeout(timeout);
            pendingRequests.delete(correlationId);
            resolve(value);
        });
    });


    console.log("result", result)
    if (!result?.valid) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }

    (req as any).user = result.user;
    // (req as any).userId = decoded.sub;
    (req as any).role = result?.user?.role;
    (req as any).email = result?.user?.email;
    next();
}