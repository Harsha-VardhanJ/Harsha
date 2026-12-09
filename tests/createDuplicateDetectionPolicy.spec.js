import { expect, test } from "@playwright/test";

// Configure Duplicate Detection Policies for multiple client contracts
test('@db-mutate Configure Duplicate Detection Policies for multiple client contracts', async ({ request }) => {

    test.setTimeout(300000);

    const clientId = "Clients@5cc685b1-7b8d-49eb-a809-2655f0e01a92";

    const clientContractIds = [
        'ClientContract@1c0db2c3-df06-4b55-aec3-f991bdc4f07d',
        'ClientContract@b73aa5b2-9622-4633-8f88-12d9253df9f4',
        'ClientContract@c8f1e8bc-9e93-49a7-aef0-66a93b58e1ef',
        'ClientContract@ce4e4d9e-d07b-4388-93a5-d46e6a6730e7'
    ];

    const rules = [
        {
            action: "BLOCK",
            caseStatuses: [
                "IN_PROGRESS"
            ],
            confidence: "CONFIGURED",
            relationship: "SAME_CASE"
        },
        {
            action: "WARN",
            caseStatuses: [
                "COMPLETED_NEGATIVE_OR_UTV",
                "UNDER_APPEAL"
            ],
            confidence: "CONFIGURED",
            relationship: "SAME_CLIENT"
        },
        {
            action: "BLOCK",
            caseStatuses: [
                "IN_PROGRESS"
            ],
            confidence: "EXACT",
            relationship: "SAME_CASE"
        },
        {
            action: "WARN",
            caseStatuses: [
                "COMPLETED_NEGATIVE_OR_UTV",
                "UNDER_APPEAL"
            ],
            confidence: "EXACT",
            relationship: "SAME_CLIENT"
        }
    ];

    const url = `http://nginx--nlbc3-fo19n4q4lzrb-761f631e132758db.elb.ap-south-1.amazonaws.com/client-contract-service/duplicate-detection-policies`;

    for (const clientContractId of clientContractIds) {

        console.log(`\nConfiguring Duplicate Detection Policy for: ${clientContractId}`);

        const payload = {
            clientContractId,
            clientId,
            isEnabled: true,
            rules
        };

        const response = await request.post(url, {
            headers: { 'Content-Type': 'application/json' },
            data: payload
        });

        const status = response.status();

        if (status === 400 || status === 409) {
            console.log(`⚠️ Policy already exists or invalid for ${clientContractId} (Status: ${status}). Skipping...`);
            continue;
        }

        // Ensure the request was successful
        expect([200, 201]).toContain(status);

        console.log(`✅ Policy configured successfully for ${clientContractId}`);
    }

    console.log('\n✨ Processing complete.');
});