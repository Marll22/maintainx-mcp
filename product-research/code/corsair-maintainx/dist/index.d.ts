import type { AuthTypes, BindEndpoints, CorsairErrorHandler, CorsairPlugin, CorsairPluginContext, KeyBuilderContext, PickAuth, PluginPermissionsConfig } from 'corsair/core';
import { maintainxEndpoints } from './endpoints';
import { MaintainxSchema } from './schema';
export type MaintainxPluginOptions = {
    authType?: PickAuth<'api_key'>;
    key?: string;
    hooks?: InternalMaintainxPlugin['hooks'];
    errorHandlers?: CorsairErrorHandler;
    permissions?: PluginPermissionsConfig<typeof maintainxEndpoints>;
};
export type MaintainxContext = CorsairPluginContext<typeof MaintainxSchema, MaintainxPluginOptions>;
export type MaintainxKeyBuilderContext = KeyBuilderContext<MaintainxPluginOptions>;
export type MaintainxEndpoints = typeof maintainxEndpoints;
export type MaintainxBoundEndpoints = BindEndpoints<typeof maintainxEndpoints>;
declare const defaultAuthType: AuthTypes;
export declare const maintainxAuthConfig: {
    readonly api_key: {};
};
export type BaseMaintainxPlugin<T extends MaintainxPluginOptions> = CorsairPlugin<'maintainx', typeof MaintainxSchema, typeof maintainxEndpoints, Record<string, never>, T, typeof defaultAuthType>;
export type InternalMaintainxPlugin = BaseMaintainxPlugin<MaintainxPluginOptions>;
export type ExternalMaintainxPlugin<T extends MaintainxPluginOptions> = BaseMaintainxPlugin<T>;
export declare function maintainx<const T extends MaintainxPluginOptions>(incomingOptions?: MaintainxPluginOptions & T): ExternalMaintainxPlugin<T>;
export { MaintainxOperations, maintainxEndpoints } from './endpoints';
export type { MaintainxEndpointInputs, MaintainxEndpointOutputs, MaintainxRouteKey, } from './endpoints/types';
//# sourceMappingURL=index.d.ts.map