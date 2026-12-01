
// import { interests } from "../data/interest.mjs";

 
const discoverGrid = document.querySelector("#discover-grid");
const visitMessage = document.querySelector("#visit-message");

// Create the eight attraction cards
async function getInterests() {

    try {

        const data = await import("../data/interest.mjs");

        const interests = data.interests;

        displayInterests(interests);

    } catch (error) {

        console.error("Error loading attractions:", error);

    }
}

const displayInterests=(interests)=>{
    interests.forEach((interest) => {
        console.log(interest)
        const card= document.createElement("section");
        card.classList.add("discovery-card");
        card.innerHTML = `
            <h2>${interest.name}</h2>

            <figure>
                <img src="${interest.image}"
                     alt="${interest.name}"
                     loading="lazy"
                     width="300"
                     height="200">
            </figure>

            <address>${interest.address}</address>

            <p>${interest.description}</p>

            <button type="button">Learn More</button>
        `;

        discoverGrid.appendChild(card);
    });
}


function displayVisitMessage() {

    const visitMessage = document.querySelector("#visit-message");

    const currentVisit = Date.now();

    const lastVisit = localStorage.getItem("lastVisit");

    if (lastVisit === null) {

        visitMessage.textContent =
            "Welcome! Let us know if you have any questions.";

    } else {

        const difference = currentVisit - Number(lastVisit);

        const millisecondsPerDay = 1000 * 60 * 60 * 24;

        const days = Math.floor(difference / millisecondsPerDay);

        if (difference < millisecondsPerDay) {

            visitMessage.textContent =
                "Back so soon! Awesome!";

        } else {

            const dayText = days === 1 ? "day" : "days";

            visitMessage.textContent =
                `You last visited ${days} ${dayText} ago.`;
        }
    }

    localStorage.setItem("lastVisit", currentVisit);

}

//  to start one function before another
async function start() {

    await getInterests();

    displayVisitMessage();

}

start()