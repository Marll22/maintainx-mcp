import { defineApp } from "@keystrokehq/keystroke/app";
import { z } from "zod";
const maintainx = defineApp({
	slug: "maintainx",
	auth: "keystroke",
	credential: { generic_api_key: z.string() }
});
//#endregion
export { maintainx };

//# sourceMappingURL=app.mjs.map