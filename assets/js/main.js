const prepareDropdown = (menu) => {
  const summary = menu.querySelector("summary");
  const panel = menu.querySelector(".submenu");

  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      event.preventDefault();
      menu.open = false;
      summary.focus();
    }
  });
  menu.addEventListener("toggle", () => {
    if (menu.open) {
      const { top } = summary.getBoundingClientRect();
      const { bottom } = panel.getBoundingClientRect();
      window.scrollBy({
        top: Math.min(top, Math.max(0, bottom - window.innerHeight)),
      });
    }
  });
  document.addEventListener("keyup", (event) => {
    if (event.key === "Tab" && menu.open && !menu.contains(event.target)) {
      menu.open = false;
      event.target.scrollIntoView({ block: "nearest" });
    }
  });
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) {
      menu.open = false;
    }
  });

  const button = document.createElement("button");
  button.type = "button";
  button.className = summary.className;
  button.textContent = summary.textContent;
  button.setAttribute("popovertarget", panel.id);
  menu.parentElement.addEventListener("focusout", (event) => {
    if (
      panel.popover &&
      event.relatedTarget &&
      !event.currentTarget.contains(event.relatedTarget)
    ) {
      panel.hidePopover();
    }
  });

  return { button, menu, panel, summary };
};

const setPopover = ({ button, menu, panel, summary }, enabled) => {
  if (enabled) {
    panel.popover = "auto";
    menu.replaceWith(button, panel);
  } else {
    const focus = document.activeElement;
    const wasOpen = panel.matches(":popover-open");
    panel.removeAttribute("popover");
    menu.append(panel);
    button.replaceWith(menu);
    menu.open = wasOpen;
    if (focus === button) {
      summary.focus({ preventScroll: true });
    } else if (panel.contains(focus)) {
      focus.focus({ preventScroll: true });
    }
  }
};

for (const list of document.querySelectorAll(".page-menu .menu")) {
  const items = [...list.children];
  const dropdowns = [...list.querySelectorAll(".menu-dropdown")].map(
    prepareDropdown
  );

  const layout = () => {
    for (const item of items) {
      item.classList.remove("menu-item-after");
    }
    const open = list.querySelector(".menu-dropdown[open] > summary");
    if (open) {
      const { top } = open.getBoundingClientRect();
      const later = items.filter(
        (item) =>
          item.querySelector(".menu-link").getBoundingClientRect().top > top
      );
      for (const item of later) {
        item.classList.add("menu-item-after");
      }
      return;
    }

    const popovers =
      "popover" in HTMLElement.prototype &&
      getComputedStyle(list).getPropertyValue("--menu-popovers") === "1" &&
      items[0].offsetTop === items.at(-1).offsetTop;
    if (
      popovers !== !!list.querySelector("[popover]") &&
      !list.querySelector(".menu-dropdown:focus-within")
    ) {
      for (const dropdown of dropdowns) {
        setPopover(dropdown, popovers);
      }
    }
  };

  const openObserver = new MutationObserver(layout);
  openObserver.observe(list, { attributeFilter: ["open"], subtree: true });

  const scheduleLayout = () => requestAnimationFrame(layout);
  list.addEventListener("focusout", scheduleLayout);
  const resizeObserver = new ResizeObserver(scheduleLayout);
  resizeObserver.observe(list);
  for (const item of items) {
    resizeObserver.observe(item.querySelector(".menu-link"));
  }
  layout();
}
