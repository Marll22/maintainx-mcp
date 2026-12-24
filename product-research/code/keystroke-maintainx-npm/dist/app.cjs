let _keystrokehq_keystroke_app = require("@keystrokehq/keystroke/app");
//#region src/app.ts
const credential = { generic_api_key: require("zod").z.string() };
const maintainx = (0, _keystrokehq_keystroke_app.defineApp)({
	slug: "maintainx",
	auth: "keystroke",
	credential
});
//#endregion
exports.maintainx = maintainx;

//# sourceMappingURL=app.cjs.map