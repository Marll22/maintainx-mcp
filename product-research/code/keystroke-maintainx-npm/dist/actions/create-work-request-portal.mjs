import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
const maintainxCreateWorkRequestPortal = action("MAINTAINX_CREATE_WORK_REQUEST_PORTAL", {
	slug: "maintainx-create-work-request-portal",
	name: "Create Work Request Portal",
	description: "Creates a new work request portal in MaintainX. A work request portal allows users to submit work requests through a dedicated URL. The portal can be customized with a title, welcome text, and description placeholder. It can be associated with a specific location and asset, and can be configured to require email contact information.",
	input: z.object({
		title: z.string().describe("Title of the portal"),
		asset_id: z.number().int().describe("ID of the asset related to the portal").optional(),
		email_only: z.boolean().describe("Allow request creation with email only to contact the requester").optional(),
		location_id: z.number().int().describe("ID of the location where the portal is located").optional(),
		welcome_text: z.string().describe("Description text describing the portal").optional(),
		contact_information: z.string().describe("Contact of the person creating the portal (email or phone number)").optional(),
		description_placeholder: z.string().describe("Placeholder text for the description field").optional(),
		send_email_notification: z.boolean().describe("Send email notifications to the portal requesters with status updates on their requests").optional()
	}).describe("Request model for creating a work request portal."),
	output: z.object({ id: z.number().int().describe("ID of the created work request portal").nullable() }).passthrough().describe("Response model for creating a work request portal.")
});
//#endregion
export { maintainxCreateWorkRequestPortal };

//# sourceMappingURL=create-work-request-portal.mjs.map