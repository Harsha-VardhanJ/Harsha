import { test, expect } from '@playwright/test';
import { get, request } from 'http';

// Use a single test block for both creation and retrieval
test('@db-mutate Create and get a partner by ID', async ({ request }) => {
  // 1. Create a partner
  const createResponse = await request.post('http://partne-nlbc3-xvq5jzi03mvm-6f69124e64f52464.elb.ap-south-1.amazonaws.com/partner', {
    data: {
      "name": "Hvj07113",
      "identityNumber": "567", 
      "partnerType": "PRO", 
      "logo": "https://example.com/logo.png",
      "contactPersonName": "Virat Kohli",
      "verificationCatalogue": ["Council for Regulating the Practice of Engineering Professions (CRPEP) (4)"],
      "paymentMode": "POST_PAY",
      "quantityOfFreeApplicantAssist": 10,
      "quantityOfExpressAvailable": 20,
      "quantityOfFreeExpressAvailable": 5,
      "url": "https://example.com",
      "phoneNumber": "7558458956",
      "countryCode": "+91",
      "location": {
        "address": "Vaishnavi Tech Park",
        "country": "India",
        "city": "Bengaluru",
        "state": "Karnataka"
      },
      "users": [
        {
          "email": "jwalapuramvardhan+apipartner5@dataflowgroup.com"
        }
      ]
    }
  });

  
  expect(createResponse.status()).toBe(200);

  // Parse the response to get the newly created partner's details
  const createResponseBody = await createResponse.json();
  console.log('Create Response:', createResponseBody);

  // Extract the partner ID from the response
  const newPartnerId = createResponseBody.entities[0].id;

  // 2. Get the partner by the newly created ID
  const getResponse = await request.get(`http://partne-nlbc3-xvq5jzi03mvm-6f69124e64f52464.elb.ap-south-1.amazonaws.com/partner/${newPartnerId}`);
  
  // Verify the get response status
  expect(getResponse.status()).toBe(200);

  // Parse the response body for validation
  const getResponseBody = await getResponse.json();
  console.log('Get Response:', getResponseBody);
});
 
