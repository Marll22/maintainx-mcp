require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/get-vendor.ts
const MaintainxGetVendorInput = zod.z.object({ id: zod.z.number().int().describe("ID of the vendor to retrieve") }).describe("Request model for getting a vendor.");
const MaintainxGetVendor_ThumbnailSchema = zod.z.object({
	id: zod.z.number().int().describe("Thumbnail ID").nullable(),
	url: zod.z.string().describe("URL of the thumbnail").nullable(),
	width: zod.z.number().describe("Width of the thumbnail").nullable().optional(),
	height: zod.z.number().describe("Height of the thumbnail").nullable().optional(),
	fileName: zod.z.string().describe("File name of the thumbnail").nullable(),
	mimeType: zod.z.string().describe("MIME type of the thumbnail").nullable(),
	createdAt: zod.z.string().describe("Creation timestamp").nullable()
}).passthrough().describe("Thumbnail model.");
const MaintainxGetVendor_AttachmentSchema = zod.z.object({
	id: zod.z.number().int().describe("Attachment ID").nullable(),
	url: zod.z.string().describe("URL of the attachment").nullable(),
	width: zod.z.number().int().describe("Width of the attachment").nullable().optional(),
	height: zod.z.number().int().describe("Height of the attachment").nullable().optional(),
	fileName: zod.z.string().describe("File name of the attachment").nullable(),
	mimeType: zod.z.string().describe("MIME type of the attachment").nullable(),
	createdAt: zod.z.string().describe("Creation timestamp").nullable()
}).passthrough().describe("Attachment model.");
const MaintainxGetVendor_VendorSchema = zod.z.object({
	id: zod.z.number().int().describe("Global ID of the vendor").nullable(),
	name: zod.z.string().describe("Name of the vendor").nullable(),
	emails: zod.z.array(zod.z.string()).describe("List of email addresses").nullable().optional(),
	deletedAt: zod.z.string().describe("Date that the vendor was deleted").nullable().optional(),
	thumbnail: MaintainxGetVendor_ThumbnailSchema.nullable().optional(),
	contactIds: zod.z.array(zod.z.number().int()).describe("List of contact IDs").nullable().optional(),
	attachments: zod.z.array(MaintainxGetVendor_AttachmentSchema).describe("List of attachments linked to the vendor").nullable().optional(),
	description: zod.z.string().describe("Vendor description").nullable().optional(),
	extraFields: zod.z.record(zod.z.string(), zod.z.unknown()).describe("Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: \"Qualifications\")").nullable().optional(),
	phoneNumbers: zod.z.array(zod.z.string()).describe("List of phone numbers").nullable().optional()
}).passthrough().describe("Vendor model.");
const MaintainxGetVendorOutput = zod.z.object({ vendor: MaintainxGetVendor_VendorSchema.nullable() }).passthrough().describe("Response model for getting a vendor.");
const maintainxGetVendor = require_action.action("MAINTAINX_GET_VENDOR", {
	slug: "maintainx-get-vendor",
	name: "Get Vendor",
	description: "Tool to retrieve detailed information about a specific vendor by its ID. Use when you need to get comprehensive details about a vendor including contact information, attachments, and custom fields.",
	input: MaintainxGetVendorInput,
	output: MaintainxGetVendorOutput
});
//#endregion
exports.maintainxGetVendor = maintainxGetVendor;

//# sourceMappingURL=get-vendor.cjs.map