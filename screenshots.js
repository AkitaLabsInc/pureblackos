const preview = document.querySelector(".preview-dialog");

if (typeof preview.showModal === "function") {
  const title = preview.querySelector("h2");
  const image = preview.querySelector("img");
  const scroller = preview.querySelector(".preview-scroll");

  for (const link of document.querySelectorAll("[data-preview]")) {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      event.preventDefault();
      const thumbnail = link.querySelector("img");
      title.textContent = link.dataset.preview;
      image.alt = thumbnail.alt;
      image.width = Number(thumbnail.getAttribute("width"));
      image.height = Number(thumbnail.getAttribute("height"));
      image.src = link.href;
      preview.showModal();
      scroller.scrollTop = 0;
    });
  }
}
