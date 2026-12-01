const {test,expect}=require('@playwright/test');
for(const path of ['wisdom-key-pro','future-classroom-passport','agent-toolbox','teacher-super-toolbox','workshop-armory','time-capsule-2027','mission-control','birthday','core-skills']){
 test(`${path} 有一致品牌與中文操作引導`,async({page})=>{await page.goto('/EDU-FORGE-2030/'+path+'/');await expect(page.locator('.studio-brand')).toContainText('EDU FORGE STUDIO');await expect(page.locator('.studio-guide')).toContainText('如何使用');await expect(page.locator('.studio-guide')).toContainText('第一步');await expect(page.locator('.studio-guide')).toContainText('第二步');});
}
test('舊核心技能頁同樣以燈箱呈現完整內容',async({page})=>{await page.goto('/EDU-FORGE-2030/core-skills/');await page.getByRole('button',{name:'了解課程架構師'}).click();const d=page.getByRole('dialog');await expect(d).toBeVisible();await expect(d).toContainText('輸入');await d.getByRole('button',{name:'關閉技能說明'}).click();await expect(d).not.toBeVisible()});
