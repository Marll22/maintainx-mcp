import { createKeystrokeClient } from "@keystrokehq/keystroke/client";
//#region src/execute.ts
const APP_SLUG = "maintainx";
/** Pinned app version — updated on regeneration. */
const APP_VERSION = "20260615_00";
async function executeMaintainxTool(tool, args) {
	const { result } = await createKeystrokeClient().tools.execute({
		app: APP_SLUG,
		tool,
		arguments: args,
		version: APP_VERSION
	});
	return result;
}
//#endregion
export { executeMaintainxTool };

//# sourceMappingURL=execute.mjs.map