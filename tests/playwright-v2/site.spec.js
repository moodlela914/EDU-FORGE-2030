const { test, expect } = require('@playwright/test');
test('resource search filters actual items and resets', async ({page}) => {
  await page.goto('/EDU-FORGE-2030/');
  await page.getByLabel('搜尋教育資源').fill('逆向課程設計');
  await expect(page.locator('#results')).toContainText('逆向課程設計');
  await page.getByLabel('搜尋教育資源').fill('不存在的資源xyz');
  await expect(page.locator('#results')).toContainText('找不到符合的資源');
  await page.getByRole('button',{name:'清除篩選'}).click();
  await expect(page.getByLabel('搜尋教育資源')).toHaveValue('');
});
test('mission control shows 19 abilities and 6 workflows', async ({page}) => {
 await page.goto('/EDU-FORGE-2030/mission-control/');
 await expect(page.locator('header .stats')).toContainText('19');
 await expect(page.locator('header .stats')).toContainText('6');
 await expect(page.locator('#agents input')).toHaveCount(19);
 await expect(page.locator('#workflow option:not([value=custom])')).toHaveCount(6);
});
test('resource cards open accessible details with real links',async({page})=>{await page.goto('/EDU-FORGE-2030/');await page.getByRole('button',{name:'了解智慧之鑰 PRO'}).click();const d=page.getByRole('dialog');await expect(d).toBeVisible();await expect(d).toContainText('提示詞');await expect(d.getByRole('link',{name:'開啟資源'})).toHaveAttribute('href','wisdom-key-pro/');await expect(d.getByRole('link',{name:'開啟資源'})).toBeVisible();await page.keyboard.press('Escape');await expect(d).not.toBeVisible()});
test('搜尋位於卡片上方，八張卡片以四欄呈現',async({page})=>{await page.setViewportSize({width:1440,height:900});await page.goto('/EDU-FORGE-2030/');await expect(page.locator('#downloads')).toHaveCount(0);await expect(page.locator('#cards .card')).toHaveCount(8);await expect(page.locator('#cards')).not.toContainText('生日紀念館');await expect(page.locator('#cards')).toContainText('七大核心教育技能');expect(await page.locator('#search').evaluate(e=>e.offsetTop)).toBeLessThan(await page.locator('#explore').evaluate(e=>e.offsetTop));expect(await page.locator('#cards').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length)).toBe(4)});
test('skill details open in a dialog with source and command',async({page})=>{await page.goto('/EDU-FORGE-2030/agent-toolbox/');await page.getByRole('button',{name:'了解課程架構師'}).click();const d=page.getByRole('dialog');await expect(d).toBeVisible();await expect(d).toContainText('輸入');await expect(d).toContainText('交付');await expect(d.locator('a[href$="SKILL.md"]').first()).toBeVisible();await expect(d.locator('a[download]')).toBeVisible();await d.getByRole('button',{name:'關閉技能說明'}).click();await expect(d).not.toBeVisible()});
test('individual search results explain resource in a dialog',async({page})=>{await page.goto('/EDU-FORGE-2030/');await page.getByLabel('搜尋教育資源').fill('逆向課程設計');await page.getByRole('button',{name:'查看逆向課程設計說明'}).first().click();let d=page.getByRole('dialog');await expect(d).toContainText('從學習成果反推教學活動');await expect(d).toContainText('P01');await expect(d.getByRole('link',{name:'開啟資源'})).toHaveAttribute('href','wisdom-key-pro/')});
test('each resource guide opens usable details',async({page})=>{await page.goto('/EDU-FORGE-2030/');for(let i=0;i<8;i++){await page.locator('#cards .card-button').nth(i).click();let d=page.getByRole('dialog');await expect(d).toBeVisible();await expect(d.getByRole('link',{name:'開啟資源'})).toBeVisible();await expect(d).toContainText('適合什麼時候使用');await page.locator('#close-dialog').click()}});
