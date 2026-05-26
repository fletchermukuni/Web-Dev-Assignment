document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const navList = document.querySelector("#site-nav");
    const equipmentFilters = document.querySelectorAll(".equipment-filter");
    const equipmentCards = document.querySelectorAll(".equipment-card");
    const equipmentSelect = document.querySelector("#equipment-select");
    const messageField = document.querySelector("#message");
    const contactSection = document.querySelector("#contact");
    const inquiryButtons = document.querySelectorAll(".equipment-inquire");

    if (menuToggle && navList) {
        const closeMenu = () => {
            menuToggle.classList.remove("active");
            navList.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        };

        menuToggle.addEventListener("click", () => {
            const isOpen = navList.classList.toggle("open");
            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navList.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });
    }

    if (equipmentFilters.length && equipmentCards.length) {
        const setActiveFilter = (filterName) => {
            equipmentFilters.forEach((button) => {
                const isActive = button.dataset.filter === filterName;
                button.classList.toggle("active", isActive);
                button.setAttribute("aria-pressed", String(isActive));
            });

            equipmentCards.forEach((card) => {
                const matchesFilter =
                    filterName === "all" || card.dataset.category === filterName;
                card.classList.toggle("is-hidden", !matchesFilter);
            });
        };

        equipmentFilters.forEach((button) => {
            button.addEventListener("click", () => {
                setActiveFilter(button.dataset.filter || "all");
            });
        });

        setActiveFilter("all");
    }

    if (inquiryButtons.length && equipmentSelect && contactSection) {
        inquiryButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const equipmentName = button.dataset.equipment || "General Inquiry";
                equipmentSelect.value = equipmentName;
                if (messageField && !messageField.value.trim()) {
                    messageField.value = `Hello, I am interested in the ${equipmentName}. Please share the price, availability, and how I can place an order.`;
                }
                contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
                equipmentSelect.focus({ preventScroll: true });
            });
        });
    }
});
