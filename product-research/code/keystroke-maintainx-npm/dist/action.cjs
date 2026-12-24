const require_app = require("./app.cjs");
const require_execute = require("./execute.cjs");
require("zod");
//#region src/action.ts
/** Bind one gateway tool to a typed app action; the call's output is parsed against `def.output`. */
function action(tool, def) {
	return require_app.maintainx.action({
		slug: def.slug,
		name: def.name,
		description: def.description,
		input: def.input,
		output: def.output,
		async run(input) {
			return def.output.parse(await require_execute.executeMaintainxTool(tool, input));
		}
	});
}
//#endregion
exports.action = action;

//# sourceMappingURL=action.cjs.map