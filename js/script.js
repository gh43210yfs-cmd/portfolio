
/* ==================================
   MENU MOBILE
================================== */

const mobileMenu = document.querySelector(".menu-mobile");
const navLinks = document.querySelector(".nav-links");

if (mobileMenu) {

    mobileMenu.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}

/* ==================================
   BOTÃO VOLTAR AO TOPO
================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

/* ==================================
   FILTRO DE PROJETOS
================================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        projectCards.forEach(card => {

            if (
                filter === "all" ||
                card.classList.contains(filter)
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});

/* ==================================
   ANIMAÇÃO AO ROLAR
================================== */

const elements = document.querySelectorAll(
    ".stat-card, .skill-card, .project-card, .timeline-item, .contact-info, form"
);

elements.forEach(element => {
    element.classList.add("hidden");
});

const revealElements = () => {

    const triggerBottom =
        window.innerHeight * 0.85;

    elements.forEach(element => {

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < triggerBottom) {

            element.classList.add("show");

        }

    });

};

window.addEventListener("scroll", revealElements);

revealElements();

/* ==================================
   VALIDAÇÃO FORMULÁRIO
================================== */

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const nome =
            document.getElementById("nome").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const assunto =
            document.getElementById("assunto").value.trim();

        const mensagem =
            document.getElementById("mensagem").value.trim();

        const feedback =
            document.getElementById("feedback");

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            nome.length < 3
        ) {

            feedback.innerHTML =
                "O nome deve possuir pelo menos 3 caracteres.";

            feedback.style.color = "red";

            return;
        }

        if (
            !emailRegex.test(email)
        ) {

            feedback.innerHTML =
                "Digite um e-mail válido.";

            feedback.style.color = "red";

            return;
        }

        if (
            assunto.length < 5
        ) {

            feedback.innerHTML =
                "O assunto deve possuir pelo menos 5 caracteres.";

            feedback.style.color = "red";

            return;
        }

        if (
            mensagem.length < 10
        ) {

            feedback.innerHTML =
                "A mensagem deve possuir pelo menos 10 caracteres.";

            feedback.style.color = "red";

            return;
        }

        feedback.innerHTML =
            "Mensagem enviada com sucesso!";

        feedback.style.color = "green";

        contactForm.reset();

    });

}

/* ==================================
   MODO ESCURO / CLARO
================================== */

const darkModeButton =
    document.createElement("button");

darkModeButton.innerText = "🌙";

darkModeButton.id = "darkModeToggle";

document.body.appendChild(darkModeButton);

darkModeButton.style.position = "fixed";
darkModeButton.style.bottom = "90px";
darkModeButton.style.right = "25px";
darkModeButton.style.width = "50px";
darkModeButton.style.height = "50px";
darkModeButton.style.border = "none";
darkModeButton.style.borderRadius = "50%";
darkModeButton.style.cursor = "pointer";
darkModeButton.style.zIndex = "999";

darkModeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const darkModeActive =
        document.body.classList.contains("dark-mode");

    if (darkModeActive) {

        darkModeButton.innerText = "☀️";

        localStorage.setItem(
            "theme",
            "dark"
        );

    } else {

        darkModeButton.innerText = "🌙";

        localStorage.setItem(
            "theme",
            "light"
        );

    }

});

/* Carregar tema salvo */

if (
    localStorage.getItem("theme") === "dark"
) {

    document.body.classList.add("dark-mode");

    darkModeButton.innerText = "☀️";

}

/* ==================================
   FECHAMENTO MENU MOBILE
================================== */

const menuLinks =
    document.querySelectorAll(".nav-links a");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

console.log(
    "Portfólio carregado com sucesso!"
);
