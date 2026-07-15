/* =========================================================
   Ember & Oak — script.js
   Built by Mazen Al-Ashbi
   Tutorial 9 requirements:
   - function that tracks the current day + time, called on
     load and re-run at a set interval
   - alert on form submit
   - a Math method (Math.floor)
   - setInterval (run at a specified interval) AND setTimeout
     (delay one command)
   - number <-> text conversion
   - a countdown function
   ========================================================= */

// ---- Function that keeps track of the current day and time ----
// Called once immediately, then re-run every second with setInterval,
// which covers the "run a command at a specified interval" requirement.
function showCurrentDayAndTime() {
  var now = new Date();
  var dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var dayName = dayNames[now.getDay()];

  var hours = now.getHours();
  var minutes = now.getMinutes();
  var seconds = now.getSeconds();

  // Number -> text conversion, padding single digits with a leading zero
  var hh = String(hours).padStart(2, "0");
  var mm = String(minutes).padStart(2, "0");
  var ss = String(seconds).padStart(2, "0");

  var clockEl = document.getElementById("live-clock");
  if (clockEl) {
    clockEl.textContent = dayName + ", " + hh + ":" + mm + ":" + ss;
  }
}

showCurrentDayAndTime();
setInterval(showCurrentDayAndTime, 1000);

// ---- Delay one command: welcome the visitor a couple seconds after load ----
setTimeout(function () {
  var clockEl = document.getElementById("live-clock");
  if (clockEl) {
    clockEl.title = "Mazen's tip: weekday tables are easiest to book!";
  }
}, 2500);

// ---- Countdown function ----
// Counts down to whatever date/time the guest picks in the form,
// updating live once a second alongside the clock above.
var dateInput = document.getElementById("date");
var timeInput = document.getElementById("time");
var countdownEl = document.getElementById("countdown");
var countdownTimer = null;

function countdownToReservation() {
  if (!dateInput.value || !timeInput.value) {
    countdownEl.textContent = "";
    return;
  }

  var target = new Date(dateInput.value + "T" + timeInput.value + ":00");
  var now = new Date();
  var diffMs = target - now;

  if (diffMs <= 0) {
    countdownEl.textContent = "That time has already passed — please choose a future date and time.";
    return;
  }

  var msPerSecond = 1000;
  var msPerMinute = msPerSecond * 60;
  var msPerHour = msPerMinute * 60;
  var msPerDay = msPerHour * 24;

  // Math.floor used to break the countdown into whole days/hours/minutes/seconds
  var days = Math.floor(diffMs / msPerDay);
  var hours = Math.floor((diffMs % msPerDay) / msPerHour);
  var minutes = Math.floor((diffMs % msPerHour) / msPerMinute);
  var seconds = Math.floor((diffMs % msPerMinute) / msPerSecond);

  // Converting each number into a string for display
  countdownEl.textContent =
    "Countdown to your table: " + String(days) + "d " +
    String(hours) + "h " + String(minutes) + "m " + String(seconds) + "s";
}

function startCountdown() {
  if (countdownTimer) {
    clearInterval(countdownTimer);
  }
  countdownToReservation();
  countdownTimer = setInterval(countdownToReservation, 1000);
}

if (dateInput && timeInput) {
  dateInput.addEventListener("change", startCountdown);
  timeInput.addEventListener("change", startCountdown);
}

// ---- Form submission alert ----
var form = document.getElementById("reservation-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("name").value;
    var guestsText = document.getElementById("guests").value; // this comes in as text from the input
    var guestsNumber = Number(guestsText); // text -> number conversion

    alert(
      "Thanks, " + name + "! Ember & Oak has received your request for a party of " +
      guestsNumber + ". We'll confirm your table shortly. — Mazen"
    );
  });
}
