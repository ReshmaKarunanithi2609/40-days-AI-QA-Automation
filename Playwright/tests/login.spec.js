import {test,expect} from '@playwright/test';
test('login sweet  shop',async({page})=>{
    await page.goto("https://sweetshop.netlify.app/login");
    await page.getByLabel("Email address").fill("oneorder@sweetshop.local");
  await page.getByLabel("Password").fill("qwerty");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByRole("link", { name: "Logout" })).toBeVisible();
});

