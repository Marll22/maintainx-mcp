import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/get-location.ts
const MaintainxGetLocationInput = z.object({ id: z.number().int().describe("ID of the location to retrieve") }).describe("Request model for getting a location.");
const MaintainxGetLocation_ThumbnailSchema = z.object({
	id: z.number().int().describe("Thumbnail ID").nullable(),
	url: z.string().describe("URL of the thumbnail").nullable(),
	width: z.number().int().describe("Width of the thumbnail").nullable().optional(),
	height: z.number().int().describe("Height of the thumbnail").nullable().optional(),
	fileName: z.string().describe("File name of the thumbnail").nullable(),
	mimeType: z.string().describe("MIME type of the thumbnail").nullable(),
	createdAt: z.string().describe("Creation timestamp").nullable()
}).passthrough().describe("Thumbnail model.");
const MaintainxGetLocation_AttachmentSchema = z.object({
	id: z.number().int().describe("Attachment ID").nullable(),
	url: z.string().describe("URL of the attachment").nullable(),
	width: z.number().int().describe("Width of the attachment").nullable().optional(),
	height: z.number().int().describe("Height of the attachment").nullable().optional(),
	fileName: z.string().describe("File name of the attachment").nullable(),
	mimeType: z.string().describe("MIME type of the attachment").nullable(),
	createdAt: z.string().describe("Creation timestamp").nullable()
}).passthrough().describe("Attachment model.");
const MaintainxGetLocation_LocationSchema = z.object({
	id: z.number().int().describe("Global ID of the location").nullable(),
	name: z.string().describe("Name of the location").nullable(),
	address: z.string().describe("Postal address of the location").nullable().optional(),
	barcode: z.string().describe("String encoded barcode").nullable().optional(),
	teamIds: z.array(z.number().int()).describe("Team IDs").nullable().optional(),
	parentId: z.number().int().describe("ID of the parent location").nullable().optional(),
	createdAt: z.string().describe("Date & time at which the location was created").nullable().optional(),
	deletedAt: z.string().describe("Date at which the location was deleted").nullable().optional(),
	thumbnail: MaintainxGetLocation_ThumbnailSchema.nullable().optional(),
	updatedAt: z.string().describe("Date & time at which the location was last updated. This doesn't include comments").nullable().optional(),
	vendorIds: z.array(z.number().int()).describe("Vendor IDs").nullable().optional(),
	attachments: z.array(MaintainxGetLocation_AttachmentSchema).describe("List of attachments linked to the location").nullable().optional(),
	childrenIds: z.array(z.number().int()).describe("IDs of the location's children").nullable().optional(),
	description: z.string().describe("Location description").nullable().optional(),
	extraFields: z.record(z.string(), z.unknown()).describe("Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters.").nullable().optional()
}).passthrough().describe("Location model.");
const maintainxGetLocation = action("MAINTAINX_GET_LOCATION", {
	slug: "maintainx-get-location",
	name: "Get Location",
	description: "Tool to retrieve detailed information about a specific location by its ID. Use when you need to get comprehensive details including address, attachments, child locations, and custom fields for a location.",
	input: MaintainxGetLocationInput,
	output: z.object({ location: MaintainxGetLocation_LocationSchema.nullable() }).passthrough().describe("Response model for getting a location.")
});
//#endregion
export { maintainxGetLocation };

//# sourceMappingURL=get-location.mjs.map