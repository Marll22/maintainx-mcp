import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/get-user.ts
const MaintainxGetUserInput = z.object({ id: z.number().int().describe("ID of the user to retrieve") }).describe("Request model for getting a user.");
const MaintainxGetUser_UserRoleSchema = z.enum([
	"ADMIN",
	"MEMBER",
	"REQUESTER",
	"SERVICE_ACCOUNT"
]).describe("User role within the organization.");
const MaintainxGetUser_AuthTypeSchema = z.enum(["NORMAL", "SAML"]).describe("Authentication type for user.");
const MaintainxGetUser_UserSchema = z.object({
	id: z.number().int().describe("Global ID of the user").nullable(),
	role: MaintainxGetUser_UserRoleSchema.nullable().optional(),
	email: z.string().describe("Email address of the user").nullable().optional(),
	authType: MaintainxGetUser_AuthTypeSchema.nullable().optional(),
	lastName: z.string().describe("Last name of the user").nullable(),
	firstName: z.string().describe("First name of the user").nullable(),
	customRole: z.string().describe("Custom role name if the user has a custom role assigned").nullable().optional(),
	hourlyRate: z.number().int().describe("Cost in cents. For example, for $1.20, the value will be 120. If the hourly rate is not set specifically for the user, the API will return the default organization hourly rate, if that is also not set, it will return the hourly rate that is specifically set for the user in any work order. Otherwise, it would be undefined").nullable().optional(),
	extraFields: z.record(z.string(), z.unknown()).describe("Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (e.g., 'Department')").nullable().optional(),
	phoneNumber: z.string().describe("Phone number of the user").nullable().optional(),
	externalData: z.union([
		z.record(z.string(), z.unknown()),
		z.number(),
		z.string()
	]).nullable().optional(),
	removedFromOrganization: z.boolean().describe("Whether the user has been removed from the organization").nullable().optional()
}).passthrough().describe("User data model.");
const maintainxGetUser = action("MAINTAINX_GET_USER", {
	slug: "maintainx-get-user",
	name: "Get User",
	description: "Tool to retrieve detailed information about a specific user by their ID. Use when you need to get user data including name, email, role, hourly rate, and custom fields.",
	input: MaintainxGetUserInput,
	output: z.object({ user: MaintainxGetUser_UserSchema.nullable() }).passthrough().describe("Response model for getting a user.")
});
//#endregion
export { maintainxGetUser };

//# sourceMappingURL=get-user.mjs.map