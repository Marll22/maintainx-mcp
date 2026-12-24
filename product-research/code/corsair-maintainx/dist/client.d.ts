import type { RateLimitConfig } from 'corsair/http';
export declare const MAINTAINX_API_BASE = "https://api.getmaintainx.com/v1";
export declare const MAINTAINX_API_ROOT = "https://api.getmaintainx.com";
export type MaintainxQueryValue = string | number | boolean | Array<string | number | boolean> | undefined;
export type MaintainxRequestOptions = {
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    authRequired?: boolean;
    baseUrl?: string;
    path?: Record<string, string | number>;
    query?: Record<string, MaintainxQueryValue>;
    headers?: Record<string, string>;
    body?: unknown;
    mediaType?: string;
};
export declare const MAINTAINX_RATE_LIMIT_CONFIG: RateLimitConfig;
export declare function makeMaintainxRequest(endpoint: string, apiKey: string | undefined, options: MaintainxRequestOptions): Promise<unknown>;
//# sourceMappingURL=client.d.ts.map