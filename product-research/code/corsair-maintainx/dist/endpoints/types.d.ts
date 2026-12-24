import { z } from 'zod';
export declare const MaintainxFileInputSchema: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
    url: z.ZodString;
    filename: z.ZodOptional<z.ZodString>;
    contentType: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    base64: z.ZodString;
    filename: z.ZodOptional<z.ZodString>;
    contentType: z.ZodOptional<z.ZodString>;
}, z.core.$strict>]>;
export declare const MaintainxEndpointInputSchemas: {
    readonly 'assets.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            criticalityId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assetTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            serialNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            depreciation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                accumulatedDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                annualDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                depreciationStartDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                currentBookValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchasePrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchaseDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                salvageValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                usefulLifeYears: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                yearsDepreciated: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                archivedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            manufacturer: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
            model: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assets.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            locationId: z.ZodOptional<z.ZodNumber>;
            manufacturer: z.ZodOptional<z.ZodArray<z.ZodString>>;
            model: z.ZodOptional<z.ZodArray<z.ZodString>>;
            'updatedAt[gte]': z.ZodOptional<z.ZodString>;
            'updatedAt[lte]': z.ZodOptional<z.ZodString>;
            'createdAt[gte]': z.ZodOptional<z.ZodString>;
            'createdAt[lte]': z.ZodOptional<z.ZodString>;
            customFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>>;
            sort: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"id">, z.ZodLiteral<"createdAt">, z.ZodLiteral<"updatedAt">, z.ZodLiteral<"-id">, z.ZodLiteral<"-createdAt">, z.ZodLiteral<"-updatedAt">]>>;
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"barcode">, z.ZodLiteral<"team_ids">, z.ZodLiteral<"asset_types">, z.ZodLiteral<"extra_fields">, z.ZodLiteral<"vendor_ids">, z.ZodLiteral<"depreciation">, z.ZodLiteral<"status">, z.ZodLiteral<"manufacturer">, z.ZodLiteral<"model">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'assets.getByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assets.upsertByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            criticalityId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assetTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            serialNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            depreciation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                accumulatedDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                annualDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                depreciationStartDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                currentBookValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchasePrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchaseDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                salvageValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                usefulLifeYears: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                yearsDepreciated: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                archivedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
            manufacturer: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
            model: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assets.deleteByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assets.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assets.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            criticalityId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assetTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            serialNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            depreciation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                accumulatedDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                annualDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                depreciationStartDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                currentBookValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchasePrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchaseDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                salvageValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                usefulLifeYears: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                yearsDepreciated: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                archivedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            manufacturer: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
            model: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assets.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assets.updateAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assets.removeAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assets.updateThumbnail': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assets.createStatus': z.ZodObject<{
        path: z.ZodObject<{
            assetId: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            status: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>>;
            customStatusId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
            startedAt: z.ZodOptional<z.ZodString>;
            endedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assetStatuses.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            assetId: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            sort: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"createdAt">, z.ZodLiteral<"updatedAt">, z.ZodLiteral<"startedAt">, z.ZodLiteral<"endedAt">, z.ZodLiteral<"-createdAt">, z.ZodLiteral<"-updatedAt">, z.ZodLiteral<"-startedAt">, z.ZodLiteral<"-endedAt">]>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'assetStatuses.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            status: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>>;
            customStatusId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
            startedAt: z.ZodOptional<z.ZodString>;
            endedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assetCriticalities.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            label: z.ZodOptional<z.ZodString>;
            level: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'assetCriticalities.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assetCustomStatuses.createAssetCustomStatusType': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            label: z.ZodString;
            baseAssetStatus: z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assetCustomStatuses.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'assetCustomStatuses.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assetCustomStatuses.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            label: z.ZodString;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'assetCustomStatuses.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'categories.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'categories.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'categories.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'categories.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'categories.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'conversations.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            type: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"GROUP">, z.ZodLiteral<"DM">, z.ZodLiteral<"TEAM">]>>>;
            onlyNamed: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'conversations.listMembers': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'conversations.createMessageInConversation': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            content: z.ZodString;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'versions.list': z.ZodObject<{}, z.core.$strict>;
    readonly 'locations.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'locations.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            name: z.ZodOptional<z.ZodString>;
            customFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>>;
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"extra_fields">, z.ZodLiteral<"team_ids">, z.ZodLiteral<"vendor_ids">, z.ZodLiteral<"barcode">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'locations.getByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'locations.upsertByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'locations.deleteByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'locations.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'locations.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'locations.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'locations.updateAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'locations.removeAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'locations.updateThumbnail': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'maintenancePlans.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodString;
            recurrence: z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodNumber;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">, z.ZodLiteral<"SUNDAY">]>>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodNumber;
                day: z.ZodNumber;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodNumber;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodNumber;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY_BY_WEEKDAY">;
                interval: z.ZodNumber;
                weekOfMonth: z.ZodUnion<readonly [z.ZodLiteral<"FIRST">, z.ZodLiteral<"SECOND">, z.ZodLiteral<"THIRD">, z.ZodLiteral<"FOURTH">, z.ZodLiteral<"LAST">]>;
                dayOfWeek: z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>;
            }, z.core.$strict>]>;
            startDate: z.ZodOptional<z.ZodString>;
            workOrderBlueprintId: z.ZodNumber;
            workOrderStartDatePadding: z.ZodOptional<z.ZodNumber>;
            workOrderStartDateOffset: z.ZodOptional<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strict>>;
            planningHorizon: z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">, z.ZodLiteral<"MONTH">, z.ZodLiteral<"YEAR">]>;
            }, z.core.$strict>;
            triggerType: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"CALENDAR">, z.ZodLiteral<"METER">, z.ZodLiteral<"CALENDAR_OR_METER">]>>;
            intervalStrategy: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"FIXED">, z.ZodLiteral<"FLOATING">]>>;
            meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterTriggerCondition: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"INCREASED_BY">, z.ZodLiteral<"DECREASED_BY">]>>>;
            meterIntervalValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterHorizonValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterNextDueValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterGenerationStartOffset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strict>>>;
            meterGenerationDueOffset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strict>>>;
            planAssets: z.ZodOptional<z.ZodArray<z.ZodObject<{
                assetId: z.ZodNumber;
            }, z.core.$strict>>>;
            intervals: z.ZodOptional<z.ZodArray<z.ZodObject<{
                interval: z.ZodNumber;
                workOrderBlueprintId: z.ZodNumber;
            }, z.core.$strict>>>;
            nextCycleOccurrence: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'maintenancePlans.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'maintenancePlans.createWorkOrderBlueprint': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            title: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            estimatedTime: z.ZodOptional<z.ZodNumber>;
            procedureBlueprintIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            userIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            partsUsed: z.ZodOptional<z.ZodArray<z.ZodObject<{
                partId: z.ZodNumber;
                quantityUsed: z.ZodNumber;
            }, z.core.$strict>>>;
            tagIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            customFieldValues: z.ZodOptional<z.ZodArray<z.ZodObject<{
                workOrderFieldId: z.ZodNumber;
                value: z.ZodString;
            }, z.core.$strict>>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'maintenancePlans.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'maintenancePlans.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            recurrence: z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodNumber;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">, z.ZodLiteral<"SUNDAY">]>>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodNumber;
                day: z.ZodNumber;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodNumber;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodNumber;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY_BY_WEEKDAY">;
                interval: z.ZodNumber;
                weekOfMonth: z.ZodUnion<readonly [z.ZodLiteral<"FIRST">, z.ZodLiteral<"SECOND">, z.ZodLiteral<"THIRD">, z.ZodLiteral<"FOURTH">, z.ZodLiteral<"LAST">]>;
                dayOfWeek: z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>;
            }, z.core.$strict>]>>;
            startDate: z.ZodOptional<z.ZodString>;
            workOrderBlueprintId: z.ZodOptional<z.ZodNumber>;
            workOrderStartDatePadding: z.ZodOptional<z.ZodNumber>;
            workOrderStartDateOffset: z.ZodOptional<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strict>>;
            planningHorizon: z.ZodOptional<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">, z.ZodLiteral<"MONTH">, z.ZodLiteral<"YEAR">]>;
            }, z.core.$strict>>;
            triggerType: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"CALENDAR">, z.ZodLiteral<"METER">, z.ZodLiteral<"CALENDAR_OR_METER">]>>;
            intervalStrategy: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"FIXED">, z.ZodLiteral<"FLOATING">]>>;
            meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterTriggerCondition: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"INCREASED_BY">, z.ZodLiteral<"DECREASED_BY">]>>>;
            meterIntervalValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterHorizonValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterNextDueValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterGenerationStartOffset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strict>>>;
            meterGenerationDueOffset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strict>>>;
            nextWorkOrderToGenerateDueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            addedPlanAssets: z.ZodOptional<z.ZodArray<z.ZodObject<{
                assetId: z.ZodNumber;
            }, z.core.$strict>>>;
            removedPlanAssetIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            addedUpdatedIntervals: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                interval: z.ZodNumber;
                workOrderBlueprintId: z.ZodNumber;
            }, z.core.$strict>>>;
            removedIntervalIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            nextCycleOccurrence: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'maintenancePlans.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meterReadings.batchCreateMeterReadings': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodArray<z.ZodObject<{
            meterId: z.ZodNumber;
            value: z.ZodNumber;
            readingDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meterReadings.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meters.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            measurementType: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"MANUAL">, z.ZodLiteral<"IOT_DEVICE">, z.ZodLiteral<"AUTOMATED_SENSOR">]>>;
            readingFrequency: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"SECONDLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MINUTLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"HOURLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>]>>>;
            unit: z.ZodString;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meters.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            measurementType: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"MANUAL">, z.ZodLiteral<"IOT_DEVICE">, z.ZodLiteral<"AUTOMATED_SENSOR">]>>;
            assets: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"asset">, z.ZodLiteral<"location">, z.ZodLiteral<"last_reading">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'meters.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"asset">, z.ZodLiteral<"location">, z.ZodLiteral<"last_reading">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meters.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            name: z.ZodOptional<z.ZodString>;
            readingFrequency: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"SECONDLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MINUTLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"HOURLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>]>>>;
            unit: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meters.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meterTriggers.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            meterTrigger: z.ZodObject<{
                meterId: z.ZodNumber;
                workOrderTemplateId: z.ZodOptional<z.ZodNumber>;
                amount: z.ZodNumber;
                condition: z.ZodUnion<readonly [z.ZodLiteral<"DECREMENTED_BY">, z.ZodLiteral<"INCREMENTED_BY">, z.ZodLiteral<"IS_EQUAL">, z.ZodLiteral<"IS_GREATER">, z.ZodLiteral<"IS_LESS">, z.ZodLiteral<"INCREMENTED_BY_BASED_ON_LAST_READING">, z.ZodLiteral<"DECREMENTED_BY_BASED_ON_LAST_READING">]>;
                dataPoints: z.ZodOptional<z.ZodObject<{
                    numerator: z.ZodNumber;
                    denominator: z.ZodNumber;
                }, z.core.$strict>>;
                description: z.ZodOptional<z.ZodString>;
                minDateForProcessing: z.ZodOptional<z.ZodString>;
                name: z.ZodString;
                nextTriggerValue: z.ZodOptional<z.ZodNumber>;
                period: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strict>;
            workOrderTemplate: z.ZodOptional<z.ZodObject<{
                procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                saveProcedureAsTemplate: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                title: z.ZodOptional<z.ZodString>;
                data: z.ZodOptional<z.ZodObject<{
                    assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    assigneeIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    dueDate: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        type: z.ZodOptional<z.ZodLiteral<"OFFSET">>;
                        offset: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strict>>>;
                    locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    partsUsed: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                        partId: z.ZodOptional<z.ZodNumber>;
                        quantityUsed: z.ZodOptional<z.ZodNumber>;
                        locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        copyOnRecurring: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NoCopy">, z.ZodLiteral<"Copy">, z.ZodLiteral<"Default">]>>;
                    }, z.core.$strict>>>>;
                    priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
                    procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        id: z.ZodOptional<z.ZodNumber>;
                        title: z.ZodString;
                        fields: z.ZodArray<z.ZodObject<{
                            label: z.ZodString;
                            type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                            choices: z.ZodOptional<z.ZodArray<z.ZodString>>;
                            urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                                label: z.ZodOptional<z.ZodString>;
                                link: z.ZodString;
                            }, z.core.$strict>>>;
                            meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            isDateAndTime: z.ZodOptional<z.ZodBoolean>;
                            index: z.ZodOptional<z.ZodNumber>;
                        }, z.core.$strict>>;
                    }, z.core.$strict>>>;
                    tagsIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    title: z.ZodOptional<z.ZodString>;
                    vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                }, z.core.$strict>>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meterTriggers.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            meters: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'meterTriggers.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            expand: z.ZodOptional<z.ZodArray<z.ZodLiteral<"work_order_template">>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meterTriggers.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            meterTrigger: z.ZodOptional<z.ZodObject<{
                meterId: z.ZodOptional<z.ZodNumber>;
                workOrderTemplateId: z.ZodOptional<z.ZodNumber>;
                amount: z.ZodOptional<z.ZodNumber>;
                condition: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"DECREMENTED_BY">, z.ZodLiteral<"INCREMENTED_BY">, z.ZodLiteral<"IS_EQUAL">, z.ZodLiteral<"IS_GREATER">, z.ZodLiteral<"IS_LESS">, z.ZodLiteral<"INCREMENTED_BY_BASED_ON_LAST_READING">, z.ZodLiteral<"DECREMENTED_BY_BASED_ON_LAST_READING">]>>;
                dataPoints: z.ZodOptional<z.ZodObject<{
                    numerator: z.ZodNumber;
                    denominator: z.ZodNumber;
                }, z.core.$strict>>;
                description: z.ZodOptional<z.ZodString>;
                minDateForProcessing: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                nextTriggerValue: z.ZodOptional<z.ZodNumber>;
                period: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meterTriggers.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meterTriggers.updateWorkOrderTemplatesThumbnail': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meterTriggers.updateWorkOrderTemplate': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodOptional<z.ZodObject<{
            procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            saveProcedureAsTemplate: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            title: z.ZodOptional<z.ZodString>;
            data: z.ZodOptional<z.ZodObject<{
                assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                assigneeIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                dueDate: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    type: z.ZodOptional<z.ZodLiteral<"OFFSET">>;
                    offset: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partsUsed: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                    partId: z.ZodOptional<z.ZodNumber>;
                    quantityUsed: z.ZodOptional<z.ZodNumber>;
                    locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    copyOnRecurring: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NoCopy">, z.ZodLiteral<"Copy">, z.ZodLiteral<"Default">]>>;
                }, z.core.$strict>>>>;
                priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
                procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    title: z.ZodString;
                    fields: z.ZodArray<z.ZodObject<{
                        label: z.ZodString;
                        type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        choices: z.ZodOptional<z.ZodArray<z.ZodString>>;
                        urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            label: z.ZodOptional<z.ZodString>;
                            link: z.ZodString;
                        }, z.core.$strict>>>;
                        meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        isDateAndTime: z.ZodOptional<z.ZodBoolean>;
                        index: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strict>>;
                }, z.core.$strict>>>;
                tagsIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                title: z.ZodOptional<z.ZodString>;
                vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meterTriggers.updateWorkOrderTemplateAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'meterTriggers.removeWorkOrderTemplateAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'manufacturers.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'manufacturers.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodString;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'manufacturers.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'manufacturers.listModels': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'manufacturers.createModel': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodString;
            manufacturerId: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'manufacturers.getModel': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'organizations.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'parts.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            availableQuantity: z.ZodOptional<z.ZodNumber>;
            minimumQuantity: z.ZodOptional<z.ZodNumber>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locations: z.ZodOptional<z.ZodArray<z.ZodObject<{
                locationId: z.ZodNumber;
                availableQuantity: z.ZodOptional<z.ZodNumber>;
                minimumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                maximumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
            partTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            assetIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                vendorId: z.ZodOptional<z.ZodNumber>;
                partNumber: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'parts.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            partNumber: z.ZodOptional<z.ZodArray<z.ZodString>>;
            'updatedAt[gte]': z.ZodOptional<z.ZodString>;
            'updatedAt[lte]': z.ZodOptional<z.ZodString>;
            'createdAt[gte]': z.ZodOptional<z.ZodString>;
            'createdAt[lte]': z.ZodOptional<z.ZodString>;
            customFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>>;
            sort: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"id">, z.ZodLiteral<"createdAt">, z.ZodLiteral<"updatedAt">, z.ZodLiteral<"-id">, z.ZodLiteral<"-createdAt">, z.ZodLiteral<"-updatedAt">]>>;
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"extra_fields">, z.ZodLiteral<"vendors">, z.ZodLiteral<"asset_ids">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'parts.getByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'parts.upsertByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            availableQuantity: z.ZodOptional<z.ZodNumber>;
            minimumQuantity: z.ZodOptional<z.ZodNumber>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            partTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            assetIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                vendorId: z.ZodOptional<z.ZodNumber>;
                partNumber: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locations: z.ZodOptional<z.ZodObject<{
                addedUpdated: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    locationId: z.ZodNumber;
                    availableQuantity: z.ZodOptional<z.ZodNumber>;
                    minimumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    maximumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                }, z.core.$strict>>>;
                removedLocationIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'parts.deleteByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'parts.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'parts.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            availableQuantity: z.ZodOptional<z.ZodNumber>;
            minimumQuantity: z.ZodOptional<z.ZodNumber>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            partTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            assetIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                vendorId: z.ZodOptional<z.ZodNumber>;
                partNumber: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locations: z.ZodOptional<z.ZodObject<{
                addedUpdated: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    locationId: z.ZodNumber;
                    availableQuantity: z.ZodOptional<z.ZodNumber>;
                    minimumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    maximumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                }, z.core.$strict>>>;
                removedLocationIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'parts.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'parts.updateAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'parts.removeAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'parts.updateThumbnail': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'partTransferRequests.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            quantityRequested: z.ZodNumber;
            sourcePartId: z.ZodNumber;
            destinationPartId: z.ZodNumber;
            requestMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'partTransferRequests.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            statuses: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"PENDING">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'partTransferRequests.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'partTransferRequests.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            status: z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"PENDING">]>;
            responseMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            sourceLocationId: z.ZodOptional<z.ZodNumber>;
            destinationLocations: z.ZodOptional<z.ZodArray<z.ZodObject<{
                locationId: z.ZodOptional<z.ZodNumber>;
                quantity: z.ZodNumber;
            }, z.core.$strict>>>;
            quantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'purchaseOrders.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            vendorId: z.ZodNullable<z.ZodNumber>;
            overrideNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            vendorContactIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            shippingAddress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                city: z.ZodString;
                country: z.ZodString;
                postalCode: z.ZodString;
                state: z.ZodString;
                street: z.ZodString;
                label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
            shippingAddressId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            billingAddress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                city: z.ZodString;
                country: z.ZodString;
                postalCode: z.ZodString;
                state: z.ZodString;
                street: z.ZodString;
                label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
            billingAddressId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            items: z.ZodArray<z.ZodObject<{
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                partNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                price: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                quantityOrdered: z.ZodNumber;
                quantityReceived: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                lineExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strict>>;
            costs: z.ZodOptional<z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                type: z.ZodUnion<readonly [z.ZodLiteral<"AMOUNT_NON_TAXABLE">, z.ZodLiteral<"AMOUNT_TAXABLE">, z.ZodLiteral<"PERCENT_TAXABLE">]>;
                amount: z.ZodNumber;
            }, z.core.$strict>>>;
            title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'purchaseOrders.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            'updatedAt[gte]': z.ZodOptional<z.ZodString>;
            'updatedAt[lte]': z.ZodOptional<z.ZodString>;
            'createdAt[gte]': z.ZodOptional<z.ZodString>;
            'createdAt[lte]': z.ZodOptional<z.ZodString>;
            customFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>>;
            statuses: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>>;
            statusesV2: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"FULFILLED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>>;
            sort: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"id">, z.ZodLiteral<"createdAt">, z.ZodLiteral<"updatedAt">, z.ZodLiteral<"-id">, z.ZodLiteral<"-createdAt">, z.ZodLiteral<"-updatedAt">]>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'purchaseOrders.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'purchaseOrders.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            reviewNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            status: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            vendorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            overrideNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            costs: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                name: z.ZodString;
                type: z.ZodUnion<readonly [z.ZodLiteral<"AMOUNT_NON_TAXABLE">, z.ZodLiteral<"AMOUNT_TAXABLE">, z.ZodLiteral<"PERCENT_TAXABLE">]>;
                amount: z.ZodNumber;
            }, z.core.$strict>>>;
            vendorContactIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            shippingAddress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                city: z.ZodString;
                country: z.ZodString;
                postalCode: z.ZodString;
                state: z.ZodString;
                street: z.ZodString;
                label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
            shippingAddressId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            billingAddress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                city: z.ZodString;
                country: z.ZodString;
                postalCode: z.ZodString;
                state: z.ZodString;
                street: z.ZodString;
                label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>>;
            billingAddressId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            items: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                partNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                price: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                quantityOrdered: z.ZodNumber;
                unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                lineExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                quantityReceived: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strict>>>;
            title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'purchaseOrders.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'purchaseOrders.updateAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'purchaseOrders.removeAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'purchaseOrders.createCommentOnPurchaseOrder': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            content: z.ZodString;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'purchaseOrders.listComments': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'purchaseOrders.sendAsEmail': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodOptional<z.ZodObject<{
            emails: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
            emailsCC: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'purchaseOrders.fulfillFulfillment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            items: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                id: z.ZodNumber;
                unitCost: z.ZodOptional<z.ZodNumber>;
                fulfillments: z.ZodArray<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    locationId: z.ZodOptional<z.ZodNumber>;
                    quantityReceived: z.ZodNumber;
                    isLegacy: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strict>>;
            }, z.core.$strict>, z.ZodObject<{
                quantityReceived: z.ZodNumber;
                id: z.ZodNumber;
                unitCost: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'purchaseOrders.updateStatus': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            status: z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"FULFILLED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">]>;
            reviewNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'purchaseOrders.updateThumbnail': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'procedureTemplates.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            title: z.ZodString;
            fields: z.ZodArray<z.ZodObject<{
                label: z.ZodString;
                type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                choices: z.ZodOptional<z.ZodArray<z.ZodString>>;
                urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    link: z.ZodString;
                }, z.core.$strict>>>;
                meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                isDateAndTime: z.ZodOptional<z.ZodBoolean>;
                index: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'procedureTemplates.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            expand: z.ZodOptional<z.ZodArray<z.ZodLiteral<"rows">>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'procedureTemplates.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            expand: z.ZodOptional<z.ZodArray<z.ZodLiteral<"rows">>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'procedureTemplates.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            title: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            fields: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                label: z.ZodString;
                type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                choices: z.ZodOptional<z.ZodArray<z.ZodString>>;
                urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    link: z.ZodString;
                }, z.core.$strict>>>;
                meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                isDateAndTime: z.ZodOptional<z.ZodBoolean>;
                index: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>, z.ZodObject<{
                id: z.ZodNumber;
                label: z.ZodOptional<z.ZodString>;
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                choices: z.ZodOptional<z.ZodArray<z.ZodString>>;
                urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    link: z.ZodString;
                }, z.core.$strict>>>;
                meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                isDateAndTime: z.ZodOptional<z.ZodBoolean>;
                index: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>]>>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'procedureTemplates.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'procedureTemplateRows.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            choices: z.ZodOptional<z.ZodArray<z.ZodString>>;
            urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                link: z.ZodString;
            }, z.core.$strict>>>;
            meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            isDateAndTime: z.ZodOptional<z.ZodBoolean>;
            index: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'procedureTemplateRows.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'procedureTemplateRows.removeAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'procedureTemplateRows.updateAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'subscriptionsWebhooks.createSubscription': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<"API_TOKEN_CREATED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"API_TOKEN_REVOKED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"ASSET_CHANGE">;
            url: z.ZodString;
            options: z.ZodOptional<z.ZodObject<{
                serializeEntity: z.ZodOptional<z.ZodBoolean>;
                onlySerializeFilteredProperties: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
            filters: z.ZodOptional<z.ZodObject<{
                oneOfAssetProperties: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"ASSET_TYPES">, z.ZodLiteral<"BARCODE">, z.ZodLiteral<"DESCRIPTION">, z.ZodLiteral<"EXTRA_FIELDS">, z.ZodLiteral<"LOCATION">, z.ZodLiteral<"NAME">, z.ZodLiteral<"PARENT">, z.ZodLiteral<"TEAMS">, z.ZodLiteral<"VENDORS">]>>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"ASSET_STATUS_CHANGE">;
            url: z.ZodString;
            filters: z.ZodOptional<z.ZodObject<{
                oneOfAssetStatusTypes: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>>>;
                oneOfCustomAssetStatusesIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"CONNECTOR_TOKEN_REVOKED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"CUSTOMER_CHANGE">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"DATA_EXPORT_INITIATED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"INVITE_LINK_ARCHIVED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"INVITE_LINK_CREATED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"INVITE_LINK_UPDATED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"LOCATION_CHANGE">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"METER_TRIGGER_STATE_CHANGE">;
            url: z.ZodString;
            filters: z.ZodOptional<z.ZodObject<{
                oneOfStates: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"INACTIVE">, z.ZodLiteral<"INSUFFICIENT_DATA">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"STABLE">, z.ZodLiteral<"TRIGGERED">]>>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"NEW_ASSET">;
            url: z.ZodString;
            options: z.ZodOptional<z.ZodObject<{
                serializeEntity: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"NEW_CATEGORY_ON_WORK_ORDER">;
            url: z.ZodString;
            filters: z.ZodOptional<z.ZodObject<{
                oneOfCategories: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"NEW_COMMENT_ON_WORK_ORDER">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"NEW_CUSTOMER">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"NEW_LOCATION">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"NEW_PART">;
            url: z.ZodString;
            options: z.ZodOptional<z.ZodObject<{
                serializeEntity: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"NEW_PURCHASE_ORDER">;
            url: z.ZodString;
            options: z.ZodOptional<z.ZodObject<{
                serializeEntity: z.ZodOptional<z.ZodBoolean>;
                includeOAuthTokensInPayload: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"NEW_WORK_REQUEST">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"NEW_SLASH_COMMAND">;
            url: z.ZodString;
            filters: z.ZodOptional<z.ZodObject<{
                command: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"NEW_VENDOR">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"NEW_WORK_ORDER">;
            url: z.ZodString;
            options: z.ZodOptional<z.ZodObject<{
                serializeEntity: z.ZodOptional<z.ZodBoolean>;
                includeOAuthTokensInPayload: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"PART_CHANGE">;
            url: z.ZodString;
            options: z.ZodOptional<z.ZodObject<{
                serializeEntity: z.ZodOptional<z.ZodBoolean>;
                onlySerializeFilteredProperties: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
            filters: z.ZodOptional<z.ZodObject<{
                oneOfPartProperties: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"AREA">, z.ZodLiteral<"ASSETS">, z.ZodLiteral<"AVAILABLE_QUANTITY">, z.ZodLiteral<"BARCODE">, z.ZodLiteral<"DESCRIPTION">, z.ZodLiteral<"EXTRA_FIELDS">, z.ZodLiteral<"LOCATION">, z.ZodLiteral<"LOCATIONS">, z.ZodLiteral<"MAXIMUM_QUANTITY">, z.ZodLiteral<"MINIMUM_QUANTITY">, z.ZodLiteral<"NAME">, z.ZodLiteral<"PART_TYPES">, z.ZodLiteral<"TEAMS">, z.ZodLiteral<"UNIT_COST">, z.ZodLiteral<"VENDORS">]>>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"PART_DELETE">;
            url: z.ZodString;
            options: z.ZodOptional<z.ZodObject<{
                serializeEntity: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"PART_QUANTITY_CHANGE">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"PART_TRANSFER">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"PURCHASE_ORDER_CHANGE">;
            url: z.ZodString;
            options: z.ZodOptional<z.ZodObject<{
                serializeEntity: z.ZodOptional<z.ZodBoolean>;
                onlySerializeFilteredProperties: z.ZodOptional<z.ZodBoolean>;
                includeOAuthTokensInPayload: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
            filters: z.ZodOptional<z.ZodObject<{
                oneOfPurchaseOrderProperties: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"ATTACHMENTS">, z.ZodLiteral<"BILLING_ADDRESS">, z.ZodLiteral<"COSTS">, z.ZodLiteral<"DUE_DATE">, z.ZodLiteral<"EXTRA_FIELDS">, z.ZodLiteral<"ITEMS">, z.ZodLiteral<"NOTE">, z.ZodLiteral<"OVERRIDE_NUMBER">, z.ZodLiteral<"SHIPPING_ADDRESS">, z.ZodLiteral<"STATUS">, z.ZodLiteral<"TITLE">, z.ZodLiteral<"VENDOR">, z.ZodLiteral<"VENDOR_CONTACTS">]>>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"PURCHASE_ORDER_STATUS_CHANGE">;
            url: z.ZodString;
            options: z.ZodOptional<z.ZodObject<{
                serializePurchaseOrder: z.ZodOptional<z.ZodBoolean>;
                omitSendToVendorPopup: z.ZodOptional<z.ZodBoolean>;
                includeOAuthTokensInPayload: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
            filters: z.ZodOptional<z.ZodObject<{
                oneOfStatuses: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"FULFILLED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>>;
                vendors: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"ROLE_ARCHIVED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"ROLE_CREATED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"ROLE_UPDATED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"SSO_CONFIG_CHANGED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"USER_ACTIVATED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"USER_INVITED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"USER_LOGIN_FAILURE">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"USER_LOGIN_SUCCESS">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"USER_LOGOUT">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"USER_PERMISSIONS_CHANGED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"USER_REMOVED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"USER_ROLE_CHANGED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"USER_SESSION_REVOKED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"WEBHOOK_ARCHIVED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"WEBHOOK_CREATED">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"WORK_ORDER_CHANGE">;
            url: z.ZodString;
            options: z.ZodOptional<z.ZodObject<{
                serializeEntity: z.ZodOptional<z.ZodBoolean>;
                onlySerializeFilteredProperties: z.ZodOptional<z.ZodBoolean>;
                includeOAuthTokensInPayload: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
            filters: z.ZodOptional<z.ZodObject<{
                oneOfProperties: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"ASSET">, z.ZodLiteral<"ASSIGNEES">, z.ZodLiteral<"CATEGORIES">, z.ZodLiteral<"COSTS">, z.ZodLiteral<"CUSTOMER">, z.ZodLiteral<"DESCRIPTION">, z.ZodLiteral<"DUE_DATE">, z.ZodLiteral<"ESTIMATED_TIME">, z.ZodLiteral<"EXTRA_FIELDS">, z.ZodLiteral<"LOCATION">, z.ZodLiteral<"PARTS">, z.ZodLiteral<"PRIORITY">, z.ZodLiteral<"START_DATE">, z.ZodLiteral<"TEAMS">, z.ZodLiteral<"TITLE">, z.ZodLiteral<"VENDORS">]>>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"WORK_ORDER_DELETE">;
            url: z.ZodString;
            options: z.ZodOptional<z.ZodObject<{
                serializeEntity: z.ZodOptional<z.ZodBoolean>;
                includeOAuthTokensInPayload: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"WORK_ORDER_OVERDUE">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"WORK_ORDER_PART_STATUS_CHANGE">;
            url: z.ZodString;
            options: z.ZodOptional<z.ZodObject<{
                serializeEntity: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
            filters: z.ZodOptional<z.ZodObject<{
                oneOfPartStatuses: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"no_parts">, z.ZodLiteral<"assigned">, z.ZodLiteral<"reserved">, z.ZodLiteral<"kitted">, z.ZodLiteral<"staged">, z.ZodLiteral<"issued">]>>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"WORK_ORDER_STATUS_CHANGE">;
            url: z.ZodString;
            options: z.ZodOptional<z.ZodObject<{
                serializeEntity: z.ZodOptional<z.ZodBoolean>;
                includeOAuthTokensInPayload: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
            filters: z.ZodOptional<z.ZodObject<{
                oneOfStatuses: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"SKIPPED">]>>>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"WORK_REQUEST_STATUS_CHANGE">;
            url: z.ZodString;
            filters: z.ZodOptional<z.ZodObject<{
                oneOfStatuses: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"DONE">, z.ZodLiteral<"REJECTED">]>>>;
            }, z.core.$strict>>;
        }, z.core.$strict>]>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'subscriptionsWebhooks.getSubscription': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'subscriptionsWebhooks.updateSubscription': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"API_TOKEN_CREATED">, z.ZodLiteral<"API_TOKEN_REVOKED">, z.ZodLiteral<"ASSET_CHANGE">, z.ZodLiteral<"ASSET_STATUS_CHANGE">, z.ZodLiteral<"CONNECTOR_TOKEN_REVOKED">, z.ZodLiteral<"CUSTOMER_CHANGE">, z.ZodLiteral<"DATA_EXPORT_INITIATED">, z.ZodLiteral<"INVITE_LINK_ARCHIVED">, z.ZodLiteral<"INVITE_LINK_CREATED">, z.ZodLiteral<"INVITE_LINK_UPDATED">, z.ZodLiteral<"LOCATION_CHANGE">, z.ZodLiteral<"METER_TRIGGER_STATE_CHANGE">, z.ZodLiteral<"NEW_ASSET">, z.ZodLiteral<"NEW_CATEGORY_ON_WORK_ORDER">, z.ZodLiteral<"NEW_COMMENT_ON_WORK_ORDER">, z.ZodLiteral<"NEW_CUSTOMER">, z.ZodLiteral<"NEW_LOCATION">, z.ZodLiteral<"NEW_PART">, z.ZodLiteral<"NEW_PURCHASE_ORDER">, z.ZodLiteral<"NEW_SLASH_COMMAND">, z.ZodLiteral<"NEW_VENDOR">, z.ZodLiteral<"NEW_WORK_ORDER">, z.ZodLiteral<"NEW_WORK_REQUEST">, z.ZodLiteral<"PART_CHANGE">, z.ZodLiteral<"PART_DELETE">, z.ZodLiteral<"PART_QUANTITY_CHANGE">, z.ZodLiteral<"PART_TRANSFER">, z.ZodLiteral<"PURCHASE_ORDER_CHANGE">, z.ZodLiteral<"PURCHASE_ORDER_STATUS_CHANGE">, z.ZodLiteral<"ROLE_ARCHIVED">, z.ZodLiteral<"ROLE_CREATED">, z.ZodLiteral<"ROLE_UPDATED">, z.ZodLiteral<"SSO_CONFIG_CHANGED">, z.ZodLiteral<"USER_ACTIVATED">, z.ZodLiteral<"USER_INVITED">, z.ZodLiteral<"USER_LOGIN_FAILURE">, z.ZodLiteral<"USER_LOGIN_SUCCESS">, z.ZodLiteral<"USER_LOGOUT">, z.ZodLiteral<"USER_PERMISSIONS_CHANGED">, z.ZodLiteral<"USER_REMOVED">, z.ZodLiteral<"USER_ROLE_CHANGED">, z.ZodLiteral<"USER_SESSION_REVOKED">, z.ZodLiteral<"WEBHOOK_ARCHIVED">, z.ZodLiteral<"WEBHOOK_CREATED">, z.ZodLiteral<"WORK_ORDER_CHANGE">, z.ZodLiteral<"WORK_ORDER_DELETE">, z.ZodLiteral<"WORK_ORDER_OVERDUE">, z.ZodLiteral<"WORK_ORDER_PART_STATUS_CHANGE">, z.ZodLiteral<"WORK_ORDER_STATUS_CHANGE">, z.ZodLiteral<"WORK_REQUEST_STATUS_CHANGE">]>>;
            url: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'subscriptionsWebhooks.removeSubscription': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'subscriptionsWebhooks.getSecretInformation': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'teams.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            assetIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            locationIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            memberIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'teams.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'teams.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'teams.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            locationIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assetIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            membersCount: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'teams.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'teams.addUserToTeam': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            id: z.ZodNumber;
            teamRole: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"ADMIN">, z.ZodLiteral<"MEMBER">]>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'teams.listMembers': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'teams.updateMember': z.ZodObject<{
        path: z.ZodObject<{
            teamId: z.ZodNumber;
            userId: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            teamRole: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"ADMIN">, z.ZodLiteral<"MEMBER">]>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'teams.removeUserFromTeam': z.ZodObject<{
        path: z.ZodObject<{
            teamId: z.ZodNumber;
            userId: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'users.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            firstName: z.ZodString;
            lastName: z.ZodString;
            role: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"ADMIN">, z.ZodLiteral<"MEMBER">, z.ZodLiteral<"OPERATOR">, z.ZodLiteral<"VIEW_ONLY">, z.ZodLiteral<"REQUESTER">, z.ZodLiteral<"SERVICE_ACCOUNT">]>>>;
            customRole: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            phoneNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strict>, z.ZodNumber, z.ZodString]>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            authType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"NORMAL">, z.ZodLiteral<"SAML">, z.ZodLiteral<"OIDC">]>>>;
            inviteType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"ALL">, z.ZodLiteral<"EMAIL">, z.ZodLiteral<"SMS">, z.ZodLiteral<"NONE">]>>>;
            hourlyRate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'users.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            onlyAssignable: z.ZodOptional<z.ZodBoolean>;
            email: z.ZodOptional<z.ZodArray<z.ZodString>>;
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"role">, z.ZodLiteral<"extra_fields">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'users.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'users.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            firstName: z.ZodOptional<z.ZodString>;
            lastName: z.ZodOptional<z.ZodString>;
            email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            phoneNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            role: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"ADMIN">, z.ZodLiteral<"MEMBER">, z.ZodLiteral<"OPERATOR">, z.ZodLiteral<"VIEW_ONLY">, z.ZodLiteral<"REQUESTER">, z.ZodLiteral<"SERVICE_ACCOUNT">]>>>;
            customRole: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            authType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"NORMAL">, z.ZodLiteral<"SAML">, z.ZodLiteral<"OIDC">]>>>;
            externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strict>, z.ZodNumber, z.ZodString]>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            hourlyRate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'users.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'users.createDirectMessageToUser': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            content: z.ZodString;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'vendors.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            emails: z.ZodOptional<z.ZodArray<z.ZodString>>;
            phoneNumbers: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'vendors.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            customFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>>;
            expand: z.ZodOptional<z.ZodArray<z.ZodLiteral<"extra_fields">>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'vendors.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'vendors.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'vendors.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'vendors.updateAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'vendors.removeAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'vendors.createContact': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodString;
            role: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            phoneNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            extension: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'vendors.listContacts': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'vendors.getContact': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            contactId: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'vendors.updateContact': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            contactId: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            role: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            phoneNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            extension: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'vendors.deleteContact': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            contactId: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'vendors.updateThumbnail': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            assignees: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodUnion<readonly [z.ZodLiteral<"USER">, z.ZodLiteral<"TEAM">]>;
                id: z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>;
            }, z.core.$strict>>>;
            estimatedTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            requesterId: z.ZodOptional<z.ZodUnion<readonly [z.ZodNullable<z.ZodNumber>, z.ZodString]>>;
            workRequestId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            workOrderTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strict>, z.ZodNumber, z.ZodString]>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            isParent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                title: z.ZodString;
                fields: z.ZodArray<z.ZodObject<{
                    label: z.ZodString;
                    type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    choices: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        link: z.ZodString;
                    }, z.core.$strict>>>;
                    meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    isDateAndTime: z.ZodOptional<z.ZodBoolean>;
                    index: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
            }, z.core.$strict>>>;
            procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            repeatability: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodNumber;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>]>>>;
            skipRestHook: z.ZodOptional<z.ZodBoolean>;
            title: z.ZodString;
            type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"OTHER">, z.ZodLiteral<"REACTIVE">, z.ZodLiteral<"PREVENTIVE">]>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            partsUsed: z.ZodOptional<z.ZodArray<z.ZodObject<{
                partId: z.ZodNumber;
                quantityUsed: z.ZodNumber;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                copyOnRecurring: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NoCopy">, z.ZodLiteral<"Copy">, z.ZodLiteral<"Default">]>>;
            }, z.core.$strict>>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            title: z.ZodOptional<z.ZodString>;
            assets: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notAssets: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            locations: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notLocations: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            parts: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notParts: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            vendors: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notVendors: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assignees: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teams: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            categories: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
            notCategories: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
            priorities: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>>;
            statuses: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"SKIPPED">]>>>;
            partStatuses: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"NO_PARTS">, z.ZodLiteral<"ASSIGNED">, z.ZodLiteral<"RESERVED">, z.ZodLiteral<"KITTED">, z.ZodLiteral<"STAGED">, z.ZodLiteral<"ISSUED">]>>>;
            parentSubWorkOrderTypes: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"PARENT">, z.ZodLiteral<"SUB_WORK_ORDER">, z.ZodLiteral<"STANDALONE">]>>>;
            show_upcoming: z.ZodOptional<z.ZodBoolean>;
            'updatedAt[gte]': z.ZodOptional<z.ZodString>;
            'updatedAt[lte]': z.ZodOptional<z.ZodString>;
            'createdAt[gte]': z.ZodOptional<z.ZodString>;
            'createdAt[lte]': z.ZodOptional<z.ZodString>;
            sortField: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"updatedAt">, z.ZodLiteral<"lastMessageSentAt">]>>;
            sort: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"updatedAt">, z.ZodLiteral<"createdAt">, z.ZodLiteral<"dueDate">, z.ZodLiteral<"startedAt">, z.ZodLiteral<"completedAt">, z.ZodLiteral<"-updatedAt">, z.ZodLiteral<"-createdAt">, z.ZodLiteral<"-dueDate">, z.ZodLiteral<"-startedAt">, z.ZodLiteral<"-completedAt">]>>;
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"thumbnail">, z.ZodLiteral<"assignees">, z.ZodLiteral<"categories">, z.ZodLiteral<"parts">, z.ZodLiteral<"asset">, z.ZodLiteral<"location">, z.ZodLiteral<"procedure">, z.ZodLiteral<"team_ids">, z.ZodLiteral<"vendor_ids">, z.ZodLiteral<"times">, z.ZodLiteral<"time_items">, z.ZodLiteral<"expenditures">, z.ZodLiteral<"extra_fields">, z.ZodLiteral<"part_extra_fields">, z.ZodLiteral<"asset_extra_fields">, z.ZodLiteral<"location_extra_fields">, z.ZodLiteral<"estimated_time">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'workOrders.getByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"assignees">, z.ZodLiteral<"asset">, z.ZodLiteral<"estimated_time">, z.ZodLiteral<"location">, z.ZodLiteral<"parts">, z.ZodLiteral<"times">, z.ZodLiteral<"time_items">, z.ZodLiteral<"expenditures">, z.ZodLiteral<"extra_fields">, z.ZodLiteral<"part_extra_fields">, z.ZodLiteral<"asset_extra_fields">, z.ZodLiteral<"location_extra_fields">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.upsertByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"assignees">, z.ZodLiteral<"asset">, z.ZodLiteral<"estimated_time">, z.ZodLiteral<"location">, z.ZodLiteral<"parts">, z.ZodLiteral<"times">, z.ZodLiteral<"time_items">, z.ZodLiteral<"expenditures">, z.ZodLiteral<"extra_fields">]>>>;
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            assignees: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodUnion<readonly [z.ZodLiteral<"USER">, z.ZodLiteral<"TEAM">]>;
                id: z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>;
            }, z.core.$strict>>>;
            requesterId: z.ZodOptional<z.ZodUnion<readonly [z.ZodNullable<z.ZodNumber>, z.ZodString]>>;
            categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            estimatedTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strict>, z.ZodNumber, z.ZodString]>>>;
            startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                title: z.ZodString;
                fields: z.ZodArray<z.ZodObject<{
                    label: z.ZodString;
                    type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    choices: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        link: z.ZodString;
                    }, z.core.$strict>>>;
                    meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    isDateAndTime: z.ZodOptional<z.ZodBoolean>;
                    index: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
            }, z.core.$strict>>>;
            procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            recurrenceInfo: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodNumber;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>]>>>;
            title: z.ZodOptional<z.ZodString>;
            type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"OTHER">, z.ZodLiteral<"REACTIVE">, z.ZodLiteral<"PREVENTIVE">]>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            partsUsed: z.ZodOptional<z.ZodArray<z.ZodObject<{
                partId: z.ZodNumber;
                quantityUsed: z.ZodOptional<z.ZodNumber>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                copyOnRecurring: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NoCopy">, z.ZodLiteral<"Copy">, z.ZodLiteral<"Default">]>>;
            }, z.core.$strict>>>;
            isParent: z.ZodOptional<z.ZodBoolean>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.deleteByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"assignees">, z.ZodLiteral<"asset">, z.ZodLiteral<"estimated_time">, z.ZodLiteral<"location">, z.ZodLiteral<"parts">, z.ZodLiteral<"times">, z.ZodLiteral<"time_items">, z.ZodLiteral<"expenditures">, z.ZodLiteral<"extra_fields">, z.ZodLiteral<"part_extra_fields">, z.ZodLiteral<"asset_extra_fields">, z.ZodLiteral<"location_extra_fields">]>>>;
            useSequentialId: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"assignees">, z.ZodLiteral<"asset">, z.ZodLiteral<"estimated_time">, z.ZodLiteral<"location">, z.ZodLiteral<"parts">, z.ZodLiteral<"times">, z.ZodLiteral<"time_items">, z.ZodLiteral<"expenditures">, z.ZodLiteral<"extra_fields">]>>>;
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            assignees: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodUnion<readonly [z.ZodLiteral<"USER">, z.ZodLiteral<"TEAM">]>;
                id: z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>;
            }, z.core.$strict>>>;
            requesterId: z.ZodOptional<z.ZodUnion<readonly [z.ZodNullable<z.ZodNumber>, z.ZodString]>>;
            categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            estimatedTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strict>, z.ZodNumber, z.ZodString]>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                title: z.ZodString;
                fields: z.ZodArray<z.ZodObject<{
                    label: z.ZodString;
                    type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    choices: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        link: z.ZodString;
                    }, z.core.$strict>>>;
                    meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    isDateAndTime: z.ZodOptional<z.ZodBoolean>;
                    index: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
            }, z.core.$strict>>>;
            procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            recurrenceInfo: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodNumber;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strict>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strict>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>]>>>;
            title: z.ZodOptional<z.ZodString>;
            type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"OTHER">, z.ZodLiteral<"REACTIVE">, z.ZodLiteral<"PREVENTIVE">]>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            partsUsed: z.ZodOptional<z.ZodArray<z.ZodObject<{
                partId: z.ZodNumber;
                quantityUsed: z.ZodOptional<z.ZodNumber>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                copyOnRecurring: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NoCopy">, z.ZodLiteral<"Copy">, z.ZodLiteral<"Default">]>>;
            }, z.core.$strict>>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.updateAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.removeAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.createCommentOnWorkOrder': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            content: z.ZodString;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.listComments': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.createCostOnWorkOrder': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<"EXPENSE">;
            costType: z.ZodUnion<readonly [z.ZodLiteral<"LABOR">, z.ZodLiteral<"OTHER">, z.ZodLiteral<"TRAVEL">]>;
            costPerUnit: z.ZodNullable<z.ZodNumber>;
            userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"TIME">;
            costType: z.ZodUnion<readonly [z.ZodLiteral<"INSPECTION">, z.ZodLiteral<"OTHER">, z.ZodLiteral<"WORK">]>;
            durationTotal: z.ZodNullable<z.ZodNumber>;
            hourlyRate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>]>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.getCostsInformation': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.sendAsEmail': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            emails: z.ZodOptional<z.ZodArray<z.ZodString>>;
            customMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            exportOptions: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                attachments: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                comments: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                costs: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"DETAILED">, z.ZodLiteral<"NONE">, z.ZodLiteral<"SUMMARY">]>>>;
                history: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                procedureFormat: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"DETAILED">, z.ZodLiteral<"FLAGS_FAILS">, z.ZodLiteral<"NONE">, z.ZodLiteral<"SUMMARY">]>>>;
                images: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"FULL_SIZE">, z.ZodLiteral<"ORIGINAL_SIZE">, z.ZodLiteral<"REGULAR_SIZE">, z.ZodLiteral<"SHOW_AS_FILE">, z.ZodLiteral<"THUMBNAIL_SIZE">]>>>;
                includeBasicInformation: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                includeExportInformation: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                includeLocationAddress: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                includedCustomFields: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
                priority: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                qrCode: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                signatureBox: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                vendorInformation: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                vendors: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                workOrderInfo: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            }, z.core.$strict>>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.updatePartStatus': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            partStatus: z.ZodUnion<readonly [z.ZodLiteral<"NO_PARTS">, z.ZodLiteral<"ASSIGNED">, z.ZodLiteral<"RESERVED">, z.ZodLiteral<"KITTED">, z.ZodLiteral<"STAGED">, z.ZodLiteral<"ISSUED">]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.detachProcedureFromWorkOrder': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.deleteProcedureFieldAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            index: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.updateProcedureFieldAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            index: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.updateStatus': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            status: z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.listSubWorkOrders': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"assignees">, z.ZodLiteral<"asset">, z.ZodLiteral<"categories">, z.ZodLiteral<"estimated_time">, z.ZodLiteral<"location">, z.ZodLiteral<"parts">, z.ZodLiteral<"procedure">, z.ZodLiteral<"times">, z.ZodLiteral<"time_items">, z.ZodLiteral<"expenditures">, z.ZodLiteral<"extra_fields">, z.ZodLiteral<"part_extra_fields">, z.ZodLiteral<"asset_extra_fields">, z.ZodLiteral<"location_extra_fields">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workOrders.updateThumbnail': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workPermits.sign': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            externalLinkUuid: z.ZodString;
            signerName: z.ZodString;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly 'workRequests.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            title: z.ZodString;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            approverTeamId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            creatorContactInfo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workRequests.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            title: z.ZodOptional<z.ZodString>;
            assets: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            locations: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            priorities: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>>;
            statuses: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"PENDING">, z.ZodLiteral<"REJECTED">, z.ZodLiteral<"APPROVED">, z.ZodLiteral<"DONE">]>>>;
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"asset">, z.ZodLiteral<"location">, z.ZodLiteral<"work_order">, z.ZodLiteral<"extra_fields">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'workRequests.getByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"asset">, z.ZodLiteral<"location">, z.ZodLiteral<"work_order">, z.ZodLiteral<"extra_fields">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workRequests.upsertByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            title: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            approverTeamId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            creatorContactInfo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workRequests.deleteByExternalId': z.ZodObject<{
        path: z.ZodObject<{
            externalId: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workRequests.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"asset">, z.ZodLiteral<"location">, z.ZodLiteral<"work_order">, z.ZodLiteral<"extra_fields">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workRequests.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workRequests.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            title: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            approverTeamId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            creatorContactInfo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workRequests.updateAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workRequests.removeAttachment': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workRequests.updateThumbnail': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            filename: z.ZodString;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            file: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                url: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                base64: z.ZodString;
                filename: z.ZodOptional<z.ZodString>;
                contentType: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'users.setWorkShifts': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            workShifts: z.ZodArray<z.ZodObject<{
                userId: z.ZodNumber;
                date: z.ZodString;
                seconds: z.ZodNumber;
                status: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"NON_WORKING">, z.ZodLiteral<"TIME_OFF">, z.ZodLiteral<"WORKING">]>>>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'customFields.create': z.ZodObject<{
        path: z.ZodObject<{
            entity: z.ZodUnion<readonly [z.ZodLiteral<"assets">, z.ZodLiteral<"locations">, z.ZodLiteral<"parts">, z.ZodLiteral<"workOrders">, z.ZodLiteral<"vendors">, z.ZodLiteral<"purchaseOrders">, z.ZodLiteral<"lineItemPurchaseOrders">]>;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            fields: z.ZodArray<z.ZodObject<{
                label: z.ZodString;
                type: z.ZodUnion<readonly [z.ZodLiteral<"oneline">, z.ZodLiteral<"multiline">, z.ZodLiteral<"number">, z.ZodLiteral<"singleSelect">, z.ZodLiteral<"date">, z.ZodLiteral<"datetime">, z.ZodLiteral<"link">]>;
                options: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
                includeInRecurrence: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                includeInWorkRequest: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                required: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                unlisted: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'customFields.get': z.ZodObject<{
        path: z.ZodObject<{
            entity: z.ZodUnion<readonly [z.ZodLiteral<"assets">, z.ZodLiteral<"locations">, z.ZodLiteral<"parts">, z.ZodLiteral<"workOrders">, z.ZodLiteral<"vendors">, z.ZodLiteral<"purchaseOrders">, z.ZodLiteral<"lineItemPurchaseOrders">]>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'customFields.updateEditCustomField': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            entity: z.ZodUnion<readonly [z.ZodLiteral<"assets">, z.ZodLiteral<"locations">, z.ZodLiteral<"parts">, z.ZodLiteral<"workOrders">, z.ZodLiteral<"vendors">, z.ZodLiteral<"purchaseOrders">, z.ZodLiteral<"lineItemPurchaseOrders">]>;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            field: z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"oneline">, z.ZodLiteral<"multiline">, z.ZodLiteral<"number">, z.ZodLiteral<"singleSelect">, z.ZodLiteral<"date">, z.ZodLiteral<"datetime">, z.ZodLiteral<"link">]>>;
                options: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
                includeInRecurrence: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                includeInWorkRequest: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                sortIndex: z.ZodOptional<z.ZodNumber>;
                required: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                unlisted: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            }, z.core.$strict>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'customFields.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
            entity: z.ZodUnion<readonly [z.ZodLiteral<"assets">, z.ZodLiteral<"locations">, z.ZodLiteral<"parts">, z.ZodLiteral<"workOrders">, z.ZodLiteral<"vendors">, z.ZodLiteral<"purchaseOrders">, z.ZodLiteral<"lineItemPurchaseOrders">]>;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'rootCauseAnalysisReports.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            assets: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            statuses: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"DONE">, z.ZodLiteral<"DRAFT">]>>>;
            creators: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            archived: z.ZodOptional<z.ZodBoolean>;
            createdAfter: z.ZodOptional<z.ZodString>;
            createdBefore: z.ZodOptional<z.ZodString>;
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"main_asset">, z.ZodLiteral<"main_asset_status">, z.ZodLiteral<"problems">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'rootCauseAnalysisReports.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            expand: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"main_asset">, z.ZodLiteral<"main_asset_status">, z.ZodLiteral<"problems">, z.ZodLiteral<"work_orders">]>>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'rotationSchedules.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'rotationSchedules.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodString;
            startDate: z.ZodString;
            days: z.ZodArray<z.ZodObject<{
                dayIndex: z.ZodNumber;
                dayType: z.ZodUnion<readonly [z.ZodLiteral<"WORKING">, z.ZodLiteral<"NON_WORKING">]>;
                seconds: z.ZodNumber;
            }, z.core.$strict>>;
            userIds: z.ZodArray<z.ZodNumber>;
            isDefault: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'rotationSchedules.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'rotationSchedules.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'rotationSchedules.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            startDate: z.ZodOptional<z.ZodString>;
            days: z.ZodOptional<z.ZodArray<z.ZodObject<{
                dayIndex: z.ZodNumber;
                dayType: z.ZodUnion<readonly [z.ZodLiteral<"WORKING">, z.ZodLiteral<"NON_WORKING">]>;
                seconds: z.ZodNumber;
            }, z.core.$strict>>>;
            users: z.ZodOptional<z.ZodObject<{
                addedIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                removedIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'rotationSchedules.listAssignedUsers': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workRequestPortals.create': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            title: z.ZodString;
            welcomeText: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            descriptionPlaceholder: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            contactInformation: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            emailOnly: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            sendEmailNotification: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workRequestPortals.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'workRequestPortals.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workRequestPortals.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        body: z.ZodObject<{
            title: z.ZodOptional<z.ZodString>;
            welcomeText: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            descriptionPlaceholder: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            contactInformation: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            emailOnly: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            sendEmailNotification: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'workRequestPortals.delete': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        query: z.ZodOptional<z.ZodObject<{
            skipWebhook: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'customers.list': z.ZodObject<{
        query: z.ZodOptional<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
            expand: z.ZodOptional<z.ZodArray<z.ZodLiteral<"extra_fields">>>;
        }, z.core.$strict>>;
        organizationId: z.ZodOptional<z.ZodNumber>;
        organizationIds: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly 'customers.create': z.ZodObject<{
        body: z.ZodObject<{
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'customers.get': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
    readonly 'customers.update': z.ZodObject<{
        path: z.ZodObject<{
            id: z.ZodNumber;
        }, z.core.$strict>;
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        }, z.core.$strict>;
        organizationId: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
};
export declare const MaintainxEndpointOutputSchemas: {
    readonly 'assets.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'assets.list': z.ZodObject<{
        assets: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodNullable<z.ZodString>;
            parentId: z.ZodNullable<z.ZodNumber>;
            criticalityId: z.ZodNullable<z.ZodNumber>;
            locationId: z.ZodNullable<z.ZodNumber>;
            serialNumber: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
            creatorId: z.ZodNullable<z.ZodNumber>;
            organizationId: z.ZodOptional<z.ZodNumber>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barcode: z.ZodOptional<z.ZodString>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assetTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            depreciation: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                accumulatedDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                annualDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                depreciationStartDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                currentBookValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchasePrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchaseDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                salvageValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                usefulLifeYears: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                yearsDepreciated: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                archivedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>;
            status: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                status: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>>;
                downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
                startedAt: z.ZodOptional<z.ZodString>;
                endedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
                deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                customStatus: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    label: z.ZodString;
                    createdAt: z.ZodOptional<z.ZodString>;
                    updatedAt: z.ZodOptional<z.ZodString>;
                    deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>;
            manufacturer: z.ZodOptional<z.ZodString>;
            model: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'assets.getByExternalId': z.ZodObject<{
        asset: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            globalUuid: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            currentOwnerId: z.ZodOptional<z.ZodNumber>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            criticalityId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assetTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            childrenIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            serialNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            creatorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            depreciation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                accumulatedDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                annualDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                depreciationStartDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                currentBookValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchasePrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchaseDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                salvageValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                usefulLifeYears: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                yearsDepreciated: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                archivedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            manufacturer: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            status: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                status: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>>;
                downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
                startedAt: z.ZodOptional<z.ZodString>;
                endedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
                deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                customStatus: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    label: z.ZodString;
                    createdAt: z.ZodOptional<z.ZodString>;
                    updatedAt: z.ZodOptional<z.ZodString>;
                    deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
                }, z.core.$strip>>>;
                customStatusId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'assets.upsertByExternalId': z.ZodObject<{
        asset: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            globalUuid: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            currentOwnerId: z.ZodOptional<z.ZodNumber>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            criticalityId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assetTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            childrenIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            serialNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            creatorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            depreciation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                accumulatedDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                annualDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                depreciationStartDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                currentBookValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchasePrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchaseDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                salvageValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                usefulLifeYears: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                yearsDepreciated: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                archivedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            manufacturer: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'assets.deleteByExternalId': z.ZodUndefined;
    readonly 'assets.get': z.ZodObject<{
        asset: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            globalUuid: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            currentOwnerId: z.ZodOptional<z.ZodNumber>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            criticalityId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assetTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            childrenIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            serialNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            creatorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            depreciation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                accumulatedDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                annualDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                depreciationStartDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                currentBookValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchasePrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchaseDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                salvageValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                usefulLifeYears: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                yearsDepreciated: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                archivedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            manufacturer: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            status: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                status: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>>;
                downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
                startedAt: z.ZodOptional<z.ZodString>;
                endedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
                deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                customStatus: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    label: z.ZodString;
                    createdAt: z.ZodOptional<z.ZodString>;
                    updatedAt: z.ZodOptional<z.ZodString>;
                    deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
                }, z.core.$strip>>>;
                customStatusId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'assets.update': z.ZodObject<{
        asset: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            globalUuid: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            currentOwnerId: z.ZodOptional<z.ZodNumber>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            criticalityId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assetTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            childrenIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            serialNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            creatorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            depreciation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                accumulatedDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                annualDepreciation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                depreciationStartDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                currentBookValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchasePrice: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                purchaseDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                salvageValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                usefulLifeYears: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                yearsDepreciated: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                archivedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            manufacturer: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'assets.delete': z.ZodUndefined;
    readonly 'assets.updateAttachment': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'assets.removeAttachment': z.ZodUndefined;
    readonly 'assets.updateThumbnail': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'assets.createStatus': z.ZodObject<{
        assetStatus: z.ZodObject<{
            id: z.ZodNumber;
            downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
            status: z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>;
            startedAt: z.ZodString;
            customStatusId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            updatedAt: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'assetStatuses.list': z.ZodObject<{
        assetStatuses: z.ZodArray<z.ZodObject<{
            id: z.ZodOptional<z.ZodNumber>;
            customStatusId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            assetId: z.ZodOptional<z.ZodNumber>;
            status: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>>;
            downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
            startedAt: z.ZodOptional<z.ZodString>;
            endedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            organizationId: z.ZodOptional<z.ZodNumber>;
            creatorId: z.ZodOptional<z.ZodNumber>;
            updaterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'assetStatuses.update': z.ZodObject<{
        assetStatus: z.ZodObject<{
            id: z.ZodNumber;
            customStatusId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            status: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>>;
            downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
            startedAt: z.ZodString;
            endedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'assetCriticalities.list': z.ZodObject<{
        assetCriticalities: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            label: z.ZodString;
            level: z.ZodNumber;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'assetCriticalities.get': z.ZodObject<{
        assetCriticality: z.ZodObject<{
            id: z.ZodNumber;
            label: z.ZodString;
            level: z.ZodNumber;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'assetCustomStatuses.createAssetCustomStatusType': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'assetCustomStatuses.list': z.ZodObject<{
        assetCustomStatuses: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            label: z.ZodString;
            baseAssetStatus: z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>;
            downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'assetCustomStatuses.get': z.ZodObject<{
        assetCustomStatus: z.ZodObject<{
            id: z.ZodOptional<z.ZodNumber>;
            baseAssetStatus: z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>;
            label: z.ZodString;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'assetCustomStatuses.update': z.ZodObject<{
        assetcustomstatus: z.ZodOptional<z.ZodObject<{
            id: z.ZodNumber;
            baseAssetStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>>;
            label: z.ZodOptional<z.ZodString>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    readonly 'assetCustomStatuses.delete': z.ZodUndefined;
    readonly 'categories.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'categories.list': z.ZodObject<{
        categories: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'categories.get': z.ZodObject<{
        category: z.ZodObject<{
            id: z.ZodNumber;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            workOrderCount: z.ZodOptional<z.ZodNumber>;
            updatedAt: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'categories.update': z.ZodObject<{
        category: z.ZodObject<{
            id: z.ZodOptional<z.ZodNumber>;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            workOrderCount: z.ZodOptional<z.ZodNumber>;
            updatedAt: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'categories.delete': z.ZodUndefined;
    readonly 'conversations.list': z.ZodObject<{
        conversations: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            type: z.ZodUnion<readonly [z.ZodLiteral<"GROUP">, z.ZodLiteral<"DM">, z.ZodLiteral<"TEAM">]>;
            name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'conversations.listMembers': z.ZodObject<{
        members: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            firstName: z.ZodString;
            lastName: z.ZodString;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'conversations.createMessageInConversation': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'versions.list': z.ZodArray<z.ZodObject<{
        version: z.ZodString;
    }, z.core.$strip>>;
    readonly 'locations.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'locations.list': z.ZodObject<{
        locations: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            organizationId: z.ZodOptional<z.ZodNumber>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            barcode: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'locations.getByExternalId': z.ZodObject<{
        location: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            childrenIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'locations.upsertByExternalId': z.ZodObject<{
        location: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            childrenIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'locations.deleteByExternalId': z.ZodUndefined;
    readonly 'locations.get': z.ZodObject<{
        location: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            childrenIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'locations.update': z.ZodObject<{
        location: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            childrenIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'locations.delete': z.ZodUndefined;
    readonly 'locations.updateAttachment': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'locations.removeAttachment': z.ZodUndefined;
    readonly 'locations.updateThumbnail': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'maintenancePlans.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'maintenancePlans.list': z.ZodObject<{
        maintenancePlans: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            organizationId: z.ZodNumber;
            startDate: z.ZodNullable<z.ZodString>;
            workOrderStartDatePadding: z.ZodNullable<z.ZodNumber>;
            workOrderStartDateOffset: z.ZodNullable<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strip>>;
            workOrderStartDateFixedDay: z.ZodNullable<z.ZodNumber>;
            blueprintEstimatedTime: z.ZodNullable<z.ZodNumber>;
            triggerType: z.ZodUnion<readonly [z.ZodLiteral<"CALENDAR">, z.ZodLiteral<"METER">, z.ZodLiteral<"CALENDAR_OR_METER">]>;
            intervalStrategy: z.ZodUnion<readonly [z.ZodLiteral<"FIXED">, z.ZodLiteral<"FLOATING">]>;
            recurrence: z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodNumber;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">, z.ZodLiteral<"SUNDAY">]>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodNumber;
                day: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY_BY_WEEKDAY">;
                interval: z.ZodNumber;
                weekOfMonth: z.ZodUnion<readonly [z.ZodLiteral<"FIRST">, z.ZodLiteral<"SECOND">, z.ZodLiteral<"THIRD">, z.ZodLiteral<"FOURTH">, z.ZodLiteral<"LAST">]>;
                dayOfWeek: z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>;
            }, z.core.$strip>]>;
            planningHorizon: z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">, z.ZodLiteral<"MONTH">, z.ZodLiteral<"YEAR">]>;
            }, z.core.$strip>;
            meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterTriggerCondition: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"INCREASED_BY">, z.ZodLiteral<"DECREASED_BY">]>>>;
            meterIntervalValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterHorizonValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterNextDueValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterGenerationStartOffset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strip>>>;
            meterGenerationDueOffset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strip>>>;
            workOrderBlueprintId: z.ZodNumber;
            assets: z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                assetId: z.ZodNumber;
            }, z.core.$strip>>;
            intervals: z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                interval: z.ZodNumber;
                workOrderBlueprintId: z.ZodNumber;
            }, z.core.$strip>>;
            nextCycleOccurrence: z.ZodNullable<z.ZodNumber>;
            nextScheduledWorkOrderDueDate: z.ZodNullable<z.ZodString>;
            lastPlannedDueDate: z.ZodNullable<z.ZodString>;
            nextWorkOrderGenerationAt: z.ZodNullable<z.ZodString>;
            lastWorkOrderGeneratedAt: z.ZodNullable<z.ZodString>;
            creatorId: z.ZodNumber;
            createdAt: z.ZodString;
            updatedAt: z.ZodNullable<z.ZodString>;
            archivedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'maintenancePlans.createWorkOrderBlueprint': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'maintenancePlans.get': z.ZodObject<{
        maintenancePlan: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            organizationId: z.ZodNumber;
            startDate: z.ZodNullable<z.ZodString>;
            workOrderStartDatePadding: z.ZodNullable<z.ZodNumber>;
            workOrderStartDateOffset: z.ZodNullable<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strip>>;
            workOrderStartDateFixedDay: z.ZodNullable<z.ZodNumber>;
            blueprintEstimatedTime: z.ZodNullable<z.ZodNumber>;
            triggerType: z.ZodUnion<readonly [z.ZodLiteral<"CALENDAR">, z.ZodLiteral<"METER">, z.ZodLiteral<"CALENDAR_OR_METER">]>;
            intervalStrategy: z.ZodUnion<readonly [z.ZodLiteral<"FIXED">, z.ZodLiteral<"FLOATING">]>;
            recurrence: z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodNumber;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">, z.ZodLiteral<"SUNDAY">]>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodNumber;
                day: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY_BY_WEEKDAY">;
                interval: z.ZodNumber;
                weekOfMonth: z.ZodUnion<readonly [z.ZodLiteral<"FIRST">, z.ZodLiteral<"SECOND">, z.ZodLiteral<"THIRD">, z.ZodLiteral<"FOURTH">, z.ZodLiteral<"LAST">]>;
                dayOfWeek: z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>;
            }, z.core.$strip>]>;
            planningHorizon: z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">, z.ZodLiteral<"MONTH">, z.ZodLiteral<"YEAR">]>;
            }, z.core.$strip>;
            meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterTriggerCondition: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"INCREASED_BY">, z.ZodLiteral<"DECREASED_BY">]>>>;
            meterIntervalValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterHorizonValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterNextDueValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterGenerationStartOffset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strip>>>;
            meterGenerationDueOffset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strip>>>;
            workOrderBlueprintId: z.ZodNumber;
            assets: z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                assetId: z.ZodNumber;
            }, z.core.$strip>>;
            intervals: z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                interval: z.ZodNumber;
                workOrderBlueprintId: z.ZodNumber;
            }, z.core.$strip>>;
            nextCycleOccurrence: z.ZodNullable<z.ZodNumber>;
            nextScheduledWorkOrderDueDate: z.ZodNullable<z.ZodString>;
            lastPlannedDueDate: z.ZodNullable<z.ZodString>;
            nextWorkOrderGenerationAt: z.ZodNullable<z.ZodString>;
            lastWorkOrderGeneratedAt: z.ZodNullable<z.ZodString>;
            creatorId: z.ZodNumber;
            createdAt: z.ZodString;
            updatedAt: z.ZodNullable<z.ZodString>;
            archivedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'maintenancePlans.update': z.ZodObject<{
        maintenancePlan: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            organizationId: z.ZodNumber;
            startDate: z.ZodNullable<z.ZodString>;
            workOrderStartDatePadding: z.ZodNullable<z.ZodNumber>;
            workOrderStartDateOffset: z.ZodNullable<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strip>>;
            workOrderStartDateFixedDay: z.ZodNullable<z.ZodNumber>;
            blueprintEstimatedTime: z.ZodNullable<z.ZodNumber>;
            triggerType: z.ZodUnion<readonly [z.ZodLiteral<"CALENDAR">, z.ZodLiteral<"METER">, z.ZodLiteral<"CALENDAR_OR_METER">]>;
            intervalStrategy: z.ZodUnion<readonly [z.ZodLiteral<"FIXED">, z.ZodLiteral<"FLOATING">]>;
            recurrence: z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodNumber;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">, z.ZodLiteral<"SUNDAY">]>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodNumber;
                day: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodNumber;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY_BY_WEEKDAY">;
                interval: z.ZodNumber;
                weekOfMonth: z.ZodUnion<readonly [z.ZodLiteral<"FIRST">, z.ZodLiteral<"SECOND">, z.ZodLiteral<"THIRD">, z.ZodLiteral<"FOURTH">, z.ZodLiteral<"LAST">]>;
                dayOfWeek: z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>;
            }, z.core.$strip>]>;
            planningHorizon: z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">, z.ZodLiteral<"MONTH">, z.ZodLiteral<"YEAR">]>;
            }, z.core.$strip>;
            meterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterTriggerCondition: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"INCREASED_BY">, z.ZodLiteral<"DECREASED_BY">]>>>;
            meterIntervalValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterHorizonValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterNextDueValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            meterGenerationStartOffset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strip>>>;
            meterGenerationDueOffset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                value: z.ZodNumber;
                unit: z.ZodUnion<readonly [z.ZodLiteral<"HOUR">, z.ZodLiteral<"DAY">, z.ZodLiteral<"WEEK">]>;
            }, z.core.$strip>>>;
            workOrderBlueprintId: z.ZodNumber;
            assets: z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                assetId: z.ZodNumber;
            }, z.core.$strip>>;
            intervals: z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                interval: z.ZodNumber;
                workOrderBlueprintId: z.ZodNumber;
            }, z.core.$strip>>;
            nextCycleOccurrence: z.ZodNullable<z.ZodNumber>;
            nextScheduledWorkOrderDueDate: z.ZodNullable<z.ZodString>;
            lastPlannedDueDate: z.ZodNullable<z.ZodString>;
            nextWorkOrderGenerationAt: z.ZodNullable<z.ZodString>;
            lastWorkOrderGeneratedAt: z.ZodNullable<z.ZodString>;
            creatorId: z.ZodNumber;
            createdAt: z.ZodString;
            updatedAt: z.ZodNullable<z.ZodString>;
            archivedAt: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'maintenancePlans.delete': z.ZodUndefined;
    readonly 'meterReadings.batchCreateMeterReadings': z.ZodArray<z.ZodObject<{
        meterId: z.ZodNumber;
        value: z.ZodNumber;
        createdAt: z.ZodString;
        readingDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
    readonly 'meterReadings.get': z.ZodObject<{
        meterReading: z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            value: z.ZodNumber;
            meterId: z.ZodNumber;
            createdAt: z.ZodString;
            readingDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'meters.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'meters.list': z.ZodObject<{
        meters: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            unit: z.ZodString;
            measurementType: z.ZodUnion<readonly [z.ZodLiteral<"MANUAL">, z.ZodLiteral<"IOT_DEVICE">, z.ZodLiteral<"AUTOMATED_SENSOR">]>;
            asset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                parentId: z.ZodNullable<z.ZodNumber>;
                criticalityId: z.ZodNullable<z.ZodNumber>;
                locationId: z.ZodNullable<z.ZodNumber>;
                serialNumber: z.ZodNullable<z.ZodString>;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>>;
            location: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            lastReading: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodString;
                meterId: z.ZodNumber;
                createdAt: z.ZodString;
                readingDate: z.ZodNullable<z.ZodString>;
                value: z.ZodNumber;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'meters.get': z.ZodObject<{
        meter: z.ZodObject<{
            id: z.ZodNumber;
            assetId: z.ZodNullable<z.ZodNumber>;
            locationId: z.ZodNullable<z.ZodNumber>;
            creatorId: z.ZodNumber;
            updaterId: z.ZodNullable<z.ZodNumber>;
            name: z.ZodString;
            uuid: z.ZodString;
            description: z.ZodNullable<z.ZodString>;
            measurementType: z.ZodUnion<readonly [z.ZodLiteral<"MANUAL">, z.ZodLiteral<"IOT_DEVICE">, z.ZodLiteral<"AUTOMATED_SENSOR">]>;
            readingFrequency: z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"SECONDLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MINUTLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"HOURLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>]>>;
            unit: z.ZodString;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
            deletedAt: z.ZodNullable<z.ZodString>;
            asset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                parentId: z.ZodNullable<z.ZodNumber>;
                criticalityId: z.ZodNullable<z.ZodNumber>;
                locationId: z.ZodNullable<z.ZodNumber>;
                serialNumber: z.ZodNullable<z.ZodString>;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>>;
            location: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            lastReading: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodString;
                meterId: z.ZodNumber;
                createdAt: z.ZodString;
                readingDate: z.ZodNullable<z.ZodString>;
                value: z.ZodNumber;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'meters.update': z.ZodObject<{
        meter: z.ZodObject<{
            id: z.ZodNumber;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            creatorId: z.ZodOptional<z.ZodNumber>;
            updaterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            name: z.ZodString;
            uuid: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            measurementType: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"MANUAL">, z.ZodLiteral<"IOT_DEVICE">, z.ZodLiteral<"AUTOMATED_SENSOR">]>>;
            readingFrequency: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"SECONDLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MINUTLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"HOURLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>]>>>;
            unit: z.ZodOptional<z.ZodString>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'meters.delete': z.ZodUndefined;
    readonly 'meterTriggers.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'meterTriggers.list': z.ZodObject<{
        meterTriggers: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            meterId: z.ZodNumber;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'meterTriggers.get': z.ZodObject<{
        meterTrigger: z.ZodObject<{
            id: z.ZodNumber;
            meterId: z.ZodNumber;
            organizationId: z.ZodNumber;
            amount: z.ZodNumber;
            condition: z.ZodUnion<readonly [z.ZodLiteral<"DECREMENTED_BY">, z.ZodLiteral<"INCREMENTED_BY">, z.ZodLiteral<"IS_EQUAL">, z.ZodLiteral<"IS_GREATER">, z.ZodLiteral<"IS_LESS">, z.ZodLiteral<"INCREMENTED_BY_BASED_ON_LAST_READING">, z.ZodLiteral<"DECREMENTED_BY_BASED_ON_LAST_READING">]>;
            createdAt: z.ZodString;
            creatorId: z.ZodNumber;
            dataPoints: z.ZodNullable<z.ZodObject<{
                numerator: z.ZodOptional<z.ZodNumber>;
                denominator: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>;
            deletedAt: z.ZodNullable<z.ZodString>;
            description: z.ZodNullable<z.ZodString>;
            minDateForProcessing: z.ZodNullable<z.ZodString>;
            name: z.ZodString;
            nextTriggerValue: z.ZodNullable<z.ZodNumber>;
            period: z.ZodNullable<z.ZodNumber>;
            state: z.ZodUnion<readonly [z.ZodLiteral<"INACTIVE">, z.ZodLiteral<"INSUFFICIENT_DATA">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"STABLE">, z.ZodLiteral<"TRIGGERED">]>;
            updatedAt: z.ZodString;
            workOrderTemplateId: z.ZodNullable<z.ZodNumber>;
            workOrderTemplate: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                createdAt: z.ZodOptional<z.ZodString>;
                creatorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                organizationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                title: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                data: z.ZodOptional<z.ZodObject<{
                    assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    assigneeIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    attachmentIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    dueDate: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        type: z.ZodOptional<z.ZodLiteral<"OFFSET">>;
                        offset: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                    locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    partsUsed: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                        id: z.ZodOptional<z.ZodNumber>;
                        name: z.ZodOptional<z.ZodString>;
                        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        availableQuantity: z.ZodOptional<z.ZodNumber>;
                        minimumQuantity: z.ZodOptional<z.ZodNumber>;
                        barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        quantityUsed: z.ZodOptional<z.ZodNumber>;
                        copyOnRecurring: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NoCopy">, z.ZodLiteral<"Copy">, z.ZodLiteral<"Default">]>>;
                        locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                    }, z.core.$strip>>>>;
                    priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
                    procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        title: z.ZodString;
                        fields: z.ZodArray<z.ZodObject<{
                            id: z.ZodNumber;
                            label: z.ZodString;
                            type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                            choices: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
                            meterId: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                            isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                            attachmentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                                id: z.ZodNumber;
                                mimeType: z.ZodString;
                                fileName: z.ZodString;
                                url: z.ZodString;
                                createdAt: z.ZodString;
                                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            }, z.core.$strip>>>;
                            urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                                label: z.ZodOptional<z.ZodString>;
                                link: z.ZodString;
                            }, z.core.$strip>>>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>>;
                    tagsIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    thumbnailId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    title: z.ZodOptional<z.ZodString>;
                    vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'meterTriggers.update': z.ZodUndefined;
    readonly 'meterTriggers.delete': z.ZodUndefined;
    readonly 'meterTriggers.updateWorkOrderTemplatesThumbnail': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'meterTriggers.updateWorkOrderTemplate': z.ZodUndefined;
    readonly 'meterTriggers.updateWorkOrderTemplateAttachment': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'meterTriggers.removeWorkOrderTemplateAttachment': z.ZodUndefined;
    readonly 'manufacturers.list': z.ZodObject<{
        manufacturers: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            organizationId: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'manufacturers.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'manufacturers.get': z.ZodObject<{
        manufacturer: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'manufacturers.listModels': z.ZodObject<{
        models: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            manufacturerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            organizationId: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'manufacturers.createModel': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'manufacturers.getModel': z.ZodObject<{
        model: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            manufacturerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'organizations.list': z.ZodObject<{
        organizations: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            timeZone: z.ZodOptional<z.ZodString>;
            imageUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dateFormatLocale: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'parts.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'parts.list': z.ZodObject<{
        parts: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodNullable<z.ZodString>;
            barcode: z.ZodNullable<z.ZodString>;
            locationId: z.ZodNullable<z.ZodNumber>;
            locations: z.ZodArray<z.ZodObject<{
                locationId: z.ZodNumber;
                availableQuantity: z.ZodOptional<z.ZodNumber>;
                minimumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                maximumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                reservedQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                committedQuantities: z.ZodOptional<z.ZodObject<{
                    kitted: z.ZodOptional<z.ZodNumber>;
                    reserved: z.ZodOptional<z.ZodNumber>;
                    staged: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>;
                assignedQuantity: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>;
            area: z.ZodNullable<z.ZodString>;
            unitCost: z.ZodNullable<z.ZodNumber>;
            availableQuantity: z.ZodNumber;
            minimumQuantity: z.ZodNumber;
            orderedQuantity: z.ZodNumber;
            reservedQuantity: z.ZodNumber;
            partTypes: z.ZodArray<z.ZodString>;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
            inStockQuantity: z.ZodOptional<z.ZodNumber>;
            committedQuantities: z.ZodOptional<z.ZodObject<{
                kitted: z.ZodOptional<z.ZodNumber>;
                reserved: z.ZodOptional<z.ZodNumber>;
                staged: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>;
            assignedQuantity: z.ZodOptional<z.ZodNumber>;
            maximumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            organizationId: z.ZodOptional<z.ZodNumber>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                vendorId: z.ZodOptional<z.ZodNumber>;
                partNumber: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            assetIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'parts.getByExternalId': z.ZodObject<{
        part: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            availableQuantity: z.ZodOptional<z.ZodNumber>;
            inStockQuantity: z.ZodOptional<z.ZodNumber>;
            minimumQuantity: z.ZodOptional<z.ZodNumber>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locations: z.ZodOptional<z.ZodArray<z.ZodObject<{
                locationId: z.ZodNumber;
                availableQuantity: z.ZodOptional<z.ZodNumber>;
                minimumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                maximumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                reservedQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                committedQuantities: z.ZodOptional<z.ZodObject<{
                    kitted: z.ZodOptional<z.ZodNumber>;
                    reserved: z.ZodOptional<z.ZodNumber>;
                    staged: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>;
                assignedQuantity: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            partTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            assetIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                vendorId: z.ZodOptional<z.ZodNumber>;
                partNumber: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            orderedQuantity: z.ZodOptional<z.ZodNumber>;
            reservedQuantity: z.ZodOptional<z.ZodNumber>;
            committedQuantities: z.ZodOptional<z.ZodObject<{
                kitted: z.ZodOptional<z.ZodNumber>;
                reserved: z.ZodOptional<z.ZodNumber>;
                staged: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>;
            assignedQuantity: z.ZodOptional<z.ZodNumber>;
            maximumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'parts.upsertByExternalId': z.ZodObject<{
        part: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            availableQuantity: z.ZodOptional<z.ZodNumber>;
            inStockQuantity: z.ZodOptional<z.ZodNumber>;
            minimumQuantity: z.ZodOptional<z.ZodNumber>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locations: z.ZodOptional<z.ZodArray<z.ZodObject<{
                locationId: z.ZodNumber;
                availableQuantity: z.ZodOptional<z.ZodNumber>;
                minimumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                maximumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                reservedQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                committedQuantities: z.ZodOptional<z.ZodObject<{
                    kitted: z.ZodOptional<z.ZodNumber>;
                    reserved: z.ZodOptional<z.ZodNumber>;
                    staged: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>;
                assignedQuantity: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            partTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            assetIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                vendorId: z.ZodOptional<z.ZodNumber>;
                partNumber: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            orderedQuantity: z.ZodOptional<z.ZodNumber>;
            reservedQuantity: z.ZodOptional<z.ZodNumber>;
            committedQuantities: z.ZodOptional<z.ZodObject<{
                kitted: z.ZodOptional<z.ZodNumber>;
                reserved: z.ZodOptional<z.ZodNumber>;
                staged: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>;
            assignedQuantity: z.ZodOptional<z.ZodNumber>;
            maximumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'parts.deleteByExternalId': z.ZodUndefined;
    readonly 'parts.get': z.ZodObject<{
        part: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            availableQuantity: z.ZodOptional<z.ZodNumber>;
            inStockQuantity: z.ZodOptional<z.ZodNumber>;
            minimumQuantity: z.ZodOptional<z.ZodNumber>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locations: z.ZodOptional<z.ZodArray<z.ZodObject<{
                locationId: z.ZodNumber;
                availableQuantity: z.ZodOptional<z.ZodNumber>;
                minimumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                maximumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                reservedQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                committedQuantities: z.ZodOptional<z.ZodObject<{
                    kitted: z.ZodOptional<z.ZodNumber>;
                    reserved: z.ZodOptional<z.ZodNumber>;
                    staged: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>;
                assignedQuantity: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            partTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            assetIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                vendorId: z.ZodOptional<z.ZodNumber>;
                partNumber: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            orderedQuantity: z.ZodOptional<z.ZodNumber>;
            reservedQuantity: z.ZodOptional<z.ZodNumber>;
            committedQuantities: z.ZodOptional<z.ZodObject<{
                kitted: z.ZodOptional<z.ZodNumber>;
                reserved: z.ZodOptional<z.ZodNumber>;
                staged: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>;
            assignedQuantity: z.ZodOptional<z.ZodNumber>;
            maximumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'parts.update': z.ZodObject<{
        part: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            availableQuantity: z.ZodOptional<z.ZodNumber>;
            inStockQuantity: z.ZodOptional<z.ZodNumber>;
            minimumQuantity: z.ZodOptional<z.ZodNumber>;
            barcode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locations: z.ZodOptional<z.ZodArray<z.ZodObject<{
                locationId: z.ZodNumber;
                availableQuantity: z.ZodOptional<z.ZodNumber>;
                minimumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                maximumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                area: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                reservedQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                committedQuantities: z.ZodOptional<z.ZodObject<{
                    kitted: z.ZodOptional<z.ZodNumber>;
                    reserved: z.ZodOptional<z.ZodNumber>;
                    staged: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>;
                assignedQuantity: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            partTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
            assetIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                vendorId: z.ZodOptional<z.ZodNumber>;
                partNumber: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            orderedQuantity: z.ZodOptional<z.ZodNumber>;
            reservedQuantity: z.ZodOptional<z.ZodNumber>;
            committedQuantities: z.ZodOptional<z.ZodObject<{
                kitted: z.ZodOptional<z.ZodNumber>;
                reserved: z.ZodOptional<z.ZodNumber>;
                staged: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>;
            assignedQuantity: z.ZodOptional<z.ZodNumber>;
            maximumQuantity: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'parts.delete': z.ZodUndefined;
    readonly 'parts.updateAttachment': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'parts.removeAttachment': z.ZodUndefined;
    readonly 'parts.updateThumbnail': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'partTransferRequests.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'partTransferRequests.list': z.ZodObject<{
        partTransferRequests: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            quantityReceived: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            quantityRequested: z.ZodNumber;
            quantityTransferred: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            requestMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            responseMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            status: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"PENDING">]>>;
            sourcePartId: z.ZodNumber;
            destinationPartId: z.ZodNumber;
            transferrerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            requesterId: z.ZodOptional<z.ZodNumber>;
            destinationOrganizationId: z.ZodNumber;
            sourceOrganizationId: z.ZodNumber;
            sourceLocationId: z.ZodOptional<z.ZodNumber>;
            destinationLocations: z.ZodOptional<z.ZodArray<z.ZodObject<{
                locationId: z.ZodOptional<z.ZodNumber>;
                quantity: z.ZodNumber;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'partTransferRequests.get': z.ZodObject<{
        partTransferRequest: z.ZodObject<{
            id: z.ZodNumber;
            quantityReceived: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            quantityRequested: z.ZodNumber;
            quantityTransferred: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            requestMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            responseMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            status: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"PENDING">]>>;
            sourcePartId: z.ZodNumber;
            destinationPartId: z.ZodNumber;
            transferrerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            requesterId: z.ZodOptional<z.ZodNumber>;
            destinationOrganizationId: z.ZodNumber;
            sourceOrganizationId: z.ZodNumber;
            sourceLocationId: z.ZodOptional<z.ZodNumber>;
            destinationLocations: z.ZodOptional<z.ZodArray<z.ZodObject<{
                locationId: z.ZodOptional<z.ZodNumber>;
                quantity: z.ZodNumber;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'partTransferRequests.update': z.ZodObject<{
        partTransferRequest: z.ZodObject<{
            id: z.ZodNumber;
            quantityReceived: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            quantityRequested: z.ZodNumber;
            quantityTransferred: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            requestMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            responseMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            status: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"PENDING">]>>;
            sourcePartId: z.ZodNumber;
            destinationPartId: z.ZodNumber;
            transferrerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            requesterId: z.ZodOptional<z.ZodNumber>;
            destinationOrganizationId: z.ZodNumber;
            sourceOrganizationId: z.ZodNumber;
            sourceLocationId: z.ZodOptional<z.ZodNumber>;
            destinationLocations: z.ZodOptional<z.ZodArray<z.ZodObject<{
                locationId: z.ZodOptional<z.ZodNumber>;
                quantity: z.ZodNumber;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'purchaseOrders.create': z.ZodObject<{
        id: z.ZodNumber;
        note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        reviewNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        creatorId: z.ZodOptional<z.ZodNumber>;
        vendorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        autoGeneratedNumber: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        overrideNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        approverId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        approvalDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        items: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            partNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            price: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            priceDecimal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            quantityOrdered: z.ZodNumber;
            quantityReceived: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            unitCostDecimal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            fulfillments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                quantityReceived: z.ZodOptional<z.ZodString>;
                isLegacy: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            lineExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            partExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        }, z.core.$strip>>;
        costs: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodOptional<z.ZodNumber>;
            name: z.ZodString;
            type: z.ZodUnion<readonly [z.ZodLiteral<"AMOUNT_NON_TAXABLE">, z.ZodLiteral<"AMOUNT_TAXABLE">, z.ZodLiteral<"PERCENT_TAXABLE">]>;
            amount: z.ZodNumber;
        }, z.core.$strip>>>;
        thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            id: z.ZodNumber;
            mimeType: z.ZodString;
            fileName: z.ZodString;
            url: z.ZodString;
            createdAt: z.ZodString;
            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>>;
        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            mimeType: z.ZodString;
            fileName: z.ZodString;
            url: z.ZodString;
            createdAt: z.ZodString;
            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>>;
        vendorContactIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        shippingAddress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            city: z.ZodString;
            country: z.ZodString;
            postalCode: z.ZodString;
            state: z.ZodString;
            street: z.ZodString;
            label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>;
        billingAddress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            city: z.ZodString;
            country: z.ZodString;
            postalCode: z.ZodString;
            state: z.ZodString;
            street: z.ZodString;
            label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>;
        extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        status: z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>;
        statusV2: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"FULFILLED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>>;
    }, z.core.$strip>;
    readonly 'purchaseOrders.list': z.ZodObject<{
        purchaseOrders: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            status: z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>;
            statusV2: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"FULFILLED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'purchaseOrders.get': z.ZodObject<{
        purchaseOrder: z.ZodObject<{
            id: z.ZodNumber;
            note: z.ZodNullable<z.ZodString>;
            title: z.ZodNullable<z.ZodString>;
            reviewNote: z.ZodNullable<z.ZodString>;
            dueDate: z.ZodNullable<z.ZodString>;
            creatorId: z.ZodNumber;
            vendorId: z.ZodNullable<z.ZodNumber>;
            autoGeneratedNumber: z.ZodNullable<z.ZodNumber>;
            overrideNumber: z.ZodNullable<z.ZodString>;
            approverId: z.ZodNullable<z.ZodNumber>;
            approvalDate: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodNullable<z.ZodString>;
            updatedAt: z.ZodNullable<z.ZodString>;
            deletedAt: z.ZodNullable<z.ZodString>;
            items: z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                partNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                price: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                priceDecimal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantityOrdered: z.ZodNumber;
                quantityReceived: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                unitCostDecimal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                fulfillments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    quantityReceived: z.ZodOptional<z.ZodString>;
                    isLegacy: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>>;
                extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                lineExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                partExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>;
            costs: z.ZodArray<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                name: z.ZodString;
                type: z.ZodUnion<readonly [z.ZodLiteral<"AMOUNT_NON_TAXABLE">, z.ZodLiteral<"AMOUNT_TAXABLE">, z.ZodLiteral<"PERCENT_TAXABLE">]>;
                amount: z.ZodNumber;
            }, z.core.$strip>>;
            thumbnail: z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>;
            attachments: z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>;
            vendorContactIds: z.ZodArray<z.ZodNumber>;
            shippingAddress: z.ZodNullable<z.ZodObject<{
                city: z.ZodString;
                country: z.ZodString;
                postalCode: z.ZodString;
                state: z.ZodString;
                street: z.ZodString;
                label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>;
            billingAddress: z.ZodNullable<z.ZodObject<{
                city: z.ZodString;
                country: z.ZodString;
                postalCode: z.ZodString;
                state: z.ZodString;
                street: z.ZodString;
                label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>;
            extraFields: z.ZodRecord<z.ZodString, z.ZodString>;
            status: z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>;
            statusV2: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"FULFILLED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'purchaseOrders.update': z.ZodObject<{
        purchaseOrder: z.ZodObject<{
            id: z.ZodNumber;
            note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            reviewNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            creatorId: z.ZodOptional<z.ZodNumber>;
            vendorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            autoGeneratedNumber: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            overrideNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            approverId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            approvalDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            items: z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                partNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                price: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                priceDecimal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantityOrdered: z.ZodNumber;
                quantityReceived: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                unitCostDecimal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                fulfillments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    quantityReceived: z.ZodOptional<z.ZodString>;
                    isLegacy: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>>;
                extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                lineExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                partExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>;
            costs: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                name: z.ZodString;
                type: z.ZodUnion<readonly [z.ZodLiteral<"AMOUNT_NON_TAXABLE">, z.ZodLiteral<"AMOUNT_TAXABLE">, z.ZodLiteral<"PERCENT_TAXABLE">]>;
                amount: z.ZodNumber;
            }, z.core.$strip>>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            vendorContactIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            shippingAddress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                city: z.ZodString;
                country: z.ZodString;
                postalCode: z.ZodString;
                state: z.ZodString;
                street: z.ZodString;
                label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            billingAddress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                city: z.ZodString;
                country: z.ZodString;
                postalCode: z.ZodString;
                state: z.ZodString;
                street: z.ZodString;
                label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            status: z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>;
            statusV2: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"FULFILLED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'purchaseOrders.delete': z.ZodUndefined;
    readonly 'purchaseOrders.updateAttachment': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'purchaseOrders.removeAttachment': z.ZodUndefined;
    readonly 'purchaseOrders.createCommentOnPurchaseOrder': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'purchaseOrders.listComments': z.ZodObject<{
        comments: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            authorId: z.ZodNumber;
            content: z.ZodString;
            createdAt: z.ZodString;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'purchaseOrders.sendAsEmail': z.ZodObject<{
        id: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    readonly 'purchaseOrders.fulfillFulfillment': z.ZodObject<{
        purchaseOrder: z.ZodObject<{
            id: z.ZodNumber;
            note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            reviewNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            creatorId: z.ZodOptional<z.ZodNumber>;
            vendorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            autoGeneratedNumber: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            overrideNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            approverId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            approvalDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            items: z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                partNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                price: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                priceDecimal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantityOrdered: z.ZodNumber;
                quantityReceived: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                unitCostDecimal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                fulfillments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    quantityReceived: z.ZodOptional<z.ZodString>;
                    isLegacy: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>>;
                extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                lineExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                partExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>;
            costs: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                name: z.ZodString;
                type: z.ZodUnion<readonly [z.ZodLiteral<"AMOUNT_NON_TAXABLE">, z.ZodLiteral<"AMOUNT_TAXABLE">, z.ZodLiteral<"PERCENT_TAXABLE">]>;
                amount: z.ZodNumber;
            }, z.core.$strip>>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            vendorContactIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            shippingAddress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                city: z.ZodString;
                country: z.ZodString;
                postalCode: z.ZodString;
                state: z.ZodString;
                street: z.ZodString;
                label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            billingAddress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                city: z.ZodString;
                country: z.ZodString;
                postalCode: z.ZodString;
                state: z.ZodString;
                street: z.ZodString;
                label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            status: z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>;
            statusV2: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"FULFILLED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'purchaseOrders.updateStatus': z.ZodObject<{
        purchaseOrder: z.ZodObject<{
            id: z.ZodNumber;
            note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            reviewNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            creatorId: z.ZodOptional<z.ZodNumber>;
            vendorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            autoGeneratedNumber: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            overrideNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            approverId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            approvalDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            items: z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                partNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                price: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                priceDecimal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantityOrdered: z.ZodNumber;
                quantityReceived: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                unitCost: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                unitCostDecimal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                fulfillments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    quantityReceived: z.ZodOptional<z.ZodString>;
                    isLegacy: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>>;
                extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                lineExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                partExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>;
            costs: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                name: z.ZodString;
                type: z.ZodUnion<readonly [z.ZodLiteral<"AMOUNT_NON_TAXABLE">, z.ZodLiteral<"AMOUNT_TAXABLE">, z.ZodLiteral<"PERCENT_TAXABLE">]>;
                amount: z.ZodNumber;
            }, z.core.$strip>>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            vendorContactIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            shippingAddress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                city: z.ZodString;
                country: z.ZodString;
                postalCode: z.ZodString;
                state: z.ZodString;
                street: z.ZodString;
                label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            billingAddress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                city: z.ZodString;
                country: z.ZodString;
                postalCode: z.ZodString;
                state: z.ZodString;
                street: z.ZodString;
                label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            status: z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>;
            statusV2: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"APPROVED">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"COMPLETED">, z.ZodLiteral<"DECLINED">, z.ZodLiteral<"FULFILLED">, z.ZodLiteral<"PARTIALLY_FULFILLED">, z.ZodLiteral<"PENDING">, z.ZodLiteral<"REQUESTED">]>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'purchaseOrders.updateThumbnail': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'procedureTemplates.create': z.ZodObject<{
        id: z.ZodNumber;
        fields: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            label: z.ZodString;
            type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            choices: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
            meterId: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
            isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            attachmentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                link: z.ZodString;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    readonly 'procedureTemplates.list': z.ZodObject<{
        procedureTemplates: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            title: z.ZodString;
            rows: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                label: z.ZodString;
                type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                choices: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
                meterId: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                attachmentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    mimeType: z.ZodString;
                    fileName: z.ZodString;
                    url: z.ZodString;
                    createdAt: z.ZodString;
                    width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                }, z.core.$strip>>>;
                urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    link: z.ZodString;
                }, z.core.$strip>>>;
            }, z.core.$strip>>>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'procedureTemplates.get': z.ZodObject<{
        procedureTemplate: z.ZodObject<{
            id: z.ZodNumber;
            title: z.ZodString;
            createdAt: z.ZodString;
            deletedAt: z.ZodNullable<z.ZodString>;
            updatedAt: z.ZodString;
            rows: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                label: z.ZodString;
                type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                choices: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
                meterId: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                attachmentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    mimeType: z.ZodString;
                    fileName: z.ZodString;
                    url: z.ZodString;
                    createdAt: z.ZodString;
                    width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                }, z.core.$strip>>>;
                urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    link: z.ZodString;
                }, z.core.$strip>>>;
            }, z.core.$strip>>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'procedureTemplates.update': z.ZodUndefined;
    readonly 'procedureTemplates.delete': z.ZodUndefined;
    readonly 'procedureTemplateRows.update': z.ZodObject<{
        row: z.ZodObject<{
            id: z.ZodNumber;
            label: z.ZodString;
            type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            choices: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
            meterId: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
            isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            attachmentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            urls: z.ZodOptional<z.ZodArray<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                link: z.ZodString;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'procedureTemplateRows.delete': z.ZodUndefined;
    readonly 'procedureTemplateRows.removeAttachment': z.ZodUndefined;
    readonly 'procedureTemplateRows.updateAttachment': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'subscriptionsWebhooks.createSubscription': z.ZodObject<{
        id: z.ZodNumber;
        status: z.ZodUnion<readonly [z.ZodLiteral<"VALID">, z.ZodLiteral<"PENDING_APPROVAL">]>;
        secret: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'subscriptionsWebhooks.getSubscription': z.ZodObject<{
        subscription: z.ZodObject<{
            id: z.ZodNumber;
            type: z.ZodUnion<readonly [z.ZodLiteral<"API_TOKEN_CREATED">, z.ZodLiteral<"API_TOKEN_REVOKED">, z.ZodLiteral<"ASSET_CHANGE">, z.ZodLiteral<"ASSET_STATUS_CHANGE">, z.ZodLiteral<"CONNECTOR_TOKEN_REVOKED">, z.ZodLiteral<"CUSTOMER_CHANGE">, z.ZodLiteral<"DATA_EXPORT_INITIATED">, z.ZodLiteral<"INVITE_LINK_ARCHIVED">, z.ZodLiteral<"INVITE_LINK_CREATED">, z.ZodLiteral<"INVITE_LINK_UPDATED">, z.ZodLiteral<"LOCATION_CHANGE">, z.ZodLiteral<"METER_TRIGGER_STATE_CHANGE">, z.ZodLiteral<"NEW_ASSET">, z.ZodLiteral<"NEW_CATEGORY_ON_WORK_ORDER">, z.ZodLiteral<"NEW_COMMENT_ON_WORK_ORDER">, z.ZodLiteral<"NEW_CUSTOMER">, z.ZodLiteral<"NEW_LOCATION">, z.ZodLiteral<"NEW_PART">, z.ZodLiteral<"NEW_PURCHASE_ORDER">, z.ZodLiteral<"NEW_SLASH_COMMAND">, z.ZodLiteral<"NEW_VENDOR">, z.ZodLiteral<"NEW_WORK_ORDER">, z.ZodLiteral<"NEW_WORK_REQUEST">, z.ZodLiteral<"PART_CHANGE">, z.ZodLiteral<"PART_DELETE">, z.ZodLiteral<"PART_QUANTITY_CHANGE">, z.ZodLiteral<"PART_TRANSFER">, z.ZodLiteral<"PURCHASE_ORDER_CHANGE">, z.ZodLiteral<"PURCHASE_ORDER_STATUS_CHANGE">, z.ZodLiteral<"ROLE_ARCHIVED">, z.ZodLiteral<"ROLE_CREATED">, z.ZodLiteral<"ROLE_UPDATED">, z.ZodLiteral<"SSO_CONFIG_CHANGED">, z.ZodLiteral<"USER_ACTIVATED">, z.ZodLiteral<"USER_INVITED">, z.ZodLiteral<"USER_LOGIN_FAILURE">, z.ZodLiteral<"USER_LOGIN_SUCCESS">, z.ZodLiteral<"USER_LOGOUT">, z.ZodLiteral<"USER_PERMISSIONS_CHANGED">, z.ZodLiteral<"USER_REMOVED">, z.ZodLiteral<"USER_ROLE_CHANGED">, z.ZodLiteral<"USER_SESSION_REVOKED">, z.ZodLiteral<"WEBHOOK_ARCHIVED">, z.ZodLiteral<"WEBHOOK_CREATED">, z.ZodLiteral<"WORK_ORDER_CHANGE">, z.ZodLiteral<"WORK_ORDER_DELETE">, z.ZodLiteral<"WORK_ORDER_OVERDUE">, z.ZodLiteral<"WORK_ORDER_PART_STATUS_CHANGE">, z.ZodLiteral<"WORK_ORDER_STATUS_CHANGE">, z.ZodLiteral<"WORK_REQUEST_STATUS_CHANGE">]>;
            url: z.ZodString;
            status: z.ZodUnion<readonly [z.ZodLiteral<"VALID">, z.ZodLiteral<"PENDING_APPROVAL">]>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'subscriptionsWebhooks.updateSubscription': z.ZodObject<{
        subscription: z.ZodObject<{
            id: z.ZodNumber;
            type: z.ZodUnion<readonly [z.ZodLiteral<"API_TOKEN_CREATED">, z.ZodLiteral<"API_TOKEN_REVOKED">, z.ZodLiteral<"ASSET_CHANGE">, z.ZodLiteral<"ASSET_STATUS_CHANGE">, z.ZodLiteral<"CONNECTOR_TOKEN_REVOKED">, z.ZodLiteral<"CUSTOMER_CHANGE">, z.ZodLiteral<"DATA_EXPORT_INITIATED">, z.ZodLiteral<"INVITE_LINK_ARCHIVED">, z.ZodLiteral<"INVITE_LINK_CREATED">, z.ZodLiteral<"INVITE_LINK_UPDATED">, z.ZodLiteral<"LOCATION_CHANGE">, z.ZodLiteral<"METER_TRIGGER_STATE_CHANGE">, z.ZodLiteral<"NEW_ASSET">, z.ZodLiteral<"NEW_CATEGORY_ON_WORK_ORDER">, z.ZodLiteral<"NEW_COMMENT_ON_WORK_ORDER">, z.ZodLiteral<"NEW_CUSTOMER">, z.ZodLiteral<"NEW_LOCATION">, z.ZodLiteral<"NEW_PART">, z.ZodLiteral<"NEW_PURCHASE_ORDER">, z.ZodLiteral<"NEW_SLASH_COMMAND">, z.ZodLiteral<"NEW_VENDOR">, z.ZodLiteral<"NEW_WORK_ORDER">, z.ZodLiteral<"NEW_WORK_REQUEST">, z.ZodLiteral<"PART_CHANGE">, z.ZodLiteral<"PART_DELETE">, z.ZodLiteral<"PART_QUANTITY_CHANGE">, z.ZodLiteral<"PART_TRANSFER">, z.ZodLiteral<"PURCHASE_ORDER_CHANGE">, z.ZodLiteral<"PURCHASE_ORDER_STATUS_CHANGE">, z.ZodLiteral<"ROLE_ARCHIVED">, z.ZodLiteral<"ROLE_CREATED">, z.ZodLiteral<"ROLE_UPDATED">, z.ZodLiteral<"SSO_CONFIG_CHANGED">, z.ZodLiteral<"USER_ACTIVATED">, z.ZodLiteral<"USER_INVITED">, z.ZodLiteral<"USER_LOGIN_FAILURE">, z.ZodLiteral<"USER_LOGIN_SUCCESS">, z.ZodLiteral<"USER_LOGOUT">, z.ZodLiteral<"USER_PERMISSIONS_CHANGED">, z.ZodLiteral<"USER_REMOVED">, z.ZodLiteral<"USER_ROLE_CHANGED">, z.ZodLiteral<"USER_SESSION_REVOKED">, z.ZodLiteral<"WEBHOOK_ARCHIVED">, z.ZodLiteral<"WEBHOOK_CREATED">, z.ZodLiteral<"WORK_ORDER_CHANGE">, z.ZodLiteral<"WORK_ORDER_DELETE">, z.ZodLiteral<"WORK_ORDER_OVERDUE">, z.ZodLiteral<"WORK_ORDER_PART_STATUS_CHANGE">, z.ZodLiteral<"WORK_ORDER_STATUS_CHANGE">, z.ZodLiteral<"WORK_REQUEST_STATUS_CHANGE">]>;
            url: z.ZodString;
            status: z.ZodUnion<readonly [z.ZodLiteral<"VALID">, z.ZodLiteral<"PENDING_APPROVAL">]>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'subscriptionsWebhooks.removeSubscription': z.ZodUndefined;
    readonly 'subscriptionsWebhooks.getSecretInformation': z.ZodObject<{
        secret: z.ZodString;
    }, z.core.$strip>;
    readonly 'teams.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'teams.list': z.ZodObject<{
        teams: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'teams.get': z.ZodObject<{
        team: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            assetIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            membersCount: z.ZodNumber;
            locationIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'teams.update': z.ZodObject<{
        team: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            assetIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            membersCount: z.ZodNumber;
            locationIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'teams.delete': z.ZodUndefined;
    readonly 'teams.addUserToTeam': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'teams.listMembers': z.ZodObject<{
        members: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            firstName: z.ZodOptional<z.ZodString>;
            lastName: z.ZodOptional<z.ZodString>;
            teamRole: z.ZodUnion<readonly [z.ZodLiteral<"ADMIN">, z.ZodLiteral<"MEMBER">]>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'teams.updateMember': z.ZodObject<{
        member: z.ZodObject<{
            id: z.ZodNumber;
            firstName: z.ZodOptional<z.ZodString>;
            lastName: z.ZodOptional<z.ZodString>;
            teamRole: z.ZodUnion<readonly [z.ZodLiteral<"ADMIN">, z.ZodLiteral<"MEMBER">]>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'teams.removeUserFromTeam': z.ZodUndefined;
    readonly 'users.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'users.list': z.ZodObject<{
        users: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            firstName: z.ZodString;
            lastName: z.ZodString;
            email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            phoneNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            authType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"NORMAL">, z.ZodLiteral<"SAML">, z.ZodLiteral<"OIDC">]>>>;
            hourlyRate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            lastVisitedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            role: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"ADMIN">, z.ZodLiteral<"MEMBER">, z.ZodLiteral<"OPERATOR">, z.ZodLiteral<"VIEW_ONLY">, z.ZodLiteral<"REQUESTER">, z.ZodLiteral<"SERVICE_ACCOUNT">]>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'users.get': z.ZodObject<{
        user: z.ZodObject<{
            id: z.ZodNumber;
            firstName: z.ZodString;
            lastName: z.ZodString;
            role: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"ADMIN">, z.ZodLiteral<"MEMBER">, z.ZodLiteral<"OPERATOR">, z.ZodLiteral<"VIEW_ONLY">, z.ZodLiteral<"REQUESTER">, z.ZodLiteral<"SERVICE_ACCOUNT">]>>>;
            customRole: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            phoneNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            removedFromOrganization: z.ZodOptional<z.ZodBoolean>;
            authType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"NORMAL">, z.ZodLiteral<"SAML">, z.ZodLiteral<"OIDC">]>>>;
            hourlyRate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strip>, z.ZodNumber, z.ZodString]>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            lastVisitedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'users.update': z.ZodObject<{
        user: z.ZodObject<{
            id: z.ZodNumber;
            firstName: z.ZodOptional<z.ZodString>;
            lastName: z.ZodOptional<z.ZodString>;
            role: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"ADMIN">, z.ZodLiteral<"MEMBER">, z.ZodLiteral<"OPERATOR">, z.ZodLiteral<"VIEW_ONLY">, z.ZodLiteral<"REQUESTER">, z.ZodLiteral<"SERVICE_ACCOUNT">]>>>;
            customRole: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            phoneNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            removedFromOrganization: z.ZodOptional<z.ZodBoolean>;
            authType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"NORMAL">, z.ZodLiteral<"SAML">, z.ZodLiteral<"OIDC">]>>>;
            hourlyRate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strip>, z.ZodNumber, z.ZodString]>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            lastVisitedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'users.delete': z.ZodUndefined;
    readonly 'users.createDirectMessageToUser': z.ZodObject<{
        conversationId: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'vendors.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'vendors.list': z.ZodObject<{
        vendors: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'vendors.get': z.ZodObject<{
        vendor: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            emails: z.ZodOptional<z.ZodArray<z.ZodString>>;
            phoneNumbers: z.ZodOptional<z.ZodArray<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            contactIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'vendors.update': z.ZodObject<{
        vendor: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            emails: z.ZodOptional<z.ZodArray<z.ZodString>>;
            phoneNumbers: z.ZodOptional<z.ZodArray<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            contactIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'vendors.delete': z.ZodUndefined;
    readonly 'vendors.updateAttachment': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'vendors.removeAttachment': z.ZodUndefined;
    readonly 'vendors.createContact': z.ZodObject<{
        id: z.ZodNumber;
        name: z.ZodString;
        role: z.ZodNullable<z.ZodString>;
        email: z.ZodNullable<z.ZodString>;
        phoneNumber: z.ZodNullable<z.ZodString>;
        extension: z.ZodNullable<z.ZodString>;
        vendorId: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'vendors.listContacts': z.ZodObject<{
        contacts: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            role: z.ZodNullable<z.ZodString>;
            email: z.ZodNullable<z.ZodString>;
            phoneNumber: z.ZodNullable<z.ZodString>;
            extension: z.ZodNullable<z.ZodString>;
            vendorId: z.ZodNumber;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'vendors.getContact': z.ZodObject<{
        vendorContact: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            role: z.ZodNullable<z.ZodString>;
            email: z.ZodNullable<z.ZodString>;
            phoneNumber: z.ZodNullable<z.ZodString>;
            extension: z.ZodNullable<z.ZodString>;
            vendorId: z.ZodNumber;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'vendors.updateContact': z.ZodObject<{
        contact: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            role: z.ZodNullable<z.ZodString>;
            email: z.ZodNullable<z.ZodString>;
            phoneNumber: z.ZodNullable<z.ZodString>;
            extension: z.ZodNullable<z.ZodString>;
            vendorId: z.ZodNumber;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'vendors.deleteContact': z.ZodUndefined;
    readonly 'vendors.updateThumbnail': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'workOrders.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'workOrders.list': z.ZodObject<{
        workOrders: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            sequentialId: z.ZodNumber;
            title: z.ZodString;
            updatedAt: z.ZodString;
            status: z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"SKIPPED">]>;
            completedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            completerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            creatorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            customerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDateIsFullDay: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastMessageSentAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            nextId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            organizationId: z.ZodOptional<z.ZodNumber>;
            partsAvailability: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PARTS_AVAILABLE">, z.ZodLiteral<"PARTS_UNAVAILABLE">, z.ZodLiteral<"PARTIAL_PARTS">, z.ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
            partStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NO_PARTS">, z.ZodLiteral<"ASSIGNED">, z.ZodLiteral<"RESERVED">, z.ZodLiteral<"KITTED">, z.ZodLiteral<"STAGED">, z.ZodLiteral<"ISSUED">]>>;
            previousId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            recurrenceInfo: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodNumber;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>]>>>;
            requesterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"CYCLE_COUNT">, z.ZodLiteral<"OTHER">, z.ZodLiteral<"PREVENTIVE">, z.ZodLiteral<"REACTIVE">]>>>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            workOrderSummary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                content: z.ZodOptional<z.ZodString>;
                summary: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                authorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            assignees: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodUnion<readonly [z.ZodLiteral<"USER">, z.ZodLiteral<"TEAM">]>;
                id: z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>;
            }, z.core.$strip>>>;
            categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
            thumbnail: z.ZodOptional<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>;
            asset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                parentId: z.ZodNullable<z.ZodNumber>;
                criticalityId: z.ZodNullable<z.ZodNumber>;
                locationId: z.ZodNullable<z.ZodNumber>;
                serialNumber: z.ZodNullable<z.ZodString>;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
                assetExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>>;
            location: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
                locationExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>>;
            parts: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                area: z.ZodNullable<z.ZodString>;
                unitCost: z.ZodNullable<z.ZodNumber>;
                availableQuantity: z.ZodNumber;
                minimumQuantity: z.ZodNumber;
                barcode: z.ZodNullable<z.ZodString>;
                quantityUsed: z.ZodNumber;
                copyOnRecurring: z.ZodUnion<readonly [z.ZodLiteral<"NoCopy">, z.ZodLiteral<"Copy">, z.ZodLiteral<"Default">]>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                partExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>>;
            procedure: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                templateIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                title: z.ZodString;
                maxScore: z.ZodOptional<z.ZodNumber>;
                score: z.ZodOptional<z.ZodNumber>;
                fields: z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateFieldId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    required: z.ZodBoolean;
                    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                    label: z.ZodString;
                    maxScore: z.ZodOptional<z.ZodNumber>;
                    score: z.ZodOptional<z.ZodNumber>;
                    value: z.ZodObject<{
                        text: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        attachment: z.ZodOptional<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>;
                        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>>;
                        notes: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            text: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>>;
                        hasAttachments: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    }, z.core.$strip>;
                    meter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        id: z.ZodOptional<z.ZodNumber>;
                        name: z.ZodOptional<z.ZodString>;
                    }, z.core.$strip>>>;
                    assignees: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        userIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    }, z.core.$strip>>>;
                    isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            times: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
                costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantity: z.ZodOptional<z.ZodNumber>;
                rowTotal: z.ZodOptional<z.ZodNumber>;
                durationTotal: z.ZodOptional<z.ZodNumber>;
                userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            timeItems: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
                costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantity: z.ZodOptional<z.ZodNumber>;
                rowTotal: z.ZodOptional<z.ZodNumber>;
                durationTotal: z.ZodOptional<z.ZodNumber>;
                userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            expenditures: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
                costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantity: z.ZodOptional<z.ZodNumber>;
                rowTotal: z.ZodOptional<z.ZodNumber>;
                durationTotal: z.ZodOptional<z.ZodNumber>;
                userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'workOrders.getByExternalId': z.ZodObject<{
        workOrder: z.ZodObject<{
            id: z.ZodNumber;
            sequentialId: z.ZodNumber;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
            completedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            completerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            createdAt: z.ZodString;
            creatorId: z.ZodNullable<z.ZodNumber>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDateIsFullDay: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            estimatedTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strip>, z.ZodNumber, z.ZodString]>>>;
            isParent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            lastMessageSentAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            nextId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            organizationId: z.ZodNumber;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            partsAvailability: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PARTS_AVAILABLE">, z.ZodLiteral<"PARTS_UNAVAILABLE">, z.ZodLiteral<"PARTIAL_PARTS">, z.ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
            partStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NO_PARTS">, z.ZodLiteral<"ASSIGNED">, z.ZodLiteral<"RESERVED">, z.ZodLiteral<"KITTED">, z.ZodLiteral<"STAGED">, z.ZodLiteral<"ISSUED">]>>;
            previousId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            recurrenceInfo: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodNumber;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>]>>>;
            requesterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            status: z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"SKIPPED">]>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            title: z.ZodString;
            type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"CYCLE_COUNT">, z.ZodLiteral<"OTHER">, z.ZodLiteral<"PREVENTIVE">, z.ZodLiteral<"REACTIVE">]>>>;
            updatedAt: z.ZodString;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assigneeIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            customerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                templateIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                title: z.ZodString;
                maxScore: z.ZodOptional<z.ZodNumber>;
                score: z.ZodOptional<z.ZodNumber>;
                fields: z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateFieldId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    required: z.ZodBoolean;
                    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                    label: z.ZodString;
                    maxScore: z.ZodOptional<z.ZodNumber>;
                    score: z.ZodOptional<z.ZodNumber>;
                    value: z.ZodObject<{
                        text: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        attachment: z.ZodOptional<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>;
                        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>>;
                        notes: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            text: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>>;
                        hasAttachments: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    }, z.core.$strip>;
                    meter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        id: z.ZodOptional<z.ZodNumber>;
                        name: z.ZodOptional<z.ZodString>;
                    }, z.core.$strip>>>;
                    assignees: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        userIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    }, z.core.$strip>>>;
                    isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            progress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                openCount: z.ZodOptional<z.ZodNumber>;
                inProgressCount: z.ZodOptional<z.ZodNumber>;
                onHoldCount: z.ZodOptional<z.ZodNumber>;
                doneCount: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            workOrderSummary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                content: z.ZodOptional<z.ZodString>;
                summary: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                authorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            assignees: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodUnion<readonly [z.ZodLiteral<"USER">, z.ZodLiteral<"TEAM">]>;
                id: z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>;
            }, z.core.$strip>>>;
            asset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                parentId: z.ZodNullable<z.ZodNumber>;
                criticalityId: z.ZodNullable<z.ZodNumber>;
                locationId: z.ZodNullable<z.ZodNumber>;
                serialNumber: z.ZodNullable<z.ZodString>;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
                assetExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>>;
            location: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
                locationExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>>;
            parts: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                area: z.ZodNullable<z.ZodString>;
                unitCost: z.ZodNullable<z.ZodNumber>;
                availableQuantity: z.ZodNumber;
                minimumQuantity: z.ZodNumber;
                barcode: z.ZodNullable<z.ZodString>;
                quantityUsed: z.ZodNumber;
                copyOnRecurring: z.ZodUnion<readonly [z.ZodLiteral<"NoCopy">, z.ZodLiteral<"Copy">, z.ZodLiteral<"Default">]>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                partExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>>;
            times: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
                costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantity: z.ZodOptional<z.ZodNumber>;
                rowTotal: z.ZodOptional<z.ZodNumber>;
                durationTotal: z.ZodOptional<z.ZodNumber>;
                userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            timeItems: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
                costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantity: z.ZodOptional<z.ZodNumber>;
                rowTotal: z.ZodOptional<z.ZodNumber>;
                durationTotal: z.ZodOptional<z.ZodNumber>;
                userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            expenditures: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
                costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantity: z.ZodOptional<z.ZodNumber>;
                rowTotal: z.ZodOptional<z.ZodNumber>;
                durationTotal: z.ZodOptional<z.ZodNumber>;
                userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'workOrders.upsertByExternalId': z.ZodObject<{
        workOrder: z.ZodOptional<z.ZodObject<{
            id: z.ZodNumber;
            sequentialId: z.ZodNumber;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
            completedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            completerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            createdAt: z.ZodString;
            creatorId: z.ZodNullable<z.ZodNumber>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDateIsFullDay: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            estimatedTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strip>, z.ZodNumber, z.ZodString]>>>;
            isParent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            lastMessageSentAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            nextId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            organizationId: z.ZodNumber;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            partsAvailability: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PARTS_AVAILABLE">, z.ZodLiteral<"PARTS_UNAVAILABLE">, z.ZodLiteral<"PARTIAL_PARTS">, z.ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
            partStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NO_PARTS">, z.ZodLiteral<"ASSIGNED">, z.ZodLiteral<"RESERVED">, z.ZodLiteral<"KITTED">, z.ZodLiteral<"STAGED">, z.ZodLiteral<"ISSUED">]>>;
            previousId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            recurrenceInfo: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodNumber;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>]>>>;
            requesterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            status: z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"SKIPPED">]>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            title: z.ZodString;
            type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"CYCLE_COUNT">, z.ZodLiteral<"OTHER">, z.ZodLiteral<"PREVENTIVE">, z.ZodLiteral<"REACTIVE">]>>>;
            updatedAt: z.ZodString;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assigneeIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            customerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                templateIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                title: z.ZodString;
                maxScore: z.ZodOptional<z.ZodNumber>;
                score: z.ZodOptional<z.ZodNumber>;
                fields: z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateFieldId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    required: z.ZodBoolean;
                    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                    label: z.ZodString;
                    maxScore: z.ZodOptional<z.ZodNumber>;
                    score: z.ZodOptional<z.ZodNumber>;
                    value: z.ZodObject<{
                        text: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        attachment: z.ZodOptional<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>;
                        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>>;
                        notes: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            text: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>>;
                        hasAttachments: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    }, z.core.$strip>;
                    meter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        id: z.ZodOptional<z.ZodNumber>;
                        name: z.ZodOptional<z.ZodString>;
                    }, z.core.$strip>>>;
                    assignees: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        userIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    }, z.core.$strip>>>;
                    isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            progress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                openCount: z.ZodOptional<z.ZodNumber>;
                inProgressCount: z.ZodOptional<z.ZodNumber>;
                onHoldCount: z.ZodOptional<z.ZodNumber>;
                doneCount: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            workOrderSummary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                content: z.ZodOptional<z.ZodString>;
                summary: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                authorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    readonly 'workOrders.deleteByExternalId': z.ZodUndefined;
    readonly 'workOrders.get': z.ZodObject<{
        workOrder: z.ZodObject<{
            id: z.ZodNumber;
            sequentialId: z.ZodNumber;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
            completedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            completerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            createdAt: z.ZodString;
            creatorId: z.ZodNullable<z.ZodNumber>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDateIsFullDay: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            estimatedTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strip>, z.ZodNumber, z.ZodString]>>>;
            isParent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            lastMessageSentAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            nextId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            organizationId: z.ZodNumber;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            partsAvailability: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PARTS_AVAILABLE">, z.ZodLiteral<"PARTS_UNAVAILABLE">, z.ZodLiteral<"PARTIAL_PARTS">, z.ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
            partStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NO_PARTS">, z.ZodLiteral<"ASSIGNED">, z.ZodLiteral<"RESERVED">, z.ZodLiteral<"KITTED">, z.ZodLiteral<"STAGED">, z.ZodLiteral<"ISSUED">]>>;
            previousId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            recurrenceInfo: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodNumber;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>]>>>;
            requesterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            status: z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"SKIPPED">]>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            title: z.ZodString;
            type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"CYCLE_COUNT">, z.ZodLiteral<"OTHER">, z.ZodLiteral<"PREVENTIVE">, z.ZodLiteral<"REACTIVE">]>>>;
            updatedAt: z.ZodString;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assigneeIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            customerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                templateIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                title: z.ZodString;
                maxScore: z.ZodOptional<z.ZodNumber>;
                score: z.ZodOptional<z.ZodNumber>;
                fields: z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateFieldId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    required: z.ZodBoolean;
                    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                    label: z.ZodString;
                    maxScore: z.ZodOptional<z.ZodNumber>;
                    score: z.ZodOptional<z.ZodNumber>;
                    value: z.ZodObject<{
                        text: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        attachment: z.ZodOptional<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>;
                        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>>;
                        notes: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            text: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>>;
                        hasAttachments: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    }, z.core.$strip>;
                    meter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        id: z.ZodOptional<z.ZodNumber>;
                        name: z.ZodOptional<z.ZodString>;
                    }, z.core.$strip>>>;
                    assignees: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        userIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    }, z.core.$strip>>>;
                    isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            progress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                openCount: z.ZodOptional<z.ZodNumber>;
                inProgressCount: z.ZodOptional<z.ZodNumber>;
                onHoldCount: z.ZodOptional<z.ZodNumber>;
                doneCount: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            workOrderSummary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                content: z.ZodOptional<z.ZodString>;
                summary: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                authorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            assignees: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodUnion<readonly [z.ZodLiteral<"USER">, z.ZodLiteral<"TEAM">]>;
                id: z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>;
            }, z.core.$strip>>>;
            asset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                parentId: z.ZodNullable<z.ZodNumber>;
                criticalityId: z.ZodNullable<z.ZodNumber>;
                locationId: z.ZodNullable<z.ZodNumber>;
                serialNumber: z.ZodNullable<z.ZodString>;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
                assetExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>>;
            location: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
                locationExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>>;
            parts: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                area: z.ZodNullable<z.ZodString>;
                unitCost: z.ZodNullable<z.ZodNumber>;
                availableQuantity: z.ZodNumber;
                minimumQuantity: z.ZodNumber;
                barcode: z.ZodNullable<z.ZodString>;
                quantityUsed: z.ZodNumber;
                copyOnRecurring: z.ZodUnion<readonly [z.ZodLiteral<"NoCopy">, z.ZodLiteral<"Copy">, z.ZodLiteral<"Default">]>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                partExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>>;
            times: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
                costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantity: z.ZodOptional<z.ZodNumber>;
                rowTotal: z.ZodOptional<z.ZodNumber>;
                durationTotal: z.ZodOptional<z.ZodNumber>;
                userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            timeItems: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
                costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantity: z.ZodOptional<z.ZodNumber>;
                rowTotal: z.ZodOptional<z.ZodNumber>;
                durationTotal: z.ZodOptional<z.ZodNumber>;
                userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            expenditures: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
                costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantity: z.ZodOptional<z.ZodNumber>;
                rowTotal: z.ZodOptional<z.ZodNumber>;
                durationTotal: z.ZodOptional<z.ZodNumber>;
                userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'workOrders.update': z.ZodObject<{
        workOrder: z.ZodOptional<z.ZodObject<{
            id: z.ZodNumber;
            sequentialId: z.ZodNumber;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
            completedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            completerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            createdAt: z.ZodString;
            creatorId: z.ZodNullable<z.ZodNumber>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDateIsFullDay: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            estimatedTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strip>, z.ZodNumber, z.ZodString]>>>;
            isParent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            lastMessageSentAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            nextId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            organizationId: z.ZodNumber;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            partsAvailability: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PARTS_AVAILABLE">, z.ZodLiteral<"PARTS_UNAVAILABLE">, z.ZodLiteral<"PARTIAL_PARTS">, z.ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
            partStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NO_PARTS">, z.ZodLiteral<"ASSIGNED">, z.ZodLiteral<"RESERVED">, z.ZodLiteral<"KITTED">, z.ZodLiteral<"STAGED">, z.ZodLiteral<"ISSUED">]>>;
            previousId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            recurrenceInfo: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodNumber;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>]>>>;
            requesterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            status: z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"SKIPPED">]>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            title: z.ZodString;
            type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"CYCLE_COUNT">, z.ZodLiteral<"OTHER">, z.ZodLiteral<"PREVENTIVE">, z.ZodLiteral<"REACTIVE">]>>>;
            updatedAt: z.ZodString;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assigneeIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            customerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                templateIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                title: z.ZodString;
                maxScore: z.ZodOptional<z.ZodNumber>;
                score: z.ZodOptional<z.ZodNumber>;
                fields: z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateFieldId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    required: z.ZodBoolean;
                    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                    label: z.ZodString;
                    maxScore: z.ZodOptional<z.ZodNumber>;
                    score: z.ZodOptional<z.ZodNumber>;
                    value: z.ZodObject<{
                        text: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        attachment: z.ZodOptional<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>;
                        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>>;
                        notes: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            text: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>>;
                        hasAttachments: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    }, z.core.$strip>;
                    meter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        id: z.ZodOptional<z.ZodNumber>;
                        name: z.ZodOptional<z.ZodString>;
                    }, z.core.$strip>>>;
                    assignees: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        userIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    }, z.core.$strip>>>;
                    isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            progress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                openCount: z.ZodOptional<z.ZodNumber>;
                inProgressCount: z.ZodOptional<z.ZodNumber>;
                onHoldCount: z.ZodOptional<z.ZodNumber>;
                doneCount: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            workOrderSummary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                content: z.ZodOptional<z.ZodString>;
                summary: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                authorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    readonly 'workOrders.delete': z.ZodUndefined;
    readonly 'workOrders.updateAttachment': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'workOrders.removeAttachment': z.ZodUndefined;
    readonly 'workOrders.createCommentOnWorkOrder': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'workOrders.listComments': z.ZodObject<{
        comments: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            authorId: z.ZodNumber;
            content: z.ZodString;
            createdAt: z.ZodString;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'workOrders.createCostOnWorkOrder': z.ZodObject<{
        type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
        costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        quantity: z.ZodOptional<z.ZodNumber>;
        rowTotal: z.ZodOptional<z.ZodNumber>;
        durationTotal: z.ZodOptional<z.ZodNumber>;
        userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        total: z.ZodNumber;
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'workOrders.getCostsInformation': z.ZodObject<{
        costs: z.ZodObject<{
            total: z.ZodNumber;
            rows: z.ZodArray<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
                costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantity: z.ZodOptional<z.ZodNumber>;
                rowTotal: z.ZodOptional<z.ZodNumber>;
                durationTotal: z.ZodOptional<z.ZodNumber>;
                userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'workOrders.sendAsEmail': z.ZodObject<{
        id: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    readonly 'workOrders.updatePartStatus': z.ZodObject<{
        workOrder: z.ZodObject<{
            id: z.ZodNumber;
            sequentialId: z.ZodNumber;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
            completedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            completerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            createdAt: z.ZodString;
            creatorId: z.ZodNullable<z.ZodNumber>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDateIsFullDay: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            estimatedTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strip>, z.ZodNumber, z.ZodString]>>>;
            isParent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            lastMessageSentAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            nextId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            organizationId: z.ZodNumber;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            partsAvailability: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PARTS_AVAILABLE">, z.ZodLiteral<"PARTS_UNAVAILABLE">, z.ZodLiteral<"PARTIAL_PARTS">, z.ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
            partStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NO_PARTS">, z.ZodLiteral<"ASSIGNED">, z.ZodLiteral<"RESERVED">, z.ZodLiteral<"KITTED">, z.ZodLiteral<"STAGED">, z.ZodLiteral<"ISSUED">]>>;
            previousId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            recurrenceInfo: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodNumber;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>]>>>;
            requesterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            status: z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"SKIPPED">]>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            title: z.ZodString;
            type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"CYCLE_COUNT">, z.ZodLiteral<"OTHER">, z.ZodLiteral<"PREVENTIVE">, z.ZodLiteral<"REACTIVE">]>>>;
            updatedAt: z.ZodString;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assigneeIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            customerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                templateIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                title: z.ZodString;
                maxScore: z.ZodOptional<z.ZodNumber>;
                score: z.ZodOptional<z.ZodNumber>;
                fields: z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateFieldId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    required: z.ZodBoolean;
                    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                    label: z.ZodString;
                    maxScore: z.ZodOptional<z.ZodNumber>;
                    score: z.ZodOptional<z.ZodNumber>;
                    value: z.ZodObject<{
                        text: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        attachment: z.ZodOptional<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>;
                        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>>;
                        notes: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            text: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>>;
                        hasAttachments: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    }, z.core.$strip>;
                    meter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        id: z.ZodOptional<z.ZodNumber>;
                        name: z.ZodOptional<z.ZodString>;
                    }, z.core.$strip>>>;
                    assignees: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        userIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    }, z.core.$strip>>>;
                    isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            progress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                openCount: z.ZodOptional<z.ZodNumber>;
                inProgressCount: z.ZodOptional<z.ZodNumber>;
                onHoldCount: z.ZodOptional<z.ZodNumber>;
                doneCount: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            workOrderSummary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                content: z.ZodOptional<z.ZodString>;
                summary: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                authorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'workOrders.detachProcedureFromWorkOrder': z.ZodUndefined;
    readonly 'workOrders.deleteProcedureFieldAttachment': z.ZodUndefined;
    readonly 'workOrders.updateProcedureFieldAttachment': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'workOrders.updateStatus': z.ZodObject<{
        workOrder: z.ZodOptional<z.ZodObject<{
            id: z.ZodNumber;
            sequentialId: z.ZodNumber;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
            completedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            completerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            createdAt: z.ZodString;
            creatorId: z.ZodNullable<z.ZodNumber>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDateIsFullDay: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            estimatedTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strip>, z.ZodNumber, z.ZodString]>>>;
            isParent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            lastMessageSentAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            nextId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            organizationId: z.ZodNumber;
            parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            partsAvailability: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PARTS_AVAILABLE">, z.ZodLiteral<"PARTS_UNAVAILABLE">, z.ZodLiteral<"PARTIAL_PARTS">, z.ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
            partStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NO_PARTS">, z.ZodLiteral<"ASSIGNED">, z.ZodLiteral<"RESERVED">, z.ZodLiteral<"KITTED">, z.ZodLiteral<"STAGED">, z.ZodLiteral<"ISSUED">]>>;
            previousId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            recurrenceInfo: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"DAILY">;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"WEEKLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"MONTHLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                day: z.ZodNumber;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"YEARLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                type: z.ZodLiteral<"PERIODICALLY">;
                interval: z.ZodOptional<z.ZodNumber>;
                automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    automationTriggerInput: z.ZodOptional<z.ZodObject<{
                        conditions: z.ZodArray<z.ZodObject<{
                            operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                            value: z.ZodNumber;
                        }, z.core.$strip>>;
                        meterId: z.ZodNumber;
                    }, z.core.$strip>>;
                    lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                    newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>]>>>;
            requesterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            status: z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"SKIPPED">]>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            title: z.ZodString;
            type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"CYCLE_COUNT">, z.ZodLiteral<"OTHER">, z.ZodLiteral<"PREVENTIVE">, z.ZodLiteral<"REACTIVE">]>>>;
            updatedAt: z.ZodString;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            assigneeIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            customerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                templateIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                title: z.ZodString;
                maxScore: z.ZodOptional<z.ZodNumber>;
                score: z.ZodOptional<z.ZodNumber>;
                fields: z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateFieldId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    required: z.ZodBoolean;
                    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                    label: z.ZodString;
                    maxScore: z.ZodOptional<z.ZodNumber>;
                    score: z.ZodOptional<z.ZodNumber>;
                    value: z.ZodObject<{
                        text: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        attachment: z.ZodOptional<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>;
                        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>>;
                        notes: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            text: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>>;
                        hasAttachments: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    }, z.core.$strip>;
                    meter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        id: z.ZodOptional<z.ZodNumber>;
                        name: z.ZodOptional<z.ZodString>;
                    }, z.core.$strip>>>;
                    assignees: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        userIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    }, z.core.$strip>>>;
                    isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            progress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                openCount: z.ZodOptional<z.ZodNumber>;
                inProgressCount: z.ZodOptional<z.ZodNumber>;
                onHoldCount: z.ZodOptional<z.ZodNumber>;
                doneCount: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            workOrderSummary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                content: z.ZodOptional<z.ZodString>;
                summary: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                authorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    readonly 'workOrders.listSubWorkOrders': z.ZodObject<{
        subworkorders: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            sequentialId: z.ZodNumber;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            completedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            completerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodString>;
            creatorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastMessageSentAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            nextId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            organizationId: z.ZodOptional<z.ZodNumber>;
            partsAvailability: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PARTS_AVAILABLE">, z.ZodLiteral<"PARTS_UNAVAILABLE">, z.ZodLiteral<"PARTIAL_PARTS">, z.ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
            partStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NO_PARTS">, z.ZodLiteral<"ASSIGNED">, z.ZodLiteral<"RESERVED">, z.ZodLiteral<"KITTED">, z.ZodLiteral<"STAGED">, z.ZodLiteral<"ISSUED">]>>;
            previousId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
            requesterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            status: z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"SKIPPED">]>;
            title: z.ZodString;
            updatedAt: z.ZodString;
            assignees: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodUnion<readonly [z.ZodLiteral<"USER">, z.ZodLiteral<"TEAM">]>;
                id: z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>;
            }, z.core.$strip>>>;
            asset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                parentId: z.ZodNullable<z.ZodNumber>;
                criticalityId: z.ZodNullable<z.ZodNumber>;
                locationId: z.ZodNullable<z.ZodNumber>;
                serialNumber: z.ZodNullable<z.ZodString>;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
                assetExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>>;
            location: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
                locationExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>>;
            parts: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                area: z.ZodNullable<z.ZodString>;
                unitCost: z.ZodNullable<z.ZodNumber>;
                availableQuantity: z.ZodNumber;
                minimumQuantity: z.ZodNumber;
                barcode: z.ZodNullable<z.ZodString>;
                quantityUsed: z.ZodNumber;
                copyOnRecurring: z.ZodUnion<readonly [z.ZodLiteral<"NoCopy">, z.ZodLiteral<"Copy">, z.ZodLiteral<"Default">]>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                partExtraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            }, z.core.$strip>>>;
            times: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
                costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantity: z.ZodOptional<z.ZodNumber>;
                rowTotal: z.ZodOptional<z.ZodNumber>;
                durationTotal: z.ZodOptional<z.ZodNumber>;
                userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            timeItems: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
                costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantity: z.ZodOptional<z.ZodNumber>;
                rowTotal: z.ZodOptional<z.ZodNumber>;
                durationTotal: z.ZodOptional<z.ZodNumber>;
                userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            expenditures: z.ZodOptional<z.ZodArray<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"EXPENSE">, z.ZodLiteral<"PART">, z.ZodLiteral<"TIME">]>>;
                costPerUnit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                quantity: z.ZodOptional<z.ZodNumber>;
                rowTotal: z.ZodOptional<z.ZodNumber>;
                durationTotal: z.ZodOptional<z.ZodNumber>;
                userId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
            estimatedTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            extraFields: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodString>>>;
            procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                templateIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                title: z.ZodString;
                maxScore: z.ZodOptional<z.ZodNumber>;
                score: z.ZodOptional<z.ZodNumber>;
                fields: z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    procedureTemplateFieldId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    required: z.ZodBoolean;
                    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                    label: z.ZodString;
                    maxScore: z.ZodOptional<z.ZodNumber>;
                    score: z.ZodOptional<z.ZodNumber>;
                    value: z.ZodObject<{
                        text: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        attachment: z.ZodOptional<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>;
                        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            id: z.ZodNumber;
                            mimeType: z.ZodString;
                            fileName: z.ZodString;
                            url: z.ZodString;
                            createdAt: z.ZodString;
                            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        }, z.core.$strip>>>;
                        notes: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            text: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>>;
                        hasAttachments: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    }, z.core.$strip>;
                    meter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        id: z.ZodOptional<z.ZodNumber>;
                        name: z.ZodOptional<z.ZodString>;
                    }, z.core.$strip>>>;
                    assignees: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        userIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    }, z.core.$strip>>>;
                    isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'workOrders.updateThumbnail': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'workPermits.sign': z.ZodObject<{
        success: z.ZodBoolean;
        workPermit: z.ZodObject<{
            id: z.ZodNumber;
            status: z.ZodString;
        }, z.core.$strip>;
        workOrder: z.ZodObject<{
            id: z.ZodNumber;
            blockedByWorkPermitReason: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'workRequests.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'workRequests.list': z.ZodObject<{
        workRequests: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            title: z.ZodString;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            priority: z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            requestStatus: z.ZodUnion<readonly [z.ZodLiteral<"PENDING">, z.ZodLiteral<"REJECTED">, z.ZodLiteral<"APPROVED">, z.ZodLiteral<"DONE">]>;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            workOrderId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            sendEmailNotification: z.ZodOptional<z.ZodBoolean>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            approverTeamId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            creatorContactInfo: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PHONE">, z.ZodLiteral<"EMAIL">, z.ZodLiteral<"OTHER">]>>;
                value: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            asset: z.ZodOptional<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                parentId: z.ZodNullable<z.ZodNumber>;
                criticalityId: z.ZodNullable<z.ZodNumber>;
                locationId: z.ZodNullable<z.ZodNumber>;
                serialNumber: z.ZodNullable<z.ZodString>;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
            location: z.ZodOptional<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            workOrder: z.ZodOptional<z.ZodObject<{
                id: z.ZodNumber;
                sequentialId: z.ZodNumber;
                assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    mimeType: z.ZodString;
                    fileName: z.ZodString;
                    url: z.ZodString;
                    createdAt: z.ZodString;
                    width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                }, z.core.$strip>>>;
                categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
                completedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                completerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
                deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                dueDateIsFullDay: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                estimatedTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strip>, z.ZodNumber, z.ZodString]>>>;
                isParent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                lastMessageSentAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                nextId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                organizationId: z.ZodNumber;
                parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partsAvailability: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PARTS_AVAILABLE">, z.ZodLiteral<"PARTS_UNAVAILABLE">, z.ZodLiteral<"PARTIAL_PARTS">, z.ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                partStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NO_PARTS">, z.ZodLiteral<"ASSIGNED">, z.ZodLiteral<"RESERVED">, z.ZodLiteral<"KITTED">, z.ZodLiteral<"STAGED">, z.ZodLiteral<"ISSUED">]>>;
                previousId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
                recurrenceInfo: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"DAILY">;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"WEEKLY">;
                    interval: z.ZodOptional<z.ZodNumber>;
                    days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"MONTHLY">;
                    interval: z.ZodOptional<z.ZodNumber>;
                    day: z.ZodNumber;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"YEARLY">;
                    interval: z.ZodOptional<z.ZodNumber>;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"PERIODICALLY">;
                    interval: z.ZodOptional<z.ZodNumber>;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>]>>>;
                requesterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                status: z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"SKIPPED">]>;
                thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    id: z.ZodNumber;
                    mimeType: z.ZodString;
                    fileName: z.ZodString;
                    url: z.ZodString;
                    createdAt: z.ZodString;
                    width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                }, z.core.$strip>>>;
                title: z.ZodString;
                type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"CYCLE_COUNT">, z.ZodLiteral<"OTHER">, z.ZodLiteral<"PREVENTIVE">, z.ZodLiteral<"REACTIVE">]>>>;
                updatedAt: z.ZodString;
                extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                assigneeIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                customerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    templateIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                    title: z.ZodString;
                    maxScore: z.ZodOptional<z.ZodNumber>;
                    score: z.ZodOptional<z.ZodNumber>;
                    fields: z.ZodArray<z.ZodObject<{
                        id: z.ZodNumber;
                        parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        procedureTemplateFieldId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        required: z.ZodBoolean;
                        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                        label: z.ZodString;
                        maxScore: z.ZodOptional<z.ZodNumber>;
                        score: z.ZodOptional<z.ZodNumber>;
                        value: z.ZodObject<{
                            text: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                            attachment: z.ZodOptional<z.ZodObject<{
                                id: z.ZodNumber;
                                mimeType: z.ZodString;
                                fileName: z.ZodString;
                                url: z.ZodString;
                                createdAt: z.ZodString;
                                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            }, z.core.$strip>>;
                            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                                id: z.ZodNumber;
                                mimeType: z.ZodString;
                                fileName: z.ZodString;
                                url: z.ZodString;
                                createdAt: z.ZodString;
                                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            }, z.core.$strip>>>;
                            notes: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                                text: z.ZodOptional<z.ZodString>;
                            }, z.core.$strip>>>;
                            hasAttachments: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                        }, z.core.$strip>;
                        meter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            id: z.ZodOptional<z.ZodNumber>;
                            name: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>>;
                        assignees: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            userIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        }, z.core.$strip>>>;
                        isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>>;
                externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                progress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    openCount: z.ZodOptional<z.ZodNumber>;
                    inProgressCount: z.ZodOptional<z.ZodNumber>;
                    onHoldCount: z.ZodOptional<z.ZodNumber>;
                    doneCount: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
                workOrderSummary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    content: z.ZodOptional<z.ZodString>;
                    summary: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    authorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'workRequests.getByExternalId': z.ZodObject<{
        workRequest: z.ZodObject<{
            id: z.ZodNumber;
            title: z.ZodString;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            priority: z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            requestStatus: z.ZodUnion<readonly [z.ZodLiteral<"PENDING">, z.ZodLiteral<"REJECTED">, z.ZodLiteral<"APPROVED">, z.ZodLiteral<"DONE">]>;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            workOrderId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            sendEmailNotification: z.ZodOptional<z.ZodBoolean>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            approverTeamId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            creatorContactInfo: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PHONE">, z.ZodLiteral<"EMAIL">, z.ZodLiteral<"OTHER">]>>;
                value: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            asset: z.ZodOptional<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                parentId: z.ZodNullable<z.ZodNumber>;
                criticalityId: z.ZodNullable<z.ZodNumber>;
                locationId: z.ZodNullable<z.ZodNumber>;
                serialNumber: z.ZodNullable<z.ZodString>;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
            location: z.ZodOptional<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            workOrder: z.ZodOptional<z.ZodObject<{
                id: z.ZodNumber;
                sequentialId: z.ZodNumber;
                assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    mimeType: z.ZodString;
                    fileName: z.ZodString;
                    url: z.ZodString;
                    createdAt: z.ZodString;
                    width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                }, z.core.$strip>>>;
                categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
                completedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                completerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
                deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                dueDateIsFullDay: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                estimatedTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strip>, z.ZodNumber, z.ZodString]>>>;
                isParent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                lastMessageSentAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                nextId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                organizationId: z.ZodNumber;
                parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partsAvailability: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PARTS_AVAILABLE">, z.ZodLiteral<"PARTS_UNAVAILABLE">, z.ZodLiteral<"PARTIAL_PARTS">, z.ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                partStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NO_PARTS">, z.ZodLiteral<"ASSIGNED">, z.ZodLiteral<"RESERVED">, z.ZodLiteral<"KITTED">, z.ZodLiteral<"STAGED">, z.ZodLiteral<"ISSUED">]>>;
                previousId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
                recurrenceInfo: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"DAILY">;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"WEEKLY">;
                    interval: z.ZodOptional<z.ZodNumber>;
                    days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"MONTHLY">;
                    interval: z.ZodOptional<z.ZodNumber>;
                    day: z.ZodNumber;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"YEARLY">;
                    interval: z.ZodOptional<z.ZodNumber>;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"PERIODICALLY">;
                    interval: z.ZodOptional<z.ZodNumber>;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>]>>>;
                requesterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                status: z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"SKIPPED">]>;
                thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    id: z.ZodNumber;
                    mimeType: z.ZodString;
                    fileName: z.ZodString;
                    url: z.ZodString;
                    createdAt: z.ZodString;
                    width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                }, z.core.$strip>>>;
                title: z.ZodString;
                type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"CYCLE_COUNT">, z.ZodLiteral<"OTHER">, z.ZodLiteral<"PREVENTIVE">, z.ZodLiteral<"REACTIVE">]>>>;
                updatedAt: z.ZodString;
                extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                assigneeIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                customerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    templateIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                    title: z.ZodString;
                    maxScore: z.ZodOptional<z.ZodNumber>;
                    score: z.ZodOptional<z.ZodNumber>;
                    fields: z.ZodArray<z.ZodObject<{
                        id: z.ZodNumber;
                        parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        procedureTemplateFieldId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        required: z.ZodBoolean;
                        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                        label: z.ZodString;
                        maxScore: z.ZodOptional<z.ZodNumber>;
                        score: z.ZodOptional<z.ZodNumber>;
                        value: z.ZodObject<{
                            text: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                            attachment: z.ZodOptional<z.ZodObject<{
                                id: z.ZodNumber;
                                mimeType: z.ZodString;
                                fileName: z.ZodString;
                                url: z.ZodString;
                                createdAt: z.ZodString;
                                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            }, z.core.$strip>>;
                            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                                id: z.ZodNumber;
                                mimeType: z.ZodString;
                                fileName: z.ZodString;
                                url: z.ZodString;
                                createdAt: z.ZodString;
                                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            }, z.core.$strip>>>;
                            notes: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                                text: z.ZodOptional<z.ZodString>;
                            }, z.core.$strip>>>;
                            hasAttachments: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                        }, z.core.$strip>;
                        meter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            id: z.ZodOptional<z.ZodNumber>;
                            name: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>>;
                        assignees: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            userIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        }, z.core.$strip>>>;
                        isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>>;
                externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                progress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    openCount: z.ZodOptional<z.ZodNumber>;
                    inProgressCount: z.ZodOptional<z.ZodNumber>;
                    onHoldCount: z.ZodOptional<z.ZodNumber>;
                    doneCount: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
                workOrderSummary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    content: z.ZodOptional<z.ZodString>;
                    summary: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    authorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'workRequests.upsertByExternalId': z.ZodObject<{
        workRequest: z.ZodObject<{
            id: z.ZodNumber;
            title: z.ZodString;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            priority: z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            requestStatus: z.ZodUnion<readonly [z.ZodLiteral<"PENDING">, z.ZodLiteral<"REJECTED">, z.ZodLiteral<"APPROVED">, z.ZodLiteral<"DONE">]>;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            workOrderId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            sendEmailNotification: z.ZodOptional<z.ZodBoolean>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            approverTeamId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            creatorContactInfo: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PHONE">, z.ZodLiteral<"EMAIL">, z.ZodLiteral<"OTHER">]>>;
                value: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'workRequests.deleteByExternalId': z.ZodUndefined;
    readonly 'workRequests.get': z.ZodObject<{
        workRequest: z.ZodObject<{
            id: z.ZodNumber;
            title: z.ZodString;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            priority: z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            requestStatus: z.ZodUnion<readonly [z.ZodLiteral<"PENDING">, z.ZodLiteral<"REJECTED">, z.ZodLiteral<"APPROVED">, z.ZodLiteral<"DONE">]>;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            workOrderId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            sendEmailNotification: z.ZodOptional<z.ZodBoolean>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            approverTeamId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            creatorContactInfo: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PHONE">, z.ZodLiteral<"EMAIL">, z.ZodLiteral<"OTHER">]>>;
                value: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            asset: z.ZodOptional<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                parentId: z.ZodNullable<z.ZodNumber>;
                criticalityId: z.ZodNullable<z.ZodNumber>;
                locationId: z.ZodNullable<z.ZodNumber>;
                serialNumber: z.ZodNullable<z.ZodString>;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
            location: z.ZodOptional<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                address: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            workOrder: z.ZodOptional<z.ZodObject<{
                id: z.ZodNumber;
                sequentialId: z.ZodNumber;
                assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    mimeType: z.ZodString;
                    fileName: z.ZodString;
                    url: z.ZodString;
                    createdAt: z.ZodString;
                    width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                }, z.core.$strip>>>;
                categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
                completedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                completerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                createdAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
                deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                dueDateIsFullDay: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                dueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                estimatedTime: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                externalData: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{}, z.core.$strip>, z.ZodNumber, z.ZodString]>>>;
                isParent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                lastMessageSentAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                nextId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                organizationId: z.ZodNumber;
                parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                partsAvailability: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PARTS_AVAILABLE">, z.ZodLiteral<"PARTS_UNAVAILABLE">, z.ZodLiteral<"PARTIAL_PARTS">, z.ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                partStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NO_PARTS">, z.ZodLiteral<"ASSIGNED">, z.ZodLiteral<"RESERVED">, z.ZodLiteral<"KITTED">, z.ZodLiteral<"STAGED">, z.ZodLiteral<"ISSUED">]>>;
                previousId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                priority: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>>;
                recurrenceInfo: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"DAILY">;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"WEEKLY">;
                    interval: z.ZodOptional<z.ZodNumber>;
                    days: z.ZodArray<z.ZodUnion<readonly [z.ZodLiteral<"SUNDAY">, z.ZodLiteral<"MONDAY">, z.ZodLiteral<"TUESDAY">, z.ZodLiteral<"WEDNESDAY">, z.ZodLiteral<"THURSDAY">, z.ZodLiteral<"FRIDAY">, z.ZodLiteral<"SATURDAY">]>>;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"MONTHLY">;
                    interval: z.ZodOptional<z.ZodNumber>;
                    day: z.ZodNumber;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"YEARLY">;
                    interval: z.ZodOptional<z.ZodNumber>;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>, z.ZodNullable<z.ZodObject<{
                    type: z.ZodLiteral<"PERIODICALLY">;
                    interval: z.ZodOptional<z.ZodNumber>;
                    automationMeterTrigger: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        automationTriggerInput: z.ZodOptional<z.ZodObject<{
                            conditions: z.ZodArray<z.ZodObject<{
                                operator: z.ZodUnion<readonly [z.ZodLiteral<"increasedBy">, z.ZodLiteral<"decreasedBy">]>;
                                value: z.ZodNumber;
                            }, z.core.$strip>>;
                            meterId: z.ZodNumber;
                        }, z.core.$strip>>;
                        lastTriggerValue: z.ZodOptional<z.ZodNumber>;
                        newDueDateOffsetSeconds: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>]>>>;
                requesterId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                status: z.ZodUnion<readonly [z.ZodLiteral<"OPEN">, z.ZodLiteral<"IN_PROGRESS">, z.ZodLiteral<"ON_HOLD">, z.ZodLiteral<"DONE">, z.ZodLiteral<"CANCELED">, z.ZodLiteral<"SKIPPED">]>;
                thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    id: z.ZodNumber;
                    mimeType: z.ZodString;
                    fileName: z.ZodString;
                    url: z.ZodString;
                    createdAt: z.ZodString;
                    width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                }, z.core.$strip>>>;
                title: z.ZodString;
                type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"CYCLE_COUNT">, z.ZodLiteral<"OTHER">, z.ZodLiteral<"PREVENTIVE">, z.ZodLiteral<"REACTIVE">]>>>;
                updatedAt: z.ZodString;
                extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
                vendorIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                assigneeIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                customerId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                procedure: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    templateIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber>>>;
                    title: z.ZodString;
                    maxScore: z.ZodOptional<z.ZodNumber>;
                    score: z.ZodOptional<z.ZodNumber>;
                    fields: z.ZodArray<z.ZodObject<{
                        id: z.ZodNumber;
                        parentId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        procedureTemplateId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        procedureTemplateFieldId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        required: z.ZodBoolean;
                        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        type: z.ZodUnion<readonly [z.ZodLiteral<"NUMBER">, z.ZodLiteral<"AMOUNT">, z.ZodLiteral<"TEXT">, z.ZodLiteral<"UNSUPPORTED">, z.ZodLiteral<"HEADING">, z.ZodLiteral<"FILE">, z.ZodLiteral<"SIGNATURE">, z.ZodLiteral<"MULTIPLE_CHOICE">, z.ZodLiteral<"INSPECTION_CHECK">, z.ZodLiteral<"YES_NO_NA">, z.ZodLiteral<"CHECKBOX">, z.ZodLiteral<"CHECKLIST">, z.ZodLiteral<"METER">, z.ZodLiteral<"DATE">, z.ZodLiteral<"CYCLE_COUNT">]>;
                        label: z.ZodString;
                        maxScore: z.ZodOptional<z.ZodNumber>;
                        score: z.ZodOptional<z.ZodNumber>;
                        value: z.ZodObject<{
                            text: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                            attachment: z.ZodOptional<z.ZodObject<{
                                id: z.ZodNumber;
                                mimeType: z.ZodString;
                                fileName: z.ZodString;
                                url: z.ZodString;
                                createdAt: z.ZodString;
                                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            }, z.core.$strip>>;
                            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                                id: z.ZodNumber;
                                mimeType: z.ZodString;
                                fileName: z.ZodString;
                                url: z.ZodString;
                                createdAt: z.ZodString;
                                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                            }, z.core.$strip>>>;
                            notes: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                                text: z.ZodOptional<z.ZodString>;
                            }, z.core.$strip>>>;
                            hasAttachments: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                        }, z.core.$strip>;
                        meter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            id: z.ZodOptional<z.ZodNumber>;
                            name: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>>;
                        assignees: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            userIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            teamIds: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        }, z.core.$strip>>>;
                        isDateAndTime: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>>;
                externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                progress: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    openCount: z.ZodOptional<z.ZodNumber>;
                    inProgressCount: z.ZodOptional<z.ZodNumber>;
                    onHoldCount: z.ZodOptional<z.ZodNumber>;
                    doneCount: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
                workOrderSummary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    content: z.ZodOptional<z.ZodString>;
                    summary: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    authorId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'workRequests.delete': z.ZodUndefined;
    readonly 'workRequests.update': z.ZodObject<{
        workRequest: z.ZodObject<{
            id: z.ZodNumber;
            title: z.ZodString;
            attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            thumbnail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                mimeType: z.ZodString;
                fileName: z.ZodString;
                url: z.ZodString;
                createdAt: z.ZodString;
                width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.core.$strip>>>;
            priority: z.ZodUnion<readonly [z.ZodLiteral<"NONE">, z.ZodLiteral<"LOW">, z.ZodLiteral<"MEDIUM">, z.ZodLiteral<"HIGH">]>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            requestStatus: z.ZodUnion<readonly [z.ZodLiteral<"PENDING">, z.ZodLiteral<"REJECTED">, z.ZodLiteral<"APPROVED">, z.ZodLiteral<"DONE">]>;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            workOrderId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            sendEmailNotification: z.ZodOptional<z.ZodBoolean>;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            approverTeamId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            creatorContactInfo: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"PHONE">, z.ZodLiteral<"EMAIL">, z.ZodLiteral<"OTHER">]>>;
                value: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
            externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'workRequests.updateAttachment': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'workRequests.removeAttachment': z.ZodUndefined;
    readonly 'workRequests.updateThumbnail': z.ZodObject<{
        publicUrl: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        fileKey: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    readonly 'users.setWorkShifts': z.ZodUndefined;
    readonly 'customFields.create': z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        label: z.ZodString;
        sortOrder: z.ZodNumber;
        type: z.ZodUnion<readonly [z.ZodLiteral<"oneline">, z.ZodLiteral<"multiline">, z.ZodLiteral<"number">, z.ZodLiteral<"singleSelect">, z.ZodLiteral<"date">, z.ZodLiteral<"datetime">, z.ZodLiteral<"link">]>;
        options: z.ZodOptional<z.ZodArray<z.ZodString>>;
        includeInWorkRequest: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    readonly 'customFields.get': z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        label: z.ZodString;
        sortOrder: z.ZodNumber;
        type: z.ZodUnion<readonly [z.ZodLiteral<"oneline">, z.ZodLiteral<"multiline">, z.ZodLiteral<"number">, z.ZodLiteral<"singleSelect">, z.ZodLiteral<"date">, z.ZodLiteral<"datetime">, z.ZodLiteral<"link">]>;
        required: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        unlisted: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        options: z.ZodOptional<z.ZodArray<z.ZodString>>;
        includeInWorkRequest: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    readonly 'customFields.updateEditCustomField': z.ZodUndefined;
    readonly 'customFields.delete': z.ZodUndefined;
    readonly 'rootCauseAnalysisReports.list': z.ZodObject<{
        rootCauseAnalysisReports: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            organizationId: z.ZodOptional<z.ZodNumber>;
            status: z.ZodUnion<readonly [z.ZodLiteral<"DONE">, z.ZodLiteral<"DRAFT">]>;
            mainAssetId: z.ZodNumber;
            mainAssetStatusId: z.ZodNullable<z.ZodNumber>;
            createdAt: z.ZodString;
            updatedAt: z.ZodNullable<z.ZodString>;
            completedAt: z.ZodNullable<z.ZodString>;
            incidentStartedAt: z.ZodNullable<z.ZodString>;
            incidentEndedAt: z.ZodNullable<z.ZodString>;
            incidentDuration: z.ZodNullable<z.ZodNumber>;
            repairTime: z.ZodNullable<z.ZodNumber>;
            notes: z.ZodNullable<z.ZodObject<{
                text: z.ZodString;
            }, z.core.$strip>>;
            creatorId: z.ZodNumber;
            updaterId: z.ZodNullable<z.ZodNumber>;
            archivedAt: z.ZodNullable<z.ZodString>;
            relatedAssetIds: z.ZodArray<z.ZodNumber>;
            workOrderIds: z.ZodArray<z.ZodNumber>;
            mainAsset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                parentId: z.ZodNullable<z.ZodNumber>;
                criticalityId: z.ZodNullable<z.ZodNumber>;
                locationId: z.ZodNullable<z.ZodNumber>;
                serialNumber: z.ZodNullable<z.ZodString>;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>>;
            mainAssetStatus: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                customStatus: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    label: z.ZodString;
                    createdAt: z.ZodOptional<z.ZodString>;
                    updatedAt: z.ZodOptional<z.ZodString>;
                    deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
                }, z.core.$strip>>>;
                customStatusId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                status: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>>;
                downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
                startedAt: z.ZodOptional<z.ZodString>;
                endedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
                deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            problems: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                category: z.ZodNullable<z.ZodObject<{
                    id: z.ZodNumber;
                    label: z.ZodString;
                }, z.core.$strip>>;
                stepOptions: z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    label: z.ZodString;
                    stepType: z.ZodUnion<readonly [z.ZodLiteral<"ACTION">, z.ZodLiteral<"CAUSE">, z.ZodLiteral<"FAILURE">, z.ZodLiteral<"PROBLEM_TYPE">]>;
                }, z.core.$strip>>;
                notes: z.ZodNullable<z.ZodObject<{
                    text: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'rootCauseAnalysisReports.get': z.ZodObject<{
        rootCauseAnalysisReport: z.ZodObject<{
            id: z.ZodNumber;
            organizationId: z.ZodOptional<z.ZodNumber>;
            status: z.ZodUnion<readonly [z.ZodLiteral<"DONE">, z.ZodLiteral<"DRAFT">]>;
            mainAssetId: z.ZodNumber;
            mainAssetStatusId: z.ZodNullable<z.ZodNumber>;
            createdAt: z.ZodString;
            updatedAt: z.ZodNullable<z.ZodString>;
            completedAt: z.ZodNullable<z.ZodString>;
            incidentStartedAt: z.ZodNullable<z.ZodString>;
            incidentEndedAt: z.ZodNullable<z.ZodString>;
            incidentDuration: z.ZodNullable<z.ZodNumber>;
            repairTime: z.ZodNullable<z.ZodNumber>;
            notes: z.ZodNullable<z.ZodObject<{
                text: z.ZodString;
            }, z.core.$strip>>;
            creatorId: z.ZodNumber;
            updaterId: z.ZodNullable<z.ZodNumber>;
            archivedAt: z.ZodNullable<z.ZodString>;
            relatedAssetIds: z.ZodArray<z.ZodNumber>;
            workOrderIds: z.ZodArray<z.ZodNumber>;
            mainAsset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodNumber;
                name: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                parentId: z.ZodNullable<z.ZodNumber>;
                criticalityId: z.ZodNullable<z.ZodNumber>;
                locationId: z.ZodNullable<z.ZodNumber>;
                serialNumber: z.ZodNullable<z.ZodString>;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
                creatorId: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>>;
            mainAssetStatus: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNumber>;
                customStatus: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    id: z.ZodOptional<z.ZodNumber>;
                    label: z.ZodString;
                    createdAt: z.ZodOptional<z.ZodString>;
                    updatedAt: z.ZodOptional<z.ZodString>;
                    deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
                }, z.core.$strip>>>;
                customStatusId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                status: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"IGNORE">, z.ZodLiteral<"OFFLINE">, z.ZodLiteral<"ONLINE">]>>;
                downtimeType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodLiteral<"PLANNED">, z.ZodLiteral<"UNPLANNED">]>>>;
                startedAt: z.ZodOptional<z.ZodString>;
                endedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                createdAt: z.ZodOptional<z.ZodString>;
                updatedAt: z.ZodOptional<z.ZodString>;
                deletedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            problems: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodNumber;
                category: z.ZodNullable<z.ZodObject<{
                    id: z.ZodNumber;
                    label: z.ZodString;
                }, z.core.$strip>>;
                stepOptions: z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    label: z.ZodString;
                    stepType: z.ZodUnion<readonly [z.ZodLiteral<"ACTION">, z.ZodLiteral<"CAUSE">, z.ZodLiteral<"FAILURE">, z.ZodLiteral<"PROBLEM_TYPE">]>;
                }, z.core.$strip>>;
                notes: z.ZodNullable<z.ZodObject<{
                    text: z.ZodString;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
            workOrders: z.ZodOptional<z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'rotationSchedules.list': z.ZodObject<{
        rotationSchedules: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            organizationId: z.ZodNumber;
            name: z.ZodString;
            startDate: z.ZodString;
            days: z.ZodArray<z.ZodObject<{
                dayIndex: z.ZodNumber;
                dayType: z.ZodUnion<readonly [z.ZodLiteral<"WORKING">, z.ZodLiteral<"NON_WORKING">]>;
                seconds: z.ZodNumber;
            }, z.core.$strip>>;
            isDefault: z.ZodBoolean;
            sourceTemplatePattern: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            assignedUsersCount: z.ZodNumber;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            archivedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'rotationSchedules.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'rotationSchedules.get': z.ZodObject<{
        rotationSchedule: z.ZodObject<{
            id: z.ZodNumber;
            organizationId: z.ZodNumber;
            name: z.ZodString;
            startDate: z.ZodString;
            days: z.ZodArray<z.ZodObject<{
                dayIndex: z.ZodNumber;
                dayType: z.ZodUnion<readonly [z.ZodLiteral<"WORKING">, z.ZodLiteral<"NON_WORKING">]>;
                seconds: z.ZodNumber;
            }, z.core.$strip>>;
            isDefault: z.ZodBoolean;
            sourceTemplatePattern: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            assignedUsersCount: z.ZodNumber;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            archivedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'rotationSchedules.delete': z.ZodUndefined;
    readonly 'rotationSchedules.update': z.ZodObject<{
        rotationSchedule: z.ZodObject<{
            id: z.ZodNumber;
            organizationId: z.ZodNumber;
            name: z.ZodString;
            startDate: z.ZodString;
            days: z.ZodArray<z.ZodObject<{
                dayIndex: z.ZodNumber;
                dayType: z.ZodUnion<readonly [z.ZodLiteral<"WORKING">, z.ZodLiteral<"NON_WORKING">]>;
                seconds: z.ZodNumber;
            }, z.core.$strip>>;
            isDefault: z.ZodBoolean;
            sourceTemplatePattern: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            assignedUsersCount: z.ZodNumber;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            archivedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'rotationSchedules.listAssignedUsers': z.ZodObject<{
        assignedusers: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            firstName: z.ZodString;
            lastName: z.ZodString;
            email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'workRequestPortals.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'workRequestPortals.list': z.ZodObject<{
        workRequestPortals: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            title: z.ZodString;
            portalUrl: z.ZodString;
            welcomeText: z.ZodNullable<z.ZodString>;
            descriptionPlaceholder: z.ZodNullable<z.ZodString>;
            contactInformation: z.ZodNullable<z.ZodString>;
            assetId: z.ZodNullable<z.ZodNumber>;
            locationId: z.ZodNullable<z.ZodNumber>;
            emailOnly: z.ZodNullable<z.ZodBoolean>;
            sendEmailNotification: z.ZodNullable<z.ZodBoolean>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'workRequestPortals.get': z.ZodObject<{
        workRequestPortal: z.ZodObject<{
            id: z.ZodNumber;
            title: z.ZodOptional<z.ZodString>;
            welcomeText: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            descriptionPlaceholder: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            contactInformation: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            portalUrl: z.ZodOptional<z.ZodString>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            emailOnly: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            sendEmailNotification: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'workRequestPortals.update': z.ZodObject<{
        workRequestPortal: z.ZodObject<{
            id: z.ZodNumber;
            title: z.ZodString;
            welcomeText: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            descriptionPlaceholder: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            contactInformation: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            portalUrl: z.ZodOptional<z.ZodString>;
            locationId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            assetId: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            emailOnly: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            sendEmailNotification: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'workRequestPortals.delete': z.ZodUndefined;
    readonly 'customers.list': z.ZodObject<{
        customers: z.ZodArray<z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodNullable<z.ZodString>;
            archivedAt: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
            extraFields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            organizationId: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
        nextCursor: z.ZodNullable<z.ZodString>;
        nextPageUrl: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'customers.create': z.ZodObject<{
        id: z.ZodNumber;
    }, z.core.$strip>;
    readonly 'customers.get': z.ZodObject<{
        customer: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodNullable<z.ZodString>;
            archivedAt: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
            extraFields: z.ZodRecord<z.ZodString, z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    readonly 'customers.update': z.ZodObject<{
        customer: z.ZodObject<{
            id: z.ZodNumber;
            name: z.ZodString;
            description: z.ZodNullable<z.ZodString>;
            archivedAt: z.ZodNullable<z.ZodString>;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
            extraFields: z.ZodRecord<z.ZodString, z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>;
};
export type MaintainxEndpointInputs = {
    [K in keyof typeof MaintainxEndpointInputSchemas]: z.infer<(typeof MaintainxEndpointInputSchemas)[K]>;
};
export type MaintainxEndpointOutputs = {
    [K in keyof typeof MaintainxEndpointOutputSchemas]: z.infer<(typeof MaintainxEndpointOutputSchemas)[K]>;
};
export type MaintainxRouteKey = keyof typeof MaintainxEndpointInputSchemas;
//# sourceMappingURL=types.d.ts.map