### `script.js`
```javascript
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. MENU HAMBÚRGUER (MOBILE INTERACTIVITY)
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        // Alterna o ícone de hambúrguer para fechar (X)
        const icon = menuToggle.querySelector('i');
        if (mainNav.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // 2. ROLAGEM SUAVE E DESTAQUE ATIVO NO NAV LINKS
    const navLinks = document.querySelectorAll('.main-nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Se for link interno, faz scroll suave
            if (link.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    // Fecha menu mobile se aberto
                    mainNav.classList.remove('active');
                    menuToggle.querySelector('i').className = 'fa-solid fa-bars';

                    // Scroll para a seção correspondente considerando a altura do Header fixo
                    const headerOffset = 80;
                    const elementPosition = targetSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });

                    // Atualiza classe ativa manualmente
                    navLinks.forEach(nav => nav.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    });

    // 3. EFEITO DE CLICK NO BOTÃO "TAKE THE PLEDGE"
    const pledgeBtn = document.getElementById('pledgeBtn');
    if (pledgeBtn) {
        pledgeBtn.addEventListener('click', () => {
            alert('🎉 Thank you for being a Truth Warrior! You have pledged to verify before sharing information.');
        });
    }

    // 4. OBSERVAÇÃO DE SCROLL (Mudar link ativo conforme o usuário rola a página)
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelector('.main-nav a[href*=' + sectionId + ']')?.classList.add('active');
            } else {
                document.querySelector('.main-nav a[href*=' + sectionId + ']')?.classList.remove('active');
            }
        });
    });
});