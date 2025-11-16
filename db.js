import db from "./data.json" with {type: "json"};


export function populatePage(startElem) {
    /* For each object inside of the JSON file do */
    db.forEach((object) => {
        let objectTitle = object.title.toLowerCase();
        /* The object "self care" does not have a hyphen */
        /* This cannot be accepted as a classname, therefore forcibly including a hyphen */
        if (objectTitle.includes(" ") == true) {
            objectTitle = objectTitle.split(" ").join("-");
        }
        /* Generate the code depending on the returned input */
        /* Replace */
        const fullContainer = document.createElement("div");
        fullContainer.classList.add("full-container");
        const backgroundContainer = document.createElement("div");
        backgroundContainer.classList.add("before", objectTitle);

        const cardContainer = document.createElement("article");
        // Add classes to this container:
        cardContainer.classList.add('card', objectTitle);
        const cardTitle = document.createElement("h2");
        cardTitle.textContent = object.title;
        const menu = document.createElement('button');
        const img = document.createElement('img');
        img.src = './images/icon-ellipsis.svg';
        const divNo1 = document.createElement('div');

        const totalHours = document.createElement('p');
        totalHours.classList.add('total-hours');
        totalHours.textContent = `${object.timeframes.weekly.current}hrs`;
        const prevHours = document.createElement('p');
        const prevTimestamp = document.createElement('span');
        prevTimestamp.classList.add('prev-timestamp');
        const prevTime = document.createElement('span');
        prevTime.classList.add('prev-time');
        const divNo2 = document.createElement('div');

        prevTimestamp.textContent = "Last Week"
        prevTime.textContent = ` - ${object.timeframes.weekly.previous}hrs`;

        // Add containers to page
        startElem.appendChild(fullContainer);
        fullContainer.appendChild(backgroundContainer);
        fullContainer.appendChild(cardContainer);
        cardContainer.appendChild(divNo1);
        divNo1.appendChild(cardTitle);
        divNo1.appendChild(menu);
        menu.appendChild(img);
        cardContainer.appendChild(divNo2);
        divNo2.appendChild(totalHours);
        prevHours.appendChild(prevTimestamp);
        prevHours.appendChild(prevTime);
        divNo2.appendChild(prevHours);
    })
}

export function updateEntries(selTimeline) {
    // Update the entries on the page depending on which button has been pressed.
    let lastTimelineText;
    let dbNew = [];
    switch ( selTimeline ) {
        case "daily":
            lastTimelineText = "Last day";
            db.forEach( key => {
                dbNew.push(key.timeframes.daily);
            })
            break;
        case "weekly":
            lastTimelineText = "Last week";
            db.forEach( key => {
                dbNew.push(key.timeframes.weekly);
            })
            break;
        case "monthly":
        default:
            lastTimelineText = "Last Month";
            db.forEach( key => {
                dbNew.push(key.timeframes.monthly);
            })
            break;
    }
    // Get all the containers
    const cards = document.querySelectorAll('.card');

    cards.forEach( (actCard, key) => {
        const totalHours = actCard.querySelector('.total-hours');
        const prevTimeStamp = actCard.querySelector('.prev-timestamp');
        const prevTime = actCard.querySelector('.prev-time');

        // Edge case for singular - Current time
        if ( dbNew[key].current == 1 ) {
            totalHours.textContent = `${dbNew[key].current}hr`
        } else {
            totalHours.textContent = `${dbNew[key].current}hrs`;
        }
        prevTimeStamp.textContent = lastTimelineText;

        // Edge case for singular - Previous time 
        if ( dbNew[key].previous == 1) {
            prevTime.textContent = ` - ${dbNew[key].previous}hr`;
        } else {
            prevTime.textContent = ` - ${dbNew[key].previous}hrs`;
        }
    })
}