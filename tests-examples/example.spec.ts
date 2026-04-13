import { test, expect } from "@playwright/test";

/* =====================================================
   1. ALL PASS EXAMPLES
===================================================== */
const allPassExamples = [
  {
    url: "https://playwright.dev/",
    linkName: "Get started",
    expectedHeading: "Installation",
  },
  {
    url: "https://playwright.dev/docs/writing-tests",
    linkName: "Writing Tests",
    expectedHeading: "Writing Tests",
  },
];

/* =====================================================
   2. ALL FAIL EXAMPLES (Intentionally wrong)
===================================================== */
const allFailExamples = [
  {
    url: "https://playwright.dev/",
    linkName: "Get started",
    expectedHeading: "WRONG HEADING",
  },
  {
    url: "https://playwright.dev/docs/intro",
    linkName: "Docs",
    expectedHeading: "THIS SHOULD FAIL",
  },
];

/* =====================================================
   3. MIXED PASS / FAIL
===================================================== */
const mixedExamples = [
  {
    url: "https://playwright.dev/",
    linkName: "Get started",
    expectedHeading: "Installation", // PASS
  },
  {
    url: "https://playwright.dev/docs/intro",
    linkName: "Docs",
    expectedHeading: "NOT VALID", // FAIL
  },
];

/* =====================================================
   4. SOME TESTS SKIPPED COMPLETELY (NOT RUN)
===================================================== */
const skipExamples = [
  {
    url: "https://playwright.dev/",
    linkName: "Get started",
    expectedHeading: "Installation",
    skip: false,
  },
  {
    url: "https://playwright.dev/docs/intro",
    linkName: "Docs",
    expectedHeading: "Guides",
    skip: true, // NOT RUN
  },
];

/* =====================================================
   5. SOME STEPS SKIPPED (PARTIAL NOT RUN)
===================================================== */
const stepSkipExamples = [
  {
    url: "https://playwright.dev/",
    linkName: "Get started",
    expectedHeading: "Installation",
    skipStep: false,
  },
  {
    url: "https://playwright.dev/docs/intro",
    linkName: "Docs",
    expectedHeading: "Guides",
    skipStep: true, // Step inside test not run
  },
];

/* =====================================================
   MERGED TEST SUITE
===================================================== */

//
// 1. ALL PASS
//
test.describe("ALL PASS EXAMPLES", () => {
  for (const example of allPassExamples) {
    test(`${example.linkName} - PASS`, { tag: "@SP-TC-215" }, async ({ page }, testInfo) => {
      testInfo.annotations.push({
        type: "_aio",
        description:
          `@aio-data-url\\${example.url}\\linkName\\${example.linkName}\\expectedHeading\\${example.expectedHeading}`,
      });

      await page.goto(example.url);
      await page.getByRole("link", { name: example.linkName }).click();
      await expect(page.getByRole("heading", { name: example.expectedHeading })).toBeVisible();
    });
  }
});


///2. ALL FAIL

test.describe("ALL FAIL EXAMPLES", () => {
  for (const example of allFailExamples) {
    test(`${example.linkName} - FAIL`, { tag: "@SP-TC-216" }, async ({ page }, testInfo) => {
      testInfo.annotations.push({
        type: "_aio",
        description:
          `@aio-data-url\\${example.url}\\linkName\\${example.linkName}\\expectedHeading\\${example.expectedHeading}`,
      });

      await page.goto(example.url);
      await page.getByRole("link", { name: example.linkName }).click();

      // Guaranteed failure
      await expect(page.getByRole("heading", { name: example.expectedHeading })).toBeVisible();
    });
  }
});

//
// 3. SOME PASS / SOME FAIL
//
test.describe("MIXED PASS / FAIL", () => {
  for (const example of mixedExamples) {
    test(`${example.linkName} - MIXED`, { tag: "@SP-TC-217" }, async ({ page }, testInfo) => {
      testInfo.annotations.push({
        type: "_aio",
        description:
          `@aio-data-url\\${example.url}\\linkName\\${example.linkName}\\expectedHeading\\${example.expectedHeading}`,
      });

      await page.goto(example.url);
      await page.getByRole("link", { name: example.linkName }).click();

      await expect(page.getByRole("heading", { name: example.expectedHeading })).toBeVisible();
    });
  }
});

//
// 4. SOME TESTS NOT RUN (SKIPPED ENTIRELY)
//
test.describe("SKIPPED TESTS (NOT RUN)", () => {
  for (const example of skipExamples) {
    test(`${example.linkName} - maybe skipped`, { tag: "@SP-TC-218" }, async ({ page }, testInfo) => {
      if (example.skip) {
        test.skip(true, "Skipping test entirely for NOT RUN status");
      }
      //dosnt not return status

      testInfo.annotations.push({
        type: "_aio",
        description:
          `@aio-data-url\\${example.url}\\linkName\\${example.linkName}\\expectedHeading\\${example.expectedHeading}`,
      });

      await page.goto(example.url);
      await page.getByRole("link", { name: example.linkName }).click();
      await expect(page.getByRole("heading", { name: example.expectedHeading })).toBeVisible();
    });
  }
});

//
// 5. SOME STEPS NOT RUN (SKIP INSIDE TEST)
//
test.describe("STEP SKIPPED INSIDE TEST", () => {
  for (const example of stepSkipExamples) {
    test(`${example.linkName} - step skip`, { tag: "@SP-TC-219" }, async ({ page }, testInfo) => {
      testInfo.annotations.push({
        type: "_aio",
        description:
          `@aio-data-url\\${example.url}\\linkName\\${example.linkName}\\expectedHeading\\${example.expectedHeading}`,
      });

      await page.goto(example.url);

      if (example.skipStep) {
        test.skip(true, "Inner step intentionally not run");
      }
      //returns status but not run
      //document this


      await page.getByRole("link", { name: example.linkName }).click();
      await expect(page.getByRole("heading", { name: example.expectedHeading })).toBeVisible();
    });
  }
});