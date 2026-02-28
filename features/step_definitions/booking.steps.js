const {Given, When, Then} = require("@cucumber/cucumber");
const {
    clickElement,
    waitForSelector,
    getText
} = require("../../lib/commands");

Given("user is on the main page", async function () {
    await waitForSelector(this.page, ".page-nav");
});

When("user selects a day", async function () {
    await clickElement(this.page, ".page-nav__day:nth-child(2)");
});

When("user selects a movie session", async function () {
    await clickElement(this.page, ".movie-seances__time");
    await this.page.waitForNavigation({waitUntil: "networkidle0"});
});

When(
    "user selects VIP session for Ведьмак in Современный зал",
    async function () {

        await waitForSelector(this.page, ".page-nav__day");

        const days = await this.page.$$(".page-nav__day");

        let targetSeance = null;

        for (const day of days) {

            await day.click();

            // FIX вместо waitForTimeout
            await new Promise(resolve => setTimeout(resolve, 500));

            const movies = await this.page.$$(".movie");

            for (const movie of movies) {

                const title = await movie.$eval(
                    ".movie__title",
                    el => el.textContent
                );

                if (title.includes("Ведьмак")) {

                    const halls = await movie.$$(".movie-seances__hall");

                    for (const hall of halls) {

                        const hallTitle = await hall.$eval(
                            ".movie-seances__hall-title",
                            el => el.textContent
                        );

                        if (hallTitle.includes("Современный зал")) {

                            targetSeance = await hall.$(
                                ".movie-seances__time:not(.acceptin-button-disabled)"
                            );

                            if (targetSeance) break;

                        }

                    }

                }

                if (targetSeance) break;

            }

            if (targetSeance) break;

        }

        if (!targetSeance) {
            throw new Error("VIP seance not found");
        }

        await Promise.all([
            targetSeance.click(),
            this.page.waitForNavigation({waitUntil: "networkidle0"})
        ]);

    }
);

When("user selects a standard seat", async function () {
    await clickElement(
        this.page,
        ".buying-scheme__chair_standart:not(.buying-scheme__chair_taken)"
    );
});

When("user selects a VIP seat", async function () {
    await clickElement(
        this.page,
        ".buying-scheme__chair_vip:not(.buying-scheme__chair_taken)"
    );
});

When("user confirms booking", async function () {

    await clickElement(this.page, ".acceptin-button");

});

Then("user should see booking confirmation", async function () {
    const text = await getText(this.page, ".ticket__check-title");
    if (!text.includes("Вы выбрали билеты")) {
        throw new Error("Booking failed");
    }
});

Then("booking should not be completed", async function () {
    const url = this.page.url();
    if (!url.includes("hall")) {
        throw new Error("Booking should not complete");
    }
});
