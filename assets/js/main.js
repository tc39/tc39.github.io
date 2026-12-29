const useAnchoredPopovers =
  "popover" in HTMLElement.prototype &&
  CSS.supports("inset-inline-start", "anchor(start)") &&
  CSS.supports("width", "anchor-size(--navigation inline)") &&
  CSS.supports("max-block-size", "stretch") &&
  CSS.supports("position-try-fallbacks", "flip-block") &&
  !document.querySelector(".menu-dropdown[open], .menu-dropdown:focus-within");

for (const menu of document.querySelectorAll(".menu-dropdown")) {
  const summary = menu.querySelector("summary");
  const panel = menu.querySelector(".submenu");

  if (useAnchoredPopovers) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = summary.className;
    button.textContent = summary.textContent;
    button.setAttribute("popovertarget", panel.id);
    panel.popover = "auto";
    menu.replaceWith(button, panel);

    button.parentElement.addEventListener("focusout", (event) => {
      if (
        event.relatedTarget &&
        !event.currentTarget.contains(event.relatedTarget)
      ) {
        panel.hidePopover();
      }
    });
  } else {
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
  }
}
