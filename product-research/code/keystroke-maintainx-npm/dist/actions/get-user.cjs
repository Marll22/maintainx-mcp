require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/get-user.ts
const MaintainxGetUserInput = zod.z.object({ id: zod.z.number().int().describe("ID of the user to retrieve") }).describe("Request model for getting a user.");
const MaintainxGetUser_UserRoleSchema = zod.z.enum([
	"ADMIN",
	"MEMBER",
	"REQUESTER",
	"SERVICE_ACCOUNT"
]).describe("User role within the organization.");
const MaintainxGetUser_AuthTypeSchema = zod.z.enum(["NORMAL", "SAML"]).describe("Authentication type for user.");
const MaintainxGetUser_UserSchema = zod.z.object({
	id: zod.z.number().int().describe("Global ID of the user").nullable(),
	role: MaintainxGetUser_UserRoleSchema.nullable().optional(),
	email: zod.z.string().describe("Email address of the user").nullable().optional(),
	authType: MaintainxGetUser_AuthTypeSchema.nullable().optional(),
	lastName: zod.z.string().describe("Last name of the user").nullable(),
	firstName: zod.z.string().describe("First name of the user").nullable(),
	customRole: zod.z.string().describe("Custom role name if the user has a custom role assigned").nullable().optional(),
	hourlyRate: zod.z.number().int().describe("Cost in cents. For example, for $1.20, the value will be 120. If the hourly rate is not set specifically for the user, the API will return the default organization hourly rate, if that is also not set, it will return the hourly rate that is specifically set for the user in any work order. Otherwise, it would be undefined").nullable().optional(),
	extraFields: zod.z.record(zod.z.string(), zod.z.unknown()).describe("Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (e.g., 'Department')").nullable().optional(),
	phoneNumber: zod.z.string().describe("Phone number of the user").nullable().optional(),
	externalData: zod.z.union([
		zod.z.record(zod.z.string(), zod.z.unknown()),
		zod.z.number(),
		zod.z.string()
	]).nullable().optional(),
	removedFromOrganization: zod.z.boolean().describe("Whether the user has been removed from the organization").nullable().optional()
}).passthrough().describe("User data model.");
const MaintainxGetUserOutput = zod.z.object({ user: MaintainxGetUser_UserSchema.nullable() }).passthrough().describe("Response model for getting a user.");
const maintainxGetUser = require_action.action("MAINTAINX_GET_USER", {
	slug: "maintainx-get-user",
	name: "Get User",
	description: "Tool to retrieve detailed information about a specific user by their ID. Use when you need to get user data including name, email, role, hourly rate, and custom fields.",
	input: MaintainxGetUserInput,
	output: MaintainxGetUserOutput
});
//#endregion
exports.maintainxGetUser = maintainxGetUser;

//# sourceMappingURL=get-user.cjs.map