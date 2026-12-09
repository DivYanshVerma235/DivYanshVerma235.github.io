
// =================================
// JUEGOS - INTERACTIVE FEATURES
// =================================


// 1. FIND THE HTML ELEMENTS

const cards = document.querySelectorAll(".game-card");

const filterButtons = document.querySelectorAll(".filter-btn");

const searchInput = document.querySelector("#game-search");

const archiveTitle = document.querySelector("#archive-title");

const noGamesMessage = document.querySelector("#no-games");

const randomButton = document.querySelector("#random-game");


// 2. REMEMBER THE CURRENT FILTER

let currentFilter = "all";


// 3. FILTER THE GAME COLLECTION

function filterGames() {

    const searchText = searchInput.value.toLowerCase();

    let visibleCount = 0;

    cards.forEach(function(card) {

        const status = card.dataset.status;

        const category = card.dataset.category;

        const favourite = card.dataset.favourite;

        const gameText = card.textContent.toLowerCase();

        // Check whether the card matches the selected filter

        let matchesFilter = false;

        if (currentFilter === "all") {
            matchesFilter = true;
        }

        else if (currentFilter === "pokemon") {
            matchesFilter = category === "pokemon";
        }

        else if (currentFilter === "favourite") {
            matchesFilter = favourite === "true";
        }

        else {
            matchesFilter = status === currentFilter;
        }


        // Check whether the card matches the search

        const matchesSearch = gameText.includes(searchText);


        // Show or hide the card

        if (matchesFilter && matchesSearch) {

            card.style.display = "";

            visibleCount++;

        }

        else {

            card.style.display = "none";

        }

    });


    // Show a message if no games match

    noGamesMessage.hidden = visibleCount !== 0;

}


// 4. MAKE SIDEBAR BUTTONS WORK

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        // Remove active styling from all buttons

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Highlight the clicked button

        button.classList.add("active");

        // Change the archive heading

        archiveTitle.textContent = button.textContent.trim();

        // Update the collection

        filterGames();

    });

});


// 5. MAKE SEARCH WORK

searchInput.addEventListener("input", filterGames);


// 6. OPEN GAME INFORMATION POPUP

const dialog = document.querySelector("#game-dialog");

const dialogImage = document.querySelector("#dialog-image");

const dialogTitle = document.querySelector("#dialog-title");

const dialogStatus = document.querySelector("#dialog-status");

const dialogDetails = document.querySelector("#dialog-details");


cards.forEach(function(card) {

    const openButton = card.querySelector(".game-open");

    openButton.addEventListener("click", function() {

        const image = card.querySelector("img");

        const title = card.querySelector("h3");

        const status = card.querySelector(".game-status");

        const description = card.querySelectorAll("p");


        dialogImage.src = image.src;

        dialogImage.alt = image.alt;

        dialogTitle.textContent = title.textContent;

        dialogStatus.textContent = status.textContent;

        dialogDetails.textContent = Array.from(description)
            .map(function(paragraph) {
                return paragraph.textContent;
            })
            .join(" | ");


        dialog.showModal();

    });

});


// 7. CLOSE THE POPUP

const closeButton = document.querySelector("#close-dialog");

closeButton.addEventListener("click", function() {

    dialog.close();

});


// 8. RANDOM ADVENTURE BUTTON

randomButton.addEventListener("click", function() {

    // Find only cards that are currently visible

    const visibleCards = Array.from(cards).filter(function(card) {

        return card.style.display !== "none";

    });


    if (visibleCards.length === 0) {

        alert("No adventures available in this collection!");

        return;

    }


    // Pick a random card

    const randomIndex = Math.floor(
        Math.random() * visibleCards.length
    );

    const chosenCard = visibleCards[randomIndex];


    // Scroll to the selected game

    chosenCard.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });


    // Briefly highlight it

    chosenCard.style.outline = "4px solid #C39A65";

    setTimeout(function() {

        chosenCard.style.outline = "";

    }, 2000);

});
