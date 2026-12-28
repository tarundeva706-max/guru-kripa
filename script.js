
        /* ===================================
           GURU KRIPA - WEBSITE JAVASCRIPT
           =================================== */


                
        // Remember manually selected language and preserve current section.
        const languageLinks = document.querySelectorAll("[data-language]");

        languageLinks.forEach(function (link) {
            link.addEventListener("click", function () {

                // Save the visitor's language preference.
                try {
                    localStorage.setItem("guruKripaLanguage", link.dataset.language);
                } catch (error) {
                    console.warn("Could not save language preference.");
                }

                // Find the currently active navigation section.
                const activeNavigationLink =
                    document.querySelector(".nav a.active");

                if (activeNavigationLink) {
                    const currentSection =
                        activeNavigationLink.getAttribute("href");

                    // Add the same section to the destination URL.
                    if (currentSection && currentSection.startsWith("#")) {
                        const destination = new URL(link.href);
                        destination.hash = currentSection;
                        link.href = destination.href;
                    }
                }
            });
        });

        const whatsappNumber = "917763032801";


        // 2. WHATSAPP PRODUCT ENQUIRIES

        const enquiryLinks =
            document.querySelectorAll(".whatsapp-enquiry");

        enquiryLinks.forEach(function (link) {

            link.addEventListener("click", function (event) {

                event.preventDefault();

                const productName =
                    link.dataset.product || "General enquiry";


               
// Prepare the WhatsApp enquiry message.
const currentLanguage = document.documentElement.lang;

let message;

if (currentLanguage === "hi") {
    message = `नमस्ते!

मुझे गुरु कृपा मिल में तैयार सरसों के तेल में रुचि है।

उत्पाद: ${productName}

कृपया इसकी उपलब्धता, वर्तमान कीमत और ऑर्डर करने की प्रक्रिया के बारे में जानकारी दें।

धन्यवाद!`;
} else {
    message = `Hello!

I am interested in Guru Kripa Mill-Pressed Mustard Oil.

Product: ${productName}

Could you please share its availability, current price and ordering details?

Thank you!`;
}



                // Encode the message for the URL.

                const encodedMessage =
                    encodeURIComponent(message);

                // Create the WhatsApp URL.

                const whatsappURL =
                    `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

                // Open WhatsApp.
                // The customer must press Send themselves.

                window.open(
                    whatsappURL,
                    "_blank",
                    "noopener,noreferrer"
                );

            });

        });


        // 3. AUTOMATIC COPYRIGHT YEAR

        const copyrightYear =
            document.querySelector("#footer-year");

        if (copyrightYear) {

            copyrightYear.textContent =
                new Date().getFullYear();

        }


        // 4. ACTIVE NAVIGATION HIGHLIGHT

        const navigationLinks =
            document.querySelectorAll(".nav a[href^='#']");

        const pageSections =
            document.querySelectorAll("main section[id]");

        if ("IntersectionObserver" in window) {

            const sectionObserver =
                new IntersectionObserver(

                    function (entries) {

                        entries.forEach(function (entry) {

                            if (entry.isIntersecting) {

                                const activeSection =
                                    entry.target.id;

                                navigationLinks.forEach(function (link) {

                                    const isActive =
                                        link.getAttribute("href") ===
                                        `#${activeSection}`;

                                    link.classList.toggle(
                                        "active",
                                        isActive
                                    );

                                });

                            }

                        });

                    },

                    {
                        rootMargin: "-25% 0px -65% 0px"
                    }

                );

            pageSections.forEach(function (section) {

                sectionObserver.observe(section);

            });

        }



        // 5. LOAD PRODUCT PRICES

const products = window.GURU_KRIPA_PRODUCTS;

if (!products || !Array.isArray(products.packed) || !products.loose) {
    console.error("Guru Kripa product data could not be loaded.");
} else {


// Update packed product prices.

products.packed.forEach(function (product) {

    const priceElement =
        document.querySelector(`#price-${product.id}`);

    if (priceElement) {
        priceElement.textContent =
            `₹${product.price}`;
    }

});

// Update loose mustard oil price.

const loosePriceElement =
    document.querySelector("#price-loose");

if (loosePriceElement) {
    loosePriceElement.textContent =
        `₹${products.loose.price} / ${products.loose.unit}`;
}
        

}



// 6. PRODUCT IMAGE LIGHTBOX

// IMAGE LIGHTBOX WITH ZOOM

const productImages = document.querySelectorAll(
    ".product-card img, .hero-image img, .brand-logo"
);

const lightbox = document.querySelector("#image-lightbox");
const lightboxImage = document.querySelector("#lightbox-image");

const closeButton = document.querySelector("#lightbox-close");
const zoomIn = document.querySelector("#zoom-in");
const zoomOut = document.querySelector("#zoom-out");
const zoomReset = document.querySelector("#zoom-reset");

let scale = 1;
let positionX = 0;
let positionY = 0;

function updateImage() {
    lightboxImage.style.transform =
        `translate(${positionX}px, ${positionY}px) scale(${scale})`;

    zoomReset.textContent = `${Math.round(scale * 100)}%`;
}

function resetZoom() {
    scale = 1;
    positionX = 0;
    positionY = 0;
    updateImage();
}

function openLightbox(image) {
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    resetZoom();
    lightbox.style.display = "flex";
}

function closeLightbox() {
    lightbox.style.display = "none";
    resetZoom();
}

productImages.forEach(function (image) {
   image.addEventListener("click", function (event) {
    event.preventDefault();
    openLightbox(image);
});

    image.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLightbox(image);
        }
    });
});

// Zoom controls

zoomIn.addEventListener("click", function () {
    scale = Math.min(scale + 0.25, 4);
    updateImage();
});

zoomOut.addEventListener("click", function () {
    scale = Math.max(scale - 0.25, 0.5);
    updateImage();
});

zoomReset.addEventListener("click", resetZoom);

// Mouse wheel zoom

lightbox.addEventListener("wheel", function (event) {
    event.preventDefault();

    scale = event.deltaY < 0
        ? Math.min(scale + 0.15, 4)
        : Math.max(scale - 0.15, 0.5);

    updateImage();
}, { passive: false });

// Drag enlarged image

let isDragging = false;
let startX = 0;
let startY = 0;

lightboxImage.addEventListener("pointerdown", function (event) {
    if (scale <= 1) return;

    isDragging = true;
    startX = event.clientX - positionX;
    startY = event.clientY - positionY;

    lightboxImage.setPointerCapture(event.pointerId);
});

lightboxImage.addEventListener("pointermove", function (event) {
    if (!isDragging) return;

    positionX = event.clientX - startX;
    positionY = event.clientY - startY;

    updateImage();
});

lightboxImage.addEventListener("pointerup", function () {
    isDragging = false;
});

lightboxImage.addEventListener("pointercancel", function () {
    isDragging = false;
});

// Closing

closeButton.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeLightbox();
    }
});

