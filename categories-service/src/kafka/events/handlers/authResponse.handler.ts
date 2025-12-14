import { logger } from "../../../utils/logger";
import { pendingRequests } from "../../pendingRequests";


export const handleAuthValidateResponse = (payload: any) => {
    const { correlationId, valid, user } = payload;

    if (!correlationId) {
        logger.warn("Missing correlationId in auth response");
        return;
    }

    const resolver = pendingRequests.get(correlationId);

    if (!resolver) {
        logger.warn(`No pending request found for ${correlationId}`);
        return;
    }

    resolver({ valid, user });
    pendingRequests.delete(correlationId);
};
