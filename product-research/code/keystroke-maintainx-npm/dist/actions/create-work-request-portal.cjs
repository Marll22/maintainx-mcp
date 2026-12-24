require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/create-work-request-portal.ts
const MaintainxCreateWorkRequestPortalInput = zod.z.object({
	title: zod.z.string().describe("Title of the portal"),
	asset_id: zod.z.number().int().describe("ID of the asset related to the portal").optional(),
	email_only: zod.z.boolean().describe("Allow request creation with email only to contact the requester").optional(),
	location_id: zod.z.number().int().describe("ID of the location where the portal is located").optional(),
	welcome_text: zod.z.string().describe("Description text describing the portal").optional(),
	contact_information: zod.z.string().describe("Contact of the person creating the portal (email or phone number)").optional(),
	description_placeholder: zod.z.string().describe("Placeholder text for the description field").optional(),
	send_email_notification: zod.z.boolean().describe("Send email notifications to the portal requesters with status updates on their requests").optional()
}).describe("Request model for creating a work request portal.");
const MaintainxCreateWorkRequestPortalOutput = zod.z.object({ id: zod.z.number().int().describe("ID of the created work request portal").nullable() }).passthrough().describe("Response model for creating a work request portal.");
const maintainxCreateWorkRequestPortal = require_action.action("MAINTAINX_CREATE_WORK_REQUEST_PORTAL", {
	slug: "maintainx-create-work-request-portal",
	name: "Create Work Request Portal",
	description: "Creates a new work request portal in MaintainX. A work request portal allows users to submit work requests through a dedicated URL. The portal can be customized with a title, welcome text, and description placeholder. It can be associated with a specific location and asset, and can be configured to require email contact information.",
	input: MaintainxCreateWorkRequestPortalInput,
	output: MaintainxCreateWorkRequestPortalOutput
});
//#endregion
exports.maintainxCreateWorkRequestPortal = maintainxCreateWorkRequestPortal;

//# sourceMappingURL=create-work-request-portal.cjs.map