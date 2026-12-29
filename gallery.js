
document.addEventListener("DOMContentLoaded", () => {

    const gallery = document.getElementById("galleryGrid");
    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeButton = document.getElementById("lightboxClose");

    // Generate 20 gallery images
    for (let i = 1; i <= 20; i++) {

        const image = document.createElement("img");

        image.src = `images/malik%20(${i}).jpeg`;
        image.alt = `Malik - photograph ${i}`;
        image.loading = "lazy";
        image.decoding = "async";

        const item = document.createElement("button");

        item.className = "gallery-item";
        item.type = "button";
        item.setAttribute("aria-label", `View photograph ${i}`);

        item.appendChild(image);
        gallery.appendChild(item);

        // Open lightbox
        item.addEventListener("click", () => {
            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;

            lightbox.classList.add("active");
            document.body.style.overflow = "hidden";
            closeButton.focus();
        });
    }

    // Close lightbox
    function closeLightbox() {
        lightbox.classList.remove("active");
        lightboxImage.src = "";
        document.body.style.overflow = "";
    }

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // Escape key
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeLightbox();
        }
    });

});
