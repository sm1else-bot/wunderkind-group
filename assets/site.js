document.querySelectorAll(".cell-focus").forEach((button) =>
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    button.closest(".cell").classList.toggle("is-open", open);
  }),
);
