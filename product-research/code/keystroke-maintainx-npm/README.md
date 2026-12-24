# @keystrokehq/maintainx

Keystroke-managed integration.

**App:** `maintainx`  
**Version:** `20260615_00`  
**Actions:** 30

```ts
import { defineAgent } from "@keystrokehq/keystroke/agent";
import { maintainxCreateCategory } from "@keystrokehq/maintainx/actions";

export default defineAgent({
  key: "maintainx-agent",
  tools: [maintainxCreateCategory],
});
```
