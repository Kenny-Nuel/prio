const date = document.querySelector(".date");
const activeReminders = document.querySelectorAll(".active-container");
const openReminders = document.querySelector(".open-reminders-count");
const allRemindersHeader = document.querySelector(".active-count");
const addRemindersButton = document.querySelector(".add-button");
const addedReminders = document.querySelector(".added-reminders");



// Getting the current date from locally
const today = new Date().toLocaleDateString("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

date.textContent = today; 

function createReminder (button) {
  button.addEventListener("click", () => {
    const newReminder = document.createElement("div");
    newReminder.innerHTML = `
      <div class="active-container black-border">
        <div class="active">
          <input type="checkbox" name="done" />
          <span class="new-reminder-checkbox"></span>
          <div class="reminder-description">
            <textarea rows="1" class="new-reminder"></textarea>
            <p class="title">Press Enter to Add</p>
          </div>
        </div>
      </div>
    `;

    const existingDraft = addedReminders.querySelector(".new-reminder");

    if (existingDraft) {
      existingDraft.focus();
      return;
    }

    addedReminders.prepend(newReminder);
    noActiveReminders();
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
          updateCounts();
          noActiveReminders();
        }
      } else if (event.key === "Escape") {
        newReminder.remove();
        updateCounts();
        noActiveReminders();
      }
    });
  });
}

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

function noActiveReminders() {
  const count = addedReminders.querySelectorAll(".active-container").length;
  const emptyReminder = document.createElement("div");
  emptyReminder.className = "empty";
  emptyReminder.innerHTML = `
      <img src="./assets/all-done.png" />
      <p>You're all caught up</p>
      <p>No active reminders. Add one</p>
      <p>when something comes up</p>
      <button class="add-button">
        <img src="./assets/plus icon.png" />
        <p>Add reminder</p>
      </button>
  `;

  if (count === 0) {
    addedReminders.prepend(emptyReminder);
    const emptyAddReminderButton = emptyReminder.querySelector(".add-button");
    createReminder(emptyAddReminderButton);
  } else if (count === 1) {
    document.querySelector(".empty").remove();
  }

  updateCounts();
}

updateCounts();  
noActiveReminders();

// Handling the open reminders count
const openRemindersCount = addedReminders.querySelectorAll(".active-container").length;

// Handling the active reminders section count
allRemindersHeader.textContent = `${openRemindersCount} open`;

// add reminders button event handling
createReminder(addRemindersButton);