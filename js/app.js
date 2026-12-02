document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("siteHeader");
    const toggler = document.getElementById("toggler");
    const nav = document.getElementById("mainNav");
    const backdrop = document.getElementById("navBackdrop");
    const navLinks = document.querySelectorAll("#mainNav a[data-scroll]");
    const sections = document.querySelectorAll("main section[id]");

    function setNavOpen(isOpen) {
        nav.classList.toggle("open", isOpen);
        backdrop.classList.toggle("open", isOpen);
        toggler.setAttribute("aria-expanded", String(isOpen));
    }

    toggler.addEventListener("click", () => {
        setNavOpen(!nav.classList.contains("open"));
    });

    backdrop.addEventListener("click", () => setNavOpen(false));
    navLinks.forEach((link) => {
        link.addEventListener("click", () => setNavOpen(false));
    });

    function onScroll() {
        header.classList.toggle("scrolled", window.scrollY > 30);
        const scrollPos = window.scrollY + 180;
        sections.forEach((sec) => {
            if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
                const id = sec.getAttribute("id");
                navLinks.forEach((a) => {
                    a.classList.toggle("active-link", a.getAttribute("href") === `#${id}`);
                });
            }
        });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const roles = [
        "Full-stack web developer, independent web publisher & Linux systems architect from Bangladesh.",
        "Building multi-country directory networks, Qdrant + Ollama AI search, and high-speed Nginx infrastructure.",
        "Turning 50GB+ databases and bare-metal Ubuntu servers into sub-100ms web experiences."
    ];
    const typeEl = document.getElementById("typewriterText");
    let roleIdx = 0;
    if (typeEl) {
        setInterval(() => {
            roleIdx = (roleIdx + 1) % roles.length;
            typeEl.style.opacity = "0";
            setTimeout(() => {
                typeEl.textContent = roles[roleIdx];
                typeEl.style.opacity = "1";
            }, 220);
        }, 5000);
        typeEl.style.transition = "opacity 0.22s ease";
    }

    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const filter = btn.dataset.filter;

            projectCards.forEach((card) => {
                const cats = (card.dataset.category || "").split(/\s+/);
                const show = filter === "all" || cats.includes(filter);
                card.classList.toggle("hidden-card", !show);
            });
        });
    });

    const modal = document.getElementById("projectModal");
    const modalClose = document.getElementById("modalClose");
    const modalDoneBtn = document.getElementById("modalDoneBtn");

    function openProjectModal(card) {
        document.getElementById("modalDomain").textContent = card.dataset.domain || "";
        document.getElementById("modalTitle").textContent = card.dataset.title || "";
        document.getElementById("modalRole").textContent = `Role: ${card.dataset.role || ""}`;
        document.getElementById("modalSummary").textContent = card.dataset.summary || "";
        document.getElementById("modalVisitLink").href = card.dataset.url || "#";

        const highlightsList = document.getElementById("modalHighlights");
        highlightsList.innerHTML = "";
        (card.dataset.highlights || "").split("|").filter(Boolean).forEach((item) => {
            const li = document.createElement("li");
            li.textContent = item;
            highlightsList.appendChild(li);
        });

        const stackBox = document.getElementById("modalStack");
        stackBox.innerHTML = "";
        (card.dataset.stack || "").split(",").map((s) => s.trim()).filter(Boolean).forEach((tech) => {
            const span = document.createElement("span");
            span.textContent = tech;
            stackBox.appendChild(span);
        });

        modal.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function closeProjectModal() {
        modal.hidden = true;
        document.body.style.overflow = "";
    }

    document.querySelectorAll(".btn-card-details").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            const card = e.target.closest(".project-card");
            if (card) openProjectModal(card);
        });
    });

    modalClose.addEventListener("click", closeProjectModal);
    modalDoneBtn.addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.hidden) closeProjectModal();
    });

    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");
    const copyEmailBtn = document.getElementById("copyEmailBtn");

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("senderName").value.trim();
        const email = document.getElementById("senderEmail").value.trim();
        const topic = document.getElementById("projectTopic").value;
        const message = document.getElementById("senderMessage").value.trim();

        if (!name || !email || !message) {
            formFeedback.textContent = "Please fill in your name, email, and project message.";
            return;
        }

        const subject = encodeURIComponent(`[resalat.dev] ${topic} — from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`);
        formFeedback.textContent = "Opening your email client with the pre-filled inquiry...";
        window.location.href = `mailto:resalat.haque.is@gmail.com?subject=${subject}&body=${body}`;
    });

    copyEmailBtn.addEventListener("click", async () => {
        const addr = copyEmailBtn.dataset.email;
        try {
            await navigator.clipboard.writeText(addr);
            formFeedback.textContent = `Copied ${addr} to clipboard.`;
        } catch {
            formFeedback.textContent = `Email: ${addr}`;
        }
    });

    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
