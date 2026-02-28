const {
    clickElement,
    waitForSelector,
    getText
} = require("../lib/commands");

describe("Ticket booking tests", () => {

    beforeEach(async () => {
        await page.goto(
            "https://qamid.tmweb.ru/client/index.php",
            {waitUntil: "networkidle0"}
        );
    });

    test("Happy path: user can book STANDARD seat", async () => {

        await clickElement(page, ".page-nav__day:nth-child(2)");
        await clickElement(page, ".movie-seances__time");
        await waitForSelector(page, ".buying-scheme");

        await clickElement(
            page,
            ".buying-scheme__chair_standart:not(.buying-scheme__chair_taken)"
        );

        await Promise.all([
            clickElement(page, ".acceptin-button"),
            page.waitForNavigation({waitUntil: "networkidle0"})
        ]);

        const text = await getText(page, ".ticket__check-title");
        expect(text).toContain("Вы выбрали билеты");
    });

    test("Happy path: user can book VIP seat", async () => {

        // GIVEN
        await clickElement(page, ".page-nav__day:nth-child(2)");

        await waitForSelector(page, ".movie");

        const movies = await page.$$(".movie");

        let targetSeance = null;

        for (const movie of movies) {

            const titleElement = await movie.$(".movie__title");

            if (!titleElement) continue;

            const title = await page.evaluate(
                el => el.textContent,
                titleElement
            );

            if (title.includes("Ведьмак")) {

                const halls = await movie.$$(".movie-seances__hall");

                for (const hall of halls) {

                    const hallTitleElement = await hall.$(
                        ".movie-seances__hall-title"
                    );

                    if (!hallTitleElement) continue;

                    const hallTitle = await page.evaluate(
                        el => el.textContent,
                        hallTitleElement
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

        expect(targetSeance).not.toBeNull();


        // WHEN
        await Promise.all([
            targetSeance.click(),
            page.waitForNavigation({waitUntil: "networkidle0"})
        ]);


        await waitForSelector(
            page,
            ".buying-scheme__chair_vip:not(.buying-scheme__chair_taken)"
        );


        const vipSeat = await page.$(
            ".buying-scheme__chair_vip:not(.buying-scheme__chair_taken)"
        );

        await vipSeat.click();


        await Promise.all([
            clickElement(page, ".acceptin-button"),
            page.waitForNavigation({waitUntil: "networkidle0"})
        ]);


        // THEN
        const text = await getText(page, ".ticket__check-title");

        expect(text).toContain("Вы выбрали билеты");

    }, 60000);

    test("Sad path: user cannot book without selecting seat", async () => {

        await clickElement(page, ".page-nav__day:nth-child(2)");
        await clickElement(page, ".movie-seances__time");
        await waitForSelector(page, ".buying-scheme");

        await clickElement(page, ".acceptin-button");

        const url = page.url();
        expect(url).toContain("hall");
    });

});
