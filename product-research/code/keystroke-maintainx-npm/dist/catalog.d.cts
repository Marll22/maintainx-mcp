//#region src/catalog.d.ts
/** Generated — kept in sync with src/app.ts. */
declare const maintainxCatalog: {
  readonly slug: "maintainx";
  readonly name: "Maintainx";
  readonly description: "MaintainX is a cloud-based computerized maintenance management system (CMMS) that helps organizations centralize maintenance data, communication, and workflows.";
  readonly category: "Task Management";
  readonly logo: "https://logos.composio.dev/api/maintainx";
  readonly authKind: "keystroke";
  readonly oauthScopes: readonly [];
  readonly credentialFields: {
    readonly generic_api_key: {
      readonly label: "MaintainX API Key";
      readonly secret: true;
      readonly description: "The API key generated from the MaintainX platform.";
    };
  };
  readonly credentialScheme: "API_KEY";
};
//#endregion
export { maintainxCatalog };
//# sourceMappingURL=catalog.d.cts.map