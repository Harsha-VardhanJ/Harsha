import { test, expect, request as baseRequest } from '@playwright/test';

// Append licensingExamination component to multiple contracts

test('@db-mutate Append ComponentType@licensingExamination to multiple client contracts', async ({ request }) => {

  const clientContractIds = [
    
  ];

  const newComponent = 'ComponentType@licensingExamination';

  for (const clientContractId of clientContractIds) {

    console.log(`\nProcessing Contract: ${clientContractId}`);

    // Step 1: Fetch existing contract
    const getUrl = `http://nginx--nlbC3-1NLTTT5RePyw-30ba09224cf09be1.elb.ap-south-1.amazonaws.com/client-contract-service/client-contract?id=${clientContractId}`;

    const getResponse = await request.get(getUrl);
    expect(getResponse.status()).toBe(200);

    const getData = await getResponse.json();
    const contract = getData.entities[0];

    let allowedComponentTypeIds = contract.allowedComponentTypeIds || [];
    let allowedToUpsellComponentTypeIds = contract.allowedToUpsellComponentTypeIds || [];

    // Step 2: Append only if not already present
    if (!allowedComponentTypeIds.includes(newComponent)) {
      allowedComponentTypeIds.push(newComponent);
    }

    if (!allowedToUpsellComponentTypeIds.includes(newComponent)) {
      allowedToUpsellComponentTypeIds.push(newComponent);
    }

    // Step 3: PATCH update
    const patchUrl = `http://nginx--nlbC3-1NLTTT5RePyw-30ba09224cf09be1.elb.ap-south-1.amazonaws.com/client-contract-service/client-contract/${clientContractId}`;

    const patchResponse = await request.patch(patchUrl, {
      headers: {
        'Content-Type': 'application/json'
      },
      data: {
        allowedComponentTypeIds,
        allowedToUpsellComponentTypeIds
      }
    });

    expect(patchResponse.status()).toBe(200);

    console.log(`Successfully updated: ${clientContractId}`);
  }

});