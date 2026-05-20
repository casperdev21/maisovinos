// ==================== NAVEGAÇÃO POR MENU ====================

const menuLinks = document.querySelectorAll('.menu-link');
const sections = document.querySelectorAll('.page-section');

// Função para mostrar seção
function showSection(sectionId) {
    // Remove 'active' de todas as seções
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Remove 'active' de todos os links
    menuLinks.forEach(link => {
        link.classList.remove('active');
    });

    // Adiciona 'active' à seção e link correspondente
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    const activeLink = document.querySelector(`[data-section="${sectionId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    // Scroll para o topo
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Event listeners para os links do menu
menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.getAttribute('data-section');
        showSection(sectionId);
    });
});

// ==================== ACORDEÃO ====================

const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const accordionItem = header.parentElement;

        // Fecha todos os outros acordeões
        document.querySelectorAll('.accordion-item').forEach(item => {
            if (item !== accordionItem) {
                item.classList.remove('active');
            }
        });

        // Abre/fecha o acordeão clicado
        accordionItem.classList.toggle('active');
    });
});

// ==================== FORM ====================

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        if (name && email && subject && message) {
            alert(`Obrigado ${name}! Sua mensagem foi enviada com sucesso.\n\nResponderemos em breve no email: ${email}`);
            contactForm.reset();
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    });
}

// ==================== ATIVAR PRIMEIRA SEÇÃO ====================

showSection('informacoes');

// ==================== LOG ====================
console.log('🐑 Maio Ovinos - Site carregado com sucesso!');
