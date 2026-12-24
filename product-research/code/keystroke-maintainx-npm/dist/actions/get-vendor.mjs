import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/get-vendor.ts
const MaintainxGetVendorInput = z.object({ id: z.number().int().describe("ID of the vendor to retrieve") }).describe("Request model for getting a vendor.");
const MaintainxGetVendor_ThumbnailSchema = z.object({
	id: z.number().int().describe("Thumbnail ID").nullable(),
	url: z.string().describe("URL of the thumbnail").nullable(),
	width: z.number().describe("Width of the thumbnail").nullable().optional(),
	height: z.number().describe("Height of the thumbnail").nullable().optional(),
	fileName: z.string().describe("File name of the thumbnail").nullable(),
	mimeType: z.string().describe("MIME type of the thumbnail").nullable(),
	createdAt: z.string().describe("Creation timestamp").nullable()
}).passthrough().describe("Thumbnail model.");
const MaintainxGetVendor_AttachmentSchema = z.object({
	id: z.number().int().describe("Attachment ID").nullable(),
	url: z.string().describe("URL of the attachment").nullable(),
	width: z.number().int().describe("Width of the attachment").nullable().optional(),
	height: z.number().int().describe("Height of the attachment").nullable().optional(),
	fileName: z.string().describe("File name of the attachment").nullable(),
	mimeType: z.string().describe("MIME type of the attachment").nullable(),
	createdAt: z.string().describe("Creation timestamp").nullable()
}).passthrough().describe("Attachment model.");
const MaintainxGetVendor_VendorSchema = z.object({
	id: z.number().int().describe("Global ID of the vendor").nullable(),
	name: z.string().describe("Name of the vendor").nullable(),
	emails: z.array(z.string()).describe("List of email addresses").nullable().optional(),
	deletedAt: z.string().describe("Date that the vendor was deleted").nullable().optional(),
	thumbnail: MaintainxGetVendor_ThumbnailSchema.nullable().optional(),
	contactIds: z.array(z.number().int()).describe("List of contact IDs").nullable().optional(),
	attachments: z.array(MaintainxGetVendor_AttachmentSchema).describe("List of attachments linked to the vendor").nullable().optional(),
	description: z.string().describe("Vendor description").nullable().optional(),
	extraFields: z.record(z.string(), z.unknown()).describe("Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: \"Qualifications\")").nullable().optional(),
	phoneNumbers: z.array(z.string()).describe("List of phone numbers").nullable().optional()
}).passthrough().describe("Vendor model.");
const maintainxGetVendor = action("MAINTAINX_GET_VENDOR", {
	slug: "maintainx-get-vendor",
	name: "Get Vendor",
	description: "Tool to retrieve detailed information about a specific vendor by its ID. Use when you need to get comprehensive details about a vendor including contact information, attachments, and custom fields.",
	input: MaintainxGetVendorInput,
	output: z.object({ vendor: MaintainxGetVendor_VendorSchema.nullable() }).passthrough().describe("Response model for getting a vendor.")
});
//#endregion
export { maintainxGetVendor };

//# sourceMappingURL=get-vendor.mjs.map