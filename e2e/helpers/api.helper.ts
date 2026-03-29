import { request, APIRequestContext } from "@playwright/test";

// Generic authenticated API fetch wrapper
export async function fetchAPI(
  requestContext: APIRequestContext,
  endpoint: string,
  method = "GET",
  data?: any
) {
  const response = await requestContext.fetch(endpoint, {
    method,
    data,
  });
  return response;
}

// Function to inject a test job into the database
export async function seedTestJob(requestContext: APIRequestContext) {
  // First, login as employer to post the job
  await requestContext.post("/api/auth/dev-login", {
    data: { role: "employer" },
  });

  // Then create a job with a unique title so we can find it
  const uniqueTitle = `E2E Senior Data Scientist - ${Date.now()}`;
  const jobPayload = {
    title: uniqueTitle,
    company: "Test Corp Global",
    location: "Tokyo, Japan",
    country: "Japan",
    salary: "JPY 12M-15M",
    description: "Test job for E2E purposes",
    requirements: ["Python", "Spark", "E2E testing"],
    skills: ["Python", "Spark", "Machine Learning"],
    experience: 5,
    status: "active",
  };

  const response = await fetchAPI(
    requestContext,
    "/api/jobs",
    "POST",
    jobPayload
  );
  if (!response.ok()) {
    throw new Error(`Failed to seed job: ${await response.text()}`);
  }

  const job = await response.json();
  return job;
}
