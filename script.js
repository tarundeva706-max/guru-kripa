
        /* ===================================
           GURU KRIPA - WEBSITE JAVASCRIPT
           =================================== */


        const whatsappNumber = "917763032801";


        // 2. WHATSAPP PRODUCT ENQUIRIES

        const enquiryLinks =
            document.querySelectorAll(".whatsapp-enquiry");

        enquiryLinks.forEach(function (link) {

            link.addEventListener("click", function (event) {

                event.preventDefault();

                const productName =
                    link.dataset.product || "General enquiry";


                // Prepare the message.

                const message = `Hello! I am interested in Guru Kripa mustard oil.

                        Product: ${productName}

                        Please share more details about availability and ordering.

                        Thank you!`;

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

const productImages = document.querySelectorAll(
    ".product-card img, .hero-image img"
);

const lightbox = document.querySelector("#image-lightbox");
const lightboxImage = document.querySelector("#lightbox-image");

productImages.forEach(function (image) {

    image.addEventListener("click", function () {

        lightboxImage.src = image.src;
        lightbox.style.display = "flex";

    });

    image.addEventListener("keydown", function (event) {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        lightboxImage.src = image.src;
        lightbox.style.display = "flex";

    }

});

});

// Close lightbox when clicking outside the image.

lightbox.addEventListener("click", function () {
    lightbox.style.display = "none";
});

// Prevent closing when clicking the image itself.

lightboxImage.addEventListener("click", function (event) {
    event.stopPropagation();
});

// Close lightbox using Escape key.

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        lightbox.style.display = "none";
    }

});

const closeButton = document.querySelector("#lightbox-close");

closeButton.addEventListener("click", function () {
    lightbox.style.display = "none";
});