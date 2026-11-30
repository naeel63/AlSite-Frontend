navigateButtons.forEach(element => {

    const sectionName =
        element.id.slice(9).toLowerCase() + "Content";

    const section =
        document.querySelector(`#${sectionName}`);

    element.addEventListener(
        "click",
        async () => {

            const allNavButtons =
                document.querySelectorAll(".nav-button");

            const allSectionContents =
                document.querySelectorAll(".content-section");

            allNavButtons.forEach(el => {
                el.classList.remove("active");
            });

            allSectionContents.forEach(el => {
                el.classList.add("none");
            });

            element.classList.add("active");
            section.classList.remove("none");

            if (sectionName === "catalogContent") {

                await renderGroupMenu();
            }
        }
    );
});

const homeCatalogButton = document.querySelector('#homeCatalogButton');

homeCatalogButton.addEventListener('click', () => {
    document.querySelector('#navButtonCatalog').click();
});

const homeContactsButton = document.querySelector('#homeContactsButton');

homeContactsButton.addEventListener('click', () => {
    document.querySelector('#navButtonContacts').click();
});