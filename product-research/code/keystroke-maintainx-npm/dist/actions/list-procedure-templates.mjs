import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/list-procedure-templates.ts
const MaintainxListProcedureTemplatesInput = z.object({
	limit: z.number().int().describe("Max number of procedure templates returned (1-200)").optional(),
	cursor: z.string().describe("Last pagination reference").optional()
}).describe("Request model for listing procedure templates.");
const MaintainxListProcedureTemplates_ProcedureTemplateSchema = z.object({
	id: z.number().int().describe("Procedure template ID").nullable(),
	title: z.string().describe("Procedure template title").nullable()
}).passthrough().describe("Model for a procedure template in list response.");
const maintainxListProcedureTemplates = action("MAINTAINX_LIST_PROCEDURE_TEMPLATES", {
	slug: "maintainx-list-procedure-templates",
	name: "List Procedure Templates",
	description: "Tool to list procedure templates from MaintainX. Use when you need to retrieve available procedure templates that can be used in work orders.",
	input: MaintainxListProcedureTemplatesInput,
	output: z.object({
		nextCursor: z.string().describe("Cursor for pagination").nullable().optional(),
		nextPageUrl: z.string().describe("URL for next page").nullable().optional(),
		procedureTemplates: z.array(MaintainxListProcedureTemplates_ProcedureTemplateSchema).describe("List of procedure templates")
	}).passthrough().describe("Response model for listing procedure templates.")
});
//#endregion
export { maintainxListProcedureTemplates };

//# sourceMappingURL=list-procedure-templates.mjs.map