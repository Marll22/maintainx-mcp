export declare const errorHandlers: {
    RATE_LIMIT_ERROR: {
        match: (error: Error) => boolean;
        handler: (error: Error) => Promise<{
            maxRetries: number;
            headersRetryAfterMs?: undefined;
        } | {
            maxRetries: number;
            headersRetryAfterMs: number;
        }>;
    };
    AUTH_ERROR: {
        match: (error: Error) => boolean;
        handler: () => Promise<{
            maxRetries: number;
        }>;
    };
    PERMISSION_ERROR: {
        match: (error: Error) => boolean;
        handler: () => Promise<{
            maxRetries: number;
        }>;
    };
    NOT_FOUND_ERROR: {
        match: (error: Error) => boolean;
        handler: () => Promise<{
            maxRetries: number;
        }>;
    };
    VALIDATION_ERROR: {
        match: (error: Error) => boolean;
        handler: () => Promise<{
            maxRetries: number;
        }>;
    };
    SERVER_ERROR: {
        match: (error: Error) => boolean;
        handler: () => Promise<{
            maxRetries: number;
        }>;
    };
    DEFAULT: {
        match: () => true;
        handler: () => Promise<{
            maxRetries: number;
        }>;
    };
};
//# sourceMappingURL=error-handlers.d.ts.map