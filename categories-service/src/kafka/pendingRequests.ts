type PendingResolve = (value: any) => void;

export const pendingRequests = new Map<string, PendingResolve>();
