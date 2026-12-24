require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/get-location.ts
const MaintainxGetLocationInput = zod.z.object({ id: zod.z.number().int().describe("ID of the location to retrieve") }).describe("Request model for getting a location.");
const MaintainxGetLocation_ThumbnailSchema = zod.z.object({
	id: zod.z.number().int().describe("Thumbnail ID").nullable(),
	url: zod.z.string().describe("URL of the thumbnail").nullable(),
	width: zod.z.number().int().describe("Width of the thumbnail").nullable().optional(),
	height: zod.z.number().int().describe("Height of the thumbnail").nullable().optional(),
	fileName: zod.z.string().describe("File name of the thumbnail").nullable(),
	mimeType: zod.z.string().describe("MIME type of the thumbnail").nullable(),
	createdAt: zod.z.string().describe("Creation timestamp").nullable()
}).passthrough().describe("Thumbnail model.");
const MaintainxGetLocation_AttachmentSchema = zod.z.object({
	id: zod.z.number().int().describe("Attachment ID").nullable(),
	url: zod.z.string().describe("URL of the attachment").nullable(),
	width: zod.z.number().int().describe("Width of the attachment").nullable().optional(),
	height: zod.z.number().int().describe("Height of the attachment").nullable().optional(),
	fileName: zod.z.string().describe("File name of the attachment").nullable(),
	mimeType: zod.z.string().describe("MIME type of the attachment").nullable(),
	createdAt: zod.z.string().describe("Creation timestamp").nullable()
}).passthrough().describe("Attachment model.");
const MaintainxGetLocation_LocationSchema = zod.z.object({
	id: zod.z.number().int().describe("Global ID of the location").nullable(),
	name: zod.z.string().describe("Name of the location").nullable(),
	address: zod.z.string().describe("Postal address of the location").nullable().optional(),
	barcode: zod.z.string().describe("String encoded barcode").nullable().optional(),
	teamIds: zod.z.array(zod.z.number().int()).describe("Team IDs").nullable().optional(),
	parentId: zod.z.number().int().describe("ID of the parent location").nullable().optional(),
	createdAt: zod.z.string().describe("Date & time at which the location was created").nullable().optional(),
	deletedAt: zod.z.string().describe("Date at which the location was deleted").nullable().optional(),
	thumbnail: MaintainxGetLocation_ThumbnailSchema.nullable().optional(),
	updatedAt: zod.z.string().describe("Date & time at which the location was last updated. This doesn't include comments").nullable().optional(),
	vendorIds: zod.z.array(zod.z.number().int()).describe("Vendor IDs").nullable().optional(),
	attachments: zod.z.array(MaintainxGetLocation_AttachmentSchema).describe("List of attachments linked to the location").nullable().optional(),
	childrenIds: zod.z.array(zod.z.number().int()).describe("IDs of the location's children").nullable().optional(),
	description: zod.z.string().describe("Location description").nullable().optional(),
	extraFields: zod.z.record(zod.z.string(), zod.z.unknown()).describe("Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters.").nullable().optional()
}).passthrough().describe("Location model.");
const MaintainxGetLocationOutput = zod.z.object({ location: MaintainxGetLocation_LocationSchema.nullable() }).passthrough().describe("Response model for getting a location.");
const maintainxGetLocation = require_action.action("MAINTAINX_GET_LOCATION", {
	slug: "maintainx-get-location",
	name: "Get Location",
	description: "Tool to retrieve detailed information about a specific location by its ID. Use when you need to get comprehensive details including address, attachments, child locations, and custom fields for a location.",
	input: MaintainxGetLocationInput,
	output: MaintainxGetLocationOutput
});
//#endregion
exports.maintainxGetLocation = maintainxGetLocation;

//# sourceMappingURL=get-location.cjs.map