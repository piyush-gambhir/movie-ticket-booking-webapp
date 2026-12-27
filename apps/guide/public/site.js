/* global document, window, navigator, clearTimeout, setTimeout */
const choices = document.querySelectorAll(".choices button");
for (const button of choices) {
  button.addEventListener("click", () => {
    for (const choice of choices) {
      choice.setAttribute("aria-pressed", String(choice === button));
      document.getElementById(choice.getAttribute("aria-controls")).hidden =
        choice !== button;
    }
  });
}
const copy = document.querySelector(".copy");
let timer;
copy.addEventListener("click", async () => {
  const code = document.querySelector(".install code");
  let success = false;
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(code.textContent);
      success = true;
    } else {
      window.getSelection().selectAllChildren(code);
      success = document.execCommand("copy");
      if (success) window.getSelection().removeAllRanges();
    }
  } catch {
    window.getSelection().selectAllChildren(code);
  }
  const status = copy.querySelector("span");
  status.textContent = success ? "Copied" : "Selected. Use Copy.";
  clearTimeout(timer);
  timer = setTimeout(() => {
    status.textContent = "Copy";
  }, 2100);
});

const seats = [...document.querySelectorAll(".seating button")];
for (const seat of seats)
  seat.addEventListener("click", () => {
    seat.setAttribute(
      "aria-pressed",
      String(seat.getAttribute("aria-pressed") !== "true"),
    );
    const selected = seats.filter(
      (s) => s.getAttribute("aria-pressed") === "true",
    );
    document.querySelector(".surface output").textContent = selected.length
      ? "Selected · " +
        selected.map((s) => s.getAttribute("aria-label").slice(5)).join(", ")
      : "Choose a seat";
  });
