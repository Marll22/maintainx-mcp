require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/list-work-requests.ts
const MaintainxListWorkRequestsInput = zod.z.object({
	limit: zod.z.number().int().describe("Max number of work requests returned (1-200)").optional(),
	cursor: zod.z.string().describe("Last pagination reference for retrieving the next page of results").optional()
}).describe("Request model for listing work requests.");
const MaintainxListWorkRequests_AttachmentSchema = zod.z.object({
	id: zod.z.number().describe("ID of the attachment").nullable(),
	url: zod.z.string().describe("URL of the attachment").nullable(),
	width: zod.z.number().describe("Width of the attachment").nullable().optional(),
	height: zod.z.number().describe("Height of the attachment").nullable().optional(),
	fileName: zod.z.string().describe("File name of the attachment").nullable(),
	mimeType: zod.z.string().describe("MIME type of the attachment").nullable(),
	createdAt: zod.z.string().describe("Creation timestamp").nullable()
}).passthrough().describe("Attachment information.");
const MaintainxListWorkRequests_CreatorContactInfoSchema = zod.z.object({
	type: zod.z.string().describe("Type of contact information").nullable().optional(),
	value: zod.z.string().describe("Value of the contact information").nullable().optional()
}).passthrough().describe("Creator contact information in the response.");
const MaintainxListWorkRequests_WorkRequestSchema = zod.z.object({
	id: zod.z.number().describe("Global ID of the work request").nullable(),
	title: zod.z.string().describe("Title of the work request").nullable(),
	assetId: zod.z.number().describe("ID of the asset associated with the work request").nullable().optional(),
	priority: zod.z.string().describe("Priority level of the work request").nullable(),
	createdAt: zod.z.string().describe("Date & time at which the work request was created").nullable().optional(),
	thumbnail: MaintainxListWorkRequests_AttachmentSchema.nullable().optional(),
	updatedAt: zod.z.string().describe("Date & time at which the work request was last updated").nullable().optional(),
	locationId: zod.z.number().describe("ID of the location associated with the work request").nullable().optional(),
	attachments: zod.z.array(MaintainxListWorkRequests_AttachmentSchema).describe("List of attachments linked to the Work Request").nullable().optional(),
	description: zod.z.string().describe("Description of the work request").nullable().optional(),
	extraFields: zod.z.record(zod.z.string(), zod.z.unknown()).describe("Custom Fields on the entity").nullable().optional(),
	workOrderId: zod.z.number().describe("Global ID of the work order attached to the work request. A work order is created once a work request is approved.").nullable().optional(),
	requestStatus: zod.z.string().describe("Status of the work request (PENDING, REJECTED, APPROVED, DONE)").nullable(),
	approverTeamId: zod.z.number().describe("ID of the team that is reponsible for approving the request").nullable().optional(),
	creatorContactInfo: MaintainxListWorkRequests_CreatorContactInfoSchema.nullable().optional(),
	sendEmailNotification: zod.z.boolean().describe("Send email notifications flag").nullable().optional()
}).passthrough().describe("Work request details in the response.");
const MaintainxListWorkRequestsOutput = zod.z.object({
	nextCursor: zod.z.string().describe("Cursor for next page of results").nullable().optional(),
	nextPageUrl: zod.z.string().describe("URL for next page of results").nullable().optional(),
	workRequests: zod.z.array(MaintainxListWorkRequests_WorkRequestSchema).describe("List of work requests")
}).passthrough().describe("Response model for listing work requests.");
const maintainxListWorkRequests = require_action.action("MAINTAINX_LIST_WORK_REQUESTS", {
	slug: "maintainx-list-work-requests",
	name: "List Work Requests",
	description: "Tool to retrieve a list of work requests from MaintainX. Use when you need to view all work requests. Supports pagination for large result sets using cursor and limit parameters.",
	input: MaintainxListWorkRequestsInput,
	output: MaintainxListWorkRequestsOutput
});
//#endregion
exports.maintainxListWorkRequests = maintainxListWorkRequests;

//# sourceMappingURL=list-work-requests.cjs.map