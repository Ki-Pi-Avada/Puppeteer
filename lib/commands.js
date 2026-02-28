async function clickElement(page, selector) {
    await page.waitForSelector(selector);
    const element = await page.$(selector);
    if (!element) throw new Error(`Cannot find selector: ${selector}`);
    await element.click();
}

async function waitForSelector(page, selector) {
    await page.waitForSelector(selector, {visible: true});
}

async function getText(page, selector) {
    await page.waitForSelector(selector);
    return page.$eval(selector, el => el.textContent);
}

module.exports = {clickElement, waitForSelector, getText};
