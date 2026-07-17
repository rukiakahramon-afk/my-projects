// THE BIG PICTURE

// Before looking at code, understand the entire flow.

// When the page opens:

// 1. JavaScript finds HTML elements
// 2. JavaScript loads Cairo weather
// 3. API sends weather data
// 4. JavaScript updates page

// When user searches:

// 1. User types London
// 2. User clicks 
// 3. JavaScript catches the event
// 4. JavaScript sends request
// 5. API responds
// 6. JavaScript updates page

// That's the whole app.

// Everything else is details.









// PART 1
// WHAT IS document?

// You wrote:

// document.querySelector(".temp")

// But what is document?

// When browser loads HTML:

// <body>
//     <div class="temp"></div>
// </body>

// the browser creates an object called:

// document

// Think:

// HTML
//  ↓
// Browser
//  ↓
// Document Object

// JavaScript cannot directly touch HTML.

// It talks to:

// document

// which represents the page.









// PART 2  🫥🫥🫥
// WHAT IS querySelector()?

// Imagine HTML:

// <div class="temp"></div>
// <div class="city"></div>
// <div class="condition"></div>

// JavaScript says:

// document.querySelector(".city")

// Browser searches:

// temp
// city ← FOUND
// condition

// and returns:

// <div class="city"></div>

// Now JavaScript has access to that element.









// PART 3  🫥🫥🫥
// WHY STORE IT IN A VARIABLE?

// Instead of:

// document.querySelector(".temp")

// every time...

// we save it:

// const temperatureField =
//     document.querySelector(".temp")

// Now:

// temperatureField

// points to:

// <div class="temp"></div>

// Think of variables as labels.

// temperatureField
//        ↓
// <div class="temp"></div>


const temperatureField = document.querySelector(".temp");
const locationField = document.querySelector(".time_location p");
const deteanTimeField = document.querySelector(".time_location span");
const conditionField = document.querySelector(".condition p");
const searchField = document.querySelector(".search_area");
const form = document.querySelector("form");









// PART 4  🫥🫥🫥
// WHAT IS AN EVENT ?

//     This line:

// form.addEventListener("submit", searchForLocation)

// is incredibly important.

// Humans interact.

// JavaScript reacts.

//     User:

// Clicks button

// Browser:

// SUBMIT EVENT

// JavaScript:

// I heard that.
// Running searchForLocation()

// Without events websites would be dead.

// No clicks.

// No typing.

// No scrolling.

// Nothing.

form.addEventListener("submit", searchForLocation);

let target = "Cairo";

// 1. What is a URL?

// You see this:

// let url = "https://api.weatherapi.com/v1/current.json?q=London"

// A URL is simply an address.

// Just like your house has an address:

// 221 Baker Street

// a website also has an address:

// https://google.com

// or

// https://api.weatherapi.com/v1/current.json?q=London

// Think:

// House → Address
// Website → URL

// Without an address, the browser doesn't know where to go.


// What does this URL mean?

// Example:

// https://api.weatherapi.com/v1/current.json?q=London

// Let's break it apart.

// https://

// Means:

// Use secure internet communication.

// You don't need to worry about this yet.

// api.weatherapi.com

// This is the website.

// Like:

// google.com
// youtube.com
// weatherapi.com
// /v1/current.json

// This tells the website:

// I want current weather data.

// ?q=London

// This means:

// Give me weather for London.

// So the whole URL means:

// Hello Weather API,
// please send me current weather for London.

const fetchResult = async (targetLocation) => {
    let url = `https://api.weatherapi.com/v1/current.json?key=ea5aae3c45454169bd963302261506&q=${targetLocation}&aqi=no`;

    const res = await fetch(url);
    const data = await res.json();

    console.log(data);

    let locationName = data.location.name;
    let time = data.location.localtime;
    let temp = data.current.temp_c;
    let condition = data.current.condition.text;

    updateDetails(temp, locationName, time, condition);
};

function updateDetails(temp, location, time, condition) {
    let splitDate = time.split(" ")[0];
    let splitTime = time.split(" ")[1];

    let currentDay = getDayName(new Date(splitDate).getDay());

    temperatureField.innerText = `${temp}°C`;
    locationField.innerText = location;
    deteanTimeField.innerText = `${splitDate} ${currentDay} ${splitTime}`;
    conditionField.innerText = condition;

}

function searchForLocation(e) {
    e.preventDefault();

    target = searchField.value;

    fetchResult(target);
}

fetchResult(target);

function getDayName(number) {
    switch (number) {
        case 0:
            return "Sunday";
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
        default:
            return "";
    }
}