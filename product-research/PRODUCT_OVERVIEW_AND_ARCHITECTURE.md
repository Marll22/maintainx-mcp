# MaintainX — Product Overview & Architecture

**Target @Marll22 Repository:** `Marll22/maintainx-mcp` (alongside `maintainx-api`, `nodered-flow-ncd-to-maintainx`)
**Category:** Mobile-first CMMS / Frontline Operations Platform
**Primary Industries:** Manufacturing, Facilities Management, Food & Beverage, Fleet, Frontline Industrial Operations

## 1. Core Architecture & Data Model
MaintainX is a cloud-native, multi-tenant SaaS CMMS built around mobile-first frontline execution and real-time team messaging embedded directly into work orders.

### Primary Entities
- **Organizations & Multi-Org Scoping:** Supports single-organization and multi-organization enterprise hierarchies (API keys can be scoped to a single org or toggled for multi-org access via a target organization header).
- **Work Orders:** Standard Work Orders, Parent & Sub-Work Orders (for line-based maintenance, multi-asset maintenance, or multi-subtask jobs), Work Order Templates, and Shared Work Orders. Fields include title (*What needs to be done?*), asset, location, assignees/teams, parts, start/due dates, estimated time, priority, categories, and attached procedures.
- **Procedures & Checklists:** Digital SOPs, inspection forms, pass/fail checks, meter readings, signatures, and conditional logic attached to work orders.
- **Assets & Locations:** Hierarchical locations and equipment/asset records with QR/barcode scanning, downtime tracking, and direct *Use in New Work Order* creation.
- **Parts & Inventory / Purchase Orders:** Parts catalog, stock quantities, part usage linked to work orders, vendors, and purchasing workflows.
- **Meters:** Usage-based counters triggering condition/meter-based PM schedules.
- **Conversations (Messaging):** Built-in threaded chat tied to work orders and teams (exposed in the REST API as `conversations`).
- **External Identifiers:** First-class external ID mapping (`External Identifiers`) to link MaintainX records cleanly to ERP/EAM/ServiceNow records.

## 2. Work Order & PM Lifecycle
- **Creation paths:** Manual web/mobile creation, Work Order Requests portal, Recurring PM Schedules (time-based and meter-based), Work Order Templates, MaintainX Assist (AI assistant), and REST API / IoT triggers (e.g., Node-RED sensor flows).
- **Execution:** Mobile-first offline-capable execution with inline photo markup, procedure step completion, time/parts logging, and in-context chat.
- **Reporting & Analytics:** Built-in work order reports, MTBF/MTTR, PM compliance, downtime, and cost tracking.

## 3. Integrations & AI Capabilities
- **REST API (v1):** Bearer-token authenticated JSON REST API (`https://api.getmaintainx.com/v1`) with cursor-based pagination (`nextCursor`).
- **MaintainX MCP Server:** Official Model Context Protocol (MCP) server for read-only AI assistant integration (Claude, ChatGPT).
- **IoT & Automation:** Native integrations + webhooks + Pipedream (`@pipedream/maintainx`), Node-RED (`nodered-flow-ncd-to-maintainx`), and third-party connectors.

## 4. Standout Differentiators for Nuvolo Bot to Study
1. **Parent / Sub-Work Order Decomposition:** Clean UX for line-based or multi-asset rounds without duplicating top-level schedules.
2. **Embedded Conversations Entity:** Treating chat threads as first-class objects linked to work orders drives high technician adoption.
3. **External Identifiers API Feature:** Built-in external key mapping simplifies bidirectional ERP/ServiceNow sync without brittle custom fields.
4. **Native MCP Server + AI Assist:** Exposing read-only CMMS data via MCP and creating WOs directly from AI Assist chat.

## Verified Sources
- https://help.getmaintainx.com/build/build-with-maintainx
- https://help.getmaintainx.com/build/getting-started
- https://help.getmaintainx.com/about-work-orders
- https://help.getmaintainx.com/create-a-work-order
- https://apis.io/providers/maintainx/