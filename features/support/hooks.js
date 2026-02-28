const puppeteer = require("puppeteer");
const {
    Before,
    After,
    setDefaultTimeout,
    setWorldConstructor
} = require("@cucumber/cucumber");

setDefaultTimeout(60000);

let browser;
let page;

class CustomWorld {
    async openBrowser() {
        browser = await puppeteer.launch({headless: true, slowMo: 50});
        page = await browser.newPage();
        this.page = page;
    }

    async closeBrowser() {
        await browser.close();
    }
}

setWorldConstructor(CustomWorld);

Before(async function () {
    await this.openBrowser();
    await this.page.goto(
        "https://qamid.tmweb.ru/client/index.php",
        {waitUntil: "networkidle0"}
    );
});

After(async function () {
    await this.closeBrowser();
});
