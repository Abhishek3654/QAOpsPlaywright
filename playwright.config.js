// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  timeout: 40*1000, //global Timeout for all steps but bydefault playwright gives this 30 sec
  //If you want to override this 30 sec timeout use this
  expect:{
timeout: 4*1000,  //Timeout for Assertions
  },

  reporter: 'html',


  use: {
    browserName:'chromium',
    headless : false,
    screenshot: 'on', //on/ off , "retain-on-failure"-->only trace fail TC
    trace:'on',
    

   
  },

});
module.exports =config
