import { test, expect } from "@playwright/test";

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



//
// 3. SOME PASS / SOME FAIL
//
test.describe("MIXED PASS / FAIL", () => {
  for (const example of mixedExamples) {
    test(`${example.linkName} - MIXED`, { tag: "@NVTES-TC-4475" }, async ({ page }, testInfo) => {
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
// 4. SOME TESTS NOT RUN (SKIPPED ENTIRELY)
//
// test.describe("SKIPPED TESTS (NOT RUN)", () => {
//   for (const example of skipExamples) {
//     test(`${example.linkName} - maybe skipped`, { tag: "@SP-TC-218" }, async ({ page }, testInfo) => {
//       if (example.skip) {
//         test.skip(true, "Skipping test entirely for NOT RUN status");
//       }
//       //dosnt not return status

//       testInfo.annotations.push({
//         type: "_aio",
//         description:
//           `@aio-data-url\\${example.url}\\linkName\\${example.linkName}\\expectedHeading\\${example.expectedHeading}`,
//       });

//       await page.goto(example.url);
//       await page.getByRole("link", { name: example.linkName }).click();
//       await expect(page.getByRole("heading", { name: example.expectedHeading })).toBeVisible();
//     });
//   }
// });

// //
// // 5. SOME STEPS NOT RUN (SKIP INSIDE TEST)
// //
// test.describe("STEP SKIPPED INSIDE TEST", () => {
//   for (const example of stepSkipExamples) {
//     test(`${example.linkName} - step skip`, { tag: "@SP-TC-219" }, async ({ page }, testInfo) => {
//       testInfo.annotations.push({
//         type: "_aio",
//         description:
//           `@aio-data-url\\${example.url}\\linkName\\${example.linkName}\\expectedHeading\\${example.expectedHeading}`,
//       });

//       await page.goto(example.url);

//       if (example.skipStep) {
//         test.skip(true, "Inner step intentionally not run");
//       }
//       //returns status but not run
//       //document this


//       await page.getByRole("link", { name: example.linkName }).click();
//       await expect(page.getByRole("heading", { name: example.expectedHeading })).toBeVisible();
//     });
//   }
// });