import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { MaintainxContext } from '../index';
import type { MaintainxRouteKey } from './types';
export declare function createMaintainxEndpoint<K extends MaintainxRouteKey, InputSchema extends z.ZodType, OutputSchema extends z.ZodType>(key: K, inputSchema: InputSchema, outputSchema: OutputSchema): CorsairEndpoint<MaintainxContext, z.input<InputSchema>, z.output<OutputSchema>>;
//# sourceMappingURL=runtime.d.ts.map