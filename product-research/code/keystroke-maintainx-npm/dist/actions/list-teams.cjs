require("../app.cjs");
const require_action = require("../action.cjs");
let zod = require("zod");
//#region src/actions/list-teams.ts
const MaintainxListTeamsInput = zod.z.object({}).describe("Empty request model as no parameters are needed");
const MaintainxListTeams_TeamSchema = zod.z.object({
	id: zod.z.number().int().describe("The unique identifier of the team").nullable(),
	name: zod.z.string().describe("The name of the team").nullable()
}).passthrough().describe("Model representing a team in MaintainX");
const MaintainxListTeamsOutput = zod.z.object({ teams: zod.z.array(MaintainxListTeams_TeamSchema).describe("List of teams in the organization") }).passthrough().describe("Response model containing a list of teams");
const maintainxListTeams = require_action.action("MAINTAINX_LIST_TEAMS", {
	slug: "maintainx-list-teams",
	name: "List Teams",
	description: "This tool retrieves a list of all teams in your MaintainX organization.",
	input: MaintainxListTeamsInput,
	output: MaintainxListTeamsOutput
});
//#endregion
exports.maintainxListTeams = maintainxListTeams;

//# sourceMappingURL=list-teams.cjs.map