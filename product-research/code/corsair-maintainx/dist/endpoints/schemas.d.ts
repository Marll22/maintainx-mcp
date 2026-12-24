export declare const MaintainxEndpointSchemas: {
    readonly 'assets.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                criticalityId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assetTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                serialNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                depreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    accumulatedDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    annualDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    depreciationStartDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    currentBookValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchasePrice: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchaseDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    salvageValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    usefulLifeYears: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    yearsDepreciated: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    archivedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                manufacturer: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
                model: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assets.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                locationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                manufacturer: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                model: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                'updatedAt[gte]': import("zod").ZodOptional<import("zod").ZodString>;
                'updatedAt[lte]': import("zod").ZodOptional<import("zod").ZodString>;
                'createdAt[gte]': import("zod").ZodOptional<import("zod").ZodString>;
                'createdAt[lte]': import("zod").ZodOptional<import("zod").ZodString>;
                customFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodNumber]>>>>;
                sort: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"id">, import("zod").ZodLiteral<"createdAt">, import("zod").ZodLiteral<"updatedAt">, import("zod").ZodLiteral<"-id">, import("zod").ZodLiteral<"-createdAt">, import("zod").ZodLiteral<"-updatedAt">]>>;
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"barcode">, import("zod").ZodLiteral<"team_ids">, import("zod").ZodLiteral<"asset_types">, import("zod").ZodLiteral<"extra_fields">, import("zod").ZodLiteral<"vendor_ids">, import("zod").ZodLiteral<"depreciation">, import("zod").ZodLiteral<"status">, import("zod").ZodLiteral<"manufacturer">, import("zod").ZodLiteral<"model">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            assets: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                parentId: import("zod").ZodNullable<import("zod").ZodNumber>;
                criticalityId: import("zod").ZodNullable<import("zod").ZodNumber>;
                locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                serialNumber: import("zod").ZodNullable<import("zod").ZodString>;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodString;
                creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                barcode: import("zod").ZodOptional<import("zod").ZodString>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assetTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                depreciation: import("zod").ZodOptional<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    accumulatedDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    annualDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    depreciationStartDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    currentBookValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchasePrice: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchaseDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    salvageValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    usefulLifeYears: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    yearsDepreciated: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    archivedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>;
                status: import("zod").ZodOptional<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    status: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>>;
                    downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                    startedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    endedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    customStatus: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        label: import("zod").ZodString;
                        createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                        updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                        deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>;
                manufacturer: import("zod").ZodOptional<import("zod").ZodString>;
                model: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assets.getByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            asset: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                globalUuid: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                currentOwnerId: import("zod").ZodOptional<import("zod").ZodNumber>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                criticalityId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assetTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                childrenIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                serialNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                creatorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                depreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    accumulatedDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    annualDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    depreciationStartDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    currentBookValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchasePrice: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchaseDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    salvageValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    usefulLifeYears: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    yearsDepreciated: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    archivedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                manufacturer: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                model: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                status: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    status: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>>;
                    downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                    startedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    endedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    customStatus: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        label: import("zod").ZodString;
                        createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                        updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                        deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                    }, import("zod/v4/core").$strip>>>;
                    customStatusId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assets.upsertByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                criticalityId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assetTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                serialNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                depreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    accumulatedDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    annualDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    depreciationStartDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    currentBookValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchasePrice: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchaseDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    salvageValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    usefulLifeYears: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    yearsDepreciated: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    archivedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
                manufacturer: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
                model: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            asset: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                globalUuid: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                currentOwnerId: import("zod").ZodOptional<import("zod").ZodNumber>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                criticalityId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assetTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                childrenIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                serialNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                creatorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                depreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    accumulatedDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    annualDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    depreciationStartDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    currentBookValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchasePrice: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchaseDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    salvageValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    usefulLifeYears: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    yearsDepreciated: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    archivedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                manufacturer: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                model: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assets.deleteByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'assets.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            asset: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                globalUuid: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                currentOwnerId: import("zod").ZodOptional<import("zod").ZodNumber>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                criticalityId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assetTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                childrenIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                serialNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                creatorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                depreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    accumulatedDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    annualDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    depreciationStartDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    currentBookValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchasePrice: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchaseDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    salvageValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    usefulLifeYears: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    yearsDepreciated: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    archivedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                manufacturer: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                model: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                status: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    status: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>>;
                    downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                    startedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    endedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    customStatus: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        label: import("zod").ZodString;
                        createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                        updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                        deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                    }, import("zod/v4/core").$strip>>>;
                    customStatusId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assets.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                criticalityId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assetTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                serialNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                depreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    accumulatedDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    annualDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    depreciationStartDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    currentBookValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchasePrice: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchaseDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    salvageValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    usefulLifeYears: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    yearsDepreciated: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    archivedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                manufacturer: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
                model: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            asset: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                globalUuid: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                currentOwnerId: import("zod").ZodOptional<import("zod").ZodNumber>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                criticalityId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assetTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                childrenIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                serialNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                creatorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                depreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    accumulatedDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    annualDepreciation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    depreciationStartDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    currentBookValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchasePrice: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    purchaseDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    salvageValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    usefulLifeYears: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    yearsDepreciated: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    archivedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                manufacturer: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                model: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assets.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'assets.updateAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assets.removeAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'assets.updateThumbnail': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assets.createStatus': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                assetId: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                status: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>>;
                customStatusId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                startedAt: import("zod").ZodOptional<import("zod").ZodString>;
                endedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            assetStatus: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>;
                startedAt: import("zod").ZodString;
                customStatusId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assetStatuses.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                assetId: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                sort: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"createdAt">, import("zod").ZodLiteral<"updatedAt">, import("zod").ZodLiteral<"startedAt">, import("zod").ZodLiteral<"endedAt">, import("zod").ZodLiteral<"-createdAt">, import("zod").ZodLiteral<"-updatedAt">, import("zod").ZodLiteral<"-startedAt">, import("zod").ZodLiteral<"-endedAt">]>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            assetStatuses: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodOptional<import("zod").ZodNumber>;
                customStatusId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                assetId: import("zod").ZodOptional<import("zod").ZodNumber>;
                status: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>>;
                downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                startedAt: import("zod").ZodOptional<import("zod").ZodString>;
                endedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                creatorId: import("zod").ZodOptional<import("zod").ZodNumber>;
                updaterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assetStatuses.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                status: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>>;
                customStatusId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                startedAt: import("zod").ZodOptional<import("zod").ZodString>;
                endedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            assetStatus: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                customStatusId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                status: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>>;
                downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                startedAt: import("zod").ZodString;
                endedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assetCriticalities.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                label: import("zod").ZodOptional<import("zod").ZodString>;
                level: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            assetCriticalities: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                label: import("zod").ZodString;
                level: import("zod").ZodNumber;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assetCriticalities.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            assetCriticality: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                label: import("zod").ZodString;
                level: import("zod").ZodNumber;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assetCustomStatuses.createAssetCustomStatusType': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                label: import("zod").ZodString;
                baseAssetStatus: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assetCustomStatuses.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            assetCustomStatuses: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                label: import("zod").ZodString;
                baseAssetStatus: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>;
                downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assetCustomStatuses.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            assetCustomStatus: import("zod").ZodObject<{
                id: import("zod").ZodOptional<import("zod").ZodNumber>;
                baseAssetStatus: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>;
                label: import("zod").ZodString;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assetCustomStatuses.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                label: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            assetcustomstatus: import("zod").ZodOptional<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                baseAssetStatus: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>>;
                label: import("zod").ZodOptional<import("zod").ZodString>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'assetCustomStatuses.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'categories.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                label: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'categories.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            categories: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                label: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'categories.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            category: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                label: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodString>;
                workOrderCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'categories.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                label: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            category: import("zod").ZodObject<{
                id: import("zod").ZodOptional<import("zod").ZodNumber>;
                label: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodString>;
                workOrderCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'categories.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'conversations.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                type: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"GROUP">, import("zod").ZodLiteral<"DM">, import("zod").ZodLiteral<"TEAM">]>>>;
                onlyNamed: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            conversations: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"GROUP">, import("zod").ZodLiteral<"DM">, import("zod").ZodLiteral<"TEAM">]>;
                name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'conversations.listMembers': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            members: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                firstName: import("zod").ZodString;
                lastName: import("zod").ZodString;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'conversations.createMessageInConversation': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                content: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'versions.list': {
        readonly input: import("zod").ZodObject<{}, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodArray<import("zod").ZodObject<{
            version: import("zod").ZodString;
        }, import("zod/v4/core").$strip>>;
    };
    readonly 'locations.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'locations.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                name: import("zod").ZodOptional<import("zod").ZodString>;
                customFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodNumber]>>>>;
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"extra_fields">, import("zod").ZodLiteral<"team_ids">, import("zod").ZodLiteral<"vendor_ids">, import("zod").ZodLiteral<"barcode">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            locations: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                barcode: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'locations.getByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            location: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                childrenIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'locations.upsertByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            location: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                childrenIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'locations.deleteByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'locations.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            location: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                childrenIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'locations.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            location: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                childrenIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'locations.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'locations.updateAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'locations.removeAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'locations.updateThumbnail': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'maintenancePlans.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodString;
                recurrence: import("zod").ZodUnion<readonly [import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodNumber;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">, import("zod").ZodLiteral<"SUNDAY">]>>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodNumber;
                    day: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY_BY_WEEKDAY">;
                    interval: import("zod").ZodNumber;
                    weekOfMonth: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"FIRST">, import("zod").ZodLiteral<"SECOND">, import("zod").ZodLiteral<"THIRD">, import("zod").ZodLiteral<"FOURTH">, import("zod").ZodLiteral<"LAST">]>;
                    dayOfWeek: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>;
                }, import("zod/v4/core").$strict>]>;
                startDate: import("zod").ZodOptional<import("zod").ZodString>;
                workOrderBlueprintId: import("zod").ZodNumber;
                workOrderStartDatePadding: import("zod").ZodOptional<import("zod").ZodNumber>;
                workOrderStartDateOffset: import("zod").ZodOptional<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strict>>;
                planningHorizon: import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">, import("zod").ZodLiteral<"MONTH">, import("zod").ZodLiteral<"YEAR">]>;
                }, import("zod/v4/core").$strict>;
                triggerType: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CALENDAR">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"CALENDAR_OR_METER">]>>;
                intervalStrategy: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"FIXED">, import("zod").ZodLiteral<"FLOATING">]>>;
                meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterTriggerCondition: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"INCREASED_BY">, import("zod").ZodLiteral<"DECREASED_BY">]>>>;
                meterIntervalValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterHorizonValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterNextDueValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterGenerationStartOffset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strict>>>;
                meterGenerationDueOffset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strict>>>;
                planAssets: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    assetId: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>>>;
                intervals: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    interval: import("zod").ZodNumber;
                    workOrderBlueprintId: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>>>;
                nextCycleOccurrence: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'maintenancePlans.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            maintenancePlans: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                organizationId: import("zod").ZodNumber;
                startDate: import("zod").ZodNullable<import("zod").ZodString>;
                workOrderStartDatePadding: import("zod").ZodNullable<import("zod").ZodNumber>;
                workOrderStartDateOffset: import("zod").ZodNullable<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strip>>;
                workOrderStartDateFixedDay: import("zod").ZodNullable<import("zod").ZodNumber>;
                blueprintEstimatedTime: import("zod").ZodNullable<import("zod").ZodNumber>;
                triggerType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CALENDAR">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"CALENDAR_OR_METER">]>;
                intervalStrategy: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"FIXED">, import("zod").ZodLiteral<"FLOATING">]>;
                recurrence: import("zod").ZodUnion<readonly [import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodNumber;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">, import("zod").ZodLiteral<"SUNDAY">]>>;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodNumber;
                    day: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY_BY_WEEKDAY">;
                    interval: import("zod").ZodNumber;
                    weekOfMonth: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"FIRST">, import("zod").ZodLiteral<"SECOND">, import("zod").ZodLiteral<"THIRD">, import("zod").ZodLiteral<"FOURTH">, import("zod").ZodLiteral<"LAST">]>;
                    dayOfWeek: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>;
                }, import("zod/v4/core").$strip>]>;
                planningHorizon: import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">, import("zod").ZodLiteral<"MONTH">, import("zod").ZodLiteral<"YEAR">]>;
                }, import("zod/v4/core").$strip>;
                meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterTriggerCondition: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"INCREASED_BY">, import("zod").ZodLiteral<"DECREASED_BY">]>>>;
                meterIntervalValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterHorizonValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterNextDueValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterGenerationStartOffset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strip>>>;
                meterGenerationDueOffset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strip>>>;
                workOrderBlueprintId: import("zod").ZodNumber;
                assets: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    assetId: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>;
                intervals: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    interval: import("zod").ZodNumber;
                    workOrderBlueprintId: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>;
                nextCycleOccurrence: import("zod").ZodNullable<import("zod").ZodNumber>;
                nextScheduledWorkOrderDueDate: import("zod").ZodNullable<import("zod").ZodString>;
                lastPlannedDueDate: import("zod").ZodNullable<import("zod").ZodString>;
                nextWorkOrderGenerationAt: import("zod").ZodNullable<import("zod").ZodString>;
                lastWorkOrderGeneratedAt: import("zod").ZodNullable<import("zod").ZodString>;
                creatorId: import("zod").ZodNumber;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodNullable<import("zod").ZodString>;
                archivedAt: import("zod").ZodNullable<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'maintenancePlans.createWorkOrderBlueprint': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                title: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodString>;
                estimatedTime: import("zod").ZodOptional<import("zod").ZodNumber>;
                procedureBlueprintIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                userIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                partsUsed: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    partId: import("zod").ZodNumber;
                    quantityUsed: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>>>;
                tagIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                customFieldValues: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    workOrderFieldId: import("zod").ZodNumber;
                    value: import("zod").ZodString;
                }, import("zod/v4/core").$strict>>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'maintenancePlans.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            maintenancePlan: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                organizationId: import("zod").ZodNumber;
                startDate: import("zod").ZodNullable<import("zod").ZodString>;
                workOrderStartDatePadding: import("zod").ZodNullable<import("zod").ZodNumber>;
                workOrderStartDateOffset: import("zod").ZodNullable<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strip>>;
                workOrderStartDateFixedDay: import("zod").ZodNullable<import("zod").ZodNumber>;
                blueprintEstimatedTime: import("zod").ZodNullable<import("zod").ZodNumber>;
                triggerType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CALENDAR">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"CALENDAR_OR_METER">]>;
                intervalStrategy: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"FIXED">, import("zod").ZodLiteral<"FLOATING">]>;
                recurrence: import("zod").ZodUnion<readonly [import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodNumber;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">, import("zod").ZodLiteral<"SUNDAY">]>>;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodNumber;
                    day: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY_BY_WEEKDAY">;
                    interval: import("zod").ZodNumber;
                    weekOfMonth: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"FIRST">, import("zod").ZodLiteral<"SECOND">, import("zod").ZodLiteral<"THIRD">, import("zod").ZodLiteral<"FOURTH">, import("zod").ZodLiteral<"LAST">]>;
                    dayOfWeek: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>;
                }, import("zod/v4/core").$strip>]>;
                planningHorizon: import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">, import("zod").ZodLiteral<"MONTH">, import("zod").ZodLiteral<"YEAR">]>;
                }, import("zod/v4/core").$strip>;
                meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterTriggerCondition: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"INCREASED_BY">, import("zod").ZodLiteral<"DECREASED_BY">]>>>;
                meterIntervalValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterHorizonValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterNextDueValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterGenerationStartOffset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strip>>>;
                meterGenerationDueOffset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strip>>>;
                workOrderBlueprintId: import("zod").ZodNumber;
                assets: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    assetId: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>;
                intervals: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    interval: import("zod").ZodNumber;
                    workOrderBlueprintId: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>;
                nextCycleOccurrence: import("zod").ZodNullable<import("zod").ZodNumber>;
                nextScheduledWorkOrderDueDate: import("zod").ZodNullable<import("zod").ZodString>;
                lastPlannedDueDate: import("zod").ZodNullable<import("zod").ZodString>;
                nextWorkOrderGenerationAt: import("zod").ZodNullable<import("zod").ZodString>;
                lastWorkOrderGeneratedAt: import("zod").ZodNullable<import("zod").ZodString>;
                creatorId: import("zod").ZodNumber;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodNullable<import("zod").ZodString>;
                archivedAt: import("zod").ZodNullable<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'maintenancePlans.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodOptional<import("zod").ZodString>;
                recurrence: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodNumber;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">, import("zod").ZodLiteral<"SUNDAY">]>>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodNumber;
                    day: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY_BY_WEEKDAY">;
                    interval: import("zod").ZodNumber;
                    weekOfMonth: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"FIRST">, import("zod").ZodLiteral<"SECOND">, import("zod").ZodLiteral<"THIRD">, import("zod").ZodLiteral<"FOURTH">, import("zod").ZodLiteral<"LAST">]>;
                    dayOfWeek: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>;
                }, import("zod/v4/core").$strict>]>>;
                startDate: import("zod").ZodOptional<import("zod").ZodString>;
                workOrderBlueprintId: import("zod").ZodOptional<import("zod").ZodNumber>;
                workOrderStartDatePadding: import("zod").ZodOptional<import("zod").ZodNumber>;
                workOrderStartDateOffset: import("zod").ZodOptional<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strict>>;
                planningHorizon: import("zod").ZodOptional<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">, import("zod").ZodLiteral<"MONTH">, import("zod").ZodLiteral<"YEAR">]>;
                }, import("zod/v4/core").$strict>>;
                triggerType: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CALENDAR">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"CALENDAR_OR_METER">]>>;
                intervalStrategy: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"FIXED">, import("zod").ZodLiteral<"FLOATING">]>>;
                meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterTriggerCondition: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"INCREASED_BY">, import("zod").ZodLiteral<"DECREASED_BY">]>>>;
                meterIntervalValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterHorizonValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterNextDueValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterGenerationStartOffset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strict>>>;
                meterGenerationDueOffset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strict>>>;
                nextWorkOrderToGenerateDueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                addedPlanAssets: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    assetId: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>>>;
                removedPlanAssetIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                addedUpdatedIntervals: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    interval: import("zod").ZodNumber;
                    workOrderBlueprintId: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>>>;
                removedIntervalIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                nextCycleOccurrence: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            maintenancePlan: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                organizationId: import("zod").ZodNumber;
                startDate: import("zod").ZodNullable<import("zod").ZodString>;
                workOrderStartDatePadding: import("zod").ZodNullable<import("zod").ZodNumber>;
                workOrderStartDateOffset: import("zod").ZodNullable<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strip>>;
                workOrderStartDateFixedDay: import("zod").ZodNullable<import("zod").ZodNumber>;
                blueprintEstimatedTime: import("zod").ZodNullable<import("zod").ZodNumber>;
                triggerType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CALENDAR">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"CALENDAR_OR_METER">]>;
                intervalStrategy: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"FIXED">, import("zod").ZodLiteral<"FLOATING">]>;
                recurrence: import("zod").ZodUnion<readonly [import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodNumber;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">, import("zod").ZodLiteral<"SUNDAY">]>>;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodNumber;
                    day: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY_BY_WEEKDAY">;
                    interval: import("zod").ZodNumber;
                    weekOfMonth: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"FIRST">, import("zod").ZodLiteral<"SECOND">, import("zod").ZodLiteral<"THIRD">, import("zod").ZodLiteral<"FOURTH">, import("zod").ZodLiteral<"LAST">]>;
                    dayOfWeek: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>;
                }, import("zod/v4/core").$strip>]>;
                planningHorizon: import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">, import("zod").ZodLiteral<"MONTH">, import("zod").ZodLiteral<"YEAR">]>;
                }, import("zod/v4/core").$strip>;
                meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterTriggerCondition: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"INCREASED_BY">, import("zod").ZodLiteral<"DECREASED_BY">]>>>;
                meterIntervalValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterHorizonValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterNextDueValue: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                meterGenerationStartOffset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strip>>>;
                meterGenerationDueOffset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    value: import("zod").ZodNumber;
                    unit: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"HOUR">, import("zod").ZodLiteral<"DAY">, import("zod").ZodLiteral<"WEEK">]>;
                }, import("zod/v4/core").$strip>>>;
                workOrderBlueprintId: import("zod").ZodNumber;
                assets: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    assetId: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>;
                intervals: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    interval: import("zod").ZodNumber;
                    workOrderBlueprintId: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>;
                nextCycleOccurrence: import("zod").ZodNullable<import("zod").ZodNumber>;
                nextScheduledWorkOrderDueDate: import("zod").ZodNullable<import("zod").ZodString>;
                lastPlannedDueDate: import("zod").ZodNullable<import("zod").ZodString>;
                nextWorkOrderGenerationAt: import("zod").ZodNullable<import("zod").ZodString>;
                lastWorkOrderGeneratedAt: import("zod").ZodNullable<import("zod").ZodString>;
                creatorId: import("zod").ZodNumber;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodNullable<import("zod").ZodString>;
                archivedAt: import("zod").ZodNullable<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'maintenancePlans.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'meterReadings.batchCreateMeterReadings': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodArray<import("zod").ZodObject<{
                meterId: import("zod").ZodNumber;
                value: import("zod").ZodNumber;
                readingDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodArray<import("zod").ZodObject<{
            meterId: import("zod").ZodNumber;
            value: import("zod").ZodNumber;
            createdAt: import("zod").ZodString;
            readingDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
        }, import("zod/v4/core").$strip>>;
    };
    readonly 'meterReadings.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            meterReading: import("zod").ZodObject<{
                id: import("zod").ZodOptional<import("zod").ZodString>;
                value: import("zod").ZodNumber;
                meterId: import("zod").ZodNumber;
                createdAt: import("zod").ZodString;
                readingDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'meters.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                measurementType: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"MANUAL">, import("zod").ZodLiteral<"IOT_DEVICE">, import("zod").ZodLiteral<"AUTOMATED_SENSOR">]>>;
                readingFrequency: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"SECONDLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MINUTLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"HOURLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>>]>>>;
                unit: import("zod").ZodString;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'meters.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                measurementType: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"MANUAL">, import("zod").ZodLiteral<"IOT_DEVICE">, import("zod").ZodLiteral<"AUTOMATED_SENSOR">]>>;
                assets: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"asset">, import("zod").ZodLiteral<"location">, import("zod").ZodLiteral<"last_reading">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            meters: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                unit: import("zod").ZodString;
                measurementType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"MANUAL">, import("zod").ZodLiteral<"IOT_DEVICE">, import("zod").ZodLiteral<"AUTOMATED_SENSOR">]>;
                asset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    parentId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    criticalityId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    serialNumber: import("zod").ZodNullable<import("zod").ZodString>;
                    createdAt: import("zod").ZodString;
                    updatedAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                location: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>>;
                lastReading: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodString;
                    meterId: import("zod").ZodNumber;
                    createdAt: import("zod").ZodString;
                    readingDate: import("zod").ZodNullable<import("zod").ZodString>;
                    value: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'meters.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"asset">, import("zod").ZodLiteral<"location">, import("zod").ZodLiteral<"last_reading">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            meter: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                assetId: import("zod").ZodNullable<import("zod").ZodNumber>;
                locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                creatorId: import("zod").ZodNumber;
                updaterId: import("zod").ZodNullable<import("zod").ZodNumber>;
                name: import("zod").ZodString;
                uuid: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                measurementType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"MANUAL">, import("zod").ZodLiteral<"IOT_DEVICE">, import("zod").ZodLiteral<"AUTOMATED_SENSOR">]>;
                readingFrequency: import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"SECONDLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MINUTLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"HOURLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>]>>;
                unit: import("zod").ZodString;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodString;
                deletedAt: import("zod").ZodNullable<import("zod").ZodString>;
                asset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    parentId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    criticalityId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    serialNumber: import("zod").ZodNullable<import("zod").ZodString>;
                    createdAt: import("zod").ZodString;
                    updatedAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                location: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>>;
                lastReading: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodString;
                    meterId: import("zod").ZodNumber;
                    createdAt: import("zod").ZodString;
                    readingDate: import("zod").ZodNullable<import("zod").ZodString>;
                    value: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'meters.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                name: import("zod").ZodOptional<import("zod").ZodString>;
                readingFrequency: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"SECONDLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MINUTLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"HOURLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>>]>>>;
                unit: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            meter: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                creatorId: import("zod").ZodOptional<import("zod").ZodNumber>;
                updaterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                name: import("zod").ZodString;
                uuid: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                measurementType: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"MANUAL">, import("zod").ZodLiteral<"IOT_DEVICE">, import("zod").ZodLiteral<"AUTOMATED_SENSOR">]>>;
                readingFrequency: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"SECONDLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MINUTLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"HOURLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>]>>>;
                unit: import("zod").ZodOptional<import("zod").ZodString>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'meters.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'meterTriggers.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                meterTrigger: import("zod").ZodObject<{
                    meterId: import("zod").ZodNumber;
                    workOrderTemplateId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    amount: import("zod").ZodNumber;
                    condition: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"DECREMENTED_BY">, import("zod").ZodLiteral<"INCREMENTED_BY">, import("zod").ZodLiteral<"IS_EQUAL">, import("zod").ZodLiteral<"IS_GREATER">, import("zod").ZodLiteral<"IS_LESS">, import("zod").ZodLiteral<"INCREMENTED_BY_BASED_ON_LAST_READING">, import("zod").ZodLiteral<"DECREMENTED_BY_BASED_ON_LAST_READING">]>;
                    dataPoints: import("zod").ZodOptional<import("zod").ZodObject<{
                        numerator: import("zod").ZodNumber;
                        denominator: import("zod").ZodNumber;
                    }, import("zod/v4/core").$strict>>;
                    description: import("zod").ZodOptional<import("zod").ZodString>;
                    minDateForProcessing: import("zod").ZodOptional<import("zod").ZodString>;
                    name: import("zod").ZodString;
                    nextTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                    period: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strict>;
                workOrderTemplate: import("zod").ZodOptional<import("zod").ZodObject<{
                    procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    saveProcedureAsTemplate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    title: import("zod").ZodOptional<import("zod").ZodString>;
                    data: import("zod").ZodOptional<import("zod").ZodObject<{
                        assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        assigneeIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            type: import("zod").ZodOptional<import("zod").ZodLiteral<"OFFSET">>;
                            offset: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strict>>>;
                        locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        partsUsed: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodObject<{
                            partId: import("zod").ZodOptional<import("zod").ZodNumber>;
                            quantityUsed: import("zod").ZodOptional<import("zod").ZodNumber>;
                            locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            copyOnRecurring: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NoCopy">, import("zod").ZodLiteral<"Copy">, import("zod").ZodLiteral<"Default">]>>;
                        }, import("zod/v4/core").$strict>>>>;
                        priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                        procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            id: import("zod").ZodOptional<import("zod").ZodNumber>;
                            title: import("zod").ZodString;
                            fields: import("zod").ZodArray<import("zod").ZodObject<{
                                label: import("zod").ZodString;
                                type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                                choices: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                                urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                    label: import("zod").ZodOptional<import("zod").ZodString>;
                                    link: import("zod").ZodString;
                                }, import("zod/v4/core").$strict>>>;
                                meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                isDateAndTime: import("zod").ZodOptional<import("zod").ZodBoolean>;
                                index: import("zod").ZodOptional<import("zod").ZodNumber>;
                            }, import("zod/v4/core").$strict>>;
                        }, import("zod/v4/core").$strict>>>;
                        tagsIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        title: import("zod").ZodOptional<import("zod").ZodString>;
                        vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    }, import("zod/v4/core").$strict>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'meterTriggers.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                meters: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            meterTriggers: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                meterId: import("zod").ZodNumber;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'meterTriggers.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodLiteral<"work_order_template">>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            meterTrigger: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                meterId: import("zod").ZodNumber;
                organizationId: import("zod").ZodNumber;
                amount: import("zod").ZodNumber;
                condition: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"DECREMENTED_BY">, import("zod").ZodLiteral<"INCREMENTED_BY">, import("zod").ZodLiteral<"IS_EQUAL">, import("zod").ZodLiteral<"IS_GREATER">, import("zod").ZodLiteral<"IS_LESS">, import("zod").ZodLiteral<"INCREMENTED_BY_BASED_ON_LAST_READING">, import("zod").ZodLiteral<"DECREMENTED_BY_BASED_ON_LAST_READING">]>;
                createdAt: import("zod").ZodString;
                creatorId: import("zod").ZodNumber;
                dataPoints: import("zod").ZodNullable<import("zod").ZodObject<{
                    numerator: import("zod").ZodOptional<import("zod").ZodNumber>;
                    denominator: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>;
                deletedAt: import("zod").ZodNullable<import("zod").ZodString>;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                minDateForProcessing: import("zod").ZodNullable<import("zod").ZodString>;
                name: import("zod").ZodString;
                nextTriggerValue: import("zod").ZodNullable<import("zod").ZodNumber>;
                period: import("zod").ZodNullable<import("zod").ZodNumber>;
                state: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"INACTIVE">, import("zod").ZodLiteral<"INSUFFICIENT_DATA">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"STABLE">, import("zod").ZodLiteral<"TRIGGERED">]>;
                updatedAt: import("zod").ZodString;
                workOrderTemplateId: import("zod").ZodNullable<import("zod").ZodNumber>;
                workOrderTemplate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    creatorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    organizationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    title: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    data: import("zod").ZodOptional<import("zod").ZodObject<{
                        assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        assigneeIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        attachmentIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                        description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            type: import("zod").ZodOptional<import("zod").ZodLiteral<"OFFSET">>;
                            offset: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                        locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        partsUsed: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodObject<{
                            id: import("zod").ZodOptional<import("zod").ZodNumber>;
                            name: import("zod").ZodOptional<import("zod").ZodString>;
                            description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                            minimumQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                            barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            quantityUsed: import("zod").ZodOptional<import("zod").ZodNumber>;
                            copyOnRecurring: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NoCopy">, import("zod").ZodLiteral<"Copy">, import("zod").ZodLiteral<"Default">]>>;
                            locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                        }, import("zod/v4/core").$strip>>>>;
                        priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                        procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            title: import("zod").ZodString;
                            fields: import("zod").ZodArray<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                label: import("zod").ZodString;
                                type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                                choices: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodString>>>;
                                meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                                isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                                attachmentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                    id: import("zod").ZodNumber;
                                    mimeType: import("zod").ZodString;
                                    fileName: import("zod").ZodString;
                                    url: import("zod").ZodString;
                                    createdAt: import("zod").ZodString;
                                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                }, import("zod/v4/core").$strip>>>;
                                urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                    label: import("zod").ZodOptional<import("zod").ZodString>;
                                    link: import("zod").ZodString;
                                }, import("zod/v4/core").$strip>>>;
                            }, import("zod/v4/core").$strip>>;
                        }, import("zod/v4/core").$strip>>>;
                        tagsIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        thumbnailId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        title: import("zod").ZodOptional<import("zod").ZodString>;
                        vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    }, import("zod/v4/core").$strip>>;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'meterTriggers.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                meterTrigger: import("zod").ZodOptional<import("zod").ZodObject<{
                    meterId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    workOrderTemplateId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    amount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    condition: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"DECREMENTED_BY">, import("zod").ZodLiteral<"INCREMENTED_BY">, import("zod").ZodLiteral<"IS_EQUAL">, import("zod").ZodLiteral<"IS_GREATER">, import("zod").ZodLiteral<"IS_LESS">, import("zod").ZodLiteral<"INCREMENTED_BY_BASED_ON_LAST_READING">, import("zod").ZodLiteral<"DECREMENTED_BY_BASED_ON_LAST_READING">]>>;
                    dataPoints: import("zod").ZodOptional<import("zod").ZodObject<{
                        numerator: import("zod").ZodNumber;
                        denominator: import("zod").ZodNumber;
                    }, import("zod/v4/core").$strict>>;
                    description: import("zod").ZodOptional<import("zod").ZodString>;
                    minDateForProcessing: import("zod").ZodOptional<import("zod").ZodString>;
                    name: import("zod").ZodOptional<import("zod").ZodString>;
                    nextTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                    period: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'meterTriggers.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'meterTriggers.updateWorkOrderTemplatesThumbnail': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'meterTriggers.updateWorkOrderTemplate': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodOptional<import("zod").ZodObject<{
                procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                saveProcedureAsTemplate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                title: import("zod").ZodOptional<import("zod").ZodString>;
                data: import("zod").ZodOptional<import("zod").ZodObject<{
                    assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    assigneeIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodOptional<import("zod").ZodLiteral<"OFFSET">>;
                        offset: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                    locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partsUsed: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodObject<{
                        partId: import("zod").ZodOptional<import("zod").ZodNumber>;
                        quantityUsed: import("zod").ZodOptional<import("zod").ZodNumber>;
                        locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        copyOnRecurring: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NoCopy">, import("zod").ZodLiteral<"Copy">, import("zod").ZodLiteral<"Default">]>>;
                    }, import("zod/v4/core").$strict>>>>;
                    priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                    procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        title: import("zod").ZodString;
                        fields: import("zod").ZodArray<import("zod").ZodObject<{
                            label: import("zod").ZodString;
                            type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                            description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            choices: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                            urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                label: import("zod").ZodOptional<import("zod").ZodString>;
                                link: import("zod").ZodString;
                            }, import("zod/v4/core").$strict>>>;
                            meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            isDateAndTime: import("zod").ZodOptional<import("zod").ZodBoolean>;
                            index: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strict>>;
                    }, import("zod/v4/core").$strict>>>;
                    tagsIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    title: import("zod").ZodOptional<import("zod").ZodString>;
                    vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'meterTriggers.updateWorkOrderTemplateAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'meterTriggers.removeWorkOrderTemplateAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'manufacturers.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            manufacturers: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'manufacturers.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'manufacturers.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            manufacturer: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'manufacturers.listModels': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            models: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                manufacturerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'manufacturers.createModel': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodString;
                manufacturerId: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'manufacturers.getModel': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            model: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                manufacturerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'organizations.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            organizations: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                timeZone: import("zod").ZodOptional<import("zod").ZodString>;
                imageUrl: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                currency: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dateFormatLocale: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'parts.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                minimumQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locations: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    locationId: import("zod").ZodNumber;
                    availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    minimumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    maximumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
                partTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                assetIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendors: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    vendorId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'parts.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                partNumber: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                'updatedAt[gte]': import("zod").ZodOptional<import("zod").ZodString>;
                'updatedAt[lte]': import("zod").ZodOptional<import("zod").ZodString>;
                'createdAt[gte]': import("zod").ZodOptional<import("zod").ZodString>;
                'createdAt[lte]': import("zod").ZodOptional<import("zod").ZodString>;
                customFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodNumber]>>>>;
                sort: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"id">, import("zod").ZodLiteral<"createdAt">, import("zod").ZodLiteral<"updatedAt">, import("zod").ZodLiteral<"-id">, import("zod").ZodLiteral<"-createdAt">, import("zod").ZodLiteral<"-updatedAt">]>>;
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"extra_fields">, import("zod").ZodLiteral<"vendors">, import("zod").ZodLiteral<"asset_ids">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            parts: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                barcode: import("zod").ZodNullable<import("zod").ZodString>;
                locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                locations: import("zod").ZodArray<import("zod").ZodObject<{
                    locationId: import("zod").ZodNumber;
                    availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    minimumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    maximumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    reservedQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    committedQuantities: import("zod").ZodOptional<import("zod").ZodObject<{
                        kitted: import("zod").ZodOptional<import("zod").ZodNumber>;
                        reserved: import("zod").ZodOptional<import("zod").ZodNumber>;
                        staged: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>;
                    assignedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>;
                area: import("zod").ZodNullable<import("zod").ZodString>;
                unitCost: import("zod").ZodNullable<import("zod").ZodNumber>;
                availableQuantity: import("zod").ZodNumber;
                minimumQuantity: import("zod").ZodNumber;
                orderedQuantity: import("zod").ZodNumber;
                reservedQuantity: import("zod").ZodNumber;
                partTypes: import("zod").ZodArray<import("zod").ZodString>;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodString;
                inStockQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                committedQuantities: import("zod").ZodOptional<import("zod").ZodObject<{
                    kitted: import("zod").ZodOptional<import("zod").ZodNumber>;
                    reserved: import("zod").ZodOptional<import("zod").ZodNumber>;
                    staged: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>;
                assignedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                maximumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendors: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    vendorId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>>;
                assetIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'parts.getByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            part: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                inStockQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                minimumQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locations: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    locationId: import("zod").ZodNumber;
                    availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    minimumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    maximumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    reservedQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    committedQuantities: import("zod").ZodOptional<import("zod").ZodObject<{
                        kitted: import("zod").ZodOptional<import("zod").ZodNumber>;
                        reserved: import("zod").ZodOptional<import("zod").ZodNumber>;
                        staged: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>;
                    assignedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                partTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                assetIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendors: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    vendorId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                orderedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                reservedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                committedQuantities: import("zod").ZodOptional<import("zod").ZodObject<{
                    kitted: import("zod").ZodOptional<import("zod").ZodNumber>;
                    reserved: import("zod").ZodOptional<import("zod").ZodNumber>;
                    staged: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>;
                assignedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                maximumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodString;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'parts.upsertByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                minimumQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                partTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                assetIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendors: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    vendorId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locations: import("zod").ZodOptional<import("zod").ZodObject<{
                    addedUpdated: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        locationId: import("zod").ZodNumber;
                        availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                        minimumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        maximumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    }, import("zod/v4/core").$strict>>>;
                    removedLocationIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            part: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                inStockQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                minimumQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locations: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    locationId: import("zod").ZodNumber;
                    availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    minimumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    maximumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    reservedQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    committedQuantities: import("zod").ZodOptional<import("zod").ZodObject<{
                        kitted: import("zod").ZodOptional<import("zod").ZodNumber>;
                        reserved: import("zod").ZodOptional<import("zod").ZodNumber>;
                        staged: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>;
                    assignedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                partTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                assetIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendors: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    vendorId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                orderedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                reservedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                committedQuantities: import("zod").ZodOptional<import("zod").ZodObject<{
                    kitted: import("zod").ZodOptional<import("zod").ZodNumber>;
                    reserved: import("zod").ZodOptional<import("zod").ZodNumber>;
                    staged: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>;
                assignedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                maximumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodString;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'parts.deleteByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'parts.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            part: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                inStockQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                minimumQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locations: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    locationId: import("zod").ZodNumber;
                    availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    minimumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    maximumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    reservedQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    committedQuantities: import("zod").ZodOptional<import("zod").ZodObject<{
                        kitted: import("zod").ZodOptional<import("zod").ZodNumber>;
                        reserved: import("zod").ZodOptional<import("zod").ZodNumber>;
                        staged: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>;
                    assignedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                partTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                assetIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendors: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    vendorId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                orderedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                reservedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                committedQuantities: import("zod").ZodOptional<import("zod").ZodObject<{
                    kitted: import("zod").ZodOptional<import("zod").ZodNumber>;
                    reserved: import("zod").ZodOptional<import("zod").ZodNumber>;
                    staged: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>;
                assignedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                maximumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodString;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'parts.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                minimumQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                partTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                assetIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendors: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    vendorId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locations: import("zod").ZodOptional<import("zod").ZodObject<{
                    addedUpdated: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        locationId: import("zod").ZodNumber;
                        availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                        minimumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        maximumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    }, import("zod/v4/core").$strict>>>;
                    removedLocationIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            part: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                inStockQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                minimumQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                barcode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locations: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    locationId: import("zod").ZodNumber;
                    availableQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    minimumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    maximumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    area: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    reservedQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    committedQuantities: import("zod").ZodOptional<import("zod").ZodObject<{
                        kitted: import("zod").ZodOptional<import("zod").ZodNumber>;
                        reserved: import("zod").ZodOptional<import("zod").ZodNumber>;
                        staged: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>;
                    assignedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                partTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                assetIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendors: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    vendorId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                orderedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                reservedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                committedQuantities: import("zod").ZodOptional<import("zod").ZodObject<{
                    kitted: import("zod").ZodOptional<import("zod").ZodNumber>;
                    reserved: import("zod").ZodOptional<import("zod").ZodNumber>;
                    staged: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>;
                assignedQuantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                maximumQuantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'parts.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'parts.updateAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'parts.removeAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'parts.updateThumbnail': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'partTransferRequests.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                quantityRequested: import("zod").ZodNumber;
                sourcePartId: import("zod").ZodNumber;
                destinationPartId: import("zod").ZodNumber;
                requestMessage: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'partTransferRequests.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                statuses: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"PENDING">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            partTransferRequests: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                quantityReceived: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                quantityRequested: import("zod").ZodNumber;
                quantityTransferred: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                requestMessage: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                responseMessage: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                status: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"PENDING">]>>;
                sourcePartId: import("zod").ZodNumber;
                destinationPartId: import("zod").ZodNumber;
                transferrerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodNumber>;
                destinationOrganizationId: import("zod").ZodNumber;
                sourceOrganizationId: import("zod").ZodNumber;
                sourceLocationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                destinationLocations: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    locationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    quantity: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'partTransferRequests.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            partTransferRequest: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                quantityReceived: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                quantityRequested: import("zod").ZodNumber;
                quantityTransferred: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                requestMessage: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                responseMessage: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                status: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"PENDING">]>>;
                sourcePartId: import("zod").ZodNumber;
                destinationPartId: import("zod").ZodNumber;
                transferrerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodNumber>;
                destinationOrganizationId: import("zod").ZodNumber;
                sourceOrganizationId: import("zod").ZodNumber;
                sourceLocationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                destinationLocations: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    locationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    quantity: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'partTransferRequests.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"PENDING">]>;
                responseMessage: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                sourceLocationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                destinationLocations: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    locationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    quantity: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>>>;
                quantity: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            partTransferRequest: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                quantityReceived: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                quantityRequested: import("zod").ZodNumber;
                quantityTransferred: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                requestMessage: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                responseMessage: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                status: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"PENDING">]>>;
                sourcePartId: import("zod").ZodNumber;
                destinationPartId: import("zod").ZodNumber;
                transferrerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodNumber>;
                destinationOrganizationId: import("zod").ZodNumber;
                sourceOrganizationId: import("zod").ZodNumber;
                sourceLocationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                destinationLocations: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    locationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                    quantity: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'purchaseOrders.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                note: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                vendorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                overrideNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                vendorContactIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                shippingAddress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    city: import("zod").ZodString;
                    country: import("zod").ZodString;
                    postalCode: import("zod").ZodString;
                    state: import("zod").ZodString;
                    street: import("zod").ZodString;
                    label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
                shippingAddressId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                billingAddress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    city: import("zod").ZodString;
                    country: import("zod").ZodString;
                    postalCode: import("zod").ZodString;
                    state: import("zod").ZodString;
                    street: import("zod").ZodString;
                    label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
                billingAddressId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                items: import("zod").ZodArray<import("zod").ZodObject<{
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    price: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    quantityOrdered: import("zod").ZodNumber;
                    quantityReceived: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    lineExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>;
                costs: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    name: import("zod").ZodString;
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"AMOUNT_NON_TAXABLE">, import("zod").ZodLiteral<"AMOUNT_TAXABLE">, import("zod").ZodLiteral<"PERCENT_TAXABLE">]>;
                    amount: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>>>;
                title: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
            note: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            title: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            reviewNote: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            creatorId: import("zod").ZodOptional<import("zod").ZodNumber>;
            vendorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            autoGeneratedNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            overrideNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            approverId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            approvalDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            updatedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            items: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                partNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                price: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                priceDecimal: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                quantityOrdered: import("zod").ZodNumber;
                quantityReceived: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                unitCostDecimal: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                fulfillments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    quantityReceived: import("zod").ZodOptional<import("zod").ZodString>;
                    isLegacy: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strip>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                lineExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                partExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>>;
            costs: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodOptional<import("zod").ZodNumber>;
                name: import("zod").ZodString;
                type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"AMOUNT_NON_TAXABLE">, import("zod").ZodLiteral<"AMOUNT_TAXABLE">, import("zod").ZodLiteral<"PERCENT_TAXABLE">]>;
                amount: import("zod").ZodNumber;
            }, import("zod/v4/core").$strip>>>;
            thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                mimeType: import("zod").ZodString;
                fileName: import("zod").ZodString;
                url: import("zod").ZodString;
                createdAt: import("zod").ZodString;
                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strip>>>;
            attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                mimeType: import("zod").ZodString;
                fileName: import("zod").ZodString;
                url: import("zod").ZodString;
                createdAt: import("zod").ZodString;
                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strip>>>;
            vendorContactIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
            shippingAddress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                city: import("zod").ZodString;
                country: import("zod").ZodString;
                postalCode: import("zod").ZodString;
                state: import("zod").ZodString;
                street: import("zod").ZodString;
                label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>>>;
            billingAddress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                city: import("zod").ZodString;
                country: import("zod").ZodString;
                postalCode: import("zod").ZodString;
                state: import("zod").ZodString;
                street: import("zod").ZodString;
                label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>>>;
            extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
            status: import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>;
            statusV2: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"FULFILLED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'purchaseOrders.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                'updatedAt[gte]': import("zod").ZodOptional<import("zod").ZodString>;
                'updatedAt[lte]': import("zod").ZodOptional<import("zod").ZodString>;
                'createdAt[gte]': import("zod").ZodOptional<import("zod").ZodString>;
                'createdAt[lte]': import("zod").ZodOptional<import("zod").ZodString>;
                customFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodNumber]>>>>;
                statuses: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>>;
                statusesV2: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"FULFILLED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>>;
                sort: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"id">, import("zod").ZodLiteral<"createdAt">, import("zod").ZodLiteral<"updatedAt">, import("zod").ZodLiteral<"-id">, import("zod").ZodLiteral<"-createdAt">, import("zod").ZodLiteral<"-updatedAt">]>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            purchaseOrders: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                status: import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>;
                statusV2: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"FULFILLED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'purchaseOrders.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            purchaseOrder: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                note: import("zod").ZodNullable<import("zod").ZodString>;
                title: import("zod").ZodNullable<import("zod").ZodString>;
                reviewNote: import("zod").ZodNullable<import("zod").ZodString>;
                dueDate: import("zod").ZodNullable<import("zod").ZodString>;
                creatorId: import("zod").ZodNumber;
                vendorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                autoGeneratedNumber: import("zod").ZodNullable<import("zod").ZodNumber>;
                overrideNumber: import("zod").ZodNullable<import("zod").ZodString>;
                approverId: import("zod").ZodNullable<import("zod").ZodNumber>;
                approvalDate: import("zod").ZodNullable<import("zod").ZodString>;
                createdAt: import("zod").ZodNullable<import("zod").ZodString>;
                updatedAt: import("zod").ZodNullable<import("zod").ZodString>;
                deletedAt: import("zod").ZodNullable<import("zod").ZodString>;
                items: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    price: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    priceDecimal: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantityOrdered: import("zod").ZodNumber;
                    quantityReceived: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    unitCostDecimal: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    fulfillments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        quantityReceived: import("zod").ZodOptional<import("zod").ZodString>;
                        isLegacy: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    }, import("zod/v4/core").$strip>>>;
                    extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    lineExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    partExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>;
                costs: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    name: import("zod").ZodString;
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"AMOUNT_NON_TAXABLE">, import("zod").ZodLiteral<"AMOUNT_TAXABLE">, import("zod").ZodLiteral<"PERCENT_TAXABLE">]>;
                    amount: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>;
                thumbnail: import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>;
                attachments: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>;
                vendorContactIds: import("zod").ZodArray<import("zod").ZodNumber>;
                shippingAddress: import("zod").ZodNullable<import("zod").ZodObject<{
                    city: import("zod").ZodString;
                    country: import("zod").ZodString;
                    postalCode: import("zod").ZodString;
                    state: import("zod").ZodString;
                    street: import("zod").ZodString;
                    label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>;
                billingAddress: import("zod").ZodNullable<import("zod").ZodObject<{
                    city: import("zod").ZodString;
                    country: import("zod").ZodString;
                    postalCode: import("zod").ZodString;
                    state: import("zod").ZodString;
                    street: import("zod").ZodString;
                    label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>;
                extraFields: import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>;
                status: import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>;
                statusV2: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"FULFILLED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'purchaseOrders.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                note: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                reviewNote: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                status: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                vendorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                overrideNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                costs: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    name: import("zod").ZodString;
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"AMOUNT_NON_TAXABLE">, import("zod").ZodLiteral<"AMOUNT_TAXABLE">, import("zod").ZodLiteral<"PERCENT_TAXABLE">]>;
                    amount: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>>>;
                vendorContactIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                shippingAddress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    city: import("zod").ZodString;
                    country: import("zod").ZodString;
                    postalCode: import("zod").ZodString;
                    state: import("zod").ZodString;
                    street: import("zod").ZodString;
                    label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
                shippingAddressId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                billingAddress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    city: import("zod").ZodString;
                    country: import("zod").ZodString;
                    postalCode: import("zod").ZodString;
                    state: import("zod").ZodString;
                    street: import("zod").ZodString;
                    label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>>;
                billingAddressId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                items: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    price: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    quantityOrdered: import("zod").ZodNumber;
                    unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    lineExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    quantityReceived: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strict>>>;
                title: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            purchaseOrder: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                note: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                title: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                reviewNote: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                creatorId: import("zod").ZodOptional<import("zod").ZodNumber>;
                vendorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                autoGeneratedNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                overrideNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                approverId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                approvalDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                items: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    price: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    priceDecimal: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantityOrdered: import("zod").ZodNumber;
                    quantityReceived: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    unitCostDecimal: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    fulfillments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        quantityReceived: import("zod").ZodOptional<import("zod").ZodString>;
                        isLegacy: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    }, import("zod/v4/core").$strip>>>;
                    extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    lineExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    partExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>;
                costs: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    name: import("zod").ZodString;
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"AMOUNT_NON_TAXABLE">, import("zod").ZodLiteral<"AMOUNT_TAXABLE">, import("zod").ZodLiteral<"PERCENT_TAXABLE">]>;
                    amount: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                vendorContactIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                shippingAddress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    city: import("zod").ZodString;
                    country: import("zod").ZodString;
                    postalCode: import("zod").ZodString;
                    state: import("zod").ZodString;
                    street: import("zod").ZodString;
                    label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                billingAddress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    city: import("zod").ZodString;
                    country: import("zod").ZodString;
                    postalCode: import("zod").ZodString;
                    state: import("zod").ZodString;
                    street: import("zod").ZodString;
                    label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                status: import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>;
                statusV2: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"FULFILLED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'purchaseOrders.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'purchaseOrders.updateAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'purchaseOrders.removeAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'purchaseOrders.createCommentOnPurchaseOrder': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                content: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'purchaseOrders.listComments': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            comments: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                authorId: import("zod").ZodNumber;
                content: import("zod").ZodString;
                createdAt: import("zod").ZodString;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'purchaseOrders.sendAsEmail': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodOptional<import("zod").ZodObject<{
                emails: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodString>>>;
                emailsCC: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodString>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'purchaseOrders.fulfillFulfillment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                items: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    unitCost: import("zod").ZodOptional<import("zod").ZodNumber>;
                    fulfillments: import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        locationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                        quantityReceived: import("zod").ZodNumber;
                        isLegacy: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    }, import("zod/v4/core").$strict>>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    quantityReceived: import("zod").ZodNumber;
                    id: import("zod").ZodNumber;
                    unitCost: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>]>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            purchaseOrder: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                note: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                title: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                reviewNote: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                creatorId: import("zod").ZodOptional<import("zod").ZodNumber>;
                vendorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                autoGeneratedNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                overrideNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                approverId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                approvalDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                items: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    price: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    priceDecimal: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantityOrdered: import("zod").ZodNumber;
                    quantityReceived: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    unitCostDecimal: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    fulfillments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        quantityReceived: import("zod").ZodOptional<import("zod").ZodString>;
                        isLegacy: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    }, import("zod/v4/core").$strip>>>;
                    extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    lineExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    partExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>;
                costs: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    name: import("zod").ZodString;
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"AMOUNT_NON_TAXABLE">, import("zod").ZodLiteral<"AMOUNT_TAXABLE">, import("zod").ZodLiteral<"PERCENT_TAXABLE">]>;
                    amount: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                vendorContactIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                shippingAddress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    city: import("zod").ZodString;
                    country: import("zod").ZodString;
                    postalCode: import("zod").ZodString;
                    state: import("zod").ZodString;
                    street: import("zod").ZodString;
                    label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                billingAddress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    city: import("zod").ZodString;
                    country: import("zod").ZodString;
                    postalCode: import("zod").ZodString;
                    state: import("zod").ZodString;
                    street: import("zod").ZodString;
                    label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                status: import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>;
                statusV2: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"FULFILLED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'purchaseOrders.updateStatus': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"FULFILLED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">]>;
                reviewNote: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            purchaseOrder: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                note: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                title: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                reviewNote: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                creatorId: import("zod").ZodOptional<import("zod").ZodNumber>;
                vendorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                autoGeneratedNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                overrideNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                approverId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                approvalDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                items: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    partNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    price: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    priceDecimal: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantityOrdered: import("zod").ZodNumber;
                    quantityReceived: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    unitCost: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    unitCostDecimal: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    fulfillments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        quantityReceived: import("zod").ZodOptional<import("zod").ZodString>;
                        isLegacy: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    }, import("zod/v4/core").$strip>>>;
                    extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    lineExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    partExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>;
                costs: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    name: import("zod").ZodString;
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"AMOUNT_NON_TAXABLE">, import("zod").ZodLiteral<"AMOUNT_TAXABLE">, import("zod").ZodLiteral<"PERCENT_TAXABLE">]>;
                    amount: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                vendorContactIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                shippingAddress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    city: import("zod").ZodString;
                    country: import("zod").ZodString;
                    postalCode: import("zod").ZodString;
                    state: import("zod").ZodString;
                    street: import("zod").ZodString;
                    label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                billingAddress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    city: import("zod").ZodString;
                    country: import("zod").ZodString;
                    postalCode: import("zod").ZodString;
                    state: import("zod").ZodString;
                    street: import("zod").ZodString;
                    label: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                status: import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>;
                statusV2: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"FULFILLED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'purchaseOrders.updateThumbnail': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'procedureTemplates.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                title: import("zod").ZodString;
                fields: import("zod").ZodArray<import("zod").ZodObject<{
                    label: import("zod").ZodString;
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    choices: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                    urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        label: import("zod").ZodOptional<import("zod").ZodString>;
                        link: import("zod").ZodString;
                    }, import("zod/v4/core").$strict>>>;
                    meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    isDateAndTime: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    index: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
            fields: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                label: import("zod").ZodString;
                type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                choices: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodString>>>;
                meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                attachmentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    label: import("zod").ZodOptional<import("zod").ZodString>;
                    link: import("zod").ZodString;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'procedureTemplates.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodLiteral<"rows">>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            procedureTemplates: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                title: import("zod").ZodString;
                rows: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    label: import("zod").ZodString;
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    choices: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodString>>>;
                    meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                    isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    attachmentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        mimeType: import("zod").ZodString;
                        fileName: import("zod").ZodString;
                        url: import("zod").ZodString;
                        createdAt: import("zod").ZodString;
                        width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    }, import("zod/v4/core").$strip>>>;
                    urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        label: import("zod").ZodOptional<import("zod").ZodString>;
                        link: import("zod").ZodString;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'procedureTemplates.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodLiteral<"rows">>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            procedureTemplate: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                title: import("zod").ZodString;
                createdAt: import("zod").ZodString;
                deletedAt: import("zod").ZodNullable<import("zod").ZodString>;
                updatedAt: import("zod").ZodString;
                rows: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    label: import("zod").ZodString;
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    choices: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodString>>>;
                    meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                    isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    attachmentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        mimeType: import("zod").ZodString;
                        fileName: import("zod").ZodString;
                        url: import("zod").ZodString;
                        createdAt: import("zod").ZodString;
                        width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    }, import("zod/v4/core").$strip>>>;
                    urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        label: import("zod").ZodOptional<import("zod").ZodString>;
                        link: import("zod").ZodString;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'procedureTemplates.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                title: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                fields: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodObject<{
                    label: import("zod").ZodString;
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    choices: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                    urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        label: import("zod").ZodOptional<import("zod").ZodString>;
                        link: import("zod").ZodString;
                    }, import("zod/v4/core").$strict>>>;
                    meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    isDateAndTime: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    index: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    label: import("zod").ZodOptional<import("zod").ZodString>;
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    choices: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                    urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        label: import("zod").ZodOptional<import("zod").ZodString>;
                        link: import("zod").ZodString;
                    }, import("zod/v4/core").$strict>>>;
                    meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    isDateAndTime: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    index: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strict>]>>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'procedureTemplates.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'procedureTemplateRows.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                label: import("zod").ZodOptional<import("zod").ZodString>;
                type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                choices: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    label: import("zod").ZodOptional<import("zod").ZodString>;
                    link: import("zod").ZodString;
                }, import("zod/v4/core").$strict>>>;
                meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                isDateAndTime: import("zod").ZodOptional<import("zod").ZodBoolean>;
                index: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            row: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                label: import("zod").ZodString;
                type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                choices: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodString>>>;
                meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                attachmentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    label: import("zod").ZodOptional<import("zod").ZodString>;
                    link: import("zod").ZodString;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'procedureTemplateRows.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'procedureTemplateRows.removeAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'procedureTemplateRows.updateAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'subscriptionsWebhooks.createSubscription': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodUnion<readonly [import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"API_TOKEN_CREATED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"API_TOKEN_REVOKED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"ASSET_CHANGE">;
                url: import("zod").ZodString;
                options: import("zod").ZodOptional<import("zod").ZodObject<{
                    serializeEntity: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    onlySerializeFilteredProperties: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strict>>;
                filters: import("zod").ZodOptional<import("zod").ZodObject<{
                    oneOfAssetProperties: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ASSET_TYPES">, import("zod").ZodLiteral<"BARCODE">, import("zod").ZodLiteral<"DESCRIPTION">, import("zod").ZodLiteral<"EXTRA_FIELDS">, import("zod").ZodLiteral<"LOCATION">, import("zod").ZodLiteral<"NAME">, import("zod").ZodLiteral<"PARENT">, import("zod").ZodLiteral<"TEAMS">, import("zod").ZodLiteral<"VENDORS">]>>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"ASSET_STATUS_CHANGE">;
                url: import("zod").ZodString;
                filters: import("zod").ZodOptional<import("zod").ZodObject<{
                    oneOfAssetStatusTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>>>;
                    oneOfCustomAssetStatusesIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"CONNECTOR_TOKEN_REVOKED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"CUSTOMER_CHANGE">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"DATA_EXPORT_INITIATED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"INVITE_LINK_ARCHIVED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"INVITE_LINK_CREATED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"INVITE_LINK_UPDATED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"LOCATION_CHANGE">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"METER_TRIGGER_STATE_CHANGE">;
                url: import("zod").ZodString;
                filters: import("zod").ZodOptional<import("zod").ZodObject<{
                    oneOfStates: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"INACTIVE">, import("zod").ZodLiteral<"INSUFFICIENT_DATA">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"STABLE">, import("zod").ZodLiteral<"TRIGGERED">]>>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"NEW_ASSET">;
                url: import("zod").ZodString;
                options: import("zod").ZodOptional<import("zod").ZodObject<{
                    serializeEntity: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"NEW_CATEGORY_ON_WORK_ORDER">;
                url: import("zod").ZodString;
                filters: import("zod").ZodOptional<import("zod").ZodObject<{
                    oneOfCategories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodNumber]>>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"NEW_COMMENT_ON_WORK_ORDER">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"NEW_CUSTOMER">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"NEW_LOCATION">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"NEW_PART">;
                url: import("zod").ZodString;
                options: import("zod").ZodOptional<import("zod").ZodObject<{
                    serializeEntity: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"NEW_PURCHASE_ORDER">;
                url: import("zod").ZodString;
                options: import("zod").ZodOptional<import("zod").ZodObject<{
                    serializeEntity: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    includeOAuthTokensInPayload: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"NEW_WORK_REQUEST">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"NEW_SLASH_COMMAND">;
                url: import("zod").ZodString;
                filters: import("zod").ZodOptional<import("zod").ZodObject<{
                    command: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"NEW_VENDOR">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"NEW_WORK_ORDER">;
                url: import("zod").ZodString;
                options: import("zod").ZodOptional<import("zod").ZodObject<{
                    serializeEntity: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    includeOAuthTokensInPayload: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"PART_CHANGE">;
                url: import("zod").ZodString;
                options: import("zod").ZodOptional<import("zod").ZodObject<{
                    serializeEntity: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    onlySerializeFilteredProperties: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strict>>;
                filters: import("zod").ZodOptional<import("zod").ZodObject<{
                    oneOfPartProperties: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"AREA">, import("zod").ZodLiteral<"ASSETS">, import("zod").ZodLiteral<"AVAILABLE_QUANTITY">, import("zod").ZodLiteral<"BARCODE">, import("zod").ZodLiteral<"DESCRIPTION">, import("zod").ZodLiteral<"EXTRA_FIELDS">, import("zod").ZodLiteral<"LOCATION">, import("zod").ZodLiteral<"LOCATIONS">, import("zod").ZodLiteral<"MAXIMUM_QUANTITY">, import("zod").ZodLiteral<"MINIMUM_QUANTITY">, import("zod").ZodLiteral<"NAME">, import("zod").ZodLiteral<"PART_TYPES">, import("zod").ZodLiteral<"TEAMS">, import("zod").ZodLiteral<"UNIT_COST">, import("zod").ZodLiteral<"VENDORS">]>>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"PART_DELETE">;
                url: import("zod").ZodString;
                options: import("zod").ZodOptional<import("zod").ZodObject<{
                    serializeEntity: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"PART_QUANTITY_CHANGE">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"PART_TRANSFER">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"PURCHASE_ORDER_CHANGE">;
                url: import("zod").ZodString;
                options: import("zod").ZodOptional<import("zod").ZodObject<{
                    serializeEntity: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    onlySerializeFilteredProperties: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    includeOAuthTokensInPayload: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strict>>;
                filters: import("zod").ZodOptional<import("zod").ZodObject<{
                    oneOfPurchaseOrderProperties: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ATTACHMENTS">, import("zod").ZodLiteral<"BILLING_ADDRESS">, import("zod").ZodLiteral<"COSTS">, import("zod").ZodLiteral<"DUE_DATE">, import("zod").ZodLiteral<"EXTRA_FIELDS">, import("zod").ZodLiteral<"ITEMS">, import("zod").ZodLiteral<"NOTE">, import("zod").ZodLiteral<"OVERRIDE_NUMBER">, import("zod").ZodLiteral<"SHIPPING_ADDRESS">, import("zod").ZodLiteral<"STATUS">, import("zod").ZodLiteral<"TITLE">, import("zod").ZodLiteral<"VENDOR">, import("zod").ZodLiteral<"VENDOR_CONTACTS">]>>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"PURCHASE_ORDER_STATUS_CHANGE">;
                url: import("zod").ZodString;
                options: import("zod").ZodOptional<import("zod").ZodObject<{
                    serializePurchaseOrder: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    omitSendToVendorPopup: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    includeOAuthTokensInPayload: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strict>>;
                filters: import("zod").ZodOptional<import("zod").ZodObject<{
                    oneOfStatuses: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"COMPLETED">, import("zod").ZodLiteral<"DECLINED">, import("zod").ZodLiteral<"FULFILLED">, import("zod").ZodLiteral<"PARTIALLY_FULFILLED">, import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REQUESTED">]>>>;
                    vendors: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"ROLE_ARCHIVED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"ROLE_CREATED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"ROLE_UPDATED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"SSO_CONFIG_CHANGED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"USER_ACTIVATED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"USER_INVITED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"USER_LOGIN_FAILURE">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"USER_LOGIN_SUCCESS">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"USER_LOGOUT">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"USER_PERMISSIONS_CHANGED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"USER_REMOVED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"USER_ROLE_CHANGED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"USER_SESSION_REVOKED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"WEBHOOK_ARCHIVED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"WEBHOOK_CREATED">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"WORK_ORDER_CHANGE">;
                url: import("zod").ZodString;
                options: import("zod").ZodOptional<import("zod").ZodObject<{
                    serializeEntity: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    onlySerializeFilteredProperties: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    includeOAuthTokensInPayload: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strict>>;
                filters: import("zod").ZodOptional<import("zod").ZodObject<{
                    oneOfProperties: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ASSET">, import("zod").ZodLiteral<"ASSIGNEES">, import("zod").ZodLiteral<"CATEGORIES">, import("zod").ZodLiteral<"COSTS">, import("zod").ZodLiteral<"CUSTOMER">, import("zod").ZodLiteral<"DESCRIPTION">, import("zod").ZodLiteral<"DUE_DATE">, import("zod").ZodLiteral<"ESTIMATED_TIME">, import("zod").ZodLiteral<"EXTRA_FIELDS">, import("zod").ZodLiteral<"LOCATION">, import("zod").ZodLiteral<"PARTS">, import("zod").ZodLiteral<"PRIORITY">, import("zod").ZodLiteral<"START_DATE">, import("zod").ZodLiteral<"TEAMS">, import("zod").ZodLiteral<"TITLE">, import("zod").ZodLiteral<"VENDORS">]>>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"WORK_ORDER_DELETE">;
                url: import("zod").ZodString;
                options: import("zod").ZodOptional<import("zod").ZodObject<{
                    serializeEntity: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    includeOAuthTokensInPayload: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"WORK_ORDER_OVERDUE">;
                url: import("zod").ZodString;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"WORK_ORDER_PART_STATUS_CHANGE">;
                url: import("zod").ZodString;
                options: import("zod").ZodOptional<import("zod").ZodObject<{
                    serializeEntity: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strict>>;
                filters: import("zod").ZodOptional<import("zod").ZodObject<{
                    oneOfPartStatuses: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"no_parts">, import("zod").ZodLiteral<"assigned">, import("zod").ZodLiteral<"reserved">, import("zod").ZodLiteral<"kitted">, import("zod").ZodLiteral<"staged">, import("zod").ZodLiteral<"issued">]>>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"WORK_ORDER_STATUS_CHANGE">;
                url: import("zod").ZodString;
                options: import("zod").ZodOptional<import("zod").ZodObject<{
                    serializeEntity: import("zod").ZodOptional<import("zod").ZodBoolean>;
                    includeOAuthTokensInPayload: import("zod").ZodOptional<import("zod").ZodBoolean>;
                }, import("zod/v4/core").$strict>>;
                filters: import("zod").ZodOptional<import("zod").ZodObject<{
                    oneOfStatuses: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"SKIPPED">]>>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"WORK_REQUEST_STATUS_CHANGE">;
                url: import("zod").ZodString;
                filters: import("zod").ZodOptional<import("zod").ZodObject<{
                    oneOfStatuses: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"REJECTED">]>>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>]>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
            status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"VALID">, import("zod").ZodLiteral<"PENDING_APPROVAL">]>;
            secret: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'subscriptionsWebhooks.getSubscription': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            subscription: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"API_TOKEN_CREATED">, import("zod").ZodLiteral<"API_TOKEN_REVOKED">, import("zod").ZodLiteral<"ASSET_CHANGE">, import("zod").ZodLiteral<"ASSET_STATUS_CHANGE">, import("zod").ZodLiteral<"CONNECTOR_TOKEN_REVOKED">, import("zod").ZodLiteral<"CUSTOMER_CHANGE">, import("zod").ZodLiteral<"DATA_EXPORT_INITIATED">, import("zod").ZodLiteral<"INVITE_LINK_ARCHIVED">, import("zod").ZodLiteral<"INVITE_LINK_CREATED">, import("zod").ZodLiteral<"INVITE_LINK_UPDATED">, import("zod").ZodLiteral<"LOCATION_CHANGE">, import("zod").ZodLiteral<"METER_TRIGGER_STATE_CHANGE">, import("zod").ZodLiteral<"NEW_ASSET">, import("zod").ZodLiteral<"NEW_CATEGORY_ON_WORK_ORDER">, import("zod").ZodLiteral<"NEW_COMMENT_ON_WORK_ORDER">, import("zod").ZodLiteral<"NEW_CUSTOMER">, import("zod").ZodLiteral<"NEW_LOCATION">, import("zod").ZodLiteral<"NEW_PART">, import("zod").ZodLiteral<"NEW_PURCHASE_ORDER">, import("zod").ZodLiteral<"NEW_SLASH_COMMAND">, import("zod").ZodLiteral<"NEW_VENDOR">, import("zod").ZodLiteral<"NEW_WORK_ORDER">, import("zod").ZodLiteral<"NEW_WORK_REQUEST">, import("zod").ZodLiteral<"PART_CHANGE">, import("zod").ZodLiteral<"PART_DELETE">, import("zod").ZodLiteral<"PART_QUANTITY_CHANGE">, import("zod").ZodLiteral<"PART_TRANSFER">, import("zod").ZodLiteral<"PURCHASE_ORDER_CHANGE">, import("zod").ZodLiteral<"PURCHASE_ORDER_STATUS_CHANGE">, import("zod").ZodLiteral<"ROLE_ARCHIVED">, import("zod").ZodLiteral<"ROLE_CREATED">, import("zod").ZodLiteral<"ROLE_UPDATED">, import("zod").ZodLiteral<"SSO_CONFIG_CHANGED">, import("zod").ZodLiteral<"USER_ACTIVATED">, import("zod").ZodLiteral<"USER_INVITED">, import("zod").ZodLiteral<"USER_LOGIN_FAILURE">, import("zod").ZodLiteral<"USER_LOGIN_SUCCESS">, import("zod").ZodLiteral<"USER_LOGOUT">, import("zod").ZodLiteral<"USER_PERMISSIONS_CHANGED">, import("zod").ZodLiteral<"USER_REMOVED">, import("zod").ZodLiteral<"USER_ROLE_CHANGED">, import("zod").ZodLiteral<"USER_SESSION_REVOKED">, import("zod").ZodLiteral<"WEBHOOK_ARCHIVED">, import("zod").ZodLiteral<"WEBHOOK_CREATED">, import("zod").ZodLiteral<"WORK_ORDER_CHANGE">, import("zod").ZodLiteral<"WORK_ORDER_DELETE">, import("zod").ZodLiteral<"WORK_ORDER_OVERDUE">, import("zod").ZodLiteral<"WORK_ORDER_PART_STATUS_CHANGE">, import("zod").ZodLiteral<"WORK_ORDER_STATUS_CHANGE">, import("zod").ZodLiteral<"WORK_REQUEST_STATUS_CHANGE">]>;
                url: import("zod").ZodString;
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"VALID">, import("zod").ZodLiteral<"PENDING_APPROVAL">]>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'subscriptionsWebhooks.updateSubscription': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"API_TOKEN_CREATED">, import("zod").ZodLiteral<"API_TOKEN_REVOKED">, import("zod").ZodLiteral<"ASSET_CHANGE">, import("zod").ZodLiteral<"ASSET_STATUS_CHANGE">, import("zod").ZodLiteral<"CONNECTOR_TOKEN_REVOKED">, import("zod").ZodLiteral<"CUSTOMER_CHANGE">, import("zod").ZodLiteral<"DATA_EXPORT_INITIATED">, import("zod").ZodLiteral<"INVITE_LINK_ARCHIVED">, import("zod").ZodLiteral<"INVITE_LINK_CREATED">, import("zod").ZodLiteral<"INVITE_LINK_UPDATED">, import("zod").ZodLiteral<"LOCATION_CHANGE">, import("zod").ZodLiteral<"METER_TRIGGER_STATE_CHANGE">, import("zod").ZodLiteral<"NEW_ASSET">, import("zod").ZodLiteral<"NEW_CATEGORY_ON_WORK_ORDER">, import("zod").ZodLiteral<"NEW_COMMENT_ON_WORK_ORDER">, import("zod").ZodLiteral<"NEW_CUSTOMER">, import("zod").ZodLiteral<"NEW_LOCATION">, import("zod").ZodLiteral<"NEW_PART">, import("zod").ZodLiteral<"NEW_PURCHASE_ORDER">, import("zod").ZodLiteral<"NEW_SLASH_COMMAND">, import("zod").ZodLiteral<"NEW_VENDOR">, import("zod").ZodLiteral<"NEW_WORK_ORDER">, import("zod").ZodLiteral<"NEW_WORK_REQUEST">, import("zod").ZodLiteral<"PART_CHANGE">, import("zod").ZodLiteral<"PART_DELETE">, import("zod").ZodLiteral<"PART_QUANTITY_CHANGE">, import("zod").ZodLiteral<"PART_TRANSFER">, import("zod").ZodLiteral<"PURCHASE_ORDER_CHANGE">, import("zod").ZodLiteral<"PURCHASE_ORDER_STATUS_CHANGE">, import("zod").ZodLiteral<"ROLE_ARCHIVED">, import("zod").ZodLiteral<"ROLE_CREATED">, import("zod").ZodLiteral<"ROLE_UPDATED">, import("zod").ZodLiteral<"SSO_CONFIG_CHANGED">, import("zod").ZodLiteral<"USER_ACTIVATED">, import("zod").ZodLiteral<"USER_INVITED">, import("zod").ZodLiteral<"USER_LOGIN_FAILURE">, import("zod").ZodLiteral<"USER_LOGIN_SUCCESS">, import("zod").ZodLiteral<"USER_LOGOUT">, import("zod").ZodLiteral<"USER_PERMISSIONS_CHANGED">, import("zod").ZodLiteral<"USER_REMOVED">, import("zod").ZodLiteral<"USER_ROLE_CHANGED">, import("zod").ZodLiteral<"USER_SESSION_REVOKED">, import("zod").ZodLiteral<"WEBHOOK_ARCHIVED">, import("zod").ZodLiteral<"WEBHOOK_CREATED">, import("zod").ZodLiteral<"WORK_ORDER_CHANGE">, import("zod").ZodLiteral<"WORK_ORDER_DELETE">, import("zod").ZodLiteral<"WORK_ORDER_OVERDUE">, import("zod").ZodLiteral<"WORK_ORDER_PART_STATUS_CHANGE">, import("zod").ZodLiteral<"WORK_ORDER_STATUS_CHANGE">, import("zod").ZodLiteral<"WORK_REQUEST_STATUS_CHANGE">]>>;
                url: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            subscription: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"API_TOKEN_CREATED">, import("zod").ZodLiteral<"API_TOKEN_REVOKED">, import("zod").ZodLiteral<"ASSET_CHANGE">, import("zod").ZodLiteral<"ASSET_STATUS_CHANGE">, import("zod").ZodLiteral<"CONNECTOR_TOKEN_REVOKED">, import("zod").ZodLiteral<"CUSTOMER_CHANGE">, import("zod").ZodLiteral<"DATA_EXPORT_INITIATED">, import("zod").ZodLiteral<"INVITE_LINK_ARCHIVED">, import("zod").ZodLiteral<"INVITE_LINK_CREATED">, import("zod").ZodLiteral<"INVITE_LINK_UPDATED">, import("zod").ZodLiteral<"LOCATION_CHANGE">, import("zod").ZodLiteral<"METER_TRIGGER_STATE_CHANGE">, import("zod").ZodLiteral<"NEW_ASSET">, import("zod").ZodLiteral<"NEW_CATEGORY_ON_WORK_ORDER">, import("zod").ZodLiteral<"NEW_COMMENT_ON_WORK_ORDER">, import("zod").ZodLiteral<"NEW_CUSTOMER">, import("zod").ZodLiteral<"NEW_LOCATION">, import("zod").ZodLiteral<"NEW_PART">, import("zod").ZodLiteral<"NEW_PURCHASE_ORDER">, import("zod").ZodLiteral<"NEW_SLASH_COMMAND">, import("zod").ZodLiteral<"NEW_VENDOR">, import("zod").ZodLiteral<"NEW_WORK_ORDER">, import("zod").ZodLiteral<"NEW_WORK_REQUEST">, import("zod").ZodLiteral<"PART_CHANGE">, import("zod").ZodLiteral<"PART_DELETE">, import("zod").ZodLiteral<"PART_QUANTITY_CHANGE">, import("zod").ZodLiteral<"PART_TRANSFER">, import("zod").ZodLiteral<"PURCHASE_ORDER_CHANGE">, import("zod").ZodLiteral<"PURCHASE_ORDER_STATUS_CHANGE">, import("zod").ZodLiteral<"ROLE_ARCHIVED">, import("zod").ZodLiteral<"ROLE_CREATED">, import("zod").ZodLiteral<"ROLE_UPDATED">, import("zod").ZodLiteral<"SSO_CONFIG_CHANGED">, import("zod").ZodLiteral<"USER_ACTIVATED">, import("zod").ZodLiteral<"USER_INVITED">, import("zod").ZodLiteral<"USER_LOGIN_FAILURE">, import("zod").ZodLiteral<"USER_LOGIN_SUCCESS">, import("zod").ZodLiteral<"USER_LOGOUT">, import("zod").ZodLiteral<"USER_PERMISSIONS_CHANGED">, import("zod").ZodLiteral<"USER_REMOVED">, import("zod").ZodLiteral<"USER_ROLE_CHANGED">, import("zod").ZodLiteral<"USER_SESSION_REVOKED">, import("zod").ZodLiteral<"WEBHOOK_ARCHIVED">, import("zod").ZodLiteral<"WEBHOOK_CREATED">, import("zod").ZodLiteral<"WORK_ORDER_CHANGE">, import("zod").ZodLiteral<"WORK_ORDER_DELETE">, import("zod").ZodLiteral<"WORK_ORDER_OVERDUE">, import("zod").ZodLiteral<"WORK_ORDER_PART_STATUS_CHANGE">, import("zod").ZodLiteral<"WORK_ORDER_STATUS_CHANGE">, import("zod").ZodLiteral<"WORK_REQUEST_STATUS_CHANGE">]>;
                url: import("zod").ZodString;
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"VALID">, import("zod").ZodLiteral<"PENDING_APPROVAL">]>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'subscriptionsWebhooks.removeSubscription': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'subscriptionsWebhooks.getSecretInformation': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            secret: import("zod").ZodString;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'teams.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodString>;
                assetIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                locationIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                memberIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'teams.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            teams: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'teams.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            team: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodString>;
                assetIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                membersCount: import("zod").ZodNumber;
                locationIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'teams.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodString>;
                locationIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assetIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                membersCount: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            team: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodString>;
                assetIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                membersCount: import("zod").ZodNumber;
                locationIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'teams.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'teams.addUserToTeam': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                teamRole: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ADMIN">, import("zod").ZodLiteral<"MEMBER">]>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'teams.listMembers': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            members: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                firstName: import("zod").ZodOptional<import("zod").ZodString>;
                lastName: import("zod").ZodOptional<import("zod").ZodString>;
                teamRole: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ADMIN">, import("zod").ZodLiteral<"MEMBER">]>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'teams.updateMember': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                teamId: import("zod").ZodNumber;
                userId: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                teamRole: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ADMIN">, import("zod").ZodLiteral<"MEMBER">]>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            member: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                firstName: import("zod").ZodOptional<import("zod").ZodString>;
                lastName: import("zod").ZodOptional<import("zod").ZodString>;
                teamRole: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ADMIN">, import("zod").ZodLiteral<"MEMBER">]>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'teams.removeUserFromTeam': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                teamId: import("zod").ZodNumber;
                userId: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'users.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                firstName: import("zod").ZodString;
                lastName: import("zod").ZodString;
                role: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ADMIN">, import("zod").ZodLiteral<"MEMBER">, import("zod").ZodLiteral<"OPERATOR">, import("zod").ZodLiteral<"VIEW_ONLY">, import("zod").ZodLiteral<"REQUESTER">, import("zod").ZodLiteral<"SERVICE_ACCOUNT">]>>>;
                customRole: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                email: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                phoneNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strict>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                authType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NORMAL">, import("zod").ZodLiteral<"SAML">, import("zod").ZodLiteral<"OIDC">]>>>;
                inviteType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ALL">, import("zod").ZodLiteral<"EMAIL">, import("zod").ZodLiteral<"SMS">, import("zod").ZodLiteral<"NONE">]>>>;
                hourlyRate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'users.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                onlyAssignable: import("zod").ZodOptional<import("zod").ZodBoolean>;
                email: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"role">, import("zod").ZodLiteral<"extra_fields">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            users: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                firstName: import("zod").ZodString;
                lastName: import("zod").ZodString;
                email: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                phoneNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                authType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NORMAL">, import("zod").ZodLiteral<"SAML">, import("zod").ZodLiteral<"OIDC">]>>>;
                hourlyRate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                lastVisitedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                role: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ADMIN">, import("zod").ZodLiteral<"MEMBER">, import("zod").ZodLiteral<"OPERATOR">, import("zod").ZodLiteral<"VIEW_ONLY">, import("zod").ZodLiteral<"REQUESTER">, import("zod").ZodLiteral<"SERVICE_ACCOUNT">]>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'users.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            user: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                firstName: import("zod").ZodString;
                lastName: import("zod").ZodString;
                role: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ADMIN">, import("zod").ZodLiteral<"MEMBER">, import("zod").ZodLiteral<"OPERATOR">, import("zod").ZodLiteral<"VIEW_ONLY">, import("zod").ZodLiteral<"REQUESTER">, import("zod").ZodLiteral<"SERVICE_ACCOUNT">]>>>;
                customRole: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                email: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                phoneNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                removedFromOrganization: import("zod").ZodOptional<import("zod").ZodBoolean>;
                authType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NORMAL">, import("zod").ZodLiteral<"SAML">, import("zod").ZodLiteral<"OIDC">]>>>;
                hourlyRate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strip>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                lastVisitedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'users.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                firstName: import("zod").ZodOptional<import("zod").ZodString>;
                lastName: import("zod").ZodOptional<import("zod").ZodString>;
                email: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                phoneNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                role: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ADMIN">, import("zod").ZodLiteral<"MEMBER">, import("zod").ZodLiteral<"OPERATOR">, import("zod").ZodLiteral<"VIEW_ONLY">, import("zod").ZodLiteral<"REQUESTER">, import("zod").ZodLiteral<"SERVICE_ACCOUNT">]>>>;
                customRole: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                authType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NORMAL">, import("zod").ZodLiteral<"SAML">, import("zod").ZodLiteral<"OIDC">]>>>;
                externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strict>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                hourlyRate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            user: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                firstName: import("zod").ZodOptional<import("zod").ZodString>;
                lastName: import("zod").ZodOptional<import("zod").ZodString>;
                role: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ADMIN">, import("zod").ZodLiteral<"MEMBER">, import("zod").ZodLiteral<"OPERATOR">, import("zod").ZodLiteral<"VIEW_ONLY">, import("zod").ZodLiteral<"REQUESTER">, import("zod").ZodLiteral<"SERVICE_ACCOUNT">]>>>;
                customRole: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                email: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                phoneNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                removedFromOrganization: import("zod").ZodOptional<import("zod").ZodBoolean>;
                authType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NORMAL">, import("zod").ZodLiteral<"SAML">, import("zod").ZodLiteral<"OIDC">]>>>;
                hourlyRate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strip>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                lastVisitedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'users.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'users.createDirectMessageToUser': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                content: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            conversationId: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'vendors.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                emails: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                phoneNumbers: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'vendors.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                customFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodNumber]>>>>;
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodLiteral<"extra_fields">>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            vendors: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'vendors.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            vendor: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                emails: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                phoneNumbers: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                contactIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'vendors.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            vendor: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                emails: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                phoneNumbers: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                contactIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'vendors.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'vendors.updateAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'vendors.removeAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'vendors.createContact': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodString;
                role: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                email: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                phoneNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                extension: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
            name: import("zod").ZodString;
            role: import("zod").ZodNullable<import("zod").ZodString>;
            email: import("zod").ZodNullable<import("zod").ZodString>;
            phoneNumber: import("zod").ZodNullable<import("zod").ZodString>;
            extension: import("zod").ZodNullable<import("zod").ZodString>;
            vendorId: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'vendors.listContacts': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            contacts: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                role: import("zod").ZodNullable<import("zod").ZodString>;
                email: import("zod").ZodNullable<import("zod").ZodString>;
                phoneNumber: import("zod").ZodNullable<import("zod").ZodString>;
                extension: import("zod").ZodNullable<import("zod").ZodString>;
                vendorId: import("zod").ZodNumber;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'vendors.getContact': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                contactId: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            vendorContact: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                role: import("zod").ZodNullable<import("zod").ZodString>;
                email: import("zod").ZodNullable<import("zod").ZodString>;
                phoneNumber: import("zod").ZodNullable<import("zod").ZodString>;
                extension: import("zod").ZodNullable<import("zod").ZodString>;
                vendorId: import("zod").ZodNumber;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'vendors.updateContact': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                contactId: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodOptional<import("zod").ZodString>;
                role: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                email: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                phoneNumber: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                extension: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            contact: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                role: import("zod").ZodNullable<import("zod").ZodString>;
                email: import("zod").ZodNullable<import("zod").ZodString>;
                phoneNumber: import("zod").ZodNullable<import("zod").ZodString>;
                extension: import("zod").ZodNullable<import("zod").ZodString>;
                vendorId: import("zod").ZodNumber;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'vendors.deleteContact': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                contactId: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'vendors.updateThumbnail': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                assignees: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"USER">, import("zod").ZodLiteral<"TEAM">]>;
                    id: import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>;
                }, import("zod/v4/core").$strict>>>;
                estimatedTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodNumber>, import("zod").ZodString]>>;
                workRequestId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                workOrderTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strict>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                isParent: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    title: import("zod").ZodString;
                    fields: import("zod").ZodArray<import("zod").ZodObject<{
                        label: import("zod").ZodString;
                        type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                        description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        choices: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                        urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                            label: import("zod").ZodOptional<import("zod").ZodString>;
                            link: import("zod").ZodString;
                        }, import("zod/v4/core").$strict>>>;
                        meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        isDateAndTime: import("zod").ZodOptional<import("zod").ZodBoolean>;
                        index: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>;
                }, import("zod/v4/core").$strict>>>;
                procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                repeatability: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodNumber;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>]>>>;
                skipRestHook: import("zod").ZodOptional<import("zod").ZodBoolean>;
                title: import("zod").ZodString;
                type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"REACTIVE">, import("zod").ZodLiteral<"PREVENTIVE">]>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                partsUsed: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    partId: import("zod").ZodNumber;
                    quantityUsed: import("zod").ZodNumber;
                    locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    copyOnRecurring: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NoCopy">, import("zod").ZodLiteral<"Copy">, import("zod").ZodLiteral<"Default">]>>;
                }, import("zod/v4/core").$strict>>>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                title: import("zod").ZodOptional<import("zod").ZodString>;
                assets: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                notAssets: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                locations: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                notLocations: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                parts: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                notParts: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                vendors: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                notVendors: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assignees: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teams: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodNumber]>>>;
                notCategories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodNumber]>>>;
                priorities: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>>;
                statuses: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"SKIPPED">]>>>;
                partStatuses: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NO_PARTS">, import("zod").ZodLiteral<"ASSIGNED">, import("zod").ZodLiteral<"RESERVED">, import("zod").ZodLiteral<"KITTED">, import("zod").ZodLiteral<"STAGED">, import("zod").ZodLiteral<"ISSUED">]>>>;
                parentSubWorkOrderTypes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PARENT">, import("zod").ZodLiteral<"SUB_WORK_ORDER">, import("zod").ZodLiteral<"STANDALONE">]>>>;
                show_upcoming: import("zod").ZodOptional<import("zod").ZodBoolean>;
                'updatedAt[gte]': import("zod").ZodOptional<import("zod").ZodString>;
                'updatedAt[lte]': import("zod").ZodOptional<import("zod").ZodString>;
                'createdAt[gte]': import("zod").ZodOptional<import("zod").ZodString>;
                'createdAt[lte]': import("zod").ZodOptional<import("zod").ZodString>;
                sortField: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"updatedAt">, import("zod").ZodLiteral<"lastMessageSentAt">]>>;
                sort: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"updatedAt">, import("zod").ZodLiteral<"createdAt">, import("zod").ZodLiteral<"dueDate">, import("zod").ZodLiteral<"startedAt">, import("zod").ZodLiteral<"completedAt">, import("zod").ZodLiteral<"-updatedAt">, import("zod").ZodLiteral<"-createdAt">, import("zod").ZodLiteral<"-dueDate">, import("zod").ZodLiteral<"-startedAt">, import("zod").ZodLiteral<"-completedAt">]>>;
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"thumbnail">, import("zod").ZodLiteral<"assignees">, import("zod").ZodLiteral<"categories">, import("zod").ZodLiteral<"parts">, import("zod").ZodLiteral<"asset">, import("zod").ZodLiteral<"location">, import("zod").ZodLiteral<"procedure">, import("zod").ZodLiteral<"team_ids">, import("zod").ZodLiteral<"vendor_ids">, import("zod").ZodLiteral<"times">, import("zod").ZodLiteral<"time_items">, import("zod").ZodLiteral<"expenditures">, import("zod").ZodLiteral<"extra_fields">, import("zod").ZodLiteral<"part_extra_fields">, import("zod").ZodLiteral<"asset_extra_fields">, import("zod").ZodLiteral<"location_extra_fields">, import("zod").ZodLiteral<"estimated_time">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workOrders: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                sequentialId: import("zod").ZodNumber;
                title: import("zod").ZodString;
                updatedAt: import("zod").ZodString;
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"SKIPPED">]>;
                completedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                completerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                creatorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                customerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDateIsFullDay: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                lastMessageSentAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                nextId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                partsAvailability: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PARTS_AVAILABLE">, import("zod").ZodLiteral<"PARTS_UNAVAILABLE">, import("zod").ZodLiteral<"PARTIAL_PARTS">, import("zod").ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                partStatus: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NO_PARTS">, import("zod").ZodLiteral<"ASSIGNED">, import("zod").ZodLiteral<"RESERVED">, import("zod").ZodLiteral<"KITTED">, import("zod").ZodLiteral<"STAGED">, import("zod").ZodLiteral<"ISSUED">]>>;
                previousId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                recurrenceInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodNumber;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>]>>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                type: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CYCLE_COUNT">, import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"PREVENTIVE">, import("zod").ZodLiteral<"REACTIVE">]>>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                workOrderSummary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    content: import("zod").ZodOptional<import("zod").ZodString>;
                    summary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    authorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                assignees: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"USER">, import("zod").ZodLiteral<"TEAM">]>;
                    id: import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>;
                }, import("zod/v4/core").$strip>>>;
                categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>;
                asset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    parentId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    criticalityId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    serialNumber: import("zod").ZodNullable<import("zod").ZodString>;
                    createdAt: import("zod").ZodString;
                    updatedAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    assetExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                location: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    locationExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                parts: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    area: import("zod").ZodNullable<import("zod").ZodString>;
                    unitCost: import("zod").ZodNullable<import("zod").ZodNumber>;
                    availableQuantity: import("zod").ZodNumber;
                    minimumQuantity: import("zod").ZodNumber;
                    barcode: import("zod").ZodNullable<import("zod").ZodString>;
                    quantityUsed: import("zod").ZodNumber;
                    copyOnRecurring: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NoCopy">, import("zod").ZodLiteral<"Copy">, import("zod").ZodLiteral<"Default">]>;
                    locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    partExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                procedure: import("zod").ZodOptional<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    templateIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                    title: import("zod").ZodString;
                    maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                    score: import("zod").ZodOptional<import("zod").ZodNumber>;
                    fields: import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateFieldId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        required: import("zod").ZodBoolean;
                        description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                        label: import("zod").ZodString;
                        maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                        score: import("zod").ZodOptional<import("zod").ZodNumber>;
                        value: import("zod").ZodObject<{
                            text: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            attachment: import("zod").ZodOptional<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>;
                            attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>>;
                            notes: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                text: import("zod").ZodOptional<import("zod").ZodString>;
                            }, import("zod/v4/core").$strip>>>;
                            hasAttachments: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                        }, import("zod/v4/core").$strip>;
                        meter: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            id: import("zod").ZodOptional<import("zod").ZodNumber>;
                            name: import("zod").ZodOptional<import("zod").ZodString>;
                        }, import("zod/v4/core").$strip>>>;
                        assignees: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            userIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                            teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        }, import("zod/v4/core").$strip>>>;
                        isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    }, import("zod/v4/core").$strip>>;
                }, import("zod/v4/core").$strip>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                times: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
                    costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                timeItems: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
                    costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                expenditures: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
                    costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.getByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"assignees">, import("zod").ZodLiteral<"asset">, import("zod").ZodLiteral<"estimated_time">, import("zod").ZodLiteral<"location">, import("zod").ZodLiteral<"parts">, import("zod").ZodLiteral<"times">, import("zod").ZodLiteral<"time_items">, import("zod").ZodLiteral<"expenditures">, import("zod").ZodLiteral<"extra_fields">, import("zod").ZodLiteral<"part_extra_fields">, import("zod").ZodLiteral<"asset_extra_fields">, import("zod").ZodLiteral<"location_extra_fields">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workOrder: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                sequentialId: import("zod").ZodNumber;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                completedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                completerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodString;
                creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDateIsFullDay: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                estimatedTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strip>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                isParent: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                lastMessageSentAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                nextId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                organizationId: import("zod").ZodNumber;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                partsAvailability: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PARTS_AVAILABLE">, import("zod").ZodLiteral<"PARTS_UNAVAILABLE">, import("zod").ZodLiteral<"PARTIAL_PARTS">, import("zod").ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                partStatus: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NO_PARTS">, import("zod").ZodLiteral<"ASSIGNED">, import("zod").ZodLiteral<"RESERVED">, import("zod").ZodLiteral<"KITTED">, import("zod").ZodLiteral<"STAGED">, import("zod").ZodLiteral<"ISSUED">]>>;
                previousId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                recurrenceInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodNumber;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>]>>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"SKIPPED">]>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                title: import("zod").ZodString;
                type: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CYCLE_COUNT">, import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"PREVENTIVE">, import("zod").ZodLiteral<"REACTIVE">]>>>;
                updatedAt: import("zod").ZodString;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assigneeIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                customerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    templateIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                    title: import("zod").ZodString;
                    maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                    score: import("zod").ZodOptional<import("zod").ZodNumber>;
                    fields: import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateFieldId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        required: import("zod").ZodBoolean;
                        description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                        label: import("zod").ZodString;
                        maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                        score: import("zod").ZodOptional<import("zod").ZodNumber>;
                        value: import("zod").ZodObject<{
                            text: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            attachment: import("zod").ZodOptional<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>;
                            attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>>;
                            notes: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                text: import("zod").ZodOptional<import("zod").ZodString>;
                            }, import("zod/v4/core").$strip>>>;
                            hasAttachments: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                        }, import("zod/v4/core").$strip>;
                        meter: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            id: import("zod").ZodOptional<import("zod").ZodNumber>;
                            name: import("zod").ZodOptional<import("zod").ZodString>;
                        }, import("zod/v4/core").$strip>>>;
                        assignees: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            userIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                            teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        }, import("zod/v4/core").$strip>>>;
                        isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    }, import("zod/v4/core").$strip>>;
                }, import("zod/v4/core").$strip>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                progress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    openCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    inProgressCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    onHoldCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    doneCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                workOrderSummary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    content: import("zod").ZodOptional<import("zod").ZodString>;
                    summary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    authorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                assignees: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"USER">, import("zod").ZodLiteral<"TEAM">]>;
                    id: import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>;
                }, import("zod/v4/core").$strip>>>;
                asset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    parentId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    criticalityId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    serialNumber: import("zod").ZodNullable<import("zod").ZodString>;
                    createdAt: import("zod").ZodString;
                    updatedAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    assetExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                location: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    locationExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                parts: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    area: import("zod").ZodNullable<import("zod").ZodString>;
                    unitCost: import("zod").ZodNullable<import("zod").ZodNumber>;
                    availableQuantity: import("zod").ZodNumber;
                    minimumQuantity: import("zod").ZodNumber;
                    barcode: import("zod").ZodNullable<import("zod").ZodString>;
                    quantityUsed: import("zod").ZodNumber;
                    copyOnRecurring: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NoCopy">, import("zod").ZodLiteral<"Copy">, import("zod").ZodLiteral<"Default">]>;
                    locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    partExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                times: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
                    costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                timeItems: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
                    costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                expenditures: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
                    costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.upsertByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"assignees">, import("zod").ZodLiteral<"asset">, import("zod").ZodLiteral<"estimated_time">, import("zod").ZodLiteral<"location">, import("zod").ZodLiteral<"parts">, import("zod").ZodLiteral<"times">, import("zod").ZodLiteral<"time_items">, import("zod").ZodLiteral<"expenditures">, import("zod").ZodLiteral<"extra_fields">]>>>;
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                assignees: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"USER">, import("zod").ZodLiteral<"TEAM">]>;
                    id: import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>;
                }, import("zod/v4/core").$strict>>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodNumber>, import("zod").ZodString]>>;
                categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                estimatedTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strict>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    title: import("zod").ZodString;
                    fields: import("zod").ZodArray<import("zod").ZodObject<{
                        label: import("zod").ZodString;
                        type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                        description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        choices: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                        urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                            label: import("zod").ZodOptional<import("zod").ZodString>;
                            link: import("zod").ZodString;
                        }, import("zod/v4/core").$strict>>>;
                        meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        isDateAndTime: import("zod").ZodOptional<import("zod").ZodBoolean>;
                        index: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>;
                }, import("zod/v4/core").$strict>>>;
                procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                recurrenceInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodNumber;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>]>>>;
                title: import("zod").ZodOptional<import("zod").ZodString>;
                type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"REACTIVE">, import("zod").ZodLiteral<"PREVENTIVE">]>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                partsUsed: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    partId: import("zod").ZodNumber;
                    quantityUsed: import("zod").ZodOptional<import("zod").ZodNumber>;
                    locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    copyOnRecurring: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NoCopy">, import("zod").ZodLiteral<"Copy">, import("zod").ZodLiteral<"Default">]>>;
                }, import("zod/v4/core").$strict>>>;
                isParent: import("zod").ZodOptional<import("zod").ZodBoolean>;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workOrder: import("zod").ZodOptional<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                sequentialId: import("zod").ZodNumber;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                completedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                completerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodString;
                creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDateIsFullDay: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                estimatedTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strip>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                isParent: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                lastMessageSentAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                nextId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                organizationId: import("zod").ZodNumber;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                partsAvailability: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PARTS_AVAILABLE">, import("zod").ZodLiteral<"PARTS_UNAVAILABLE">, import("zod").ZodLiteral<"PARTIAL_PARTS">, import("zod").ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                partStatus: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NO_PARTS">, import("zod").ZodLiteral<"ASSIGNED">, import("zod").ZodLiteral<"RESERVED">, import("zod").ZodLiteral<"KITTED">, import("zod").ZodLiteral<"STAGED">, import("zod").ZodLiteral<"ISSUED">]>>;
                previousId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                recurrenceInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodNumber;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>]>>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"SKIPPED">]>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                title: import("zod").ZodString;
                type: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CYCLE_COUNT">, import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"PREVENTIVE">, import("zod").ZodLiteral<"REACTIVE">]>>>;
                updatedAt: import("zod").ZodString;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assigneeIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                customerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    templateIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                    title: import("zod").ZodString;
                    maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                    score: import("zod").ZodOptional<import("zod").ZodNumber>;
                    fields: import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateFieldId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        required: import("zod").ZodBoolean;
                        description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                        label: import("zod").ZodString;
                        maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                        score: import("zod").ZodOptional<import("zod").ZodNumber>;
                        value: import("zod").ZodObject<{
                            text: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            attachment: import("zod").ZodOptional<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>;
                            attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>>;
                            notes: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                text: import("zod").ZodOptional<import("zod").ZodString>;
                            }, import("zod/v4/core").$strip>>>;
                            hasAttachments: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                        }, import("zod/v4/core").$strip>;
                        meter: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            id: import("zod").ZodOptional<import("zod").ZodNumber>;
                            name: import("zod").ZodOptional<import("zod").ZodString>;
                        }, import("zod/v4/core").$strip>>>;
                        assignees: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            userIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                            teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        }, import("zod/v4/core").$strip>>>;
                        isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    }, import("zod/v4/core").$strip>>;
                }, import("zod/v4/core").$strip>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                progress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    openCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    inProgressCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    onHoldCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    doneCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                workOrderSummary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    content: import("zod").ZodOptional<import("zod").ZodString>;
                    summary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    authorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.deleteByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'workOrders.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"assignees">, import("zod").ZodLiteral<"asset">, import("zod").ZodLiteral<"estimated_time">, import("zod").ZodLiteral<"location">, import("zod").ZodLiteral<"parts">, import("zod").ZodLiteral<"times">, import("zod").ZodLiteral<"time_items">, import("zod").ZodLiteral<"expenditures">, import("zod").ZodLiteral<"extra_fields">, import("zod").ZodLiteral<"part_extra_fields">, import("zod").ZodLiteral<"asset_extra_fields">, import("zod").ZodLiteral<"location_extra_fields">]>>>;
                useSequentialId: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workOrder: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                sequentialId: import("zod").ZodNumber;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                completedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                completerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodString;
                creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDateIsFullDay: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                estimatedTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strip>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                isParent: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                lastMessageSentAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                nextId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                organizationId: import("zod").ZodNumber;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                partsAvailability: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PARTS_AVAILABLE">, import("zod").ZodLiteral<"PARTS_UNAVAILABLE">, import("zod").ZodLiteral<"PARTIAL_PARTS">, import("zod").ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                partStatus: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NO_PARTS">, import("zod").ZodLiteral<"ASSIGNED">, import("zod").ZodLiteral<"RESERVED">, import("zod").ZodLiteral<"KITTED">, import("zod").ZodLiteral<"STAGED">, import("zod").ZodLiteral<"ISSUED">]>>;
                previousId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                recurrenceInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodNumber;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>]>>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"SKIPPED">]>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                title: import("zod").ZodString;
                type: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CYCLE_COUNT">, import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"PREVENTIVE">, import("zod").ZodLiteral<"REACTIVE">]>>>;
                updatedAt: import("zod").ZodString;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assigneeIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                customerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    templateIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                    title: import("zod").ZodString;
                    maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                    score: import("zod").ZodOptional<import("zod").ZodNumber>;
                    fields: import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateFieldId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        required: import("zod").ZodBoolean;
                        description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                        label: import("zod").ZodString;
                        maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                        score: import("zod").ZodOptional<import("zod").ZodNumber>;
                        value: import("zod").ZodObject<{
                            text: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            attachment: import("zod").ZodOptional<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>;
                            attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>>;
                            notes: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                text: import("zod").ZodOptional<import("zod").ZodString>;
                            }, import("zod/v4/core").$strip>>>;
                            hasAttachments: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                        }, import("zod/v4/core").$strip>;
                        meter: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            id: import("zod").ZodOptional<import("zod").ZodNumber>;
                            name: import("zod").ZodOptional<import("zod").ZodString>;
                        }, import("zod/v4/core").$strip>>>;
                        assignees: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            userIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                            teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        }, import("zod/v4/core").$strip>>>;
                        isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    }, import("zod/v4/core").$strip>>;
                }, import("zod/v4/core").$strip>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                progress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    openCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    inProgressCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    onHoldCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    doneCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                workOrderSummary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    content: import("zod").ZodOptional<import("zod").ZodString>;
                    summary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    authorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                assignees: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"USER">, import("zod").ZodLiteral<"TEAM">]>;
                    id: import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>;
                }, import("zod/v4/core").$strip>>>;
                asset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    parentId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    criticalityId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    serialNumber: import("zod").ZodNullable<import("zod").ZodString>;
                    createdAt: import("zod").ZodString;
                    updatedAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    assetExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                location: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    locationExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                parts: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    area: import("zod").ZodNullable<import("zod").ZodString>;
                    unitCost: import("zod").ZodNullable<import("zod").ZodNumber>;
                    availableQuantity: import("zod").ZodNumber;
                    minimumQuantity: import("zod").ZodNumber;
                    barcode: import("zod").ZodNullable<import("zod").ZodString>;
                    quantityUsed: import("zod").ZodNumber;
                    copyOnRecurring: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NoCopy">, import("zod").ZodLiteral<"Copy">, import("zod").ZodLiteral<"Default">]>;
                    locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    partExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                times: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
                    costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                timeItems: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
                    costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                expenditures: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
                    costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"assignees">, import("zod").ZodLiteral<"asset">, import("zod").ZodLiteral<"estimated_time">, import("zod").ZodLiteral<"location">, import("zod").ZodLiteral<"parts">, import("zod").ZodLiteral<"times">, import("zod").ZodLiteral<"time_items">, import("zod").ZodLiteral<"expenditures">, import("zod").ZodLiteral<"extra_fields">]>>>;
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                assignees: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"USER">, import("zod").ZodLiteral<"TEAM">]>;
                    id: import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>;
                }, import("zod/v4/core").$strict>>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodNumber>, import("zod").ZodString]>>;
                categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                estimatedTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strict>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    title: import("zod").ZodString;
                    fields: import("zod").ZodArray<import("zod").ZodObject<{
                        label: import("zod").ZodString;
                        type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                        description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        choices: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                        urls: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                            label: import("zod").ZodOptional<import("zod").ZodString>;
                            link: import("zod").ZodString;
                        }, import("zod/v4/core").$strict>>>;
                        meterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        isDateAndTime: import("zod").ZodOptional<import("zod").ZodBoolean>;
                        index: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>;
                }, import("zod/v4/core").$strict>>>;
                procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                recurrenceInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodNumber;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strict>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strict>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strict>>>;
                }, import("zod/v4/core").$strict>>]>>>;
                title: import("zod").ZodOptional<import("zod").ZodString>;
                type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"REACTIVE">, import("zod").ZodLiteral<"PREVENTIVE">]>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                partsUsed: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    partId: import("zod").ZodNumber;
                    quantityUsed: import("zod").ZodOptional<import("zod").ZodNumber>;
                    locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    copyOnRecurring: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NoCopy">, import("zod").ZodLiteral<"Copy">, import("zod").ZodLiteral<"Default">]>>;
                }, import("zod/v4/core").$strict>>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workOrder: import("zod").ZodOptional<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                sequentialId: import("zod").ZodNumber;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                completedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                completerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodString;
                creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDateIsFullDay: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                estimatedTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strip>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                isParent: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                lastMessageSentAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                nextId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                organizationId: import("zod").ZodNumber;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                partsAvailability: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PARTS_AVAILABLE">, import("zod").ZodLiteral<"PARTS_UNAVAILABLE">, import("zod").ZodLiteral<"PARTIAL_PARTS">, import("zod").ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                partStatus: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NO_PARTS">, import("zod").ZodLiteral<"ASSIGNED">, import("zod").ZodLiteral<"RESERVED">, import("zod").ZodLiteral<"KITTED">, import("zod").ZodLiteral<"STAGED">, import("zod").ZodLiteral<"ISSUED">]>>;
                previousId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                recurrenceInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodNumber;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>]>>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"SKIPPED">]>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                title: import("zod").ZodString;
                type: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CYCLE_COUNT">, import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"PREVENTIVE">, import("zod").ZodLiteral<"REACTIVE">]>>>;
                updatedAt: import("zod").ZodString;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assigneeIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                customerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    templateIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                    title: import("zod").ZodString;
                    maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                    score: import("zod").ZodOptional<import("zod").ZodNumber>;
                    fields: import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateFieldId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        required: import("zod").ZodBoolean;
                        description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                        label: import("zod").ZodString;
                        maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                        score: import("zod").ZodOptional<import("zod").ZodNumber>;
                        value: import("zod").ZodObject<{
                            text: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            attachment: import("zod").ZodOptional<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>;
                            attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>>;
                            notes: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                text: import("zod").ZodOptional<import("zod").ZodString>;
                            }, import("zod/v4/core").$strip>>>;
                            hasAttachments: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                        }, import("zod/v4/core").$strip>;
                        meter: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            id: import("zod").ZodOptional<import("zod").ZodNumber>;
                            name: import("zod").ZodOptional<import("zod").ZodString>;
                        }, import("zod/v4/core").$strip>>>;
                        assignees: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            userIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                            teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        }, import("zod/v4/core").$strip>>>;
                        isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    }, import("zod/v4/core").$strip>>;
                }, import("zod/v4/core").$strip>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                progress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    openCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    inProgressCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    onHoldCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    doneCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                workOrderSummary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    content: import("zod").ZodOptional<import("zod").ZodString>;
                    summary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    authorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'workOrders.updateAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.removeAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'workOrders.createCommentOnWorkOrder': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                content: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.listComments': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            comments: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                authorId: import("zod").ZodNumber;
                content: import("zod").ZodString;
                createdAt: import("zod").ZodString;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.createCostOnWorkOrder': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodUnion<readonly [import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"EXPENSE">;
                costType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"LABOR">, import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"TRAVEL">]>;
                costPerUnit: import("zod").ZodNullable<import("zod").ZodNumber>;
                userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                type: import("zod").ZodLiteral<"TIME">;
                costType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"INSPECTION">, import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"WORK">]>;
                durationTotal: import("zod").ZodNullable<import("zod").ZodNumber>;
                hourlyRate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>]>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
            costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
            rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
            durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
            userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
            total: import("zod").ZodNumber;
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.getCostsInformation': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            costs: import("zod").ZodObject<{
                total: import("zod").ZodNumber;
                rows: import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
                    costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.sendAsEmail': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                emails: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                customMessage: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                exportOptions: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    attachments: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    comments: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    costs: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"DETAILED">, import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"SUMMARY">]>>>;
                    history: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    procedureFormat: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"DETAILED">, import("zod").ZodLiteral<"FLAGS_FAILS">, import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"SUMMARY">]>>>;
                    images: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"FULL_SIZE">, import("zod").ZodLiteral<"ORIGINAL_SIZE">, import("zod").ZodLiteral<"REGULAR_SIZE">, import("zod").ZodLiteral<"SHOW_AS_FILE">, import("zod").ZodLiteral<"THUMBNAIL_SIZE">]>>>;
                    includeBasicInformation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    includeExportInformation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    includeLocationAddress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    includedCustomFields: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodString>>>;
                    priority: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    qrCode: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    signatureBox: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    vendorInformation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    vendors: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    workOrderInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                }, import("zod/v4/core").$strict>>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.updatePartStatus': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                partStatus: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NO_PARTS">, import("zod").ZodLiteral<"ASSIGNED">, import("zod").ZodLiteral<"RESERVED">, import("zod").ZodLiteral<"KITTED">, import("zod").ZodLiteral<"STAGED">, import("zod").ZodLiteral<"ISSUED">]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workOrder: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                sequentialId: import("zod").ZodNumber;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                completedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                completerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodString;
                creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDateIsFullDay: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                estimatedTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strip>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                isParent: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                lastMessageSentAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                nextId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                organizationId: import("zod").ZodNumber;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                partsAvailability: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PARTS_AVAILABLE">, import("zod").ZodLiteral<"PARTS_UNAVAILABLE">, import("zod").ZodLiteral<"PARTIAL_PARTS">, import("zod").ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                partStatus: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NO_PARTS">, import("zod").ZodLiteral<"ASSIGNED">, import("zod").ZodLiteral<"RESERVED">, import("zod").ZodLiteral<"KITTED">, import("zod").ZodLiteral<"STAGED">, import("zod").ZodLiteral<"ISSUED">]>>;
                previousId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                recurrenceInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodNumber;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>]>>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"SKIPPED">]>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                title: import("zod").ZodString;
                type: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CYCLE_COUNT">, import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"PREVENTIVE">, import("zod").ZodLiteral<"REACTIVE">]>>>;
                updatedAt: import("zod").ZodString;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assigneeIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                customerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    templateIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                    title: import("zod").ZodString;
                    maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                    score: import("zod").ZodOptional<import("zod").ZodNumber>;
                    fields: import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateFieldId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        required: import("zod").ZodBoolean;
                        description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                        label: import("zod").ZodString;
                        maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                        score: import("zod").ZodOptional<import("zod").ZodNumber>;
                        value: import("zod").ZodObject<{
                            text: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            attachment: import("zod").ZodOptional<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>;
                            attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>>;
                            notes: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                text: import("zod").ZodOptional<import("zod").ZodString>;
                            }, import("zod/v4/core").$strip>>>;
                            hasAttachments: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                        }, import("zod/v4/core").$strip>;
                        meter: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            id: import("zod").ZodOptional<import("zod").ZodNumber>;
                            name: import("zod").ZodOptional<import("zod").ZodString>;
                        }, import("zod/v4/core").$strip>>>;
                        assignees: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            userIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                            teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        }, import("zod/v4/core").$strip>>>;
                        isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    }, import("zod/v4/core").$strip>>;
                }, import("zod/v4/core").$strip>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                progress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    openCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    inProgressCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    onHoldCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    doneCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                workOrderSummary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    content: import("zod").ZodOptional<import("zod").ZodString>;
                    summary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    authorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.detachProcedureFromWorkOrder': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'workOrders.deleteProcedureFieldAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                index: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'workOrders.updateProcedureFieldAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                index: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.updateStatus': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workOrder: import("zod").ZodOptional<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                sequentialId: import("zod").ZodNumber;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                completedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                completerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodString;
                creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDateIsFullDay: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                estimatedTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strip>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                isParent: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                lastMessageSentAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                nextId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                organizationId: import("zod").ZodNumber;
                parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                partsAvailability: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PARTS_AVAILABLE">, import("zod").ZodLiteral<"PARTS_UNAVAILABLE">, import("zod").ZodLiteral<"PARTIAL_PARTS">, import("zod").ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                partStatus: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NO_PARTS">, import("zod").ZodLiteral<"ASSIGNED">, import("zod").ZodLiteral<"RESERVED">, import("zod").ZodLiteral<"KITTED">, import("zod").ZodLiteral<"STAGED">, import("zod").ZodLiteral<"ISSUED">]>>;
                previousId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                recurrenceInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"DAILY">;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"WEEKLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"MONTHLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    day: import("zod").ZodNumber;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"YEARLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodLiteral<"PERIODICALLY">;
                    interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                    automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                            conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                value: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            meterId: import("zod").ZodNumber;
                        }, import("zod/v4/core").$strip>>;
                        lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                        newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>]>>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"SKIPPED">]>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                title: import("zod").ZodString;
                type: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CYCLE_COUNT">, import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"PREVENTIVE">, import("zod").ZodLiteral<"REACTIVE">]>>>;
                updatedAt: import("zod").ZodString;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                assigneeIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                customerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    templateIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                    title: import("zod").ZodString;
                    maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                    score: import("zod").ZodOptional<import("zod").ZodNumber>;
                    fields: import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateFieldId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        required: import("zod").ZodBoolean;
                        description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                        label: import("zod").ZodString;
                        maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                        score: import("zod").ZodOptional<import("zod").ZodNumber>;
                        value: import("zod").ZodObject<{
                            text: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            attachment: import("zod").ZodOptional<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>;
                            attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>>;
                            notes: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                text: import("zod").ZodOptional<import("zod").ZodString>;
                            }, import("zod/v4/core").$strip>>>;
                            hasAttachments: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                        }, import("zod/v4/core").$strip>;
                        meter: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            id: import("zod").ZodOptional<import("zod").ZodNumber>;
                            name: import("zod").ZodOptional<import("zod").ZodString>;
                        }, import("zod/v4/core").$strip>>>;
                        assignees: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            userIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                            teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        }, import("zod/v4/core").$strip>>>;
                        isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    }, import("zod/v4/core").$strip>>;
                }, import("zod/v4/core").$strip>>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                progress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    openCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    inProgressCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    onHoldCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    doneCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                workOrderSummary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    content: import("zod").ZodOptional<import("zod").ZodString>;
                    summary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    authorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.listSubWorkOrders': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"assignees">, import("zod").ZodLiteral<"asset">, import("zod").ZodLiteral<"categories">, import("zod").ZodLiteral<"estimated_time">, import("zod").ZodLiteral<"location">, import("zod").ZodLiteral<"parts">, import("zod").ZodLiteral<"procedure">, import("zod").ZodLiteral<"times">, import("zod").ZodLiteral<"time_items">, import("zod").ZodLiteral<"expenditures">, import("zod").ZodLiteral<"extra_fields">, import("zod").ZodLiteral<"part_extra_fields">, import("zod").ZodLiteral<"asset_extra_fields">, import("zod").ZodLiteral<"location_extra_fields">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            subworkorders: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                sequentialId: import("zod").ZodNumber;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                completedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                completerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                creatorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                lastMessageSentAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                nextId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                partsAvailability: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PARTS_AVAILABLE">, import("zod").ZodLiteral<"PARTS_UNAVAILABLE">, import("zod").ZodLiteral<"PARTIAL_PARTS">, import("zod").ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                partStatus: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NO_PARTS">, import("zod").ZodLiteral<"ASSIGNED">, import("zod").ZodLiteral<"RESERVED">, import("zod").ZodLiteral<"KITTED">, import("zod").ZodLiteral<"STAGED">, import("zod").ZodLiteral<"ISSUED">]>>;
                previousId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                requesterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"SKIPPED">]>;
                title: import("zod").ZodString;
                updatedAt: import("zod").ZodString;
                assignees: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"USER">, import("zod").ZodLiteral<"TEAM">]>;
                    id: import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>;
                }, import("zod/v4/core").$strip>>>;
                asset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    parentId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    criticalityId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    serialNumber: import("zod").ZodNullable<import("zod").ZodString>;
                    createdAt: import("zod").ZodString;
                    updatedAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    assetExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                location: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    locationExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                parts: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    area: import("zod").ZodNullable<import("zod").ZodString>;
                    unitCost: import("zod").ZodNullable<import("zod").ZodNumber>;
                    availableQuantity: import("zod").ZodNumber;
                    minimumQuantity: import("zod").ZodNumber;
                    barcode: import("zod").ZodNullable<import("zod").ZodString>;
                    quantityUsed: import("zod").ZodNumber;
                    copyOnRecurring: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NoCopy">, import("zod").ZodLiteral<"Copy">, import("zod").ZodLiteral<"Default">]>;
                    locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    partExtraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                times: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
                    costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                timeItems: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
                    costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                expenditures: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"EXPENSE">, import("zod").ZodLiteral<"PART">, import("zod").ZodLiteral<"TIME">]>>;
                    costPerUnit: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    quantity: import("zod").ZodOptional<import("zod").ZodNumber>;
                    rowTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    durationTotal: import("zod").ZodOptional<import("zod").ZodNumber>;
                    userId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                estimatedTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>>;
                procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    templateIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                    title: import("zod").ZodString;
                    maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                    score: import("zod").ZodOptional<import("zod").ZodNumber>;
                    fields: import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        procedureTemplateFieldId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        required: import("zod").ZodBoolean;
                        description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                        label: import("zod").ZodString;
                        maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                        score: import("zod").ZodOptional<import("zod").ZodNumber>;
                        value: import("zod").ZodObject<{
                            text: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            attachment: import("zod").ZodOptional<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>;
                            attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                id: import("zod").ZodNumber;
                                mimeType: import("zod").ZodString;
                                fileName: import("zod").ZodString;
                                url: import("zod").ZodString;
                                createdAt: import("zod").ZodString;
                                width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>>;
                            notes: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                text: import("zod").ZodOptional<import("zod").ZodString>;
                            }, import("zod/v4/core").$strip>>>;
                            hasAttachments: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                        }, import("zod/v4/core").$strip>;
                        meter: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            id: import("zod").ZodOptional<import("zod").ZodNumber>;
                            name: import("zod").ZodOptional<import("zod").ZodString>;
                        }, import("zod/v4/core").$strip>>>;
                        assignees: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            userIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                            teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                        }, import("zod/v4/core").$strip>>>;
                        isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    }, import("zod/v4/core").$strip>>;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workOrders.updateThumbnail': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workPermits.sign': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                externalLinkUuid: import("zod").ZodString;
                signerName: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            success: import("zod").ZodBoolean;
            workPermit: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                status: import("zod").ZodString;
            }, import("zod/v4/core").$strip>;
            workOrder: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                blockedByWorkPermitReason: import("zod").ZodNullable<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workRequests.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                title: import("zod").ZodString;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                approverTeamId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                creatorContactInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workRequests.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                title: import("zod").ZodOptional<import("zod").ZodString>;
                assets: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                locations: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                priorities: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>>;
                statuses: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REJECTED">, import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"DONE">]>>>;
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"asset">, import("zod").ZodLiteral<"location">, import("zod").ZodLiteral<"work_order">, import("zod").ZodLiteral<"extra_fields">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workRequests: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                title: import("zod").ZodString;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                priority: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                requestStatus: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REJECTED">, import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"DONE">]>;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                workOrderId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                sendEmailNotification: import("zod").ZodOptional<import("zod").ZodBoolean>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                approverTeamId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                creatorContactInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PHONE">, import("zod").ZodLiteral<"EMAIL">, import("zod").ZodLiteral<"OTHER">]>>;
                    value: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                asset: import("zod").ZodOptional<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    parentId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    criticalityId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    serialNumber: import("zod").ZodNullable<import("zod").ZodString>;
                    createdAt: import("zod").ZodString;
                    updatedAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>;
                location: import("zod").ZodOptional<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>;
                workOrder: import("zod").ZodOptional<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    sequentialId: import("zod").ZodNumber;
                    assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        mimeType: import("zod").ZodString;
                        fileName: import("zod").ZodString;
                        url: import("zod").ZodString;
                        createdAt: import("zod").ZodString;
                        width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    }, import("zod/v4/core").$strip>>>;
                    categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                    completedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    completerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    dueDateIsFullDay: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    estimatedTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strip>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                    isParent: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    lastMessageSentAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    nextId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    organizationId: import("zod").ZodNumber;
                    parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partsAvailability: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PARTS_AVAILABLE">, import("zod").ZodLiteral<"PARTS_UNAVAILABLE">, import("zod").ZodLiteral<"PARTIAL_PARTS">, import("zod").ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                    partStatus: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NO_PARTS">, import("zod").ZodLiteral<"ASSIGNED">, import("zod").ZodLiteral<"RESERVED">, import("zod").ZodLiteral<"KITTED">, import("zod").ZodLiteral<"STAGED">, import("zod").ZodLiteral<"ISSUED">]>>;
                    previousId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                    recurrenceInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"DAILY">;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"WEEKLY">;
                        interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                        days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"MONTHLY">;
                        interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                        day: import("zod").ZodNumber;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"YEARLY">;
                        interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"PERIODICALLY">;
                        interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>]>>>;
                    requesterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"SKIPPED">]>;
                    thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        mimeType: import("zod").ZodString;
                        fileName: import("zod").ZodString;
                        url: import("zod").ZodString;
                        createdAt: import("zod").ZodString;
                        width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    }, import("zod/v4/core").$strip>>>;
                    title: import("zod").ZodString;
                    type: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CYCLE_COUNT">, import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"PREVENTIVE">, import("zod").ZodLiteral<"REACTIVE">]>>>;
                    updatedAt: import("zod").ZodString;
                    extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    assigneeIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    customerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        templateIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                        title: import("zod").ZodString;
                        maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                        score: import("zod").ZodOptional<import("zod").ZodNumber>;
                        fields: import("zod").ZodArray<import("zod").ZodObject<{
                            id: import("zod").ZodNumber;
                            parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            procedureTemplateFieldId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            required: import("zod").ZodBoolean;
                            description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                            label: import("zod").ZodString;
                            maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                            score: import("zod").ZodOptional<import("zod").ZodNumber>;
                            value: import("zod").ZodObject<{
                                text: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                                attachment: import("zod").ZodOptional<import("zod").ZodObject<{
                                    id: import("zod").ZodNumber;
                                    mimeType: import("zod").ZodString;
                                    fileName: import("zod").ZodString;
                                    url: import("zod").ZodString;
                                    createdAt: import("zod").ZodString;
                                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                }, import("zod/v4/core").$strip>>;
                                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                    id: import("zod").ZodNumber;
                                    mimeType: import("zod").ZodString;
                                    fileName: import("zod").ZodString;
                                    url: import("zod").ZodString;
                                    createdAt: import("zod").ZodString;
                                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                }, import("zod/v4/core").$strip>>>;
                                notes: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                    text: import("zod").ZodOptional<import("zod").ZodString>;
                                }, import("zod/v4/core").$strip>>>;
                                hasAttachments: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                            }, import("zod/v4/core").$strip>;
                            meter: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                id: import("zod").ZodOptional<import("zod").ZodNumber>;
                                name: import("zod").ZodOptional<import("zod").ZodString>;
                            }, import("zod/v4/core").$strip>>>;
                            assignees: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                userIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>>;
                            isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                        }, import("zod/v4/core").$strip>>;
                    }, import("zod/v4/core").$strip>>>;
                    externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    progress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        openCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                        inProgressCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                        onHoldCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                        doneCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                    workOrderSummary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        content: import("zod").ZodOptional<import("zod").ZodString>;
                        summary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        authorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workRequests.getByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"asset">, import("zod").ZodLiteral<"location">, import("zod").ZodLiteral<"work_order">, import("zod").ZodLiteral<"extra_fields">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workRequest: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                title: import("zod").ZodString;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                priority: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                requestStatus: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REJECTED">, import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"DONE">]>;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                workOrderId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                sendEmailNotification: import("zod").ZodOptional<import("zod").ZodBoolean>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                approverTeamId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                creatorContactInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PHONE">, import("zod").ZodLiteral<"EMAIL">, import("zod").ZodLiteral<"OTHER">]>>;
                    value: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                asset: import("zod").ZodOptional<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    parentId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    criticalityId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    serialNumber: import("zod").ZodNullable<import("zod").ZodString>;
                    createdAt: import("zod").ZodString;
                    updatedAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>;
                location: import("zod").ZodOptional<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>;
                workOrder: import("zod").ZodOptional<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    sequentialId: import("zod").ZodNumber;
                    assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        mimeType: import("zod").ZodString;
                        fileName: import("zod").ZodString;
                        url: import("zod").ZodString;
                        createdAt: import("zod").ZodString;
                        width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    }, import("zod/v4/core").$strip>>>;
                    categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                    completedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    completerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    dueDateIsFullDay: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    estimatedTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strip>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                    isParent: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    lastMessageSentAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    nextId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    organizationId: import("zod").ZodNumber;
                    parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partsAvailability: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PARTS_AVAILABLE">, import("zod").ZodLiteral<"PARTS_UNAVAILABLE">, import("zod").ZodLiteral<"PARTIAL_PARTS">, import("zod").ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                    partStatus: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NO_PARTS">, import("zod").ZodLiteral<"ASSIGNED">, import("zod").ZodLiteral<"RESERVED">, import("zod").ZodLiteral<"KITTED">, import("zod").ZodLiteral<"STAGED">, import("zod").ZodLiteral<"ISSUED">]>>;
                    previousId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                    recurrenceInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"DAILY">;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"WEEKLY">;
                        interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                        days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"MONTHLY">;
                        interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                        day: import("zod").ZodNumber;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"YEARLY">;
                        interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"PERIODICALLY">;
                        interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>]>>>;
                    requesterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"SKIPPED">]>;
                    thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        mimeType: import("zod").ZodString;
                        fileName: import("zod").ZodString;
                        url: import("zod").ZodString;
                        createdAt: import("zod").ZodString;
                        width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    }, import("zod/v4/core").$strip>>>;
                    title: import("zod").ZodString;
                    type: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CYCLE_COUNT">, import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"PREVENTIVE">, import("zod").ZodLiteral<"REACTIVE">]>>>;
                    updatedAt: import("zod").ZodString;
                    extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    assigneeIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    customerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        templateIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                        title: import("zod").ZodString;
                        maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                        score: import("zod").ZodOptional<import("zod").ZodNumber>;
                        fields: import("zod").ZodArray<import("zod").ZodObject<{
                            id: import("zod").ZodNumber;
                            parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            procedureTemplateFieldId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            required: import("zod").ZodBoolean;
                            description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                            label: import("zod").ZodString;
                            maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                            score: import("zod").ZodOptional<import("zod").ZodNumber>;
                            value: import("zod").ZodObject<{
                                text: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                                attachment: import("zod").ZodOptional<import("zod").ZodObject<{
                                    id: import("zod").ZodNumber;
                                    mimeType: import("zod").ZodString;
                                    fileName: import("zod").ZodString;
                                    url: import("zod").ZodString;
                                    createdAt: import("zod").ZodString;
                                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                }, import("zod/v4/core").$strip>>;
                                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                    id: import("zod").ZodNumber;
                                    mimeType: import("zod").ZodString;
                                    fileName: import("zod").ZodString;
                                    url: import("zod").ZodString;
                                    createdAt: import("zod").ZodString;
                                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                }, import("zod/v4/core").$strip>>>;
                                notes: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                    text: import("zod").ZodOptional<import("zod").ZodString>;
                                }, import("zod/v4/core").$strip>>>;
                                hasAttachments: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                            }, import("zod/v4/core").$strip>;
                            meter: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                id: import("zod").ZodOptional<import("zod").ZodNumber>;
                                name: import("zod").ZodOptional<import("zod").ZodString>;
                            }, import("zod/v4/core").$strip>>>;
                            assignees: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                userIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>>;
                            isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                        }, import("zod/v4/core").$strip>>;
                    }, import("zod/v4/core").$strip>>>;
                    externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    progress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        openCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                        inProgressCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                        onHoldCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                        doneCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                    workOrderSummary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        content: import("zod").ZodOptional<import("zod").ZodString>;
                        summary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        authorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workRequests.upsertByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                title: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                approverTeamId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                creatorContactInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workRequest: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                title: import("zod").ZodString;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                priority: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                requestStatus: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REJECTED">, import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"DONE">]>;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                workOrderId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                sendEmailNotification: import("zod").ZodOptional<import("zod").ZodBoolean>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                approverTeamId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                creatorContactInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PHONE">, import("zod").ZodLiteral<"EMAIL">, import("zod").ZodLiteral<"OTHER">]>>;
                    value: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workRequests.deleteByExternalId': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                externalId: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'workRequests.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"asset">, import("zod").ZodLiteral<"location">, import("zod").ZodLiteral<"work_order">, import("zod").ZodLiteral<"extra_fields">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workRequest: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                title: import("zod").ZodString;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                priority: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                requestStatus: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REJECTED">, import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"DONE">]>;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                workOrderId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                sendEmailNotification: import("zod").ZodOptional<import("zod").ZodBoolean>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                approverTeamId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                creatorContactInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PHONE">, import("zod").ZodLiteral<"EMAIL">, import("zod").ZodLiteral<"OTHER">]>>;
                    value: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                asset: import("zod").ZodOptional<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    parentId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    criticalityId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    serialNumber: import("zod").ZodNullable<import("zod").ZodString>;
                    createdAt: import("zod").ZodString;
                    updatedAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>;
                location: import("zod").ZodOptional<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    address: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>;
                workOrder: import("zod").ZodOptional<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    sequentialId: import("zod").ZodNumber;
                    assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        mimeType: import("zod").ZodString;
                        fileName: import("zod").ZodString;
                        url: import("zod").ZodString;
                        createdAt: import("zod").ZodString;
                        width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    }, import("zod/v4/core").$strip>>>;
                    categories: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                    completedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    completerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    createdAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    dueDateIsFullDay: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    dueDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    estimatedTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    externalData: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodObject<{}, import("zod/v4/core").$strip>, import("zod").ZodNumber, import("zod").ZodString]>>>;
                    isParent: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    lastMessageSentAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    startDate: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    nextId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    organizationId: import("zod").ZodNumber;
                    parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    partsAvailability: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PARTS_AVAILABLE">, import("zod").ZodLiteral<"PARTS_UNAVAILABLE">, import("zod").ZodLiteral<"PARTIAL_PARTS">, import("zod").ZodLiteral<"PARTS_AVAILABLE_BUT_OVERCOMMITTED">]>>;
                    partStatus: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NO_PARTS">, import("zod").ZodLiteral<"ASSIGNED">, import("zod").ZodLiteral<"RESERVED">, import("zod").ZodLiteral<"KITTED">, import("zod").ZodLiteral<"STAGED">, import("zod").ZodLiteral<"ISSUED">]>>;
                    previousId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                    recurrenceInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"DAILY">;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"WEEKLY">;
                        interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                        days: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"SUNDAY">, import("zod").ZodLiteral<"MONDAY">, import("zod").ZodLiteral<"TUESDAY">, import("zod").ZodLiteral<"WEDNESDAY">, import("zod").ZodLiteral<"THURSDAY">, import("zod").ZodLiteral<"FRIDAY">, import("zod").ZodLiteral<"SATURDAY">]>>;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"MONTHLY">;
                        interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                        day: import("zod").ZodNumber;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"YEARLY">;
                        interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>, import("zod").ZodNullable<import("zod").ZodObject<{
                        type: import("zod").ZodLiteral<"PERIODICALLY">;
                        interval: import("zod").ZodOptional<import("zod").ZodNumber>;
                        automationMeterTrigger: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                            automationTriggerInput: import("zod").ZodOptional<import("zod").ZodObject<{
                                conditions: import("zod").ZodArray<import("zod").ZodObject<{
                                    operator: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"increasedBy">, import("zod").ZodLiteral<"decreasedBy">]>;
                                    value: import("zod").ZodNumber;
                                }, import("zod/v4/core").$strip>>;
                                meterId: import("zod").ZodNumber;
                            }, import("zod/v4/core").$strip>>;
                            lastTriggerValue: import("zod").ZodOptional<import("zod").ZodNumber>;
                            newDueDateOffsetSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
                        }, import("zod/v4/core").$strip>>>;
                    }, import("zod/v4/core").$strip>>]>>>;
                    requesterId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"OPEN">, import("zod").ZodLiteral<"IN_PROGRESS">, import("zod").ZodLiteral<"ON_HOLD">, import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"CANCELED">, import("zod").ZodLiteral<"SKIPPED">]>;
                    thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        mimeType: import("zod").ZodString;
                        fileName: import("zod").ZodString;
                        url: import("zod").ZodString;
                        createdAt: import("zod").ZodString;
                        width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                        height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    }, import("zod/v4/core").$strip>>>;
                    title: import("zod").ZodString;
                    type: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"CYCLE_COUNT">, import("zod").ZodLiteral<"OTHER">, import("zod").ZodLiteral<"PREVENTIVE">, import("zod").ZodLiteral<"REACTIVE">]>>>;
                    updatedAt: import("zod").ZodString;
                    extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                    vendorIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    assigneeIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    customerId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    procedure: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        templateIds: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodNumber>>>;
                        title: import("zod").ZodString;
                        maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                        score: import("zod").ZodOptional<import("zod").ZodNumber>;
                        fields: import("zod").ZodArray<import("zod").ZodObject<{
                            id: import("zod").ZodNumber;
                            parentId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            procedureTemplateId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            procedureTemplateFieldId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                            required: import("zod").ZodBoolean;
                            description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                            type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NUMBER">, import("zod").ZodLiteral<"AMOUNT">, import("zod").ZodLiteral<"TEXT">, import("zod").ZodLiteral<"UNSUPPORTED">, import("zod").ZodLiteral<"HEADING">, import("zod").ZodLiteral<"FILE">, import("zod").ZodLiteral<"SIGNATURE">, import("zod").ZodLiteral<"MULTIPLE_CHOICE">, import("zod").ZodLiteral<"INSPECTION_CHECK">, import("zod").ZodLiteral<"YES_NO_NA">, import("zod").ZodLiteral<"CHECKBOX">, import("zod").ZodLiteral<"CHECKLIST">, import("zod").ZodLiteral<"METER">, import("zod").ZodLiteral<"DATE">, import("zod").ZodLiteral<"CYCLE_COUNT">]>;
                            label: import("zod").ZodString;
                            maxScore: import("zod").ZodOptional<import("zod").ZodNumber>;
                            score: import("zod").ZodOptional<import("zod").ZodNumber>;
                            value: import("zod").ZodObject<{
                                text: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                                attachment: import("zod").ZodOptional<import("zod").ZodObject<{
                                    id: import("zod").ZodNumber;
                                    mimeType: import("zod").ZodString;
                                    fileName: import("zod").ZodString;
                                    url: import("zod").ZodString;
                                    createdAt: import("zod").ZodString;
                                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                }, import("zod/v4/core").$strip>>;
                                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                                    id: import("zod").ZodNumber;
                                    mimeType: import("zod").ZodString;
                                    fileName: import("zod").ZodString;
                                    url: import("zod").ZodString;
                                    createdAt: import("zod").ZodString;
                                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                                }, import("zod/v4/core").$strip>>>;
                                notes: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                    text: import("zod").ZodOptional<import("zod").ZodString>;
                                }, import("zod/v4/core").$strip>>>;
                                hasAttachments: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                            }, import("zod/v4/core").$strip>;
                            meter: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                id: import("zod").ZodOptional<import("zod").ZodNumber>;
                                name: import("zod").ZodOptional<import("zod").ZodString>;
                            }, import("zod/v4/core").$strip>>>;
                            assignees: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                                userIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                                teamIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                            }, import("zod/v4/core").$strip>>>;
                            isDateAndTime: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                        }, import("zod/v4/core").$strip>>;
                    }, import("zod/v4/core").$strip>>>;
                    externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    progress: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        openCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                        inProgressCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                        onHoldCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                        doneCount: import("zod").ZodOptional<import("zod").ZodNumber>;
                    }, import("zod/v4/core").$strip>>>;
                    workOrderSummary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        content: import("zod").ZodOptional<import("zod").ZodString>;
                        summary: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        authorId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    }, import("zod/v4/core").$strip>>>;
                }, import("zod/v4/core").$strip>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workRequests.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'workRequests.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                title: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                priority: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>>;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                approverTeamId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                creatorContactInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workRequest: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                title: import("zod").ZodString;
                attachments: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                thumbnail: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    mimeType: import("zod").ZodString;
                    fileName: import("zod").ZodString;
                    url: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                    width: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    height: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strip>>>;
                priority: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NONE">, import("zod").ZodLiteral<"LOW">, import("zod").ZodLiteral<"MEDIUM">, import("zod").ZodLiteral<"HIGH">]>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                requestStatus: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PENDING">, import("zod").ZodLiteral<"REJECTED">, import("zod").ZodLiteral<"APPROVED">, import("zod").ZodLiteral<"DONE">]>;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                workOrderId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                sendEmailNotification: import("zod").ZodOptional<import("zod").ZodBoolean>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                approverTeamId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                creatorContactInfo: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PHONE">, import("zod").ZodLiteral<"EMAIL">, import("zod").ZodLiteral<"OTHER">]>>;
                    value: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>>;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                externalId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workRequests.updateAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workRequests.removeAttachment': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'workRequests.updateThumbnail': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                filename: import("zod").ZodString;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                file: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
                    url: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                    base64: import("zod").ZodString;
                    filename: import("zod").ZodOptional<import("zod").ZodString>;
                    contentType: import("zod").ZodOptional<import("zod").ZodString>;
                }, import("zod/v4/core").$strict>]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            publicUrl: import("zod").ZodOptional<import("zod").ZodString>;
            filename: import("zod").ZodOptional<import("zod").ZodString>;
            fileKey: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'users.setWorkShifts': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                workShifts: import("zod").ZodArray<import("zod").ZodObject<{
                    userId: import("zod").ZodNumber;
                    date: import("zod").ZodString;
                    seconds: import("zod").ZodNumber;
                    status: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"NON_WORKING">, import("zod").ZodLiteral<"TIME_OFF">, import("zod").ZodLiteral<"WORKING">]>>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'customFields.create': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                entity: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"assets">, import("zod").ZodLiteral<"locations">, import("zod").ZodLiteral<"parts">, import("zod").ZodLiteral<"workOrders">, import("zod").ZodLiteral<"vendors">, import("zod").ZodLiteral<"purchaseOrders">, import("zod").ZodLiteral<"lineItemPurchaseOrders">]>;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                fields: import("zod").ZodArray<import("zod").ZodObject<{
                    label: import("zod").ZodString;
                    type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"oneline">, import("zod").ZodLiteral<"multiline">, import("zod").ZodLiteral<"number">, import("zod").ZodLiteral<"singleSelect">, import("zod").ZodLiteral<"date">, import("zod").ZodLiteral<"datetime">, import("zod").ZodLiteral<"link">]>;
                    options: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodString>>>;
                    includeInRecurrence: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    includeInWorkRequest: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    required: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    unlisted: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodArray<import("zod").ZodObject<{
            id: import("zod").ZodNumber;
            label: import("zod").ZodString;
            sortOrder: import("zod").ZodNumber;
            type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"oneline">, import("zod").ZodLiteral<"multiline">, import("zod").ZodLiteral<"number">, import("zod").ZodLiteral<"singleSelect">, import("zod").ZodLiteral<"date">, import("zod").ZodLiteral<"datetime">, import("zod").ZodLiteral<"link">]>;
            options: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
            includeInWorkRequest: import("zod").ZodOptional<import("zod").ZodBoolean>;
        }, import("zod/v4/core").$strip>>;
    };
    readonly 'customFields.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                entity: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"assets">, import("zod").ZodLiteral<"locations">, import("zod").ZodLiteral<"parts">, import("zod").ZodLiteral<"workOrders">, import("zod").ZodLiteral<"vendors">, import("zod").ZodLiteral<"purchaseOrders">, import("zod").ZodLiteral<"lineItemPurchaseOrders">]>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodArray<import("zod").ZodObject<{
            id: import("zod").ZodNumber;
            label: import("zod").ZodString;
            sortOrder: import("zod").ZodNumber;
            type: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"oneline">, import("zod").ZodLiteral<"multiline">, import("zod").ZodLiteral<"number">, import("zod").ZodLiteral<"singleSelect">, import("zod").ZodLiteral<"date">, import("zod").ZodLiteral<"datetime">, import("zod").ZodLiteral<"link">]>;
            required: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
            unlisted: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
            options: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
            includeInWorkRequest: import("zod").ZodOptional<import("zod").ZodBoolean>;
        }, import("zod/v4/core").$strip>>;
    };
    readonly 'customFields.updateEditCustomField': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                entity: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"assets">, import("zod").ZodLiteral<"locations">, import("zod").ZodLiteral<"parts">, import("zod").ZodLiteral<"workOrders">, import("zod").ZodLiteral<"vendors">, import("zod").ZodLiteral<"purchaseOrders">, import("zod").ZodLiteral<"lineItemPurchaseOrders">]>;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                field: import("zod").ZodObject<{
                    label: import("zod").ZodOptional<import("zod").ZodString>;
                    type: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"oneline">, import("zod").ZodLiteral<"multiline">, import("zod").ZodLiteral<"number">, import("zod").ZodLiteral<"singleSelect">, import("zod").ZodLiteral<"date">, import("zod").ZodLiteral<"datetime">, import("zod").ZodLiteral<"link">]>>;
                    options: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodString>>>;
                    includeInRecurrence: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    includeInWorkRequest: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    sortIndex: import("zod").ZodOptional<import("zod").ZodNumber>;
                    required: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                    unlisted: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                }, import("zod/v4/core").$strict>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'customFields.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                entity: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"assets">, import("zod").ZodLiteral<"locations">, import("zod").ZodLiteral<"parts">, import("zod").ZodLiteral<"workOrders">, import("zod").ZodLiteral<"vendors">, import("zod").ZodLiteral<"purchaseOrders">, import("zod").ZodLiteral<"lineItemPurchaseOrders">]>;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'rootCauseAnalysisReports.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                assets: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                statuses: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"DRAFT">]>>>;
                creators: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                archived: import("zod").ZodOptional<import("zod").ZodBoolean>;
                createdAfter: import("zod").ZodOptional<import("zod").ZodString>;
                createdBefore: import("zod").ZodOptional<import("zod").ZodString>;
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"main_asset">, import("zod").ZodLiteral<"main_asset_status">, import("zod").ZodLiteral<"problems">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            rootCauseAnalysisReports: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"DRAFT">]>;
                mainAssetId: import("zod").ZodNumber;
                mainAssetStatusId: import("zod").ZodNullable<import("zod").ZodNumber>;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodNullable<import("zod").ZodString>;
                completedAt: import("zod").ZodNullable<import("zod").ZodString>;
                incidentStartedAt: import("zod").ZodNullable<import("zod").ZodString>;
                incidentEndedAt: import("zod").ZodNullable<import("zod").ZodString>;
                incidentDuration: import("zod").ZodNullable<import("zod").ZodNumber>;
                repairTime: import("zod").ZodNullable<import("zod").ZodNumber>;
                notes: import("zod").ZodNullable<import("zod").ZodObject<{
                    text: import("zod").ZodString;
                }, import("zod/v4/core").$strip>>;
                creatorId: import("zod").ZodNumber;
                updaterId: import("zod").ZodNullable<import("zod").ZodNumber>;
                archivedAt: import("zod").ZodNullable<import("zod").ZodString>;
                relatedAssetIds: import("zod").ZodArray<import("zod").ZodNumber>;
                workOrderIds: import("zod").ZodArray<import("zod").ZodNumber>;
                mainAsset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    parentId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    criticalityId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    serialNumber: import("zod").ZodNullable<import("zod").ZodString>;
                    createdAt: import("zod").ZodString;
                    updatedAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                mainAssetStatus: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    customStatus: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        label: import("zod").ZodString;
                        createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                        updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                        deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                    }, import("zod/v4/core").$strip>>>;
                    customStatusId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    status: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>>;
                    downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                    startedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    endedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                problems: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    category: import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        label: import("zod").ZodString;
                    }, import("zod/v4/core").$strip>>;
                    stepOptions: import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        label: import("zod").ZodString;
                        stepType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ACTION">, import("zod").ZodLiteral<"CAUSE">, import("zod").ZodLiteral<"FAILURE">, import("zod").ZodLiteral<"PROBLEM_TYPE">]>;
                    }, import("zod/v4/core").$strip>>;
                    notes: import("zod").ZodNullable<import("zod").ZodObject<{
                        text: import("zod").ZodString;
                    }, import("zod/v4/core").$strip>>;
                }, import("zod/v4/core").$strip>>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'rootCauseAnalysisReports.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"main_asset">, import("zod").ZodLiteral<"main_asset_status">, import("zod").ZodLiteral<"problems">, import("zod").ZodLiteral<"work_orders">]>>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            rootCauseAnalysisReport: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
                status: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"DONE">, import("zod").ZodLiteral<"DRAFT">]>;
                mainAssetId: import("zod").ZodNumber;
                mainAssetStatusId: import("zod").ZodNullable<import("zod").ZodNumber>;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodNullable<import("zod").ZodString>;
                completedAt: import("zod").ZodNullable<import("zod").ZodString>;
                incidentStartedAt: import("zod").ZodNullable<import("zod").ZodString>;
                incidentEndedAt: import("zod").ZodNullable<import("zod").ZodString>;
                incidentDuration: import("zod").ZodNullable<import("zod").ZodNumber>;
                repairTime: import("zod").ZodNullable<import("zod").ZodNumber>;
                notes: import("zod").ZodNullable<import("zod").ZodObject<{
                    text: import("zod").ZodString;
                }, import("zod/v4/core").$strip>>;
                creatorId: import("zod").ZodNumber;
                updaterId: import("zod").ZodNullable<import("zod").ZodNumber>;
                archivedAt: import("zod").ZodNullable<import("zod").ZodString>;
                relatedAssetIds: import("zod").ZodArray<import("zod").ZodNumber>;
                workOrderIds: import("zod").ZodArray<import("zod").ZodNumber>;
                mainAsset: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    name: import("zod").ZodString;
                    description: import("zod").ZodNullable<import("zod").ZodString>;
                    parentId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    criticalityId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                    serialNumber: import("zod").ZodNullable<import("zod").ZodString>;
                    createdAt: import("zod").ZodString;
                    updatedAt: import("zod").ZodString;
                    creatorId: import("zod").ZodNullable<import("zod").ZodNumber>;
                }, import("zod/v4/core").$strip>>>;
                mainAssetStatus: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                    id: import("zod").ZodOptional<import("zod").ZodNumber>;
                    customStatus: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodOptional<import("zod").ZodNumber>;
                        label: import("zod").ZodString;
                        createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                        updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                        deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                        downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                    }, import("zod/v4/core").$strip>>>;
                    customStatusId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                    status: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"IGNORE">, import("zod").ZodLiteral<"OFFLINE">, import("zod").ZodLiteral<"ONLINE">]>>;
                    downtimeType: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"PLANNED">, import("zod").ZodLiteral<"UNPLANNED">]>>>;
                    startedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    endedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                    updatedAt: import("zod").ZodOptional<import("zod").ZodString>;
                    deletedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                }, import("zod/v4/core").$strip>>>;
                problems: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    category: import("zod").ZodNullable<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        label: import("zod").ZodString;
                    }, import("zod/v4/core").$strip>>;
                    stepOptions: import("zod").ZodArray<import("zod").ZodObject<{
                        id: import("zod").ZodNumber;
                        label: import("zod").ZodString;
                        stepType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"ACTION">, import("zod").ZodLiteral<"CAUSE">, import("zod").ZodLiteral<"FAILURE">, import("zod").ZodLiteral<"PROBLEM_TYPE">]>;
                    }, import("zod/v4/core").$strip>>;
                    notes: import("zod").ZodNullable<import("zod").ZodObject<{
                        text: import("zod").ZodString;
                    }, import("zod/v4/core").$strip>>;
                }, import("zod/v4/core").$strip>>>;
                workOrders: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodUnknown>>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'rotationSchedules.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            rotationSchedules: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                organizationId: import("zod").ZodNumber;
                name: import("zod").ZodString;
                startDate: import("zod").ZodString;
                days: import("zod").ZodArray<import("zod").ZodObject<{
                    dayIndex: import("zod").ZodNumber;
                    dayType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"WORKING">, import("zod").ZodLiteral<"NON_WORKING">]>;
                    seconds: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>;
                isDefault: import("zod").ZodBoolean;
                sourceTemplatePattern: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                assignedUsersCount: import("zod").ZodNumber;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                archivedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'rotationSchedules.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodString;
                startDate: import("zod").ZodString;
                days: import("zod").ZodArray<import("zod").ZodObject<{
                    dayIndex: import("zod").ZodNumber;
                    dayType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"WORKING">, import("zod").ZodLiteral<"NON_WORKING">]>;
                    seconds: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>>;
                userIds: import("zod").ZodArray<import("zod").ZodNumber>;
                isDefault: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'rotationSchedules.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            rotationSchedule: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                organizationId: import("zod").ZodNumber;
                name: import("zod").ZodString;
                startDate: import("zod").ZodString;
                days: import("zod").ZodArray<import("zod").ZodObject<{
                    dayIndex: import("zod").ZodNumber;
                    dayType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"WORKING">, import("zod").ZodLiteral<"NON_WORKING">]>;
                    seconds: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>;
                isDefault: import("zod").ZodBoolean;
                sourceTemplatePattern: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                assignedUsersCount: import("zod").ZodNumber;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                archivedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'rotationSchedules.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'rotationSchedules.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodOptional<import("zod").ZodString>;
                startDate: import("zod").ZodOptional<import("zod").ZodString>;
                days: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    dayIndex: import("zod").ZodNumber;
                    dayType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"WORKING">, import("zod").ZodLiteral<"NON_WORKING">]>;
                    seconds: import("zod").ZodNumber;
                }, import("zod/v4/core").$strict>>>;
                users: import("zod").ZodOptional<import("zod").ZodObject<{
                    addedIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                    removedIds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber>>;
                }, import("zod/v4/core").$strict>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            rotationSchedule: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                organizationId: import("zod").ZodNumber;
                name: import("zod").ZodString;
                startDate: import("zod").ZodString;
                days: import("zod").ZodArray<import("zod").ZodObject<{
                    dayIndex: import("zod").ZodNumber;
                    dayType: import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"WORKING">, import("zod").ZodLiteral<"NON_WORKING">]>;
                    seconds: import("zod").ZodNumber;
                }, import("zod/v4/core").$strip>>;
                isDefault: import("zod").ZodBoolean;
                sourceTemplatePattern: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                assignedUsersCount: import("zod").ZodNumber;
                createdAt: import("zod").ZodOptional<import("zod").ZodString>;
                updatedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                archivedAt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'rotationSchedules.listAssignedUsers': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            assignedusers: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                firstName: import("zod").ZodString;
                lastName: import("zod").ZodString;
                email: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workRequestPortals.create': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                title: import("zod").ZodString;
                welcomeText: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                descriptionPlaceholder: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                contactInformation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                emailOnly: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                sendEmailNotification: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workRequestPortals.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workRequestPortals: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                title: import("zod").ZodString;
                portalUrl: import("zod").ZodString;
                welcomeText: import("zod").ZodNullable<import("zod").ZodString>;
                descriptionPlaceholder: import("zod").ZodNullable<import("zod").ZodString>;
                contactInformation: import("zod").ZodNullable<import("zod").ZodString>;
                assetId: import("zod").ZodNullable<import("zod").ZodNumber>;
                locationId: import("zod").ZodNullable<import("zod").ZodNumber>;
                emailOnly: import("zod").ZodNullable<import("zod").ZodBoolean>;
                sendEmailNotification: import("zod").ZodNullable<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workRequestPortals.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workRequestPortal: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                title: import("zod").ZodOptional<import("zod").ZodString>;
                welcomeText: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                descriptionPlaceholder: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                contactInformation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                portalUrl: import("zod").ZodOptional<import("zod").ZodString>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                emailOnly: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                sendEmailNotification: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workRequestPortals.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            body: import("zod").ZodObject<{
                title: import("zod").ZodOptional<import("zod").ZodString>;
                welcomeText: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                descriptionPlaceholder: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                contactInformation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                emailOnly: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                sendEmailNotification: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            workRequestPortal: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                title: import("zod").ZodString;
                welcomeText: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                descriptionPlaceholder: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                contactInformation: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                portalUrl: import("zod").ZodOptional<import("zod").ZodString>;
                locationId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                assetId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodNumber>>;
                emailOnly: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
                sendEmailNotification: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodBoolean>>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'workRequestPortals.delete': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                skipWebhook: import("zod").ZodOptional<import("zod").ZodBoolean>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodUndefined;
    };
    readonly 'customers.list': {
        readonly input: import("zod").ZodObject<{
            query: import("zod").ZodOptional<import("zod").ZodObject<{
                cursor: import("zod").ZodOptional<import("zod").ZodString>;
                limit: import("zod").ZodOptional<import("zod").ZodNumber>;
                expand: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodLiteral<"extra_fields">>>;
            }, import("zod/v4/core").$strict>>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            organizationIds: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            customers: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                archivedAt: import("zod").ZodNullable<import("zod").ZodString>;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodString;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
                organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
            }, import("zod/v4/core").$strip>>;
            nextCursor: import("zod").ZodNullable<import("zod").ZodString>;
            nextPageUrl: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'customers.create': {
        readonly input: import("zod").ZodObject<{
            body: import("zod").ZodObject<{
                name: import("zod").ZodString;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            id: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'customers.get': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            customer: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                archivedAt: import("zod").ZodNullable<import("zod").ZodString>;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodString;
                extraFields: import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
    readonly 'customers.update': {
        readonly input: import("zod").ZodObject<{
            path: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
            }, import("zod/v4/core").$strict>;
            body: import("zod").ZodObject<{
                name: import("zod").ZodOptional<import("zod").ZodString>;
                description: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                extraFields: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>;
            organizationId: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strict>;
        readonly output: import("zod").ZodObject<{
            customer: import("zod").ZodObject<{
                id: import("zod").ZodNumber;
                name: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                archivedAt: import("zod").ZodNullable<import("zod").ZodString>;
                createdAt: import("zod").ZodString;
                updatedAt: import("zod").ZodString;
                extraFields: import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>;
            }, import("zod/v4/core").$strip>;
        }, import("zod/v4/core").$strip>;
    };
};
//# sourceMappingURL=schemas.d.ts.map