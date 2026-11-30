let currentCatalogSearch = "";

async function performCatalogSearch(query) {
    query = query.trim();

    currentCatalogSearch = query;

    const searchInput =
        document.querySelector("#CatalogFinder");

    const searchInfo =
        document.querySelector("#CatalogSearchInfo");

    if (searchInput && searchInput.value !== query) {
        searchInput.value = query;
    }

    if (!query) {
        searchInfo.textContent = "";

        renderGroupProducts(-1, 1);

        return;
    }

    searchInfo.textContent =
        `Результаты поиска для: "${query}"`;

    renderGroupProducts(
        -1,
        1,
        query
    );
}

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const input =
            document.querySelector("#CatalogFinder");

        const button =
            document.querySelector("#CatalogFinderButton");

        if (!input || !button)
            return;

        button.addEventListener(
            "click",
            () => {
                performCatalogSearch(
                    input.value
                );
            }
        );

        input.addEventListener(
            "keydown",
            event => {
                if (event.key === "Enter") {
                    performCatalogSearch(
                        input.value
                    );
                }
            }
        );
    }
);

function openCatalogWithSearch(query) {
    query = query.trim();

    if (!query) {
        return;
    }

    const catalogButton =
        document.querySelector("#navButtonCatalog");

    catalogButton.click();

    setTimeout(() => {
        const catalogInput =
            document.querySelector("#CatalogFinder");

        if (catalogInput) {
            catalogInput.value = query;
        }

        performCatalogSearch(query);

    }, 0);
}


document.addEventListener(
    "DOMContentLoaded",
    () => {

        const input =
            document.querySelector("#HomeFinder");

        const button =
            document.querySelector("#HomeFinderButton");

        if (!input || !button)
            return;

        button.addEventListener(
            "click",
            () => {
                openCatalogWithSearch(
                    input.value
                );
            }
        );

        input.addEventListener(
            "keydown",
            event => {

                if (event.key === "Enter") {
                    openCatalogWithSearch(
                        input.value
                    );
                }

            }
        );

    }
);