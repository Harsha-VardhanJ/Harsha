import { test, expect } from '@playwright/test';

// Remove Membership component from allowedToUpsellComponentTypeIds in multiple contracts

test('@db-mutate Remove ComponentType@membership from upsell components in client contracts', async ({ request }) => {
    // Add your contract IDs here
    const clientContractIds = [
        'ClientContract@d67dde80-6b3b-445d-b059-19bcbc3a0272',
        'ClientContract@8fe05069-773f-46fc-bea3-d05d985cf4cd',
        'ClientContract@940135fc-363f-49ca-b48f-3883bbb9791d',
        'ClientContract@68b775e0-a1e7-4080-8302-d573256af2c9',
        'ClientContract@edabd4ac-d07b-4962-9374-1eb9ba7e5f49',
        'ClientContract@af2e3dd3-694b-4428-a015-2049dfab9bff',
        'ClientContract@158f9c29-8af6-4252-ae0a-cfe8455c371e',
        'ClientContract@39733347-89e5-42dc-8f1f-aafea3111d51',
        'ClientContract@7d0edcb9-7e2f-460d-8382-23c559a1fd15',
        'ClientContract@93de43e9-e9bc-4b7f-bd8b-a1e82dac0d77',
        'ClientContract@9407f266-b9be-48a0-a4ff-48d11e1d4ccd',
        'ClientContract@d9ed6979-10b8-44ed-ba46-878551afa1fd',
        'ClientContract@1caf2a98-9eca-433a-baf9-0f9e457cde56',
        'ClientContract@72a5b578-9282-4db6-b052-79a0de530aab',
        'ClientContract@56762745-0473-42a6-acfe-45020f321728',
        'ClientContract@765a0cb4-ee2b-496f-a981-0f0ad7fdc55d',
        'ClientContract@ab777987-de6e-45a9-b94c-83e62816f354',
        'ClientContract@873e2bc6-167d-4367-be52-e7c071a5081a',
        'ClientContract@07c4c8b7-f828-4a4c-bc65-ef835038dc03',
        'ClientContract@f02106ab-e330-4723-85e2-f516c26bf08e',
        'ClientContract@0b06db1f-4fbd-442c-92eb-639eade09207',
        'ClientContract@4a4788a2-07b3-4802-9315-7b83339488cf',
        'ClientContract@e91eadce-9a9f-4e4c-a294-07f16ce46762',
        'ClientContract@6411af89-299c-4b6d-8bc2-926c0cf6b9c8'
    ];

    const componentToRemove = 'ComponentType@membership';

    for (const clientContractId of clientContractIds) {

        console.log(`\nProcessing Contract: ${clientContractId}`);

        // Step 1: Fetch existing contract
        const getUrl = `http://nginx--nlbC3-sn7vKMsxDDMK-3360319dfff3cca3.elb.eu-west-1.amazonaws.com/client-contract-service/client-contract?id=${clientContractId}`;

        const getResponse = await request.get(getUrl);
        expect(getResponse.status()).toBe(200);

        const getData = await getResponse.json();

        if (!getData.entities || getData.entities.length === 0) {
            console.error(`Contract ${clientContractId} not found.`);
            continue;
        }

        const contract = getData.entities[0];

        // Maintain current allowed components
        let allowedComponentTypeIds = contract.allowedComponentTypeIds || [];

        // Step 2: Filter out the membership component from the upsell list
        let currentUpsellList = contract.allowedToUpsellComponentTypeIds || [];

        const updatedUpsellList = currentUpsellList.filter(id => id !== componentToRemove);

        // Only proceed with PATCH if the component was actually found and removed
        if (currentUpsellList.length === updatedUpsellList.length) {
            console.log(`Component "${componentToRemove}" not found in upsell list for ${clientContractId}. Skipping update.`);
            continue;
        }

        // Step 3: PATCH update
        const patchUrl = `http://nginx--nlbC3-sn7vKMsxDDMK-3360319dfff3cca3.elb.eu-west-1.amazonaws.com/client-contract-service/client-contract/${clientContractId}`;

        const patchResponse = await request.patch(patchUrl, {
            headers: {
                'Content-Type': 'application/json'
            },
            data: {
                allowedComponentTypeIds, // Keeping existing values
                allowedToUpsellComponentTypeIds: updatedUpsellList // Sending filtered list
            }
        });

        expect(patchResponse.status()).toBe(200);

        console.log(`Successfully removed "${componentToRemove}" from upsell list for: ${clientContractId}`);
    }
});