{
  const example = document.querySelector(".handoff");
  const stages = example.querySelector(".stages");
  const buttons = stages.querySelectorAll("button");
  const entries = example.querySelectorAll("dd");
  const explanation = example.querySelector("p");
  const snapshots = [
    {
      source: "A · $63",
      note: explanation.textContent,
    },
    {
      source: "A · $36",
      stale: true,
      note: "The receipt changes to $36. Each share should be $21, but the split and draft still say $30. Both need attention.",
    },
    {
      source: "A · $36",
      note: "The corrected split and draft now say $21 each. Both have been reviewed against their declared inputs.",
    },
    {
      source: "B · $36",
      stale: true,
      note: "The same link now opens receipt B. Its contents match A exactly. The $21 share is correct, but the review covered A, so both results are stale.",
    },
    {
      source: "B · $36",
      stale: true,
      note: "The file-only check passes. It never looks at receipt B. The status check still sees that the previous review used A and keeps both results stale.",
    },
    {
      source: "B · $36",
      note: "A new review checks the split against B. Each share is still $21. The draft only depends on the unchanged split, so its existing review is valid again.",
    },
  ];

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      const { source, stale, note } = snapshots[index];
      buttons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      entries[0].textContent = source;
      for (const entry of [entries[1], entries[2]]) {
        entry.textContent = stale ? "Out of date" : "Current";
        entry.parentElement.classList.toggle("changed", Boolean(stale));
      }
      explanation.textContent = note;
    });
  });
  stages.hidden = false;
}
