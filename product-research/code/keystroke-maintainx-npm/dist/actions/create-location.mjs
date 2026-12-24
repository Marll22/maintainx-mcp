import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
const maintainxCreateLocation = action("MAINTAINX_CREATE_LOCATION", {
	slug: "maintainx-create-location",
	name: "Create Location",
	description: "Tool to create a new location in MaintainX. Use when you need to add a new physical location where assets are stored or work is performed. Locations can be organized hierarchically using the parentId parameter.",
	input: z.object({
		name: z.string().describe("Name of the location"),
		address: z.string().describe("Physical postal address of the location").optional(),
		barcode: z.string().describe("String encoded barcode for the location").optional(),
		parentId: z.number().int().describe("ID of the parent location to create a hierarchical structure").optional(),
		vendorIds: z.array(z.number().int()).describe("List of vendor IDs associated with this location").optional(),
		description: z.string().describe("Description of the location").optional(),
		extraFields: z.record(z.string(), z.unknown()).describe("Custom fields on the location. The object keys are the exact Custom Field labels, including spaces or special characters (e.g., 'Department')").optional()
	}).describe("Request model for creating a location."),
	output: z.object({ id: z.number().int().describe("Global ID of the newly created location").nullable() }).passthrough().describe("Response model for creating a location.")
});
//#endregion
export { maintainxCreateLocation };

//# sourceMappingURL=create-location.mjs.map