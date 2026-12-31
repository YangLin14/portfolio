const root = document.documentElement;
const theme = document.querySelector("#theme");
const menu = document.querySelector("#menu");
const navigation = document.querySelector("#navigation");

function labelTheme() {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  theme.setAttribute("aria-label", `Switch to ${next} mode`);
}
labelTheme();
theme.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  labelTheme();
});

function setMenu(open) {
  navigation.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  if (open) navigation.querySelector("a").focus();
}
menu.addEventListener("click", () => setMenu(!navigation.classList.contains("open")));
document.addEventListener("click", event => {
  if (!menu.contains(event.target) && navigation.classList.contains("open")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector(".site-header").addEventListener("focusout", event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});

// Observe section boundaries instead of reading layout on every scroll.
function trackSections(links) {
  if (!("IntersectionObserver" in window)) return;
  const pairs = Array.from(links, link => [link, document.getElementById(link.hash.slice(1))])
    .filter(([, section]) => section);
  if (!pairs.length) return;
  function markCurrent() {
    const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    const active = atBottom ? pairs.at(-1) : pairs.filter(([, el]) => el.getBoundingClientRect().top <= window.innerHeight * .4).pop();
    for (const [link] of pairs) {
      if (link === active?.[0]) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  const observer = new IntersectionObserver(markCurrent, { threshold: [0, 0.25, 0.5, 0.75, 1] });
  window.addEventListener("scrollend", markCurrent);
  for (const [, section] of pairs) observer.observe(section);
}

function initTimeline(timeline) {
  const filters = [...timeline.querySelectorAll("[data-filter]")];
  const layouts = [...timeline.querySelectorAll(".views button")];
  const years = timeline.querySelector("select");
  const periods = [...timeline.querySelectorAll(".period")];
  const count = document.querySelector("#count");
  const yearValues = [...years.options].map(option => option.value);
  let category, grid;

  function render() {
    const matches = item => category === "all" || item.dataset.kind === category;
    const available = periods.filter(period => [...period.querySelectorAll("[data-kind]")].some(matches));
    for (const option of years.options) {
      option.disabled = !!option.value && !available.some(p => p.dataset.year === option.value);
    }
    if (years.selectedOptions[0]?.disabled) years.value = "";
    let total = 0;
    for (const period of periods) {
      period.hidden = !available.includes(period) || (!!years.value && period.dataset.year !== years.value);
      for (const item of period.querySelectorAll("[data-kind]")) {
        item.hidden = !matches(item);
        if (!item.hidden && !period.hidden) total++;
      }
    }
    for (const button of filters) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === category));
    }
    timeline.classList.toggle("as-grid", grid);
    layouts.forEach((button, i) => button.setAttribute("aria-pressed", String(grid === (i === 1))));
    count.textContent = `${total} ${total === 1 ? "entry" : "entries"} shown`;
  }

  // Keep the original project, experience and honors bookmarks working.
  function restore() {
    const hash = location.hash.slice(1);
    const params = new URLSearchParams(location.protocol === "file:" ? history.state?.filters : location.search);
    const legacy = filters.find(button => button.id && button.id === hash);
    category = legacy?.dataset.filter || filters.find(b => b.dataset.filter === params.get("type"))?.dataset.filter || "all";
    const year = params.get("year");
    years.value = !legacy && yearValues.includes(year) ? year : "";
    grid = params.get("view") === "grid";
    render();
    if (legacy) timeline.scrollIntoView({ behavior: "instant" });
  }
  function update() {
    const wasPinned = timeline.getBoundingClientRect().top <= document.querySelector(".site-header").offsetHeight;
    render();
    const url = new URL(location.href);
    for (const [key, value] of Object.entries({type: category === "all" ? "" : category, year: years.value, view: grid ? "grid" : ""})) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    url.hash = "timeline";
    if (location.protocol === "file:") {
      // A file URL can change its fragment but not its query string.
      history.replaceState({ filters: url.search }, "", "#timeline");
    } else {
      history.replaceState(null, "", url);
    }
    if (wasPinned) timeline.scrollIntoView({ behavior: "instant" });
  }
  filters.forEach(button => button.addEventListener("click", () => {
    category = button.dataset.filter;
    update();
  }));
  years.addEventListener("change", update);
  layouts.forEach((button, i) => button.addEventListener("click", () => {
    grid = i === 1;
    update();
  }));
  restore();
  window.addEventListener("popstate", restore);
  window.addEventListener("hashchange", restore);
  trackSections(navigation.querySelectorAll("a"));
}

// Only request another landscape when the visitor asks to see it.
function initPhotos(hero) {
  const photos = [
    ["sunset-on-the-rocks", "Where the Sun Comes Ashore", "where-the-sun-comes-ashore"],
    ["harbour-haze", "Victoria Harbour in Haze", "victoria-harbour-in-haze"],
    ["pastel-bay", "A Letter from the Bay", "a-letter-from-the-bay"]
  ];
  const caption = hero.querySelector(".caption");
  const images = [hero.querySelector(".landscape")];
  let current = 0;
  let requested = 0;
  async function show(step) {
    const index = requested = (requested + step + photos.length) % photos.length;
    const [name, title, path] = photos[index];
    if (!images[index]) {
      const photo = new Image();
      photo.alt = "";
      photo.className = "landscape";
      const base = "assets/images/editorial/" + name;
      photo.srcset = base + "-1080.webp 1080w, " + base + "-2040.webp 2040w";
      photo.src = base + "-2040.webp";
      images[index] = photo;
      hero.prepend(photo);
    }
    try { await images[index].decode(); }
    catch { if (index === requested) requested = current; return; }
    if (requested !== index || current === index) return;
    images[current].classList.remove("current");
    images[index].classList.add("current");
    caption.querySelector("span").textContent = title;
    caption.href = "https://inkandlight.page/photo/" + path;
    current = index;
  }
  hero.querySelectorAll("button").forEach((button, i) => button.addEventListener("click", () => show(i ? 1 : -1)));
}

function initViewer() {
  if (!window.HTMLDialogElement) return;
  const images = [...document.querySelectorAll(".reading img, .experience-content img")]
    .filter(img => !img.closest("a"));
  if (!images.length) return;
  const dialog = document.createElement("dialog");
  dialog.className = "viewer";
  dialog.setAttribute("aria-labelledby", "image-caption");
  dialog.innerHTML = '<button type="button" aria-label="Close image">×</button><img alt=""><p id="image-caption"></p>';
  document.body.append(dialog);
  dialog.addEventListener("click", () => dialog.close());
  for (const img of images) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "zoom";
    button.setAttribute("aria-label", "Enlarge " + img.alt);
    img.replaceWith(button);
    button.append(img);
    button.addEventListener("click", () => {
      dialog.querySelector("img").src = img.currentSrc || img.src;
      dialog.querySelector("p").textContent = img.alt;
      dialog.showModal();
    });
  }
}

const timeline = document.querySelector("#timeline.frame");
if (timeline) {
  initTimeline(timeline);
  initPhotos(document.querySelector(".hero"));
} else {
  trackSections(document.querySelectorAll(".experience-sidebar a"));
  initViewer();
}

document.querySelector("#year").textContent = new Date().getFullYear();
const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles", hour: "numeric", minute: "2-digit"
});
function showTime() {
  document.querySelector("#location-time").textContent = "San Diego, CA · " + clock.format(new Date());
}
showTime();
setInterval(showTime, 60000);
