/* =====================================================
   TARIFF LAB
   Main JavaScript
   ===================================================== */


/* -----------------------------------------------------
   HOMEPAGE → SIMULATION
   ----------------------------------------------------- */

const startButton = document.getElementById("startButton");

if (startButton) {
    startButton.addEventListener("click", function () {
        window.location.href = "simulation.html";
    });
}


/* -----------------------------------------------------
   TARIFF SIMULATION
   ----------------------------------------------------- */

document.addEventListener("DOMContentLoaded", function () {

    const slider = document.getElementById("tariffSlider");

    if (!slider) {
        return;
    }


    /* -----------------------------
       ELEMENTS
       ----------------------------- */

    const tariffValue = document.getElementById("tariffValue");
    const priceDisplay = document.getElementById("price");
    const productionDisplay = document.getElementById("production");
    const importsDisplay = document.getElementById("imports");
    const revenueDisplay = document.getElementById("revenue");
    const policyMessage = document.getElementById("policyMessage");

    const boardTariff = document.getElementById("boardTariff");

    const priceBar = document.getElementById("priceBar");
    const productionBar = document.getElementById("productionBar");
    const importsBar = document.getElementById("importsBar");

    const priceBarValue = document.getElementById("priceBarValue");
    const productionBarValue = document.getElementById("productionBarValue");
    const importsBarValue = document.getElementById("importsBarValue");

    const resetButton = document.getElementById("resetSimulation");


    /* -----------------------------
       MODEL ASSUMPTIONS
       ----------------------------- */

    const worldPrice = 100;
    const baseProduction = 400;
    const baseDemand = 1000;


    /* -----------------------------
       NUMBER FORMAT
       ----------------------------- */

    function formatNumber(number) {
        return Math.round(number).toLocaleString();
    }


    /* -----------------------------
       UPDATE EVERYTHING
       ----------------------------- */

    function updateSimulation() {

        const tariffPercent = Number(slider.value);
        const tariff = tariffPercent / 100;


        /*
         * Domestic price
         */

        const domesticPrice =
            worldPrice * (1 + tariff);


        /*
         * Domestic production
         */

        const production =
            baseProduction + (tariff * 400);


        /*
         * Domestic demand
         */

        const demand =
            baseDemand - (tariff * 300);


        /*
         * Imports
         */

        const imports =
            Math.max(demand - production, 0);


        /*
         * Government revenue
         */

        const revenue =
            tariff * worldPrice * imports;


        /* -----------------------------
           MAIN NUMBERS
           ----------------------------- */

        if (tariffValue) {
            tariffValue.textContent = tariffPercent;
        }

        if (priceDisplay) {
            priceDisplay.textContent =
                "$" + domesticPrice.toFixed(0);
        }

        if (productionDisplay) {
            productionDisplay.textContent =
                formatNumber(production) + " units";
        }

        if (importsDisplay) {
            importsDisplay.textContent =
                formatNumber(imports) + " units";
        }

        if (revenueDisplay) {
            revenueDisplay.textContent =
                "$" + formatNumber(revenue);
        }


        /* -----------------------------
           MARKET BOARD
           ----------------------------- */

        if (boardTariff) {
            boardTariff.textContent =
                tariffPercent + "%";
        }


        /*
         * Bar widths
         */

        const priceWidth =
            Math.min((domesticPrice / 150) * 100, 100);

        const productionWidth =
            Math.min((production / 600) * 100, 100);

        const importsWidth =
            Math.min((imports / 600) * 100, 100);


        if (priceBar) {
            priceBar.style.width =
                priceWidth + "%";
        }

        if (productionBar) {
            productionBar.style.width =
                productionWidth + "%";
        }

        if (importsBar) {
            importsBar.style.width =
                importsWidth + "%";
        }


        if (priceBarValue) {
            priceBarValue.textContent =
                "$" + domesticPrice.toFixed(0);
        }

        if (productionBarValue) {
            productionBarValue.textContent =
                formatNumber(production);
        }

        if (importsBarValue) {
            importsBarValue.textContent =
                formatNumber(imports);
        }


        /* -----------------------------
           POLICY MESSAGE
           ----------------------------- */

        if (policyMessage) {

            if (tariffPercent === 0) {

                policyMessage.textContent =
                    "No tariff. Domestic consumers can buy at the world price.";

            } else if (tariffPercent <= 10) {

                policyMessage.textContent =
                    "A relatively small tariff raises the domestic price while providing some protection to domestic producers.";

            } else if (tariffPercent <= 25) {

                policyMessage.textContent =
                    "The higher tariff increases domestic production but reduces imports and raises the price paid by consumers.";

            } else if (tariffPercent <= 40) {

                policyMessage.textContent =
                    "A substantial tariff gives domestic producers more protection, while consumers face higher prices and imports fall further.";

            } else {

                policyMessage.textContent =
                    "At this level, the tariff strongly restricts imports. Domestic production rises, but the price increase is substantial.";

            }
        }


        /* -----------------------------
           SLIDER FILL
           ----------------------------- */

        const progress =
            (tariffPercent / 50) * 100;

        slider.style.background =
            "linear-gradient(to right, " +
            "var(--lime) 0%, " +
            "var(--lime) " + progress + "%, " +
            "var(--cream) " + progress + "%, " +
            "var(--cream) 100%)";
    }


    /* -----------------------------
       SLIDER EVENT
       ----------------------------- */

    slider.addEventListener("input", updateSimulation);

    slider.addEventListener("change", updateSimulation);


    /* -----------------------------
       RESET
       ----------------------------- */

    if (resetButton) {

        resetButton.addEventListener("click", function () {

            slider.value = 0;

            updateSimulation();

        });
    }


    /* -----------------------------
       INITIALIZE
       ----------------------------- */

    updateSimulation();

});