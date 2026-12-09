import { test, expect } from '@playwright/test';

test('@db-mutate Create verification prices for Components', async ({ request }) => {

    test.setTimeout(300000);

    const baseUrl = 'http://nginx--nlbC3-sn7vKMsxDDMK-3360319dfff3cca3.elb.eu-west-1.amazonaws.com';

    const clientContractIds = [
        'ClientContract@singleDocumentVerificationTAMM'
    ];

    // Defined specifically for your requirements
    const componentPrices = {
        'ComponentType@collegeEducation': 360,
        'ComponentType@employment': 360,
        'ComponentType@license': 360,
        'ComponentType@specialization': 360,
        'ComponentType@membership': 360,
        'ComponentType@goodStanding': 360,
        'ComponentType@riskDataset': 0,
        'ComponentType@professionalWorklog': 360,
        'ComponentType@licensingExamination': 360,
        'ComponentType@training': 360,
        'ComponentType@internship': 360,
        'ComponentType@residency': 360,
        'ComponentType@continuedProfessionalDevelopment': 360,
        'ComponentType@performanceEvaluation': 360,
        'ComponentType@academicPerformance': 360
    };

    for (const contractId of clientContractIds) {
        console.log(`\n--- Processing Contract: ${contractId} ---`);

        for (const [componentTypeId, amount] of Object.entries(componentPrices)) {

            const response = await request.post(
                `${baseUrl}/client-contract-service/verification-price`,
                {
                    headers: { 'Content-Type': 'application/json' },
                    data: {
                        componentTypeId,
                        contractId,
                        priceInfo: {
                            amount,
                            currency: { code: "AED", symbol: "AED", name: "AED" }
                        }
                    }
                }
            );

            const status = response.status();

            // 1 & 2: Handle existing price or successful creation
            if (status === 400 || status === 409) {
                console.log(`[SKIP] Price for ${componentTypeId} already exists for this contract.`);
            } else if (status === 200 || status === 201) {
                console.log(`[SUCCESS] Price created for ${componentTypeId}: ${amount} AED`);
            } else {
                // 3: Handle unexpected errors
                const errorBody = await response.text();
                console.error(`[ERROR] Failed to process ${componentTypeId} for ${contractId}. Status: ${status}`);
                console.error(`Response: ${errorBody}`);
                throw new Error(`Failed to create price for ${contractId} - ${componentTypeId}`);
            }
        }
    }

    console.log('\n🎉 All verification prices processed successfully.');
});