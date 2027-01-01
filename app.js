const date = document.querySelector(".date");
const activeReminders = document.querySelectorAll(".active-container");
const openReminders = document.querySelector(".open-reminders-count");
const allRemindersHeader = document.querySelector(".active-count");
const addRemindersButton = document.querySelectorAll(".add-button");
const addedReminders = document.querySelector(".added-reminders");
const empty = document.querySelector(".empty");


// Getting the current date from locally
const today = new Date().toLocaleDateString("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

date.textContent = today; 

function updateCounts() {
  const count = addedReminders.querySelectorAll(".active-container").length;
  if (count === 0) {
    openReminders.textContent = `${count} open reminders. Enjoy the quiet.`;
  } else if (count === 1) {
    openReminders.textContent = `${count} open reminder. One thing at a time.`;
  } else {
    openReminders.textContent = `${count} open reminders. One thing at a time.`;
  }
  allRemindersHeader.textContent = `${count} open`;
}

updateCounts();  

// Handling the open reminders count
const openRemindersCount = addedReminders.querySelectorAll(".active-container").length;

// Handling the active reminders section count
allRemindersHeader.textContent = `${openRemindersCount} open`;

// add reminders button event handling
addRemindersButton.forEach((button) => {
  button.addEventListener("click", () => {
    empty.remove();

    let newReminder = document.createElement("div");
    newReminder.innerHTML = `
      <div class="active-container">
        <div class="active">
          <input type="checkbox" name="done" />
          <span class="checkbox"></span>
          <div class="reminder-description">
            <textarea rows="1" class="new-reminder"></textarea>
            <p class="title">Press Enter to Add</p>
          </div>
        </div>
      </div>
    `;

    addedReminders.prepend(newReminder);
    const newReminderInput = newReminder.querySelector(".new-reminder");
    newReminderInput.focus();

    newReminderInput.addEventListener("keydown", (event) => {
      const time = new Date().toLocaleTimeString("en-us", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });

      const text = newReminderInput.value.trim();

      if (event.key === "Enter") {
        newReminder.innerHTML = `
          <div class="active-container">
            <div class="active">
              <input type="checkbox" name="done" />
              <span class="checkbox"></span>
              <div class="reminder-description">
                  <p>${newReminderInput.value}</p>
                  <p>Today, ${time}</p>
              </div>
            </div>
          </div>
        `;

        if (text === "") {
          newReminder.remove();
        }
        updateCounts();
      } else if (event.key === "Escape") {
        newReminder.remove();
        updateCounts();
      }
    });
  });
})

