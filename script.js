// =========================
// 1. STATUS SETTINGS
// =========================

// These are the possible statuses for each training day.
const statusMap = {
  empty: {
    icon: "",
    className: ""
  },
  done: {
    icon: "✓",
    className: "done"
  },
  missed: {
    icon: "×",
    className: "missed"
  },
  different: {
    icon: "−",
    className: "different"
  }
};

// This is the order when you click the button.
const cycle = ["empty", "done", "missed", "different"];

// Get all status buttons from the HTML.
const buttons = document.querySelectorAll(".status-btn");

// Get all workout cells from the HTML.
const workoutCells = document.querySelectorAll("#workoutRow td[data-day]");

// =========================
// 2. COLOR THE STATUS BUTTONS
// =========================

function paintStatuses() {
  buttons.forEach((button) => {
    const status = button.dataset.status || "empty";

    // Reset button style.
    button.className = "status-btn";

    // Add icon.
    button.textContent = statusMap[status].icon;

    // Add color class.
    if (statusMap[status].className) {
      button.classList.add(statusMap[status].className);
    }
  });

  // Also color the workout plan row based on status.
  workoutCells.forEach((cell) => {
    const day = cell.dataset.day;
    const button = document.querySelector(`.status-btn[data-day="${day}"]`);
    const status = button?.dataset.status || "empty";

    cell.classList.remove(
      "status-done-bg",
      "status-missed-bg",
      "status-different-bg"
    );

    if (status === "done") {
      cell.classList.add("status-done-bg");
    }

    if (status === "missed") {
      cell.classList.add("status-missed-bg");
    }

    if (status === "different") {
      cell.classList.add("status-different-bg");
    }
  });
}

// =========================
// 3. UPDATE SUMMARY NUMBERS
// =========================

function updateSummary() {
  // This is a simple mock monthly total.
  // Because the current page only shows 7 days,
  // we multiply it by 4 to represent one month.
  const total = buttons.length * 4;

  const weekDone = [...buttons].filter(
    (button) => button.dataset.status === "done"
  ).length;

  const weekMissed = [...buttons].filter(
    (button) => button.dataset.status === "missed"
  ).length;

  const weekDifferent = [...buttons].filter(
    (button) => button.dataset.status === "different"
  ).length;

  // These formulas are just to make the dashboard feel alive.
  const completed = weekDone * 4 + 2;
  const missed = weekMissed + 1;
  const different = weekDifferent * 7;

  const consistency = Math.round((completed / total) * 100);
  const missedPercent = Math.round((missed / total) * 100);
  const differentPercent = Math.round((different / total) * 100);

  document.getElementById("completedTop").textContent = completed;
  document.getElementById("completedSide").textContent = completed;

  document.getElementById("totalTop").textContent = total;
  document.getElementById("totalSide").textContent = total;

  document.getElementById("missedTop").textContent = missed;
  document.getElementById("missedSide").textContent = missed;

  document.getElementById("differentTop").textContent = different;
  document.getElementById("differentSide").textContent = different;

  document.getElementById("consistencyTop").textContent = consistency;
  document.getElementById("consistencyCard").textContent = consistency;

  document.getElementById("missedPercent").textContent = missedPercent;
  document.getElementById("differentPercent").textContent = differentPercent;

  document.getElementById("donutText").textContent = consistency + "%";
  document.getElementById("donut").style.setProperty("--value", consistency);

  document.getElementById("week1Bar").style.height = consistency + "%";
  document.getElementById("week1Percent").textContent = consistency + "%";
}

// =========================
// 4. MAKE BUTTONS CLICKABLE
// =========================

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const current = button.dataset.status || "empty";
    const next = cycle[(cycle.indexOf(current) + 1) % cycle.length];

    button.dataset.status = next;

    paintStatuses();
    updateSummary();
  });
});

// Run this once when the page loads.
paintStatuses();
updateSummary();
