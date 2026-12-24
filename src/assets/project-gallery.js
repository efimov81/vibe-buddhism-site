import PhotoSwipeLightbox from "./photoswipe/photoswipe-lightbox.esm.min.js";

const gallery = document.querySelector("[data-project-gallery]");

if (gallery) {
  const lightbox = new PhotoSwipeLightbox({
    gallery,
    children: "a",
    pswpModule: () => import("./photoswipe/photoswipe.esm.min.js"),
  });

  lightbox.on("uiRegister", () => {
    lightbox.pswp?.ui.registerElement({
      name: "project-caption",
      className: "pswp-project-caption",
      order: 9,
      isButton: false,
      appendTo: "root",
      html: "",
      onInit: (element, pswp) => {
        const updateCaption = () => {
          const anchor = pswp.currSlide?.data.element;
          element.textContent = anchor?.dataset.caption ?? "";
        };

        pswp.on("change", updateCaption);
        updateCaption();
      },
    });
  });

  lightbox.init();
}
