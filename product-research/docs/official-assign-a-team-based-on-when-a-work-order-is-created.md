# Assign a Team Based On When a Work Order is Created

- **Source URL:** https://help.getmaintainx.com/zapier-integration/example-assign-a-team-based-on-when-a-work-order-is-created
- **Source Type:** Official Vendor
- **Format:** WebFetch (extracted Markdown)
- **Retrieved:** 2026-12-23

---

Page image: https://help.getmaintainx.com/img/og/og_image_en_01.png

Assign a Team Based On When a Work Order is Created | MaintainX Help Center

# Assign a Team Based On When a Work Order is Created

availability

Feature availability by platform, plan type, and user type

| Platform: | Available Web Not available Mobile |
| --- | --- |
| Plan Type: | Not available Basic Not available Essential Available Premium Available Enterprise |
| User Type: | Not available Requester Not available Full User Available Administrator |

This example shows you how to trigger a Zap after a work order is created in MaintainX® and assign a specific team to the work order if it was created after 10:00 PM.

Zapier workflow for assigning MaintainX work orders to night shift team

## Trigger​

In Zapier:

1. In the Zap, configure the trigger like this:

| Field | Value |
| --- | --- |
| App | MaintainX |
| Trigger Event | New Work Order |

In MaintainX:

1. Create a new work order to test the Zap trigger and see if the night shift team is automatically assigned.

## Action 1​

1. In the Zap, add an action, and select Formatter as the App.
2. In the Setup options, set the Action event to Date / Time.
3. In the Configure options, set the following:

| Field | Value |
| --- | --- |
| Transform | Format |
| Input | `{{createdAt}}` (from the Trigger) |
| To Format | HH |

Date/Time formatter configuration in Zapier

## Action 2​

1. In the Zap, add an action, and select Filter as the App.
2. In the Configure & test options, set the Only continue if to Hour > 21.

Filter condition to only continue after 10 PM

## Action 3​

1. In the Zap, add an action, and select Webhook as the App.
2. In the Setup options, set the Action event to Custom Request.
3. In the Configure options, set the following:

| Field | Value |
| --- | --- |
| Method | PATCH |
| URL | `https://api.getmaintainx.com/v1/workorders/{{workOrderId}}` |
| Body | `{    "assignees": [        {        "type": "TEAM",        "id": {{ID of the Night Shift Team}}        }    ]}` |

PATCH request configuration to assign the work order to night shift team
4. In the Headers section, add the following headers:

| Header | Value |
| --- | --- |
| `Authorization` | `Bearer <your API key>` |
| `Content-Type` | `application/json` |
5. Test your Zap. You can adjust the Filter condition while testing to adjust it for your current time.

Copyright © 2026 MaintainX, Inc. All rights reserved.