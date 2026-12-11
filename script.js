
// ========================================
// MOBILE NAVIGATION
// ========================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    // Function to open or close the navigation menu
    function setMenuState(isOpen) {

        navLinks.classList.toggle("active", isOpen);

        menuBtn.setAttribute("aria-expanded", String(isOpen));

        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuBtn.innerHTML = isOpen ? "&times;" : "&#9776;";
    }

    // Toggle menu when the button is clicked
    menuBtn.addEventListener("click", () => {

        const isOpen = menuBtn.getAttribute("aria-expanded") === "true";

        setMenuState(!isOpen);

    });

    // Close menu after selecting a navigation link
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            setMenuState(false);
        });

    });

    // Close menu when Escape is pressed
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            if (navLinks.classList.contains("active")) {

                event.preventDefault();

                setMenuState(false);

                menuBtn.focus();

            }

        }

    });

}



// ========================================
// AUTOMATIC FOOTER YEAR
// ========================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ========================================
// SMART TRANSIT IMAGE GALLERY
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const imageModal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    const modalCaption = document.getElementById("modalCaption");
    const modalClose = document.getElementById("modalClose");
    const modalPrev = document.getElementById("modalPrev");
    const modalNext = document.getElementById("modalNext");

    const galleryImages = Array.from(
        document.querySelectorAll(".gallery-item img")
    );

    if (
        !imageModal ||
        !modalImage ||
        !modalCaption ||
        !modalClose ||
        !modalPrev ||
        !modalNext ||
        galleryImages.length === 0
    ) {
        return;
    }

    let currentIndex = 0;

    // Display selected image
    function showImage(index) {

        currentIndex =
            (index + galleryImages.length) % galleryImages.length;

        const selectedImage = galleryImages[currentIndex];

        modalImage.src = selectedImage.src;
        modalImage.alt = selectedImage.alt;

        const caption = selectedImage
            .closest(".gallery-item")
            ?.querySelector("h4");

        modalCaption.textContent = caption
            ? caption.textContent
            : selectedImage.alt;
    }

    // Open image modal
    function openImage(index) {
        showImage(index);
        imageModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    // Close image modal
    function closeImageModal() {
        imageModal.classList.remove("active");
        modalImage.src = "";
        document.body.style.overflow = "";
    }

    // Previous image
    function previousImage() {
        showImage(currentIndex - 1);
    }

    // Next image
    function nextImage() {
        showImage(currentIndex + 1);
    }

    // Click gallery images
    galleryImages.forEach((image, index) => {
        image.addEventListener("click", () => {
            openImage(index);
        });
    });

    // Navigation buttons
    modalPrev.addEventListener("click", previousImage);
    modalNext.addEventListener("click", nextImage);

    // Close button
    modalClose.addEventListener("click", closeImageModal);

    // Close by clicking background
    imageModal.addEventListener("click", event => {
        if (event.target === imageModal) {
            closeImageModal();
        }
    });

    // Keyboard controls
    document.addEventListener("keydown", event => {

        if (!imageModal.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {
            closeImageModal();
        }

        if (event.key === "ArrowLeft") {
            previousImage();
        }

        if (event.key === "ArrowRight") {
            nextImage();
        }
    });

});


// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================

const revealElements = document.querySelectorAll(
    "#about, #skills, #contact, " +
    ".featured-project, .skill-category, " +
    ".case-study-section, .detail-card, .gallery-item"
);

// Enable reveal styling only when JavaScript is available
document.documentElement.classList.add("js-reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} else {

    // Fallback for browsers without IntersectionObserver
    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                navigationLinks.forEach((link) => {
                    link.classList.remove("active");
                    link.removeAttribute("aria-current");

                    if (link.getAttribute("href") === `#${entry.target.id}`) {
                        link.classList.add("active");
                        link.setAttribute("aria-current", "page");
                    }
                });
            }
        });
    },
    {
        rootMargin: "-30% 0px -60% 0px"
    }
);

sections.forEach((section) => {
    sectionObserver.observe(section);
});