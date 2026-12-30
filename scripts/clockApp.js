const hoursElement = document.getElementById("hours")
const minsElement = document.getElementById("mins")
const secondsElement = document.getElementById("seconds")
const dateElement = document.getElementById("date")

function updateDateAndTime() {
    const dateNow = new Date();
    hoursElement.textContent = dateNow.getHours()
    minsElement.textContent = dateNow.getMinutes()
    secondsElement.textContent = dateNow.getSeconds()

    dateElement.textContent = dateNow.toLocaleDateString()
}

document.addEventListener("DOMContentLoaded", () => {
    setInterval(updateDateAndTime, 1000)
})