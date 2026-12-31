const study = document.querySelector(".g1-study");
const language = study.querySelector("#language");
language.hidden = false;
language.addEventListener("click", () => {
  const chinese = study.classList.toggle("zh");
  language.lang = chinese ? "en" : "zh-Hant";
  language.textContent = chinese ? "English" : "繁體中文";
  study.lang = chinese ? "zh-Hant" : "en";
});

const films = study.querySelectorAll("video");
for (const film of films) {
  film.addEventListener("play", () => {
    for (const other of films) if (other !== film && !other.paused) other.pause();
  });
}

function seekFilm(film, time, play) {
  if (!film.readyState) film.preload = "metadata";
  film.currentTime = time;
  if (play) film.play().catch(() => {});
}

for (const controls of study.querySelectorAll("[data-switch]")) {
  const panels = [...study.querySelectorAll(`[data-group="${controls.dataset.switch}"]`)];
  const buttons = [...controls.querySelectorAll("button")];
  controls.hidden = false;
  let current = panels[0];
  for (const panel of panels) panel.hidden = panel !== current;
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const next = panels.find(panel => panel.dataset.panel === button.dataset.show);
      if (next === current) return;
      const film = current.querySelector("video");
      const playing = film && !film.paused;
      if (film) film.pause();
      current.hidden = true;
      next.hidden = false;
      for (const item of buttons) item.setAttribute("aria-pressed", String(item === button));
      if (film && (film.currentTime || playing || next.querySelector("video").currentTime)) {
        seekFilm(next.querySelector("video"), film.ended ? 0 : film.currentTime, playing);
      }
      current = next;
    });
  }
}
for (const nav of study.querySelectorAll(".feed-nav")) {
  const film = nav.parentElement.querySelector("video");
  const buttons = [...nav.querySelectorAll("button")];
  nav.hidden = false;
  let active;
  for (const button of buttons) {
    button.addEventListener("click", () => seekFilm(film, Number(button.dataset.seek), true));
  }
  film.addEventListener("timeupdate", () => {
    const next = buttons.findLast(button => Number(button.dataset.seek) <= film.currentTime + 0.01);
    if (active === next) return;
    active?.removeAttribute("aria-current");
    next?.setAttribute("aria-current", "true");
    active = next;
  });
}
