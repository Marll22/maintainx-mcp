export declare const MaintainxOperationFixtures: {
    readonly 'assets.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly name: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'assets.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly locationId: 1;
                readonly manufacturer: [];
                readonly model: [];
                readonly 'updatedAt[gte]': "2024-01-01T00:00:00.000Z";
                readonly 'updatedAt[lte]': "2024-01-01T00:00:00.000Z";
                readonly 'createdAt[gte]': "2024-01-01T00:00:00.000Z";
                readonly 'createdAt[lte]': "2024-01-01T00:00:00.000Z";
                readonly sort: "id";
                readonly expand: [];
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly assets: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'assets.getByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly asset: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'assets.upsertByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly asset: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'assets.deleteByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'assets.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly asset: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'assets.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly asset: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'assets.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'assets.updateAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'assets.removeAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'assets.updateThumbnail': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'assets.createStatus': {
        readonly input: {
            readonly path: {
                readonly assetId: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly assetStatus: {
                readonly id: 1;
                readonly status: "IGNORE";
                readonly startedAt: "2024-01-01T00:00:00.000Z";
            };
        };
    };
    readonly 'assetStatuses.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly assetId: [];
                readonly sort: "createdAt";
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly assetStatuses: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'assetStatuses.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly assetStatus: {
                readonly id: 1;
                readonly startedAt: "2024-01-01T00:00:00.000Z";
            };
        };
    };
    readonly 'assetCriticalities.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly label: "x";
                readonly level: 1;
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly assetCriticalities: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'assetCriticalities.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly assetCriticality: {
                readonly id: 1;
                readonly label: "x";
                readonly level: 1;
            };
        };
    };
    readonly 'assetCustomStatuses.createAssetCustomStatusType': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly baseAssetStatus: "IGNORE";
                readonly label: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'assetCustomStatuses.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly assetCustomStatuses: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'assetCustomStatuses.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly assetCustomStatus: {
                readonly baseAssetStatus: "IGNORE";
                readonly label: "x";
            };
        };
    };
    readonly 'assetCustomStatuses.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly label: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'assetCustomStatuses.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'categories.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly label: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'categories.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly categories: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'categories.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly category: {
                readonly id: 1;
                readonly label: "x";
            };
        };
    };
    readonly 'categories.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly category: {
                readonly label: "x";
            };
        };
    };
    readonly 'categories.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'conversations.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly type: [];
                readonly onlyNamed: false;
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly conversations: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'conversations.listMembers': {
        readonly input: {
            readonly path: {
                readonly id: "x";
            };
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly members: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'conversations.createMessageInConversation': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly content: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'versions.list': {
        readonly input: {};
        readonly output: [];
    };
    readonly 'locations.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly name: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'locations.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly name: "x";
                readonly expand: [];
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly locations: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'locations.getByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly location: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'locations.upsertByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly location: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'locations.deleteByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'locations.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly location: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'locations.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly location: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'locations.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'locations.updateAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'locations.removeAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'locations.updateThumbnail': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'maintenancePlans.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly name: "x";
                readonly recurrence: {
                    readonly type: "DAILY";
                };
                readonly workOrderBlueprintId: 1;
                readonly planningHorizon: {
                    readonly value: 1;
                    readonly unit: "DAY";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'maintenancePlans.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly maintenancePlans: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'maintenancePlans.createWorkOrderBlueprint': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly title: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'maintenancePlans.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly maintenancePlan: {
                readonly id: 1;
                readonly name: "x";
                readonly organizationId: 1;
                readonly startDate: "2024-01-01T00:00:00.000Z";
                readonly workOrderStartDatePadding: 1;
                readonly workOrderStartDateOffset: {
                    readonly value: 1;
                    readonly unit: "HOUR";
                };
                readonly workOrderStartDateFixedDay: 1;
                readonly blueprintEstimatedTime: 1;
                readonly triggerType: "CALENDAR";
                readonly intervalStrategy: "FIXED";
                readonly recurrence: {
                    readonly type: "DAILY";
                };
                readonly planningHorizon: {
                    readonly value: 1;
                    readonly unit: "DAY";
                };
                readonly workOrderBlueprintId: 1;
                readonly assets: [];
                readonly intervals: [];
                readonly nextCycleOccurrence: 1;
                readonly nextScheduledWorkOrderDueDate: "2024-01-01T00:00:00.000Z";
                readonly lastPlannedDueDate: "2024-01-01T00:00:00.000Z";
                readonly nextWorkOrderGenerationAt: "2024-01-01T00:00:00.000Z";
                readonly lastWorkOrderGeneratedAt: "2024-01-01T00:00:00.000Z";
                readonly creatorId: 1;
                readonly createdAt: "2024-01-01T00:00:00.000Z";
                readonly updatedAt: "2024-01-01T00:00:00.000Z";
                readonly archivedAt: "2024-01-01T00:00:00.000Z";
            };
        };
    };
    readonly 'maintenancePlans.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly maintenancePlan: {
                readonly id: 1;
                readonly name: "x";
                readonly organizationId: 1;
                readonly startDate: "2024-01-01T00:00:00.000Z";
                readonly workOrderStartDatePadding: 1;
                readonly workOrderStartDateOffset: {
                    readonly value: 1;
                    readonly unit: "HOUR";
                };
                readonly workOrderStartDateFixedDay: 1;
                readonly blueprintEstimatedTime: 1;
                readonly triggerType: "CALENDAR";
                readonly intervalStrategy: "FIXED";
                readonly recurrence: {
                    readonly type: "DAILY";
                };
                readonly planningHorizon: {
                    readonly value: 1;
                    readonly unit: "DAY";
                };
                readonly workOrderBlueprintId: 1;
                readonly assets: [];
                readonly intervals: [];
                readonly nextCycleOccurrence: 1;
                readonly nextScheduledWorkOrderDueDate: "2024-01-01T00:00:00.000Z";
                readonly lastPlannedDueDate: "2024-01-01T00:00:00.000Z";
                readonly nextWorkOrderGenerationAt: "2024-01-01T00:00:00.000Z";
                readonly lastWorkOrderGeneratedAt: "2024-01-01T00:00:00.000Z";
                readonly creatorId: 1;
                readonly createdAt: "2024-01-01T00:00:00.000Z";
                readonly updatedAt: "2024-01-01T00:00:00.000Z";
                readonly archivedAt: "2024-01-01T00:00:00.000Z";
            };
        };
    };
    readonly 'maintenancePlans.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'meterReadings.batchCreateMeterReadings': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: [];
            readonly organizationId: 1;
        };
        readonly output: [];
    };
    readonly 'meterReadings.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly meterReading: {
                readonly value: 1;
                readonly meterId: 1;
                readonly createdAt: "x";
            };
        };
    };
    readonly 'meters.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly name: "x";
                readonly unit: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'meters.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly measurementType: "MANUAL";
                readonly assets: [];
                readonly expand: [];
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly meters: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'meters.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly expand: [];
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly meter: {
                readonly id: 1;
                readonly assetId: 1;
                readonly locationId: 1;
                readonly creatorId: 1;
                readonly updaterId: 1;
                readonly name: "x";
                readonly uuid: "x";
                readonly description: "x";
                readonly measurementType: "MANUAL";
                readonly readingFrequency: {
                    readonly type: "SECONDLY";
                };
                readonly unit: "x";
                readonly createdAt: "x";
                readonly updatedAt: "x";
                readonly deletedAt: "2024-01-01T00:00:00.000Z";
            };
        };
    };
    readonly 'meters.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly meter: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'meters.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'meterTriggers.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly meterTrigger: {
                    readonly meterId: 1;
                    readonly amount: 1;
                    readonly condition: "DECREMENTED_BY";
                    readonly name: "x";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'meterTriggers.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly meters: [];
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly meterTriggers: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'meterTriggers.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly expand: [];
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly meterTrigger: {
                readonly id: 1;
                readonly meterId: 1;
                readonly organizationId: 1;
                readonly amount: 1;
                readonly condition: "DECREMENTED_BY";
                readonly createdAt: "2024-01-01T00:00:00.000Z";
                readonly creatorId: 1;
                readonly dataPoints: {};
                readonly deletedAt: "2024-01-01T00:00:00.000Z";
                readonly description: "x";
                readonly minDateForProcessing: "2024-01-01T00:00:00.000Z";
                readonly name: "x";
                readonly nextTriggerValue: 1;
                readonly period: 1;
                readonly state: "INACTIVE";
                readonly updatedAt: "2024-01-01T00:00:00.000Z";
                readonly workOrderTemplateId: 1;
            };
        };
    };
    readonly 'meterTriggers.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'meterTriggers.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'meterTriggers.updateWorkOrderTemplatesThumbnail': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'meterTriggers.updateWorkOrderTemplate': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'meterTriggers.updateWorkOrderTemplateAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'meterTriggers.removeWorkOrderTemplateAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'manufacturers.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly manufacturers: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'manufacturers.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly name: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'manufacturers.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly manufacturer: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'manufacturers.listModels': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly models: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'manufacturers.createModel': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly name: "x";
                readonly manufacturerId: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'manufacturers.getModel': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly model: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'organizations.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly organizations: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'parts.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly name: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'parts.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly partNumber: [];
                readonly 'updatedAt[gte]': "2024-01-01T00:00:00.000Z";
                readonly 'updatedAt[lte]': "2024-01-01T00:00:00.000Z";
                readonly 'createdAt[gte]': "2024-01-01T00:00:00.000Z";
                readonly 'createdAt[lte]': "2024-01-01T00:00:00.000Z";
                readonly sort: "id";
                readonly expand: [];
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly parts: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'parts.getByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly part: {
                readonly id: 1;
                readonly name: "x";
                readonly updatedAt: "2024-01-01T00:00:00.000Z";
                readonly createdAt: "2024-01-01T00:00:00.000Z";
            };
        };
    };
    readonly 'parts.upsertByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly part: {
                readonly id: 1;
                readonly name: "x";
                readonly updatedAt: "2024-01-01T00:00:00.000Z";
                readonly createdAt: "2024-01-01T00:00:00.000Z";
            };
        };
    };
    readonly 'parts.deleteByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'parts.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly part: {
                readonly id: 1;
                readonly name: "x";
                readonly updatedAt: "2024-01-01T00:00:00.000Z";
                readonly createdAt: "2024-01-01T00:00:00.000Z";
            };
        };
    };
    readonly 'parts.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly part: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'parts.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'parts.updateAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'parts.removeAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'parts.updateThumbnail': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'partTransferRequests.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly quantityRequested: 1;
                readonly sourcePartId: 1;
                readonly destinationPartId: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'partTransferRequests.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly statuses: [];
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly partTransferRequests: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'partTransferRequests.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly partTransferRequest: {
                readonly id: 1;
                readonly destinationOrganizationId: 1;
                readonly sourceOrganizationId: 1;
                readonly sourcePartId: 1;
                readonly destinationPartId: 1;
                readonly quantityRequested: 1;
            };
        };
    };
    readonly 'partTransferRequests.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly status: "APPROVED";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly partTransferRequest: {
                readonly id: 1;
                readonly destinationOrganizationId: 1;
                readonly sourceOrganizationId: 1;
                readonly sourcePartId: 1;
                readonly destinationPartId: 1;
                readonly quantityRequested: 1;
            };
        };
    };
    readonly 'purchaseOrders.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly vendorId: 1;
                readonly items: [];
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
            readonly status: "APPROVED";
            readonly items: [];
        };
    };
    readonly 'purchaseOrders.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly 'updatedAt[gte]': "2024-01-01T00:00:00.000Z";
                readonly 'updatedAt[lte]': "2024-01-01T00:00:00.000Z";
                readonly 'createdAt[gte]': "2024-01-01T00:00:00.000Z";
                readonly 'createdAt[lte]': "2024-01-01T00:00:00.000Z";
                readonly statuses: [];
                readonly statusesV2: [];
                readonly sort: "id";
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly purchaseOrders: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'purchaseOrders.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly purchaseOrder: {
                readonly id: 1;
                readonly note: "x";
                readonly title: "x";
                readonly reviewNote: "x";
                readonly dueDate: "x";
                readonly creatorId: 1;
                readonly vendorId: 1;
                readonly autoGeneratedNumber: 1;
                readonly overrideNumber: "x";
                readonly approverId: 1;
                readonly approvalDate: "x";
                readonly createdAt: "2024-01-01T00:00:00.000Z";
                readonly updatedAt: "x";
                readonly deletedAt: "2024-01-01T00:00:00.000Z";
                readonly items: [];
                readonly costs: [];
                readonly thumbnail: {
                    readonly id: 1;
                    readonly mimeType: "x";
                    readonly fileName: "x";
                    readonly url: "x";
                    readonly createdAt: "2024-01-01T00:00:00.000Z";
                };
                readonly attachments: [];
                readonly vendorContactIds: [];
                readonly shippingAddress: {
                    readonly city: "x";
                    readonly country: "x";
                    readonly postalCode: "x";
                    readonly state: "x";
                    readonly street: "x";
                };
                readonly billingAddress: {
                    readonly city: "x";
                    readonly country: "x";
                    readonly postalCode: "x";
                    readonly state: "x";
                    readonly street: "x";
                };
                readonly extraFields: {};
                readonly status: "APPROVED";
            };
        };
    };
    readonly 'purchaseOrders.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly purchaseOrder: {
                readonly id: 1;
                readonly status: "APPROVED";
                readonly items: [];
            };
        };
    };
    readonly 'purchaseOrders.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'purchaseOrders.updateAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'purchaseOrders.removeAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'purchaseOrders.createCommentOnPurchaseOrder': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly content: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'purchaseOrders.listComments': {
        readonly input: {
            readonly path: {
                readonly id: "x";
            };
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly comments: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'purchaseOrders.sendAsEmail': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'purchaseOrders.fulfillFulfillment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly items: [];
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly purchaseOrder: {
                readonly id: 1;
                readonly status: "APPROVED";
                readonly items: [];
            };
        };
    };
    readonly 'purchaseOrders.updateStatus': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly status: "APPROVED";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly purchaseOrder: {
                readonly id: 1;
                readonly status: "APPROVED";
                readonly items: [];
            };
        };
    };
    readonly 'purchaseOrders.updateThumbnail': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'procedureTemplates.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly title: "x";
                readonly fields: [];
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
            readonly fields: [];
        };
    };
    readonly 'procedureTemplates.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly expand: [];
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly procedureTemplates: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'procedureTemplates.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly expand: [];
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly procedureTemplate: {
                readonly id: 1;
                readonly title: "x";
                readonly createdAt: "2024-01-01T00:00:00.000Z";
                readonly deletedAt: "2024-01-01T00:00:00.000Z";
                readonly updatedAt: "2024-01-01T00:00:00.000Z";
            };
        };
    };
    readonly 'procedureTemplates.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'procedureTemplates.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'procedureTemplateRows.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly row: {
                readonly id: 1;
                readonly label: "x";
                readonly type: "NUMBER";
            };
        };
    };
    readonly 'procedureTemplateRows.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'procedureTemplateRows.removeAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'procedureTemplateRows.updateAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'subscriptionsWebhooks.createSubscription': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly type: "API_TOKEN_CREATED";
                readonly url: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
            readonly status: "VALID";
        };
    };
    readonly 'subscriptionsWebhooks.getSubscription': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly subscription: {
                readonly id: 1;
                readonly type: "API_TOKEN_CREATED";
                readonly url: "x";
                readonly status: "VALID";
            };
        };
    };
    readonly 'subscriptionsWebhooks.updateSubscription': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly subscription: {
                readonly id: 1;
                readonly type: "API_TOKEN_CREATED";
                readonly url: "x";
                readonly status: "VALID";
            };
        };
    };
    readonly 'subscriptionsWebhooks.removeSubscription': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'subscriptionsWebhooks.getSecretInformation': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly secret: "x";
        };
    };
    readonly 'teams.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly name: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'teams.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly teams: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'teams.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly team: {
                readonly id: 1;
                readonly name: "x";
                readonly membersCount: 1;
            };
        };
    };
    readonly 'teams.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly team: {
                readonly id: 1;
                readonly name: "x";
                readonly membersCount: 1;
            };
        };
    };
    readonly 'teams.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'teams.addUserToTeam': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'teams.listMembers': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly members: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'teams.updateMember': {
        readonly input: {
            readonly path: {
                readonly teamId: 1;
                readonly userId: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly member: {
                readonly id: 1;
                readonly teamRole: "ADMIN";
            };
        };
    };
    readonly 'teams.removeUserFromTeam': {
        readonly input: {
            readonly path: {
                readonly teamId: 1;
                readonly userId: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'users.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly firstName: "x";
                readonly lastName: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'users.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly onlyAssignable: false;
                readonly email: [];
                readonly expand: [];
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly users: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'users.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly user: {
                readonly id: 1;
                readonly firstName: "x";
                readonly lastName: "x";
            };
        };
    };
    readonly 'users.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly user: {
                readonly id: 1;
            };
        };
    };
    readonly 'users.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'users.createDirectMessageToUser': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly content: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly conversationId: 1;
        };
    };
    readonly 'vendors.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly name: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'vendors.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly expand: [];
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly vendors: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'vendors.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly vendor: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'vendors.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly vendor: {
                readonly id: 1;
                readonly name: "x";
            };
        };
    };
    readonly 'vendors.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'vendors.updateAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'vendors.removeAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'vendors.createContact': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly name: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
            readonly name: "x";
            readonly role: "x";
            readonly email: "x";
            readonly phoneNumber: "x";
            readonly extension: "x";
            readonly vendorId: 1;
        };
    };
    readonly 'vendors.listContacts': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly contacts: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'vendors.getContact': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly contactId: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly vendorContact: {
                readonly id: 1;
                readonly name: "x";
                readonly role: "x";
                readonly email: "x";
                readonly phoneNumber: "x";
                readonly extension: "x";
                readonly vendorId: 1;
            };
        };
    };
    readonly 'vendors.updateContact': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly contactId: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly contact: {
                readonly id: 1;
                readonly name: "x";
                readonly role: "x";
                readonly email: "x";
                readonly phoneNumber: "x";
                readonly extension: "x";
                readonly vendorId: 1;
            };
        };
    };
    readonly 'vendors.deleteContact': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly contactId: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'vendors.updateThumbnail': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'workOrders.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly title: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'workOrders.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly title: "x";
                readonly assets: [];
                readonly notAssets: [];
                readonly locations: [];
                readonly notLocations: [];
                readonly parts: [];
                readonly notParts: [];
                readonly vendors: [];
                readonly notVendors: [];
                readonly assignees: [];
                readonly teams: [];
                readonly categories: [];
                readonly notCategories: [];
                readonly priorities: [];
                readonly statuses: [];
                readonly partStatuses: [];
                readonly parentSubWorkOrderTypes: [];
                readonly show_upcoming: false;
                readonly 'updatedAt[gte]': "2024-01-01T00:00:00.000Z";
                readonly 'updatedAt[lte]': "2024-01-01T00:00:00.000Z";
                readonly 'createdAt[gte]': "2024-01-01T00:00:00.000Z";
                readonly 'createdAt[lte]': "2024-01-01T00:00:00.000Z";
                readonly sortField: "updatedAt";
                readonly sort: "updatedAt";
                readonly expand: [];
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly workOrders: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'workOrders.getByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly query: {
                readonly expand: [];
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly workOrder: {
                readonly updatedAt: "2024-01-01T00:00:00.000Z";
                readonly status: "OPEN";
                readonly title: "x";
                readonly createdAt: "2024-01-01T00:00:00.000Z";
                readonly creatorId: 1;
                readonly id: 1;
                readonly sequentialId: 1;
                readonly organizationId: 1;
            };
        };
    };
    readonly 'workOrders.upsertByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly query: {
                readonly expand: [];
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'workOrders.deleteByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'workOrders.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly expand: [];
                readonly useSequentialId: false;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly workOrder: {
                readonly updatedAt: "2024-01-01T00:00:00.000Z";
                readonly status: "OPEN";
                readonly title: "x";
                readonly createdAt: "2024-01-01T00:00:00.000Z";
                readonly creatorId: 1;
                readonly id: 1;
                readonly sequentialId: 1;
                readonly organizationId: 1;
            };
        };
    };
    readonly 'workOrders.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly expand: [];
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'workOrders.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'workOrders.updateAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'workOrders.removeAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'workOrders.createCommentOnWorkOrder': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly content: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'workOrders.listComments': {
        readonly input: {
            readonly path: {
                readonly id: "x";
            };
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly comments: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'workOrders.createCostOnWorkOrder': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly type: "EXPENSE";
                readonly costType: "LABOR";
                readonly costPerUnit: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly total: 1;
            readonly id: 1;
        };
    };
    readonly 'workOrders.getCostsInformation': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly costs: {
                readonly total: 1;
                readonly rows: [];
            };
        };
    };
    readonly 'workOrders.sendAsEmail': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'workOrders.updatePartStatus': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly partStatus: "NO_PARTS";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly workOrder: {
                readonly updatedAt: "2024-01-01T00:00:00.000Z";
                readonly status: "OPEN";
                readonly title: "x";
                readonly createdAt: "2024-01-01T00:00:00.000Z";
                readonly creatorId: 1;
                readonly id: 1;
                readonly sequentialId: 1;
                readonly organizationId: 1;
            };
        };
    };
    readonly 'workOrders.detachProcedureFromWorkOrder': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'workOrders.deleteProcedureFieldAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly index: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'workOrders.updateProcedureFieldAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly index: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'workOrders.updateStatus': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly status: "OPEN";
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'workOrders.listSubWorkOrders': {
        readonly input: {
            readonly path: {
                readonly id: "x";
            };
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly expand: [];
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly subworkorders: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'workOrders.updateThumbnail': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'workPermits.sign': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly externalLinkUuid: "x";
                readonly signerName: "x";
            };
        };
        readonly output: {
            readonly success: false;
            readonly workPermit: {
                readonly id: 1;
                readonly status: "x";
            };
            readonly workOrder: {
                readonly id: 1;
                readonly blockedByWorkPermitReason: "x";
            };
        };
    };
    readonly 'workRequests.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly title: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'workRequests.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly title: "x";
                readonly assets: [];
                readonly locations: [];
                readonly priorities: [];
                readonly statuses: [];
                readonly expand: [];
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly workRequests: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'workRequests.getByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly query: {
                readonly expand: [];
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly workRequest: {
                readonly id: 1;
                readonly priority: "NONE";
                readonly title: "x";
                readonly requestStatus: "PENDING";
            };
        };
    };
    readonly 'workRequests.upsertByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly workRequest: {
                readonly id: 1;
                readonly title: "x";
                readonly priority: "NONE";
                readonly requestStatus: "PENDING";
            };
        };
    };
    readonly 'workRequests.deleteByExternalId': {
        readonly input: {
            readonly path: {
                readonly externalId: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'workRequests.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly expand: [];
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly workRequest: {
                readonly id: 1;
                readonly priority: "NONE";
                readonly title: "x";
                readonly requestStatus: "PENDING";
            };
        };
    };
    readonly 'workRequests.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'workRequests.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly workRequest: {
                readonly id: 1;
                readonly title: "x";
                readonly priority: "NONE";
                readonly requestStatus: "PENDING";
            };
        };
    };
    readonly 'workRequests.updateAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'workRequests.removeAttachment': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'workRequests.updateThumbnail': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly filename: "x";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly file: {
                    readonly base64: "Zg==";
                    readonly filename: "maintainx-fixture.bin";
                    readonly contentType: "application/octet-stream";
                };
            };
            readonly organizationId: 1;
        };
        readonly output: {};
    };
    readonly 'users.setWorkShifts': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly workShifts: [];
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'customFields.create': {
        readonly input: {
            readonly path: {
                readonly entity: "assets";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly fields: [];
            };
            readonly organizationId: 1;
        };
        readonly output: [];
    };
    readonly 'customFields.get': {
        readonly input: {
            readonly path: {
                readonly entity: "assets";
            };
            readonly organizationIds: "1,2";
        };
        readonly output: [];
    };
    readonly 'customFields.updateEditCustomField': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly entity: "assets";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly field: {};
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'customFields.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
                readonly entity: "assets";
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'rootCauseAnalysisReports.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly assets: [];
                readonly statuses: [];
                readonly creators: [];
                readonly archived: false;
                readonly createdAfter: "2024-01-01T00:00:00.000Z";
                readonly createdBefore: "2024-01-01T00:00:00.000Z";
                readonly expand: [];
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly rootCauseAnalysisReports: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'rootCauseAnalysisReports.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly expand: [];
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly rootCauseAnalysisReport: {
                readonly id: 1;
                readonly status: "DONE";
                readonly mainAssetId: 1;
                readonly mainAssetStatusId: 1;
                readonly createdAt: "2024-01-01T00:00:00.000Z";
                readonly updatedAt: "2024-01-01T00:00:00.000Z";
                readonly completedAt: "2024-01-01T00:00:00.000Z";
                readonly incidentStartedAt: "2024-01-01T00:00:00.000Z";
                readonly incidentEndedAt: "2024-01-01T00:00:00.000Z";
                readonly incidentDuration: 1;
                readonly repairTime: 1;
                readonly notes: {
                    readonly text: "x";
                };
                readonly creatorId: 1;
                readonly updaterId: 1;
                readonly archivedAt: "2024-01-01T00:00:00.000Z";
                readonly relatedAssetIds: [];
                readonly workOrderIds: [];
            };
        };
    };
    readonly 'rotationSchedules.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly rotationSchedules: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'rotationSchedules.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly name: "x";
                readonly startDate: "2024-01-01T00:00:00.000Z";
                readonly days: [{
                    readonly dayIndex: 1;
                    readonly dayType: "WORKING";
                    readonly seconds: 1;
                }];
                readonly userIds: [];
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'rotationSchedules.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly rotationSchedule: {
                readonly id: 1;
                readonly organizationId: 1;
                readonly name: "x";
                readonly startDate: "2024-01-01T00:00:00.000Z";
                readonly days: [{
                    readonly dayIndex: 1;
                    readonly dayType: "WORKING";
                    readonly seconds: 1;
                }];
                readonly isDefault: false;
                readonly assignedUsersCount: 1;
            };
        };
    };
    readonly 'rotationSchedules.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'rotationSchedules.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly rotationSchedule: {
                readonly id: 1;
                readonly organizationId: 1;
                readonly name: "x";
                readonly startDate: "2024-01-01T00:00:00.000Z";
                readonly days: [{
                    readonly dayIndex: 1;
                    readonly dayType: "WORKING";
                    readonly seconds: 1;
                }];
                readonly isDefault: false;
                readonly assignedUsersCount: 1;
            };
        };
    };
    readonly 'rotationSchedules.listAssignedUsers': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly assignedusers: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'workRequestPortals.create': {
        readonly input: {
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {
                readonly title: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'workRequestPortals.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly workRequestPortals: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'workRequestPortals.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly workRequestPortal: {
                readonly id: 1;
            };
        };
    };
    readonly 'workRequestPortals.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly workRequestPortal: {
                readonly id: 1;
                readonly title: "x";
            };
        };
    };
    readonly 'workRequestPortals.delete': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly query: {
                readonly skipWebhook: false;
            };
            readonly organizationId: 1;
        };
        readonly output: undefined;
    };
    readonly 'customers.list': {
        readonly input: {
            readonly query: {
                readonly cursor: "x";
                readonly limit: 1;
                readonly expand: [];
            };
            readonly organizationIds: "1,2";
        };
        readonly output: {
            readonly customers: [];
            readonly nextCursor: "x";
            readonly nextPageUrl: "x";
        };
    };
    readonly 'customers.create': {
        readonly input: {
            readonly body: {
                readonly name: "x";
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly id: 1;
        };
    };
    readonly 'customers.get': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly organizationId: 1;
        };
        readonly output: {
            readonly customer: {
                readonly id: 1;
                readonly name: "x";
                readonly description: "x";
                readonly archivedAt: "2024-01-01T00:00:00.000Z";
                readonly createdAt: "2024-01-01T00:00:00.000Z";
                readonly updatedAt: "2024-01-01T00:00:00.000Z";
                readonly extraFields: {};
            };
        };
    };
    readonly 'customers.update': {
        readonly input: {
            readonly path: {
                readonly id: 1;
            };
            readonly body: {};
            readonly organizationId: 1;
        };
        readonly output: {
            readonly customer: {
                readonly id: 1;
                readonly name: "x";
                readonly description: "x";
                readonly archivedAt: "2024-01-01T00:00:00.000Z";
                readonly createdAt: "2024-01-01T00:00:00.000Z";
                readonly updatedAt: "2024-01-01T00:00:00.000Z";
                readonly extraFields: {};
            };
        };
    };
};
//# sourceMappingURL=fixtures.d.ts.map