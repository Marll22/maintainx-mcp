require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/list-procedure-templates.ts
const MaintainxListProcedureTemplatesInput = zod.z.object({
	limit: zod.z.number().int().describe("Max number of procedure templates returned (1-200)").optional(),
	cursor: zod.z.string().describe("Last pagination reference").optional()
}).describe("Request model for listing procedure templates.");
const MaintainxListProcedureTemplates_ProcedureTemplateSchema = zod.z.object({
	id: zod.z.number().int().describe("Procedure template ID").nullable(),
	title: zod.z.string().describe("Procedure template title").nullable()
}).passthrough().describe("Model for a procedure template in list response.");
const MaintainxListProcedureTemplatesOutput = zod.z.object({
	nextCursor: zod.z.string().describe("Cursor for pagination").nullable().optional(),
	nextPageUrl: zod.z.string().describe("URL for next page").nullable().optional(),
	procedureTemplates: zod.z.array(MaintainxListProcedureTemplates_ProcedureTemplateSchema).describe("List of procedure templates")
}).passthrough().describe("Response model for listing procedure templates.");
const maintainxListProcedureTemplates = require_action.action("MAINTAINX_LIST_PROCEDURE_TEMPLATES", {
	slug: "maintainx-list-procedure-templates",
	name: "List Procedure Templates",
	description: "Tool to list procedure templates from MaintainX. Use when you need to retrieve available procedure templates that can be used in work orders.",
	input: MaintainxListProcedureTemplatesInput,
	output: MaintainxListProcedureTemplatesOutput
});
//#endregion
exports.maintainxListProcedureTemplates = maintainxListProcedureTemplates;

//# sourceMappingURL=list-procedure-templates.cjs.map