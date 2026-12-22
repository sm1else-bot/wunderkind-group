const detailButtons = [...document.querySelectorAll(".cell-focus")];

function setOpen(button, open) {
  button.setAttribute("aria-expanded", String(open));
  button.closest(".cell").classList.toggle("is-open", open);
}

function closeDetails(except) {
  detailButtons.forEach((button) => {
    if (button !== except) setOpen(button, false);
  });
}

detailButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const mouseClick =
      event.pointerType === "mouse" ||
      (event.detail > 0 &&
        matchMedia("(hover: hover) and (pointer: fine)").matches);
    if (mouseClick) {
      setOpen(button, false);
      button.blur();
      return;
    }
    const open = button.getAttribute("aria-expanded") !== "true";
    closeDetails(button);
    setOpen(button, open);
  });
});

document.addEventListener("pointerdown", (event) => {
  if (!event.target.closest(".cell")) closeDetails();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeDetails();
  if (document.activeElement?.closest(".cell")) document.activeElement.blur();
});
