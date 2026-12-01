const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({testDir:'./tests/playwright-v2',use:{baseURL:'http://127.0.0.1:8766',headless:true},webServer:{command:'python scripts/serve-v2.py',url:'http://127.0.0.1:8766/EDU-FORGE-2030/',reuseExistingServer:false,timeout:15000}});
