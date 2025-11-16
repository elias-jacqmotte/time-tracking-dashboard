// Get cards container
const cardsContainer = document.querySelector('.cards');
// Get buttons
const buttonsTimeline = document.querySelectorAll('.button-elem button')

// Import function from db.js module
import { populatePage, updateEntries } from "./db.js";

populatePage(cardsContainer);

buttonsTimeline.forEach((actButton) => {
    actButton.addEventListener('click', (event) => {
        updateEntries(event.currentTarget.dataset.method.toLowerCase());

        // Remove the active class from all the buttons:
        buttonsTimeline.forEach( button => button.classList.remove('active'));
        // Add the active class to the clicked element:
        event.currentTarget.classList.add('active');
    })
})