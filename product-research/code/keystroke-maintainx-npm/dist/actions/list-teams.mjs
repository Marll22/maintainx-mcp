import "../app.mjs";
import { action } from "../action.mjs";
import { z } from "zod";
//#region src/actions/list-teams.ts
const MaintainxListTeamsInput = z.object({}).describe("Empty request model as no parameters are needed");
const MaintainxListTeams_TeamSchema = z.object({
	id: z.number().int().describe("The unique identifier of the team").nullable(),
	name: z.string().describe("The name of the team").nullable()
}).passthrough().describe("Model representing a team in MaintainX");
const maintainxListTeams = action("MAINTAINX_LIST_TEAMS", {
	slug: "maintainx-list-teams",
	name: "List Teams",
	description: "This tool retrieves a list of all teams in your MaintainX organization.",
	input: MaintainxListTeamsInput,
	output: z.object({ teams: z.array(MaintainxListTeams_TeamSchema).describe("List of teams in the organization") }).passthrough().describe("Response model containing a list of teams")
});
//#endregion
export { maintainxListTeams };

//# sourceMappingURL=list-teams.mjs.map