/* =====================================================
   PERIOD 2 — JAVASCRIPT
===================================================== */


/* =====================================================
   LOADING SCREEN
===================================================== */

const loader =
    document.querySelector(".page-loader");


window.addEventListener("load", () => {

    setTimeout(() => {

        loader.classList.add("hide");

    }, 1500);

});


/* =====================================================
   CUSTOM CURSOR
===================================================== */

const cursorDot =
    document.querySelector(".cursor-dot");

const cursorRing =
    document.querySelector(".cursor-ring");


window.addEventListener("pointermove", (event) => {

    cursorDot.style.left =
        event.clientX + "px";

    cursorDot.style.top =
        event.clientY + "px";


    cursorRing.animate(

        {
            left: event.clientX + "px",
            top: event.clientY + "px"
        },

        {
            duration: 400,
            fill: "forwards"
        }

    );

});


/* =====================================================
   CURSOR HOVER EFFECT
===================================================== */

const interactiveElements =
    document.querySelectorAll(
        "a, button, .project-card, .team-card"
    );


interactiveElements.forEach((element) => {

    element.addEventListener("mouseenter", () => {

        cursorRing.classList.add("big");

    });


    element.addEventListener("mouseleave", () => {

        cursorRing.classList.remove("big");

    });

});


/* =====================================================
   MOBILE MENU
===================================================== */

const menuButton =
    document.querySelector(".menu-button");

const menuClose =
    document.querySelector(".menu-close");

const menuPanel =
    document.querySelector(".menu-panel");


menuButton.addEventListener("click", () => {

    menuPanel.classList.add("open");

    document.body.classList.add("menu-open");

});


menuClose.addEventListener("click", () => {

    menuPanel.classList.remove("open");

    document.body.classList.remove("menu-open");

});


/* Close menu when link clicked */

document
    .querySelectorAll(".menu-panel a")
    .forEach((link) => {

        link.addEventListener("click", () => {

            menuPanel.classList.remove("open");

            document.body.classList.remove("menu-open");

        });

    });


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(
        ".reveal-on-scroll"
    );


const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target
                        .classList
                        .add("visible");

                    revealObserver
                        .unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach((element) => {

    revealObserver.observe(element);

});


/* =====================================================
   ACTIVE SIDE NAVIGATION
===================================================== */

const sections =
    document.querySelectorAll(
        "main section"
    );


const sideLinks =
    document.querySelectorAll(
        ".side-index a"
    );


const sectionObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) {
                    return;
                }


                sideLinks.forEach((link) => {

                    link.classList.toggle(

                        "active",

                        link.getAttribute("href")
                            === "#" + entry.target.id

                    );

                });

            });

        },

        {
            threshold: 0.45
        }

    );


sections.forEach((section) => {

    sectionObserver.observe(section);

});


/* =====================================================
   SMOOTH SCROLL
===================================================== */

document
    .querySelectorAll('a[href^="#"]')
    .forEach((link) => {

        link.addEventListener("click", (event) => {

            const target =
                document.querySelector(
                    link.getAttribute("href")
                );


            if (!target) {
                return;
            }


            event.preventDefault();


            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });


/* =====================================================
   MAGNETIC BUTTON
===================================================== */

document
    .querySelectorAll(".magnetic")
    .forEach((button) => {


        button.addEventListener(
            "mousemove",
            (event) => {

                const box =
                    button.getBoundingClientRect();


                const x =
                    event.clientX
                    - box.left
                    - box.width / 2;


                const y =
                    event.clientY
                    - box.top
                    - box.height / 2;


                button.style.transform =
                    `translate(
                        ${x * 0.12}px,
                        ${y * 0.12}px
                    )`;

            }
        );


        button.addEventListener(
            "mouseleave",
            () => {

                button.style.transform = "";

            }
        );

    });


/* =====================================================
   FOOTER YEAR
===================================================== */

document.getElementById("year")
    .textContent =
    new Date().getFullYear();

    // ==================================


/* ==========================================
   OUR PROCESS FILTER
========================================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const processCards = document.querySelectorAll(".process-card");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        /* Remove active from every button */

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });


        /* Make clicked button active */

        button.classList.add("active");


        /* Get selected category */

        const filter = button.dataset.filter;


        /* Show / hide images */

        processCards.forEach(card => {

            const category = card.dataset.category;


            if (filter === "all" || category === filter) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});
// ====================


document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".filter-btn");
    const processCards = document.querySelectorAll(".process-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Remove active from all buttons
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Activate clicked button
            button.classList.add("active");

            // Get selected category
            const selectedCategory = button.getAttribute("data-filter");

            // Show or hide cards
            processCards.forEach(function (card) {

                const cardCategory = card.getAttribute("data-category");

                if (
                    selectedCategory === "all" ||
                    cardCategory === selectedCategory
                ) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }

            });

        });

    });

});

    // =========================================