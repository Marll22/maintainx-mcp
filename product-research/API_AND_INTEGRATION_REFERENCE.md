# MaintainX — API & Integration Reference

## 1. Base URL & Authentication
- **Base URL:** `https://api.getmaintainx.com/v1`
- **Authentication:** Bearer Token (`Authorization: Bearer <API_KEY>`)
- **Key Generation:** Sidebar -> **Settings** -> **Organization Settings** -> **Integrations** -> **API Keys** -> **+ New Key** -> Select `REST API`.
- **Multi-Organization Tokens:** Enable *Allow this token to be used on all my organizations* when creating the key and pass the target organization identifier header on requests.
- **Pagination:** Cursor-based pagination using `cursor` query parameter and `nextCursor` in responses (confirmed in `@pipedream/maintainx`).

## 2. Core REST Endpoints & Objects
- **Work Orders:** `GET /v1/workorders`, `POST /v1/workorders`, `GET/PATCH /v1/workorders/{id}`
- **Assets:** `GET/POST /v1/assets`, `GET/PATCH /v1/assets/{id}`
- **Locations:** `GET/POST /v1/locations`
- **Parts:** `GET/POST /v1/parts`
- **Meters:** `GET/POST /v1/meters`, meter readings endpoints
- **Procedures:** `GET /v1/procedures`
- **Users & Teams:** `GET /v1/users`, `GET /v1/teams`
- **Conversations:** `GET /v1/conversations`
- **External Identifiers:** Link MaintainX records to external ERP/CMMS IDs.
- **MCP Server:** Official read-only Model Context Protocol server for AI assistants.

## 3. Sample Code & Public Packages Collected
Saved directly in `product-research/code/`:
- `code/pipedream-maintainx/` — Unpacked from npm `@pipedream/maintainx@0.0.2` (Node.js/Axios client, cursor pagination, Work Order & Conversation methods).
- `code/corsair-maintainx/` — Unpacked from npm `@corsair-dev/maintainx@0.1.0` (MaintainX REST API TypeScript plugin).

Additional forked repos in `@Marll22`:
- `Marll22/maintainx-mcp`
- `Marll22/maintainx-api`
- `Marll22/nodered-flow-ncd-to-maintainx`

## Verified Sources
- https://help.getmaintainx.com/build/getting-started
- https://help.getmaintainx.com/build/build-with-maintainx
- https://registry.npmjs.org/@pipedream/maintainx
- https://registry.npmjs.org/@corsair-dev/maintainx