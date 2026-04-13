import { test, expect } from '@playwright/test';
import {debuglog} from "util";

test('has title', {tag: ['@NVTES-TC-2325','@NVTES-TC-2326','@P0']},async ({ page }) => {
  await page.goto('https://www.aiotests.com/');
  let a = Math.floor(Math.random() * 16) + 1;
  console.log(a);
  expect(a % 2).toBe(0);
  // Expect a title "to contain" a substring.

});

