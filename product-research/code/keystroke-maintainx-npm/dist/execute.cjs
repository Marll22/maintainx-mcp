let _keystrokehq_keystroke_client = require("@keystrokehq/keystroke/client");
//#region src/execute.ts
const APP_SLUG = "maintainx";
/** Pinned app version — updated on regeneration. */
const APP_VERSION = "20260615_00";
async function executeMaintainxTool(tool, args) {
	const { result } = await (0, _keystrokehq_keystroke_client.createKeystrokeClient)().tools.execute({
		app: APP_SLUG,
		tool,
		arguments: args,
		version: APP_VERSION
	});
	return result;
}
//#endregion
exports.executeMaintainxTool = executeMaintainxTool;

//# sourceMappingURL=execute.cjs.map