# MaintainX — Implementation & Setup Guide

## 1. Prerequisites & Data Preparation
- **Organization structure:** Sites/plants/organizations (determine single-org vs. multi-org setup).
- **Locations hierarchy:** Buildings, floors, zones, production lines.
- **Asset register:** Equipment names, serial numbers, criticality, parent/child relationships, QR/barcode labels.
- **Parts & vendors:** Critical spare parts, reorder points, vendor contacts.
- **Existing PMs & SOPs:** Recurring maintenance schedules, safety checklists, LOTO procedures.
- **User roster & roles:** Administrators, Full Users, Restricted/Requester Users, Teams.

## 2. Phased Implementation Project Plan
### Phase 1: Foundation & Core Configuration (Weeks 1–2)
1. Configure Organization Settings, time zones, categories, and custom fields.
2. Build Location hierarchy and bulk-import Assets (with QR/barcodes).
3. Invite Users, assign roles (Administrators vs. Full Users), and organize Teams.

### Phase 2: Work Order & Procedure Standardization (Weeks 2–4)
1. Convert paper/PDF SOPs into digital Procedures and Work Order Templates.
2. Configure Standard Work Orders and Parent/Sub-Work Order workflows for complex/line maintenance.
3. Set up Parts inventory and link critical spares to key assets.

### Phase 3: Preventive Maintenance & Integrations (Weeks 4–6)
1. Build recurring calendar-based and meter-based PM schedules.
2. Generate REST API keys under **Settings -> Organization Settings -> Integrations -> API Keys -> + New Key** (select **REST API** key usage and configure multi-organization scope if needed).
3. Connect ERP/IoT/BI integrations using External Identifiers and test with Bruno/Postman against `https://api.getmaintainx.com/v1`.

### Phase 4: Pilot, Training & Go-Live (Weeks 6–8)
1. Run mobile pilot with frontline technicians on one line or facility.
2. Validate mobile work order creation, procedure sign-off, and parts consumption.
3. Roll out organization-wide and track Work Order Reports (PM compliance, backlog, MTTR).

## 3. Go-Live Checklist
- [ ] All critical assets tagged and linked to locations
- [ ] Admin/Full User/Requester permissions verified
- [ ] Core PM templates scheduled and assigned to teams
- [ ] API keys scoped properly and stored securely (keys are shown only once on generation)
- [ ] Mobile app installed and tested on technician devices

## Verified Sources
- https://help.getmaintainx.com/build/getting-started
- https://help.getmaintainx.com/create-a-work-order
- https://help.getmaintainx.com/about-work-orders