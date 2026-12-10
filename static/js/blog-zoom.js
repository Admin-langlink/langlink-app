(() => {
  const dialog = document.querySelector(".blog-zoom");
  const viewport = document.querySelector(".blog-zoom__viewport");
  const enlargedImage = document.querySelector(".blog-zoom__image");
  const closeButton = document.querySelector(".blog-zoom__close");

  if (
    !dialog ||
    !viewport ||
    !enlargedImage ||
    !closeButton ||
    typeof dialog.showModal !== "function"
  ) {
    return;
  }

  const isEnglish = document.documentElement.lang
    .toLowerCase()
    .startsWith("en");

  document.querySelectorAll(".blog-article-content img").forEach((image) => {
    // Ne pas modifier les images déjà utilisées comme liens ou boutons.
    if (image.closest("a, button, picture")) {
      return;
    }

    const button = document.createElement("button");
    const description = image.alt || (isEnglish ? "image" : "image");

    button.type = "button";
    button.className = "blog-image-button";
    button.setAttribute(
      "aria-label",
      (isEnglish ? "Enlarge: " : "Agrandir : ") + description
    );

    image.replaceWith(button);
    button.appendChild(image);

    button.addEventListener("click", () => {
      enlargedImage.src = image.currentSrc || image.src;
      enlargedImage.alt = image.alt;
      dialog.showModal();

      viewport.scrollTop = 0;
      viewport.scrollLeft = 0;
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("close", () => {
    enlargedImage.removeAttribute("src");
    enlargedImage.alt = "";
  });
})();
