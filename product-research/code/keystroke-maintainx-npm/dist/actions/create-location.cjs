require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/create-location.ts
const MaintainxCreateLocationInput = zod.z.object({
	name: zod.z.string().describe("Name of the location"),
	address: zod.z.string().describe("Physical postal address of the location").optional(),
	barcode: zod.z.string().describe("String encoded barcode for the location").optional(),
	parentId: zod.z.number().int().describe("ID of the parent location to create a hierarchical structure").optional(),
	vendorIds: zod.z.array(zod.z.number().int()).describe("List of vendor IDs associated with this location").optional(),
	description: zod.z.string().describe("Description of the location").optional(),
	extraFields: zod.z.record(zod.z.string(), zod.z.unknown()).describe("Custom fields on the location. The object keys are the exact Custom Field labels, including spaces or special characters (e.g., 'Department')").optional()
}).describe("Request model for creating a location.");
const MaintainxCreateLocationOutput = zod.z.object({ id: zod.z.number().int().describe("Global ID of the newly created location").nullable() }).passthrough().describe("Response model for creating a location.");
const maintainxCreateLocation = require_action.action("MAINTAINX_CREATE_LOCATION", {
	slug: "maintainx-create-location",
	name: "Create Location",
	description: "Tool to create a new location in MaintainX. Use when you need to add a new physical location where assets are stored or work is performed. Locations can be organized hierarchically using the parentId parameter.",
	input: MaintainxCreateLocationInput,
	output: MaintainxCreateLocationOutput
});
//#endregion
exports.maintainxCreateLocation = maintainxCreateLocation;

//# sourceMappingURL=create-location.cjs.map