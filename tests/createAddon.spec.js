import { expect, test } from "@playwright/test";

// Create Addon@express price for multiple client contracts
test('@db-mutate Create Addon@express for multiple client contracts', async ({ request }) => {

    test.setTimeout(300000);

    const clientContractIds = [
        'ClientContract@singleDocumentVerificationTAMM'
    ];

    const url = `http://nginx--nlbc3-fo19n4q4lzrb-761f631e132758db.elb.ap-south-1.amazonaws.com/verification-request/addon-config`;

    for (const clientContractId of clientContractIds) {

        console.log(`\nCreating Addon for: ${clientContractId}`);

        const payload = {
            addonId: "Addon@express",
            basePrice: {
                amount: 500,
                currency: { name: "AED", symbol: "AED", code: "AED" }
            },
            additionalPricePerUnit: {
                amount: 0,
                currency: { name: "AED", symbol: "AED", code: "AED" }
            },
            discountPrice: {
                amount: 0,
                currency: { name: "AED", symbol: "AED", code: "AED" }
            },
            isPreSelected: false,
            "description": "Standard verification: 25 calendar days. Express verification: 14 working days. Express rates: 200 (1 doc), 300 (2 docs), 400 (3 docs), 500 (4+ docs).",
            "stepPricingConfig": {
                "baseInclusion": true,
                "ceilingConfig": {
                    "price": 2200
                },
                "slabs": [
                    {
                        "price": 200,
                        "uptoCount": 1
                    },
                    {
                        "price": 300,
                        "uptoCount": 2
                    },
                    {
                        "price": 400,
                        "uptoCount": 3
                    },
                    {
                        "price": 500,
                        "uptoCount": 4
                    },
                    {
                        "price": 600,
                        "uptoCount": 5
                    },
                    {
                        "price": 700,
                        "uptoCount": 6
                    },
                    {
                        "price": 800,
                        "uptoCount": 7
                    },
                    {
                        "price": 900,
                        "uptoCount": 8
                    },
                    {
                        "price": 1000,
                        "uptoCount": 9
                    },
                    {
                        "price": 1100,
                        "uptoCount": 10
                    },
                    {
                        "price": 1200,
                        "uptoCount": 11
                    },
                    {
                        "price": 1300,
                        "uptoCount": 12
                    },
                    {
                        "price": 1400,
                        "uptoCount": 13
                    },
                    {
                        "price": 1500,
                        "uptoCount": 14
                    },
                    {
                        "price": 1600,
                        "uptoCount": 15
                    },
                    {
                        "price": 1700,
                        "uptoCount": 16
                    },
                    {
                        "price": 1800,
                        "uptoCount": 17
                    },
                    {
                        "price": 1900,
                        "uptoCount": 18
                    },
                    {
                        "price": 2000,
                        "uptoCount": 19
                    },
                    {
                        "price": 2100,
                        "uptoCount": 20
                    }
                ]
            },
            tags: [],
            clientContractId
        };

        const response = await request.post(url, {
            headers: { 'Content-Type': 'application/json' },
            data: payload
        });

        const status = response.status();

        if (status === 400 || status === 409) {
            console.log(`⚠️ Addon already exists for ${clientContractId}. Skipping...`);
            continue;
        }

        // Ensure the request was successful
        expect([200, 201]).toContain(status);

        const responseData = await response.json();
        console.log(`✅ Addon created for ${clientContractId}`);
        // console.log(JSON.stringify(responseData, null, 2));
    }

    console.log('\n✨ Processing complete.');
});