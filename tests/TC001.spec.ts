//Actual automation test scripts
import { test } from "@playwright/test";
import { general } from "../lib/General";

test('@smokeTest-TC001',async ({ page }) => {
    //Test Steps
 let obj = new general(page);
 await obj.openApplication();
 await obj.login();
 await obj.logout();
 console.log ("Excecution completed");
});

