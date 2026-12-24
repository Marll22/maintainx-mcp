require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/create-procedure-template.ts
const MaintainxCreateProcedureTemplateInput = zod.z.object({
	title: zod.z.string().describe("Title of the procedure template"),
	fields: zod.z.array(zod.z.object({
		type: zod.z.enum([
			"TEXT",
			"NUMBER",
			"AMOUNT",
			"UNSUPPORTED",
			"HEADING",
			"FILE",
			"SIGNATURE",
			"MULTIPLE_CHOICE",
			"INSPECTION_CHECK",
			"YES_NO_NA",
			"CHECKBOX",
			"CHECKLIST",
			"METER",
			"DATE",
			"CYCLE_COUNT"
		]).describe("Type of the procedure field (TEXT, NUMBER, AMOUNT, CHECKBOX, SIGNATURE, MULTIPLE_CHOICE, etc.)"),
		index: zod.z.number().describe("Order in which the field is displayed").optional(),
		label: zod.z.string().describe("Label for the procedure field/row"),
		choices: zod.z.array(zod.z.string()).describe("List of choices for MULTIPLE_CHOICE type fields").optional(),
		description: zod.z.string().describe("Description for the procedure field").optional()
	}).passthrough().describe("Model for a single procedure field/row.")).describe("Array of procedure fields/rows that define the steps in the procedure. Can be an empty list to create a template without pre-defined fields.").optional(),
	description: zod.z.string().describe("Description of the procedure template").optional()
}).describe("Request model for creating a procedure template.");
const MaintainxCreateProcedureTemplateOutput = zod.z.object({
	id: zod.z.number().int().describe("Global identifier of the created procedure template").nullable(),
	title: zod.z.string().describe("Title of the created procedure template").nullable().optional(),
	description: zod.z.string().describe("Description of the procedure template").nullable().optional()
}).passthrough().describe("Response model for creating a procedure template.");
const maintainxCreateProcedureTemplate = require_action.action("MAINTAINX_CREATE_PROCEDURE_TEMPLATE", {
	slug: "maintainx-create-procedure-template",
	name: "Create Procedure Template",
	description: "Tool to create a new procedure template in MaintainX with checklist items for work orders. Use when you need to create a standardized procedure that can be attached to work orders. The template can include various field types like text, checkboxes, signatures, and multiple choice options.",
	input: MaintainxCreateProcedureTemplateInput,
	output: MaintainxCreateProcedureTemplateOutput
});
//#endregion
exports.maintainxCreateProcedureTemplate = maintainxCreateProcedureTemplate;

//# sourceMappingURL=create-procedure-template.cjs.map