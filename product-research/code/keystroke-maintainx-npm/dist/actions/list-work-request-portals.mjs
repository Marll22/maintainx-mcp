import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/list-work-request-portals.ts
const MaintainxListWorkRequestPortalsInput = z.object({
	limit: z.number().int().default(100).describe("Max number of Work Request Portals returned").optional(),
	cursor: z.string().describe("Last pagination reference").optional()
}).describe("Request model for listing work request portals.");
const MaintainxListWorkRequestPortals_WorkRequestPortalSchema = z.object({
	id: z.number().int().describe("ID of the work request portal").nullable(),
	title: z.string().describe("Title of the portal").nullable(),
	assetId: z.number().int().describe("ID of the asset related to the portal").nullable().optional(),
	emailOnly: z.boolean().describe("Whether email only is required to contact the requester").nullable(),
	portalUrl: z.string().describe("URL of the portal").nullable(),
	locationId: z.number().int().describe("ID of the location of the portal").nullable().optional(),
	welcomeText: z.string().describe("Welcome text displayed on the portal").nullable().optional(),
	contactInformation: z.string().describe("Contact information for the portal").nullable().optional(),
	sendEmailNotification: z.boolean().describe("Whether email notifications are sent to portal requesters with status updates").nullable(),
	descriptionPlaceholder: z.string().describe("Placeholder text for the description field").nullable().optional()
}).passthrough().describe("Model representing a work request portal.");
const maintainxListWorkRequestPortals = action("MAINTAINX_LIST_WORK_REQUEST_PORTALS", {
	slug: "maintainx-list-work-request-portals",
	name: "List Work Request Portals",
	description: "Tool to list all work request portals in your MaintainX organization. Use when you need to retrieve available work request portals for managing external work requests.",
	input: MaintainxListWorkRequestPortalsInput,
	output: z.object({
		nextCursor: z.string().describe("The cursor to retrieve the next page of Work Request Portals").nullable().optional(),
		nextPageUrl: z.string().describe("Path with query parameters that can be used to retrieve the next page of Work Request Portals").nullable().optional(),
		workRequestPortals: z.array(MaintainxListWorkRequestPortals_WorkRequestPortalSchema).describe("List of work request portals")
	}).passthrough().describe("Response model for listing work request portals.")
});
//#endregion
export { maintainxListWorkRequestPortals };

//# sourceMappingURL=list-work-request-portals.mjs.map