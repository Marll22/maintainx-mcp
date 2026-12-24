require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/list-work-request-portals.ts
const MaintainxListWorkRequestPortalsInput = zod.z.object({
	limit: zod.z.number().int().default(100).describe("Max number of Work Request Portals returned").optional(),
	cursor: zod.z.string().describe("Last pagination reference").optional()
}).describe("Request model for listing work request portals.");
const MaintainxListWorkRequestPortals_WorkRequestPortalSchema = zod.z.object({
	id: zod.z.number().int().describe("ID of the work request portal").nullable(),
	title: zod.z.string().describe("Title of the portal").nullable(),
	assetId: zod.z.number().int().describe("ID of the asset related to the portal").nullable().optional(),
	emailOnly: zod.z.boolean().describe("Whether email only is required to contact the requester").nullable(),
	portalUrl: zod.z.string().describe("URL of the portal").nullable(),
	locationId: zod.z.number().int().describe("ID of the location of the portal").nullable().optional(),
	welcomeText: zod.z.string().describe("Welcome text displayed on the portal").nullable().optional(),
	contactInformation: zod.z.string().describe("Contact information for the portal").nullable().optional(),
	sendEmailNotification: zod.z.boolean().describe("Whether email notifications are sent to portal requesters with status updates").nullable(),
	descriptionPlaceholder: zod.z.string().describe("Placeholder text for the description field").nullable().optional()
}).passthrough().describe("Model representing a work request portal.");
const MaintainxListWorkRequestPortalsOutput = zod.z.object({
	nextCursor: zod.z.string().describe("The cursor to retrieve the next page of Work Request Portals").nullable().optional(),
	nextPageUrl: zod.z.string().describe("Path with query parameters that can be used to retrieve the next page of Work Request Portals").nullable().optional(),
	workRequestPortals: zod.z.array(MaintainxListWorkRequestPortals_WorkRequestPortalSchema).describe("List of work request portals")
}).passthrough().describe("Response model for listing work request portals.");
const maintainxListWorkRequestPortals = require_action.action("MAINTAINX_LIST_WORK_REQUEST_PORTALS", {
	slug: "maintainx-list-work-request-portals",
	name: "List Work Request Portals",
	description: "Tool to list all work request portals in your MaintainX organization. Use when you need to retrieve available work request portals for managing external work requests.",
	input: MaintainxListWorkRequestPortalsInput,
	output: MaintainxListWorkRequestPortalsOutput
});
//#endregion
exports.maintainxListWorkRequestPortals = maintainxListWorkRequestPortals;

//# sourceMappingURL=list-work-request-portals.cjs.map