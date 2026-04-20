// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { worker } from 'node:cluster';
import { trace } from 'node:console';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  retries :1,//retry once when test fail at first
  worker:3,//parallel execution
  timeout: 40*1000, //global Timeout for all steps but bydefault playwright gives this 30 sec
  //If you want to override this 30 sec timeout use this
  expect:{
timeout: 4*1000,  //Timeout for Assertions
  },

  reporter: 'html',
  projects :[

  {
  name : "Chrome",
    use: {
    browserName:'chromium',
    headless : false,
    screenshot: 'on', //on/ off , "only-on-failure"-->only trace fail TC
    trace:'on',
    //viewport : {width:720, height:720}---diamention
    //...devices['iPhone 11 Pro Max']----device diamentation
    //ignoreHttpsErrors :true  ---ssl certificate
    //permissions:["geolocation"]---allow to location on popup
    //video:'on-first-entry' or 'retain-on-failure'
  }
  },

  {
  name : "firefox",
    use: {
    browserName:'firefox',
    headless : false,
    screenshot: 'on', //on/ off , "retain-on-failure"-->only trace fail TC
    trace:'on',
  }
  }


  ]

  

});
module.exports =config
