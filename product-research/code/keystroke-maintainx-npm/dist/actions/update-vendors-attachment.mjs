import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
const maintainxUpdateVendorsAttachment = action("MAINTAINX_UPDATE_VENDORS_ATTACHMENT", {
	slug: "maintainx-update-vendors-attachment",
	name: "Update Vendor Attachment",
	description: "Tool to update a vendor attachment in MaintainX. Use when you need to upload or replace a file attachment for a specific vendor. The file is uploaded as binary data.",
	input: z.object({
		id: z.number().int().describe("ID of the vendor."),
		file: z.object({
			name: z.string().describe("The filename that will be used when uploading the file to the destination service"),
			s3key: z.string().describe("The S3 key of a publicly accessible file, typically returned from a previous download action that stored the file in S3. This key references an existing file that can be uploaded to another service."),
			mimetype: z.string().describe("The MIME type of the file")
		}).describe("File to upload."),
		filename: z.string().describe("Name of the attachment, including the extension."),
		skipWebhook: z.boolean().describe("Set to true to skip all webhooks upon successful operation on the endpoint.").optional()
	}).describe("Request model for updating a vendor attachment."),
	output: z.object({
		fileKey: z.string().describe("The key identifier for the uploaded file in the storage system.").nullable().optional(),
		filename: z.string().describe("The name of the uploaded file.").nullable().optional(),
		publicUrl: z.string().describe("The public URL to access the uploaded file.").nullable().optional()
	}).passthrough().describe("Response model for updating a vendor attachment.")
});
//#endregion
export { maintainxUpdateVendorsAttachment };

//# sourceMappingURL=update-vendors-attachment.mjs.map