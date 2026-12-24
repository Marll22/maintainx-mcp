import { maintainx } from "../app.mjs";
import { AppAction } from "@keystrokehq/keystroke/app";
import { z } from "zod";

//#region src/actions/get-user.d.ts
declare const MaintainxGetUserInput: z.ZodObject<{
  id: z.ZodNumber;
}, z.core.$strip>;
declare const MaintainxGetUserOutput: z.ZodObject<{
  user: z.ZodNullable<z.ZodObject<{
    id: z.ZodNullable<z.ZodNumber>;
    role: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
      ADMIN: "ADMIN";
      MEMBER: "MEMBER";
      REQUESTER: "REQUESTER";
      SERVICE_ACCOUNT: "SERVICE_ACCOUNT";
    }>>>;
    email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    authType: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
      NORMAL: "NORMAL";
      SAML: "SAML";
    }>>>;
    lastName: z.ZodNullable<z.ZodString>;
    firstName: z.ZodNullable<z.ZodString>;
    customRole: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    hourlyRate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    extraFields: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    phoneNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodRecord<z.ZodString, z.ZodUnknown>, z.ZodNumber, z.ZodString]>>>;
    removedFromOrganization: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
  }, z.core.$loose>>;
}, z.core.$loose>;
declare const maintainxGetUser: AppAction<typeof MaintainxGetUserInput, typeof MaintainxGetUserOutput, typeof maintainx.credential>;
//#endregion
export { maintainxGetUser };
//# sourceMappingURL=get-user.d.mts.map