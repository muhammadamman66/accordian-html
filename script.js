const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach((button) => {
    button.addEventListener("click", () => {

        const answer = button.nextElementSibling;
        const isOpen = button.getAttribute("aria-expanded") === "true";

        // CLOSE any other open accordion
        const openButton = document.querySelector('.faq-question[aria-expanded="true"]');
        if (openButton && openButton !== button) {
            const openAnswer = openButton.nextElementSibling;
            closeAccordion(openButton, openAnswer);
        }

        // Toggle current accordion
        if (isOpen) {
            closeAccordion(button, answer);
        } else {
            openAccordion(button, answer);
        }
    });
});

function openAccordion(button, answer) {
    button.setAttribute("aria-expanded", "true");
    answer.hidden = false;

    // Smooth height animation
    answer.style.maxHeight = answer.scrollHeight + "px";
}

function closeAccordion(button, answer) {
    button.setAttribute("aria-expanded", "false");

    // Animate the height from current height to 0
    answer.style.maxHeight = answer.scrollHeight + "px"; // Set current height first
    requestAnimationFrame(() => {
        answer.style.maxHeight = "0px";
    });

    // After animation ends, hide the content
    answer.addEventListener(
        "transitionend",
        () => {
            if (button.getAttribute("aria-expanded") === "false") {
                answer.hidden = true;
            }
        },
        { once: true }
    );
}
