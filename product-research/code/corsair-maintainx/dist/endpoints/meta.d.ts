export declare const MaintainxEndpointMeta: {
    readonly 'assets.create': {
        readonly riskLevel: "write";
        readonly description: "Create new asset";
    };
    readonly 'assets.list': {
        readonly riskLevel: "read";
        readonly description: "List assets";
    };
    readonly 'assets.getByExternalId': {
        readonly riskLevel: "read";
        readonly description: "Get asset by external ID";
    };
    readonly 'assets.upsertByExternalId': {
        readonly riskLevel: "write";
        readonly description: "Create or update asset by external ID";
    };
    readonly 'assets.deleteByExternalId': {
        readonly riskLevel: "destructive";
        readonly description: "Delete asset by external ID";
        readonly irreversible: true;
    };
    readonly 'assets.get': {
        readonly riskLevel: "read";
        readonly description: "Get asset";
    };
    readonly 'assets.update': {
        readonly riskLevel: "write";
        readonly description: "Update asset";
    };
    readonly 'assets.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete asset";
        readonly irreversible: true;
    };
    readonly 'assets.updateAttachment': {
        readonly riskLevel: "write";
        readonly description: "Update asset attachment";
    };
    readonly 'assets.removeAttachment': {
        readonly riskLevel: "destructive";
        readonly description: "Remove asset attachment";
        readonly irreversible: true;
    };
    readonly 'assets.updateThumbnail': {
        readonly riskLevel: "write";
        readonly description: "Update asset's thumbnail";
    };
    readonly 'assets.createStatus': {
        readonly riskLevel: "write";
        readonly description: "Create a new asset status";
    };
    readonly 'assetStatuses.list': {
        readonly riskLevel: "read";
        readonly description: "List asset statuses";
    };
    readonly 'assetStatuses.update': {
        readonly riskLevel: "write";
        readonly description: "Update asset status";
    };
    readonly 'assetCriticalities.list': {
        readonly riskLevel: "read";
        readonly description: "List asset criticalities";
    };
    readonly 'assetCriticalities.get': {
        readonly riskLevel: "read";
        readonly description: "Get asset criticality";
    };
    readonly 'assetCustomStatuses.createAssetCustomStatusType': {
        readonly riskLevel: "write";
        readonly description: "Create new asset custom status type";
    };
    readonly 'assetCustomStatuses.list': {
        readonly riskLevel: "read";
        readonly description: "List asset custom statuses";
    };
    readonly 'assetCustomStatuses.get': {
        readonly riskLevel: "read";
        readonly description: "Get asset custom status";
    };
    readonly 'assetCustomStatuses.update': {
        readonly riskLevel: "write";
        readonly description: "Update asset custom status";
    };
    readonly 'assetCustomStatuses.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete asset custom status";
        readonly irreversible: true;
    };
    readonly 'categories.create': {
        readonly riskLevel: "write";
        readonly description: "Create new category";
    };
    readonly 'categories.list': {
        readonly riskLevel: "read";
        readonly description: "List categories";
    };
    readonly 'categories.get': {
        readonly riskLevel: "read";
        readonly description: "Get category";
    };
    readonly 'categories.update': {
        readonly riskLevel: "write";
        readonly description: "Update category";
    };
    readonly 'categories.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete category";
        readonly irreversible: true;
    };
    readonly 'conversations.list': {
        readonly riskLevel: "read";
        readonly description: "List conversations";
    };
    readonly 'conversations.listMembers': {
        readonly riskLevel: "read";
        readonly description: "List conversation members";
    };
    readonly 'conversations.createMessageInConversation': {
        readonly riskLevel: "destructive";
        readonly description: "Create new message in a conversation";
        readonly irreversible: true;
    };
    readonly 'versions.list': {
        readonly riskLevel: "read";
        readonly description: "Get list of available API versions";
    };
    readonly 'locations.create': {
        readonly riskLevel: "write";
        readonly description: "Create new location";
    };
    readonly 'locations.list': {
        readonly riskLevel: "read";
        readonly description: "List locations";
    };
    readonly 'locations.getByExternalId': {
        readonly riskLevel: "read";
        readonly description: "Get location by external ID";
    };
    readonly 'locations.upsertByExternalId': {
        readonly riskLevel: "write";
        readonly description: "Create or update location by external ID";
    };
    readonly 'locations.deleteByExternalId': {
        readonly riskLevel: "destructive";
        readonly description: "Delete location by external ID";
        readonly irreversible: true;
    };
    readonly 'locations.get': {
        readonly riskLevel: "read";
        readonly description: "Get location";
    };
    readonly 'locations.update': {
        readonly riskLevel: "write";
        readonly description: "Update location";
    };
    readonly 'locations.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete location";
        readonly irreversible: true;
    };
    readonly 'locations.updateAttachment': {
        readonly riskLevel: "write";
        readonly description: "Update location attachment";
    };
    readonly 'locations.removeAttachment': {
        readonly riskLevel: "destructive";
        readonly description: "Remove location attachment";
        readonly irreversible: true;
    };
    readonly 'locations.updateThumbnail': {
        readonly riskLevel: "write";
        readonly description: "Update location's thumbnail";
    };
    readonly 'maintenancePlans.create': {
        readonly riskLevel: "write";
        readonly description: "Create a maintenance plan";
    };
    readonly 'maintenancePlans.list': {
        readonly riskLevel: "read";
        readonly description: "List maintenance plans";
    };
    readonly 'maintenancePlans.createWorkOrderBlueprint': {
        readonly riskLevel: "write";
        readonly description: "Create a maintenance plan work order blueprint";
    };
    readonly 'maintenancePlans.get': {
        readonly riskLevel: "read";
        readonly description: "Get maintenance plan";
    };
    readonly 'maintenancePlans.update': {
        readonly riskLevel: "write";
        readonly description: "Update a maintenance plan";
    };
    readonly 'maintenancePlans.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete maintenance plan";
        readonly irreversible: true;
    };
    readonly 'meterReadings.batchCreateMeterReadings': {
        readonly riskLevel: "write";
        readonly description: "Batch create new meter readings";
    };
    readonly 'meterReadings.get': {
        readonly riskLevel: "read";
        readonly description: "Get meter reading";
    };
    readonly 'meters.create': {
        readonly riskLevel: "write";
        readonly description: "Create new meter";
    };
    readonly 'meters.list': {
        readonly riskLevel: "read";
        readonly description: "List meters";
    };
    readonly 'meters.get': {
        readonly riskLevel: "read";
        readonly description: "Get meter";
    };
    readonly 'meters.update': {
        readonly riskLevel: "write";
        readonly description: "Update meter";
    };
    readonly 'meters.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete meter";
        readonly irreversible: true;
    };
    readonly 'meterTriggers.create': {
        readonly riskLevel: "write";
        readonly description: "Create meter trigger";
    };
    readonly 'meterTriggers.list': {
        readonly riskLevel: "read";
        readonly description: "List meter triggers";
    };
    readonly 'meterTriggers.get': {
        readonly riskLevel: "read";
        readonly description: "Get meter trigger";
    };
    readonly 'meterTriggers.update': {
        readonly riskLevel: "write";
        readonly description: "Update meter trigger";
    };
    readonly 'meterTriggers.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete meterTrigger";
        readonly irreversible: true;
    };
    readonly 'meterTriggers.updateWorkOrderTemplatesThumbnail': {
        readonly riskLevel: "write";
        readonly description: "Update meter trigger's work order template's thumbnail";
    };
    readonly 'meterTriggers.updateWorkOrderTemplate': {
        readonly riskLevel: "write";
        readonly description: "Update Meter Trigger's Work Order Template";
    };
    readonly 'meterTriggers.updateWorkOrderTemplateAttachment': {
        readonly riskLevel: "write";
        readonly description: "Update meter trigger's work order template attachment";
    };
    readonly 'meterTriggers.removeWorkOrderTemplateAttachment': {
        readonly riskLevel: "destructive";
        readonly description: "Remove meter trigger's work order template attachment";
        readonly irreversible: true;
    };
    readonly 'manufacturers.list': {
        readonly riskLevel: "read";
        readonly description: "List manufacturers";
    };
    readonly 'manufacturers.create': {
        readonly riskLevel: "write";
        readonly description: "Create new manufacturer";
    };
    readonly 'manufacturers.get': {
        readonly riskLevel: "read";
        readonly description: "Get manufacturer";
    };
    readonly 'manufacturers.listModels': {
        readonly riskLevel: "read";
        readonly description: "List models";
    };
    readonly 'manufacturers.createModel': {
        readonly riskLevel: "write";
        readonly description: "Create new model";
    };
    readonly 'manufacturers.getModel': {
        readonly riskLevel: "read";
        readonly description: "Get model";
    };
    readonly 'organizations.list': {
        readonly riskLevel: "read";
        readonly description: "List organizations";
    };
    readonly 'parts.create': {
        readonly riskLevel: "write";
        readonly description: "Create new part";
    };
    readonly 'parts.list': {
        readonly riskLevel: "read";
        readonly description: "List parts";
    };
    readonly 'parts.getByExternalId': {
        readonly riskLevel: "read";
        readonly description: "Get part by external ID";
    };
    readonly 'parts.upsertByExternalId': {
        readonly riskLevel: "write";
        readonly description: "Create or update part by external ID";
    };
    readonly 'parts.deleteByExternalId': {
        readonly riskLevel: "destructive";
        readonly description: "Delete part by external ID";
        readonly irreversible: true;
    };
    readonly 'parts.get': {
        readonly riskLevel: "read";
        readonly description: "Get part";
    };
    readonly 'parts.update': {
        readonly riskLevel: "write";
        readonly description: "Update part";
    };
    readonly 'parts.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete part";
        readonly irreversible: true;
    };
    readonly 'parts.updateAttachment': {
        readonly riskLevel: "write";
        readonly description: "Update part attachment";
    };
    readonly 'parts.removeAttachment': {
        readonly riskLevel: "destructive";
        readonly description: "Remove part attachment";
        readonly irreversible: true;
    };
    readonly 'parts.updateThumbnail': {
        readonly riskLevel: "write";
        readonly description: "Update part's thumbnail";
    };
    readonly 'partTransferRequests.create': {
        readonly riskLevel: "write";
        readonly description: "Create a part transfer request";
    };
    readonly 'partTransferRequests.list': {
        readonly riskLevel: "read";
        readonly description: "List part transfer requests";
    };
    readonly 'partTransferRequests.get': {
        readonly riskLevel: "read";
        readonly description: "Get part transfer request";
    };
    readonly 'partTransferRequests.update': {
        readonly riskLevel: "write";
        readonly description: "Update part transfer request";
    };
    readonly 'purchaseOrders.create': {
        readonly riskLevel: "write";
        readonly description: "Create new purchase order";
    };
    readonly 'purchaseOrders.list': {
        readonly riskLevel: "read";
        readonly description: "List purchase orders";
    };
    readonly 'purchaseOrders.get': {
        readonly riskLevel: "read";
        readonly description: "Get purchase order";
    };
    readonly 'purchaseOrders.update': {
        readonly riskLevel: "write";
        readonly description: "Update purchase order";
    };
    readonly 'purchaseOrders.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete purchaseOrder";
        readonly irreversible: true;
    };
    readonly 'purchaseOrders.updateAttachment': {
        readonly riskLevel: "write";
        readonly description: "Update purchase order attachment";
    };
    readonly 'purchaseOrders.removeAttachment': {
        readonly riskLevel: "destructive";
        readonly description: "Remove purchase order attachment";
        readonly irreversible: true;
    };
    readonly 'purchaseOrders.createCommentOnPurchaseOrder': {
        readonly riskLevel: "destructive";
        readonly description: "Create new comment on a purchase order";
        readonly irreversible: true;
    };
    readonly 'purchaseOrders.listComments': {
        readonly riskLevel: "read";
        readonly description: "List purchase order comments";
    };
    readonly 'purchaseOrders.sendAsEmail': {
        readonly riskLevel: "destructive";
        readonly description: "Send Purchase Order as an email";
        readonly irreversible: true;
    };
    readonly 'purchaseOrders.fulfillFulfillment': {
        readonly riskLevel: "destructive";
        readonly description: "Fulfill purchase order";
        readonly irreversible: true;
    };
    readonly 'purchaseOrders.updateStatus': {
        readonly riskLevel: "write";
        readonly description: "Update purchase order status";
    };
    readonly 'purchaseOrders.updateThumbnail': {
        readonly riskLevel: "write";
        readonly description: "Update purchase order's thumbnail";
    };
    readonly 'procedureTemplates.create': {
        readonly riskLevel: "write";
        readonly description: "Create procedure template";
    };
    readonly 'procedureTemplates.list': {
        readonly riskLevel: "read";
        readonly description: "List procedure templates";
    };
    readonly 'procedureTemplates.get': {
        readonly riskLevel: "read";
        readonly description: "Get procedure template";
    };
    readonly 'procedureTemplates.update': {
        readonly riskLevel: "write";
        readonly description: "Update Procedure Template";
    };
    readonly 'procedureTemplates.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete procedure Template";
        readonly irreversible: true;
    };
    readonly 'procedureTemplateRows.update': {
        readonly riskLevel: "write";
        readonly description: "Update Procedure Template Row";
    };
    readonly 'procedureTemplateRows.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete procedure Template Row";
        readonly irreversible: true;
    };
    readonly 'procedureTemplateRows.removeAttachment': {
        readonly riskLevel: "destructive";
        readonly description: "Remove procedure template row attachment";
        readonly irreversible: true;
    };
    readonly 'procedureTemplateRows.updateAttachment': {
        readonly riskLevel: "write";
        readonly description: "Update procedure template row attachment";
    };
    readonly 'subscriptionsWebhooks.createSubscription': {
        readonly riskLevel: "write";
        readonly description: "Create new subscription";
    };
    readonly 'subscriptionsWebhooks.getSubscription': {
        readonly riskLevel: "read";
        readonly description: "Get subscription";
    };
    readonly 'subscriptionsWebhooks.updateSubscription': {
        readonly riskLevel: "write";
        readonly description: "Update subscription";
    };
    readonly 'subscriptionsWebhooks.removeSubscription': {
        readonly riskLevel: "destructive";
        readonly description: "Remove subscription";
        readonly irreversible: true;
    };
    readonly 'subscriptionsWebhooks.getSecretInformation': {
        readonly riskLevel: "read";
        readonly description: "Get secret information";
    };
    readonly 'teams.create': {
        readonly riskLevel: "write";
        readonly description: "Create new team";
    };
    readonly 'teams.list': {
        readonly riskLevel: "read";
        readonly description: "List teams";
    };
    readonly 'teams.get': {
        readonly riskLevel: "read";
        readonly description: "Get team";
    };
    readonly 'teams.update': {
        readonly riskLevel: "write";
        readonly description: "Update team";
    };
    readonly 'teams.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete team";
        readonly irreversible: true;
    };
    readonly 'teams.addUserToTeam': {
        readonly riskLevel: "write";
        readonly description: "Add user to team";
    };
    readonly 'teams.listMembers': {
        readonly riskLevel: "read";
        readonly description: "List team members";
    };
    readonly 'teams.updateMember': {
        readonly riskLevel: "write";
        readonly description: "Update team member";
    };
    readonly 'teams.removeUserFromTeam': {
        readonly riskLevel: "destructive";
        readonly description: "Remove user from team";
        readonly irreversible: true;
    };
    readonly 'users.create': {
        readonly riskLevel: "write";
        readonly description: "Create new user";
    };
    readonly 'users.list': {
        readonly riskLevel: "read";
        readonly description: "List users";
    };
    readonly 'users.get': {
        readonly riskLevel: "read";
        readonly description: "Get user";
    };
    readonly 'users.update': {
        readonly riskLevel: "write";
        readonly description: "Update user";
    };
    readonly 'users.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Remove user from organization";
        readonly irreversible: true;
    };
    readonly 'users.createDirectMessageToUser': {
        readonly riskLevel: "destructive";
        readonly description: "Create new direct message to a user";
        readonly irreversible: true;
    };
    readonly 'vendors.create': {
        readonly riskLevel: "write";
        readonly description: "Create new vendor";
    };
    readonly 'vendors.list': {
        readonly riskLevel: "read";
        readonly description: "List vendors";
    };
    readonly 'vendors.get': {
        readonly riskLevel: "read";
        readonly description: "Get vendor";
    };
    readonly 'vendors.update': {
        readonly riskLevel: "write";
        readonly description: "Update vendor";
    };
    readonly 'vendors.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete vendor";
        readonly irreversible: true;
    };
    readonly 'vendors.updateAttachment': {
        readonly riskLevel: "write";
        readonly description: "Update vendor attachment";
    };
    readonly 'vendors.removeAttachment': {
        readonly riskLevel: "destructive";
        readonly description: "Remove vendor attachment";
        readonly irreversible: true;
    };
    readonly 'vendors.createContact': {
        readonly riskLevel: "write";
        readonly description: "Create new contact";
    };
    readonly 'vendors.listContacts': {
        readonly riskLevel: "read";
        readonly description: "List contacts";
    };
    readonly 'vendors.getContact': {
        readonly riskLevel: "read";
        readonly description: "Get contact";
    };
    readonly 'vendors.updateContact': {
        readonly riskLevel: "write";
        readonly description: "Update contact";
    };
    readonly 'vendors.deleteContact': {
        readonly riskLevel: "destructive";
        readonly description: "Delete contact";
        readonly irreversible: true;
    };
    readonly 'vendors.updateThumbnail': {
        readonly riskLevel: "write";
        readonly description: "Update vendor's thumbnail";
    };
    readonly 'workOrders.create': {
        readonly riskLevel: "write";
        readonly description: "Create new work order";
    };
    readonly 'workOrders.list': {
        readonly riskLevel: "read";
        readonly description: "List work orders";
    };
    readonly 'workOrders.getByExternalId': {
        readonly riskLevel: "read";
        readonly description: "Get work order by external ID";
    };
    readonly 'workOrders.upsertByExternalId': {
        readonly riskLevel: "write";
        readonly description: "Create or update work order by external ID";
    };
    readonly 'workOrders.deleteByExternalId': {
        readonly riskLevel: "destructive";
        readonly description: "Delete work order by external ID";
        readonly irreversible: true;
    };
    readonly 'workOrders.get': {
        readonly riskLevel: "read";
        readonly description: "Get work order";
    };
    readonly 'workOrders.update': {
        readonly riskLevel: "write";
        readonly description: "Update work order";
    };
    readonly 'workOrders.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete workOrder";
        readonly irreversible: true;
    };
    readonly 'workOrders.updateAttachment': {
        readonly riskLevel: "write";
        readonly description: "Update work order attachment";
    };
    readonly 'workOrders.removeAttachment': {
        readonly riskLevel: "destructive";
        readonly description: "Remove work order attachment";
        readonly irreversible: true;
    };
    readonly 'workOrders.createCommentOnWorkOrder': {
        readonly riskLevel: "destructive";
        readonly description: "Create new comment on a work order";
        readonly irreversible: true;
    };
    readonly 'workOrders.listComments': {
        readonly riskLevel: "read";
        readonly description: "List work order comments";
    };
    readonly 'workOrders.createCostOnWorkOrder': {
        readonly riskLevel: "destructive";
        readonly description: "Create new cost on a work order";
        readonly irreversible: true;
    };
    readonly 'workOrders.getCostsInformation': {
        readonly riskLevel: "read";
        readonly description: "Get costs information";
    };
    readonly 'workOrders.sendAsEmail': {
        readonly riskLevel: "destructive";
        readonly description: "Send work order as an email";
        readonly irreversible: true;
    };
    readonly 'workOrders.updatePartStatus': {
        readonly riskLevel: "write";
        readonly description: "Update work order part status";
    };
    readonly 'workOrders.detachProcedureFromWorkOrder': {
        readonly riskLevel: "destructive";
        readonly description: "Detach procedure from work order";
        readonly irreversible: true;
    };
    readonly 'workOrders.deleteProcedureFieldAttachment': {
        readonly riskLevel: "destructive";
        readonly description: "Delete procedure field attachment";
        readonly irreversible: true;
    };
    readonly 'workOrders.updateProcedureFieldAttachment': {
        readonly riskLevel: "write";
        readonly description: "Update procedure field attachment";
    };
    readonly 'workOrders.updateStatus': {
        readonly riskLevel: "write";
        readonly description: "Update work order status";
    };
    readonly 'workOrders.listSubWorkOrders': {
        readonly riskLevel: "read";
        readonly description: "List sub work orders";
    };
    readonly 'workOrders.updateThumbnail': {
        readonly riskLevel: "write";
        readonly description: "Update work order's thumbnail";
    };
    readonly 'workPermits.sign': {
        readonly riskLevel: "destructive";
        readonly description: "Sign a work permit";
        readonly irreversible: true;
    };
    readonly 'workRequests.create': {
        readonly riskLevel: "write";
        readonly description: "Create work request";
    };
    readonly 'workRequests.list': {
        readonly riskLevel: "read";
        readonly description: "List work requests";
    };
    readonly 'workRequests.getByExternalId': {
        readonly riskLevel: "read";
        readonly description: "Get work request by external ID";
    };
    readonly 'workRequests.upsertByExternalId': {
        readonly riskLevel: "write";
        readonly description: "Create or update work request by external ID";
    };
    readonly 'workRequests.deleteByExternalId': {
        readonly riskLevel: "destructive";
        readonly description: "Delete work request by external ID";
        readonly irreversible: true;
    };
    readonly 'workRequests.get': {
        readonly riskLevel: "read";
        readonly description: "Get work request";
    };
    readonly 'workRequests.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete workRequest";
        readonly irreversible: true;
    };
    readonly 'workRequests.update': {
        readonly riskLevel: "write";
        readonly description: "Update work request";
    };
    readonly 'workRequests.updateAttachment': {
        readonly riskLevel: "write";
        readonly description: "Update work request attachment";
    };
    readonly 'workRequests.removeAttachment': {
        readonly riskLevel: "destructive";
        readonly description: "Remove work request attachment";
        readonly irreversible: true;
    };
    readonly 'workRequests.updateThumbnail': {
        readonly riskLevel: "write";
        readonly description: "Update work request's thumbnail";
    };
    readonly 'users.setWorkShifts': {
        readonly riskLevel: "write";
        readonly description: "Set user work shifts";
    };
    readonly 'customFields.create': {
        readonly riskLevel: "write";
        readonly description: "Create custom field";
    };
    readonly 'customFields.get': {
        readonly riskLevel: "read";
        readonly description: "List custom fields";
    };
    readonly 'customFields.updateEditCustomField': {
        readonly riskLevel: "write";
        readonly description: "Edit custom field";
    };
    readonly 'customFields.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete custom field";
        readonly irreversible: true;
    };
    readonly 'rootCauseAnalysisReports.list': {
        readonly riskLevel: "read";
        readonly description: "List root cause analysis reports";
    };
    readonly 'rootCauseAnalysisReports.get': {
        readonly riskLevel: "read";
        readonly description: "Get root cause analysis report";
    };
    readonly 'rotationSchedules.list': {
        readonly riskLevel: "read";
        readonly description: "List rotation schedules";
    };
    readonly 'rotationSchedules.create': {
        readonly riskLevel: "write";
        readonly description: "Create rotation schedule";
    };
    readonly 'rotationSchedules.get': {
        readonly riskLevel: "read";
        readonly description: "Get rotation schedule";
    };
    readonly 'rotationSchedules.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete rotation schedule";
        readonly irreversible: true;
    };
    readonly 'rotationSchedules.update': {
        readonly riskLevel: "write";
        readonly description: "Update rotation schedule";
    };
    readonly 'rotationSchedules.listAssignedUsers': {
        readonly riskLevel: "read";
        readonly description: "List rotation schedule assigned users";
    };
    readonly 'workRequestPortals.create': {
        readonly riskLevel: "write";
        readonly description: "Create new work request portal";
    };
    readonly 'workRequestPortals.list': {
        readonly riskLevel: "read";
        readonly description: "List work request portals";
    };
    readonly 'workRequestPortals.get': {
        readonly riskLevel: "read";
        readonly description: "Get work request portal";
    };
    readonly 'workRequestPortals.update': {
        readonly riskLevel: "write";
        readonly description: "Update work request portal";
    };
    readonly 'workRequestPortals.delete': {
        readonly riskLevel: "destructive";
        readonly description: "Delete work request portal";
        readonly irreversible: true;
    };
    readonly 'customers.list': {
        readonly riskLevel: "read";
        readonly description: "List customers";
    };
    readonly 'customers.create': {
        readonly riskLevel: "write";
        readonly description: "Create customer";
    };
    readonly 'customers.get': {
        readonly riskLevel: "read";
        readonly description: "Get customer";
    };
    readonly 'customers.update': {
        readonly riskLevel: "write";
        readonly description: "Update customer";
    };
};
//# sourceMappingURL=meta.d.ts.map