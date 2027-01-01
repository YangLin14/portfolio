{
  const example = document.querySelector(".handoff");
  const stages = example.querySelector(".stages");
  const buttons = stages.querySelectorAll("button");
  const entries = example.querySelectorAll("dd");
  const explanation = example.querySelector("p");
  const snapshots = [
    {
      labels: Array.from(entries, entry => entry.textContent),
      changed: [],
      note: explanation.textContent,
    },
    {
      labels: ["$36.00", "Out of date", "Blocked"],
      changed: [0, 1, 2],
      note: "The ledger now matches the $36 receipt. The split still uses the old amount, so the draft can’t go forward. The original review stays on record.",
    },
    {
      labels: ["$36.00", "Reviewed", "Needs review"],
      changed: [2],
      note: "The split has been recalculated and checked. A fresh draft can now use it, but the old approval doesn’t carry over to the new message.",
    },
  ];

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      const snapshot = snapshots[index];
      buttons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      entries.forEach((entry, i) => {
        entry.textContent = snapshot.labels[i];
        entry.parentElement.classList.toggle("changed", snapshot.changed.includes(i));
      });
      explanation.textContent = snapshot.note;
    });
  });
  stages.hidden = false;
}
