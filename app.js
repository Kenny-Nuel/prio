const date = document.querySelector(".date");
const activeReminders = document.querySelectorAll(".active-container");
const openReminders = document.querySelector(".open-reminders-count");
const allRemindersHeader = document.querySelector(".active-count");
const addRemindersButton = document.querySelector(".add-button");
const allRemindersColumnOne = document.querySelector(".all-reminders-column1");


// Getting the current date from locally
const today = new Date().toLocaleDateString("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

date.textContent = today; 

function updateCounts() {
  const count = allRemindersColumnOne.querySelectorAll(".active-container").length;
  openReminders.textContent = `${count} open reminders. One thing at a time.`;
  allRemindersHeader.textContent = `${count} open`;
}

updateCounts();  



// Handling the open reminders count
const openRemindersCount = allRemindersColumnOne.children.length;
openReminders.textContent = `${openRemindersCount} open reminders. One thing at a time.`;

// Handling the active reminders section count
allRemindersHeader.textContent = `${openRemindersCount} open`;

// add reminders button event handling
addRemindersButton.addEventListener("click", () => {
  // add text TOMORROW if there are no elements within the reminders container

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

  allRemindersColumnOne.prepend(newReminder);
  const newReminderInput = newReminder.querySelector(".new-reminder");
  newReminderInput.focus();

  newReminderInput.addEventListener("keydown", (event) => {
    const time = new Date().toLocaleTimeString("en-us", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    const text = newReminderInput.value.trim();
    if (text === "") return;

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
      `; // need to add the category to it later
      updateCounts();
    }
  });
});

