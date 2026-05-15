document.addEventListener("DOMContentLoaded", () => {

    const buttons = document.querySelectorAll(".tab-button");
    const contents = document.querySelectorAll(".tab-content");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            buttons.forEach(btn => btn.classList.remove("active"));
            contents.forEach(content => content.classList.remove("active"));

            button.classList.add("active");
            document.getElementById(button.dataset.tab).classList.add("active");
        });
    });

    const accordions = document.querySelectorAll(".accordion");

    accordions.forEach(acc => {
        const header = acc.querySelector(".accordion-header");
        const content = acc.querySelector(".accordion-content");

        if (!header || !content) {
            console.error("Accordion mal formado:", acc);
            return;
        }

        header.addEventListener("click", () => {
            const isOpen = acc.classList.contains("active");

            if (isOpen) {
                content.style.maxHeight = null;
                acc.classList.remove("active");
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
                acc.classList.add("active");
            }
        });
    });
});