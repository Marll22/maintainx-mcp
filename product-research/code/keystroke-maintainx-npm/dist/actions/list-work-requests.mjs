import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/list-work-requests.ts
const MaintainxListWorkRequestsInput = z.object({
	limit: z.number().int().describe("Max number of work requests returned (1-200)").optional(),
	cursor: z.string().describe("Last pagination reference for retrieving the next page of results").optional()
}).describe("Request model for listing work requests.");
const MaintainxListWorkRequests_AttachmentSchema = z.object({
	id: z.number().describe("ID of the attachment").nullable(),
	url: z.string().describe("URL of the attachment").nullable(),
	width: z.number().describe("Width of the attachment").nullable().optional(),
	height: z.number().describe("Height of the attachment").nullable().optional(),
	fileName: z.string().describe("File name of the attachment").nullable(),
	mimeType: z.string().describe("MIME type of the attachment").nullable(),
	createdAt: z.string().describe("Creation timestamp").nullable()
}).passthrough().describe("Attachment information.");
const MaintainxListWorkRequests_CreatorContactInfoSchema = z.object({
	type: z.string().describe("Type of contact information").nullable().optional(),
	value: z.string().describe("Value of the contact information").nullable().optional()
}).passthrough().describe("Creator contact information in the response.");
const MaintainxListWorkRequests_WorkRequestSchema = z.object({
	id: z.number().describe("Global ID of the work request").nullable(),
	title: z.string().describe("Title of the work request").nullable(),
	assetId: z.number().describe("ID of the asset associated with the work request").nullable().optional(),
	priority: z.string().describe("Priority level of the work request").nullable(),
	createdAt: z.string().describe("Date & time at which the work request was created").nullable().optional(),
	thumbnail: MaintainxListWorkRequests_AttachmentSchema.nullable().optional(),
	updatedAt: z.string().describe("Date & time at which the work request was last updated").nullable().optional(),
	locationId: z.number().describe("ID of the location associated with the work request").nullable().optional(),
	attachments: z.array(MaintainxListWorkRequests_AttachmentSchema).describe("List of attachments linked to the Work Request").nullable().optional(),
	description: z.string().describe("Description of the work request").nullable().optional(),
	extraFields: z.record(z.string(), z.unknown()).describe("Custom Fields on the entity").nullable().optional(),
	workOrderId: z.number().describe("Global ID of the work order attached to the work request. A work order is created once a work request is approved.").nullable().optional(),
	requestStatus: z.string().describe("Status of the work request (PENDING, REJECTED, APPROVED, DONE)").nullable(),
	approverTeamId: z.number().describe("ID of the team that is reponsible for approving the request").nullable().optional(),
	creatorContactInfo: MaintainxListWorkRequests_CreatorContactInfoSchema.nullable().optional(),
	sendEmailNotification: z.boolean().describe("Send email notifications flag").nullable().optional()
}).passthrough().describe("Work request details in the response.");
const maintainxListWorkRequests = action("MAINTAINX_LIST_WORK_REQUESTS", {
	slug: "maintainx-list-work-requests",
	name: "List Work Requests",
	description: "Tool to retrieve a list of work requests from MaintainX. Use when you need to view all work requests. Supports pagination for large result sets using cursor and limit parameters.",
	input: MaintainxListWorkRequestsInput,
	output: z.object({
		nextCursor: z.string().describe("Cursor for next page of results").nullable().optional(),
		nextPageUrl: z.string().describe("URL for next page of results").nullable().optional(),
		workRequests: z.array(MaintainxListWorkRequests_WorkRequestSchema).describe("List of work requests")
	}).passthrough().describe("Response model for listing work requests.")
});
//#endregion
export { maintainxListWorkRequests };

//# sourceMappingURL=list-work-requests.mjs.map