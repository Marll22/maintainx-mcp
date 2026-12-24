import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/create-work-request.ts
const MaintainxCreateWorkRequestInput = z.object({
	title: z.string().describe("Title of the work request"),
	asset_id: z.number().int().describe("ID of the asset associated with the work request").optional(),
	priority: z.enum([
		"NONE",
		"LOW",
		"MEDIUM",
		"HIGH"
	]).describe("Priority levels for work requests.").optional(),
	description: z.string().describe("Description of the work request").optional(),
	location_id: z.number().int().describe("ID of the location associated with the work request").optional()
}).describe("Request model for creating a work request.");
const MaintainxCreateWorkRequest_AttachmentSchema = z.object({
	id: z.number().describe("ID of the attachment").nullable(),
	url: z.string().describe("URL of the attachment").nullable(),
	width: z.number().describe("Width of the attachment").nullable().optional(),
	height: z.number().describe("Height of the attachment").nullable().optional(),
	fileName: z.string().describe("File name of the attachment").nullable(),
	mimeType: z.string().describe("MIME type of the attachment").nullable(),
	createdAt: z.string().describe("Creation timestamp").nullable()
}).passthrough().describe("Attachment information.");
const MaintainxCreateWorkRequest_CreatorContactInfoSchema = z.object({
	type: z.string().describe("Type of contact information").nullable().optional(),
	value: z.string().describe("Value of the contact information").nullable().optional()
}).passthrough().describe("Creator contact information in the response.");
const MaintainxCreateWorkRequest_WorkRequestSchema = z.object({
	id: z.number().describe("Global ID of the work request").nullable(),
	title: z.string().describe("Title of the work request").nullable().optional(),
	assetId: z.number().describe("ID of the asset associated with the work request").nullable().optional(),
	priority: z.string().describe("Priority level of the work request").nullable().optional(),
	createdAt: z.string().describe("Date & time at which the work request was created").nullable().optional(),
	thumbnail: MaintainxCreateWorkRequest_AttachmentSchema.nullable().optional(),
	updatedAt: z.string().describe("Date & time at which the work request was last updated").nullable().optional(),
	locationId: z.number().describe("ID of the location associated with the work request").nullable().optional(),
	attachments: z.array(MaintainxCreateWorkRequest_AttachmentSchema).describe("List of attachments linked to the Work Request").nullable().optional(),
	description: z.string().describe("Description of the work request").nullable().optional(),
	extraFields: z.record(z.string(), z.unknown()).describe("Custom Fields on the entity").nullable().optional(),
	workOrderId: z.number().describe("Global ID of the work order attached to the work request. A work order is created once a work request is approved.").nullable().optional(),
	requestStatus: z.string().describe("Status of the work request (PENDING, REJECTED, APPROVED, DONE)").nullable().optional(),
	approverTeamId: z.number().describe("ID of the team that is reponsible for approving the request").nullable().optional(),
	creatorContactInfo: MaintainxCreateWorkRequest_CreatorContactInfoSchema.nullable().optional(),
	sendEmailNotification: z.boolean().describe("Send email notifications flag").nullable().optional()
}).passthrough().describe("Work request details in the response.");
const maintainxCreateWorkRequest = action("MAINTAINX_CREATE_WORK_REQUEST", {
	slug: "maintainx-create-work-request",
	name: "Create Work Request",
	description: "Tool to create a new work request in MaintainX. Use when you need to submit a request for work that can later be converted to a work order. Work requests are typically used to initiate maintenance or service requests that require approval before becoming work orders.",
	input: MaintainxCreateWorkRequestInput,
	output: z.object({ workRequest: MaintainxCreateWorkRequest_WorkRequestSchema.nullable() }).passthrough().describe("Response model for creating a work request.")
});
//#endregion
export { maintainxCreateWorkRequest };

//# sourceMappingURL=create-work-request.mjs.map