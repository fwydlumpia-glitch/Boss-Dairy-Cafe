function toggleCard(el) {
    const isActive = el.classList.toggle("active");
    el.setAttribute("aria-expanded", isActive.toString());

    document.querySelectorAll(".gallery-card.active").forEach((card) => {
        if (card !== el) {
            card.classList.remove("active");
            card.setAttribute("aria-expanded", "false");
        }
    });
}

function initGalleryModal() {
    const modal = document.querySelector("#gallery-modal");
    if (!modal) {
        return;
    }

    const modalImage = modal.querySelector("img");
    const closeButton = modal.querySelector(".gallery-modal-close");

    document.querySelectorAll(".collection-card, .menu-preview").forEach((card) => {
        card.addEventListener("click", () => {
            const sourceImage = card.querySelector("img");
            modalImage.src = sourceImage.src;
            modalImage.alt = sourceImage.alt;
            modal.showModal();
        });
    });

    closeButton.addEventListener("click", () => modal.close());
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.close();
        }
    });
}

initGalleryModal();