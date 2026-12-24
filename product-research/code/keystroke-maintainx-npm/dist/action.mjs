import { maintainx } from "./app.mjs";
import { executeMaintainxTool } from "./execute.mjs";
import "zod";
//#region src/action.ts
/** Bind one gateway tool to a typed app action; the call's output is parsed against `def.output`. */
function action(tool, def) {
	return maintainx.action({
		slug: def.slug,
		name: def.name,
		description: def.description,
		input: def.input,
		output: def.output,
		async run(input) {
			return def.output.parse(await executeMaintainxTool(tool, input));
		}
	});
}
//#endregion
export { action };

//# sourceMappingURL=action.mjs.map