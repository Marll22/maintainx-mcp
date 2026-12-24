require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/create-work-request.ts
const MaintainxCreateWorkRequestInput = zod.z.object({
	title: zod.z.string().describe("Title of the work request"),
	asset_id: zod.z.number().int().describe("ID of the asset associated with the work request").optional(),
	priority: zod.z.enum([
		"NONE",
		"LOW",
		"MEDIUM",
		"HIGH"
	]).describe("Priority levels for work requests.").optional(),
	description: zod.z.string().describe("Description of the work request").optional(),
	location_id: zod.z.number().int().describe("ID of the location associated with the work request").optional()
}).describe("Request model for creating a work request.");
const MaintainxCreateWorkRequest_AttachmentSchema = zod.z.object({
	id: zod.z.number().describe("ID of the attachment").nullable(),
	url: zod.z.string().describe("URL of the attachment").nullable(),
	width: zod.z.number().describe("Width of the attachment").nullable().optional(),
	height: zod.z.number().describe("Height of the attachment").nullable().optional(),
	fileName: zod.z.string().describe("File name of the attachment").nullable(),
	mimeType: zod.z.string().describe("MIME type of the attachment").nullable(),
	createdAt: zod.z.string().describe("Creation timestamp").nullable()
}).passthrough().describe("Attachment information.");
const MaintainxCreateWorkRequest_CreatorContactInfoSchema = zod.z.object({
	type: zod.z.string().describe("Type of contact information").nullable().optional(),
	value: zod.z.string().describe("Value of the contact information").nullable().optional()
}).passthrough().describe("Creator contact information in the response.");
const MaintainxCreateWorkRequest_WorkRequestSchema = zod.z.object({
	id: zod.z.number().describe("Global ID of the work request").nullable(),
	title: zod.z.string().describe("Title of the work request").nullable().optional(),
	assetId: zod.z.number().describe("ID of the asset associated with the work request").nullable().optional(),
	priority: zod.z.string().describe("Priority level of the work request").nullable().optional(),
	createdAt: zod.z.string().describe("Date & time at which the work request was created").nullable().optional(),
	thumbnail: MaintainxCreateWorkRequest_AttachmentSchema.nullable().optional(),
	updatedAt: zod.z.string().describe("Date & time at which the work request was last updated").nullable().optional(),
	locationId: zod.z.number().describe("ID of the location associated with the work request").nullable().optional(),
	attachments: zod.z.array(MaintainxCreateWorkRequest_AttachmentSchema).describe("List of attachments linked to the Work Request").nullable().optional(),
	description: zod.z.string().describe("Description of the work request").nullable().optional(),
	extraFields: zod.z.record(zod.z.string(), zod.z.unknown()).describe("Custom Fields on the entity").nullable().optional(),
	workOrderId: zod.z.number().describe("Global ID of the work order attached to the work request. A work order is created once a work request is approved.").nullable().optional(),
	requestStatus: zod.z.string().describe("Status of the work request (PENDING, REJECTED, APPROVED, DONE)").nullable().optional(),
	approverTeamId: zod.z.number().describe("ID of the team that is reponsible for approving the request").nullable().optional(),
	creatorContactInfo: MaintainxCreateWorkRequest_CreatorContactInfoSchema.nullable().optional(),
	sendEmailNotification: zod.z.boolean().describe("Send email notifications flag").nullable().optional()
}).passthrough().describe("Work request details in the response.");
const MaintainxCreateWorkRequestOutput = zod.z.object({ workRequest: MaintainxCreateWorkRequest_WorkRequestSchema.nullable() }).passthrough().describe("Response model for creating a work request.");
const maintainxCreateWorkRequest = require_action.action("MAINTAINX_CREATE_WORK_REQUEST", {
	slug: "maintainx-create-work-request",
	name: "Create Work Request",
	description: "Tool to create a new work request in MaintainX. Use when you need to submit a request for work that can later be converted to a work order. Work requests are typically used to initiate maintenance or service requests that require approval before becoming work orders.",
	input: MaintainxCreateWorkRequestInput,
	output: MaintainxCreateWorkRequestOutput
});
//#endregion
exports.maintainxCreateWorkRequest = maintainxCreateWorkRequest;

//# sourceMappingURL=create-work-request.cjs.map