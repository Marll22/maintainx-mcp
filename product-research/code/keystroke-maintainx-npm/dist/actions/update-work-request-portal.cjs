require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/update-work-request-portal.ts
const MaintainxUpdateWorkRequestPortalInput = zod.z.object({
	id: zod.z.number().int().describe("ID of the work request portal to update"),
	title: zod.z.string().describe("Title of the portal").optional(),
	asset_id: zod.z.number().int().describe("ID of the asset related to the portal").optional(),
	email_only: zod.z.boolean().describe("Allow request creation with email only to contact the requester").optional(),
	location_id: zod.z.number().int().describe("ID of the location where the portal is located").optional(),
	skip_webhook: zod.z.boolean().describe("Set to true to skip all webhooks upon successful operation on the endpoint").optional(),
	welcome_text: zod.z.string().describe("Description text describing the portal").optional(),
	contact_information: zod.z.string().describe("Contact of the person creating the portal (email or phone number)").optional(),
	description_placeholder: zod.z.string().describe("Placeholder text for the description field").optional(),
	send_email_notification: zod.z.boolean().describe("Send email notifications to the portal requesters with status updates on their requests").optional()
}).describe("Request model for updating a work request portal.");
const MaintainxUpdateWorkRequestPortal_WorkRequestPortalSchema = zod.z.object({
	id: zod.z.number().int().describe("Global ID of the portal").nullable(),
	title: zod.z.string().describe("Title of the portal").nullable(),
	assetId: zod.z.number().int().describe("ID of the asset related to the portal").nullable().optional(),
	emailOnly: zod.z.boolean().describe("Allow request creation with email only to contact the requester").nullable().optional(),
	portalUrl: zod.z.string().describe("Url to access the portal").nullable(),
	locationId: zod.z.number().int().describe("ID of the location where the portal is located").nullable().optional(),
	welcomeText: zod.z.string().describe("Description text describing the portal").nullable().optional(),
	contactInformation: zod.z.string().describe("Contact of the person creating the portal (email or phone number)").nullable().optional(),
	sendEmailNotification: zod.z.boolean().describe("Send email notifications to the portal requesters with status updates on their requests").nullable().optional(),
	descriptionPlaceholder: zod.z.string().describe("Placeholder text for the description field").nullable().optional()
}).passthrough().describe("Work request portal details.");
const MaintainxUpdateWorkRequestPortalOutput = zod.z.object({ workRequestPortal: MaintainxUpdateWorkRequestPortal_WorkRequestPortalSchema.nullable() }).passthrough().describe("Response model for updating a work request portal.");
const maintainxUpdateWorkRequestPortal = require_action.action("MAINTAINX_UPDATE_WORK_REQUEST_PORTAL", {
	slug: "maintainx-update-work-request-portal",
	name: "Update Work Request Portal",
	description: "Updates an existing work request portal in MaintainX. Tool to update work request portal information such as title, welcome text, contact information, and notification settings. Use when modifying an existing portal's configuration.",
	input: MaintainxUpdateWorkRequestPortalInput,
	output: MaintainxUpdateWorkRequestPortalOutput
});
//#endregion
exports.maintainxUpdateWorkRequestPortal = maintainxUpdateWorkRequestPortal;

//# sourceMappingURL=update-work-request-portal.cjs.map