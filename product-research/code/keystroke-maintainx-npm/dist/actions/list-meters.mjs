import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/list-meters.ts
const MaintainxListMetersInput = z.object({
	limit: z.number().int().describe("Max number of Meters returned (1-100)").optional(),
	cursor: z.string().describe("Last pagination reference for retrieving the next page of results").optional(),
	expand: z.array(z.string()).describe("Fields to expand in the response (e.g., asset, location). To expand multiple fields, pass multiple values.").optional(),
	measurement_type: z.enum([
		"MANUAL",
		"IOT_DEVICE",
		"AUTOMATED_SENSOR"
	]).describe("Enum for meter measurement types.").optional(),
	x_organization_id: z.number().int().describe("Required if using a multi organizations token. Specifies which organization to query.").optional()
}).describe("Request model for listing meters.");
const MaintainxListMeters_MeterAssetSchema = z.object({
	id: z.number().int().describe("Asset ID").nullable().optional(),
	name: z.string().describe("Asset name").nullable().optional()
}).passthrough().describe("Model for meter asset.");
const MaintainxListMeters_MeterLocationSchema = z.object({
	id: z.number().int().describe("Location ID").nullable().optional(),
	name: z.string().describe("Location name").nullable().optional()
}).passthrough().describe("Model for meter location.");
const MaintainxListMeters_MeterLastReadingSchema = z.object({
	value: z.number().describe("Reading value").nullable().optional(),
	timestamp: z.string().describe("Reading timestamp").nullable().optional()
}).passthrough().describe("Model for last reading of a meter.");
const MaintainxListMeters_MeterSchema = z.object({
	id: z.number().int().describe("Meter ID").nullable(),
	name: z.string().describe("Meter name").nullable(),
	unit: z.string().describe("Unit of measurement").nullable(),
	asset: MaintainxListMeters_MeterAssetSchema.nullable().optional(),
	location: MaintainxListMeters_MeterLocationSchema.nullable().optional(),
	lastReading: MaintainxListMeters_MeterLastReadingSchema.nullable().optional(),
	measurementType: z.string().describe("Type of measurement (MANUAL, IOT_DEVICE, or AUTOMATED_SENSOR)").nullable()
}).passthrough().describe("Model for a single meter in the response.");
const maintainxListMeters = action("MAINTAINX_LIST_METERS", {
	slug: "maintainx-list-meters",
	name: "List Meters",
	description: "Tool to list all meters in your organization. Use this to retrieve meter information including measurement types, units, and readings.",
	input: MaintainxListMetersInput,
	output: z.object({
		meters: z.array(MaintainxListMeters_MeterSchema).describe("List of meters"),
		nextCursor: z.string().describe("The cursor to retrieve the next page of Meters").nullable().optional(),
		nextPageUrl: z.string().describe("Path with query parameters that can be used to retrieve the next page of Meters").nullable().optional()
	}).passthrough().describe("Response model for listing meters.")
});
//#endregion
export { maintainxListMeters };

//# sourceMappingURL=list-meters.mjs.map