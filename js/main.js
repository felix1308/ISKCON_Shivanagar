(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  const status = document.getElementById("temple-status");
  const todayDate = document.getElementById("today-date");
  const openHours = [[300, 780], [990, 1230]];
  const zone = { timeZone: "Asia/Kolkata" };

  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const updateStatus = () => {
    const now = new Date(new Date().toLocaleString("en-US", zone));
    const minutes = now.getHours() * 60 + now.getMinutes();
    const open = openHours.some(([from, to]) => minutes >= from && minutes < to);
    status.dataset.state = open ? "open" : "closed";
    status.lastElementChild.textContent = open ? "Open" : "Closed";
  };
  updateStatus();
  setInterval(updateStatus, 60000);

  todayDate.textContent = `Today, ${new Date().toLocaleDateString("en-GB", { ...zone, weekday: "long", day: "numeric", month: "long" })}`;

  const year = new Date().toLocaleDateString("en-GB", { ...zone, year: "numeric" });
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = year;
  });
})();
