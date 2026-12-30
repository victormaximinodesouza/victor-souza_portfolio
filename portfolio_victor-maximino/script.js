const CASE_STUDIES = {
    dw: {
        badge: "Grupo Energisa • DW",
        title: "Monitoramento Automatizado de Bases DW",
        summary: "Aplicação em Python criada para acompanhar diariamente a saúde e a atualização de 18 bases de Data Warehouse.",
        features: [
            "Verificação automática da atualização das bases.",
            "Validação dos estados de atualização.",
            "Registo de logs para auditoria e diagnóstico.",
            "Identificação de bases pendentes ou ausentes.",
            "Notificações automáticas no Microsoft Teams."
        ],
        stack: "Python, Microsoft Teams, Power Automate e Logs.",
        externalUrl: null
    },
    powerbi: {
        badge: "Automação Local",
        title: "Automação e Consolidação de Dados Operacionais",
        summary: "Solução local para automatizar a extração e padronização de dados de relatórios do Power BI.",
        features: [
            "Seleção de empresas e tipos de relatórios.",
            "Definição de períodos de extração.",
            "Navegação automatizada no Power BI e aplicação de filtros.",
            "Identificação dos visuais, exportação para Excel e padronização da nomenclatura dos ficheiros."
        ],
        stack: "Python, Playwright, Streamlit, Power BI e Excel.",
        externalUrl: "https://lnkd.in/p/dFJHtGp6"
    },
    alteryx: {
        badge: "Automação & Dados",
        title: "Fluxos de Tratamento e Transformação de Dados",
        summary: "Workflows desenvolvidos no Alteryx Designer para limpeza, transformação, cruzamento e organização de datasets.",
        features: [
            "Seleção de empresa e base de contratos.",
            "Automação das interações com o SINED.",
            "Monitoramento visual das respostas do sistema.",
            "Identificação e registro de erros.",
            "Captura de screenshots como evidências.",
            "Geração de relatório Excel com contratos processados e ocorrências."

        ],
        stack: "Python | PyAutoGUI | OpenCV | Pandas | OpenPyXL | Tkinter .",
        externalUrl: null
    }
};

// Menu mobile
const navToggle = document.getElementById("navToggle");
const mobileDrawer = document.getElementById("mobileDrawer");

navToggle?.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
});

mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        navToggle?.setAttribute("aria-expanded", "false");
    });
});

// Destaque da secção ativa na navegação
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
        });
    },
    { rootMargin: "-35% 0px -55% 0px" }
);

sections.forEach((sec) => sectionObserver.observe(sec));

// Animação subtil de entrada
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Modal de estudos de caso
const modal = document.getElementById("caseModal");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalActions = document.getElementById("modalActions");
const modalClose = document.getElementById("modalClose");

function openCaseModal(key) {
    const data = CASE_STUDIES[key];
    if (!data || !modal) return;

    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = `
        <p>${data.summary}</p>
        <ul>${data.features.map((item) => `<li>${item}</li>`).join("")}</ul>
        <p style="margin-top:0.85rem;"><strong>Tecnologias:</strong> ${data.stack}</p>
    `;

    modalActions.innerHTML = "";
    if (data.externalUrl) {
        const ext = document.createElement("a");
        ext.href = data.externalUrl;
        ext.target = "_blank";
        ext.rel = "noopener noreferrer";
        ext.className = "btn btn-primary btn-sm";
        ext.innerHTML = 'Ver publicação no LinkedIn <i class="fa-solid fa-arrow-up-right-from-square"></i>';
        modalActions.appendChild(ext);
    }

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn btn-ghost btn-sm";
    closeBtn.textContent = "Fechar";
    closeBtn.addEventListener("click", closeCaseModal);
    modalActions.appendChild(closeBtn);

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeCaseModal() {
    modal?.classList.remove("open");
    document.body.style.overflow = "";
}

document.querySelectorAll("[data-case]").forEach((btn) => {
    btn.addEventListener("click", () => openCaseModal(btn.dataset.case));
});

modalClose?.addEventListener("click", closeCaseModal);
modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeCaseModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCaseModal();
});