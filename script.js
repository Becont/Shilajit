// ===== DADOS DOS DEPOIMENTOS =====
const testimonials = [
    {
        name: "Carlos Silva",
        age: 45,
        text: "Depois de 30 dias usando Shilajit, minha disposição e energia aumentaram significativamente. Recomendo!",
        rating: 5,
        image: "img/testimonials/homem1.png"
    },
    {
        name: "Ana Luiza",
        age: 34,
        text: "Meu marido começou a tomar Shilajit por curiosidade e, sinceramente, eu não esperava tanta diferença. Ele está com mais energia, mais confiante e nossa intimidade melhorou muito. Até a disposição dele no dia a dia mudou.",
        rating: 5,
        image: "img/testimonials/mulher1.png"
    },
    {
        name: "Patrícia",
        age: 39,
        text: "Eu notei que o humor e a vitalidade do meu parceiro voltaram como quando éramos mais jovens. Ele está mais presente, com muito mais resistência e até o corpo parece mais definido. Ele tem me deixado maluca, se é que me entendem...",
        rating: 5,
        image: "img/testimonials/mulher2.png"
    },
    {
        name: "Rafael Souza",
        age: 40,
        text: "Depois que comecei a tomar, minha energia dobrou. Sinto mais disposição pra treinar, trabalhar e minha confiança na hora H aumentou muito. É outro nível de performance.",
        rating: 5,
        image: "img/testimonials/homem2.png"
    },
    {
        name: "Camila Santos",
        age: 31,
        text: "No começo achei que seria mais um suplemento qualquer, mas hoje eu sou a maior incentivadora. Meu namorado está com muito mais desejo, as noites estão bem mais intensas e nossa relação está num nível que não víamos há anos.",
        rating: 5,
        image: "img/testimonials/mulher3.png"
    },
    {
        name: "Marcelo Vieira",
        age: 42,
        text: "Shilajit trouxe de volta aquela sensação de estar no controle. Ereções mais firmes, muito mais resistência e uma segurança que eu não tinha fazia tempo. Recomendo pra quem quer dar um upgrade real.",
        rating: 5,
        image: "img/testimonials/homem3.png"
    }
];

// ===== VARIÁVEIS GLOBAIS =====
let currentTestimonialIndex = 0;

// Inicializa os ícones Lucide (biblioteca de ícones)
    lucide.createIcons();

// ===== FUNÇÕES DO CARROSSEL DE DEPOIMENTOS =====

// Função para mostrar depoimento específico
function showTestimonial(index) {
    // Remove classe active de todos os depoimentos
    const testimonialElements = document.querySelectorAll('.testimonial');
    testimonialElements.forEach(testimonial => {
        testimonial.classList.remove('active');
    });
    
    // Remove classe active de todos os indicadores
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach(indicator => {
        indicator.classList.remove('active');
    });
    
    // Atualiza o conteúdo do depoimento ativo
    const activeTestimonial = document.querySelector('.testimonial');
    const testimonial = testimonials[index];
    
    // Gera as estrelas
    const stars = '★'.repeat(testimonial.rating);
    
    // Atualiza o HTML do depoimento
    activeTestimonial.innerHTML = `
    <div class="stars">${stars}</div>
        <blockquote>"${testimonial.text}"</blockquote>
    <div class="author">
        <div class="author-avatar">
            <img src="${testimonial.image}" alt="${testimonial.name}">
        </div>
        <div class="author-info">
            <p class="author-name">${testimonial.name}</p>
            <p class="author-age">${testimonial.age} anos</p>
        </div>
    </div>
    `;
    
    // Adiciona classe active ao depoimento e indicador atuais
    activeTestimonial.classList.add('active');
    if (indicators[index]) {
        indicators[index].classList.add('active');
    }
}

// Função para próximo depoimento
function nextTestimonial() {
    currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
    showTestimonial(currentTestimonialIndex);
}

// Função para depoimento anterior
function prevTestimonial() {
    currentTestimonialIndex = (currentTestimonialIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonialIndex);
}

// Função para ir para depoimento específico (indicadores)
function currentTestimonial(index) {
    currentTestimonialIndex = index;
    showTestimonial(currentTestimonialIndex);
}

// ===== FUNÇÕES DO FAQ =====

// Função para alternar FAQ
function toggleFAQ(index) {
    const faqItems = document.querySelectorAll('.faq-item');
    const faqItem = faqItems[index];
    const isActive = faqItem.classList.contains('active');
    
    // Fecha todos os FAQs
    faqItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Se não estava ativo, abre o clicado
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// ===== FUNÇÕES DE NAVEGAÇÃO SUAVE =====

// Função para scroll suave
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const elementPosition = element.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

// ===== FUNÇÕES DE INICIALIZAÇÃO =====

// Função para inicializar a página
function initializePage() {
    // Inicializa o primeiro depoimento
    showTestimonial(0);
    
    // Adiciona event listeners para navegação suave
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            smoothScroll(target);
        });
    });
    
    // Auto-rotação dos depoimentos (opcional)
    // setInterval(nextTestimonial, 5000); // Muda a cada 5 segundos
}

// ===== FUNÇÕES DE SCROLL E ANIMAÇÕES =====

// Função para detectar elementos visíveis na tela
function isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Função para animar elementos quando entram na tela
function animateOnScroll() {
    const animatedElements = document.querySelectorAll('.benefit-card, .advantage-item, .step');
    
    animatedElements.forEach(element => {
        if (isElementInViewport(element)) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// ===== FUNÇÕES DE CTAs =====

// Função para lidar com cliques nos CTAs
function handleCTAClick(ctaType) {
    let url = 'https://seudominio.com/checkout.html'; // destino padrão

    switch(ctaType) {
        case 'hero':
            url = 'https://pay.shilajittech.online/checkout?product=95380158-7f77-11f0-bf90-46da4690ad53';
            break;
        case 'usage':
            url = 'https://pay.shilajittech.online/checkout?product=95380158-7f77-11f0-bf90-46da4690ad53';
            break;
        case 'comprar':
            url = 'https://pay.shilajittech.online/checkout?product=95380158-7f77-11f0-bf90-46da4690ad53';
            break;
    }

    window.open(url, '_blank'); // abre nova aba
}

// ===== EVENT LISTENERS =====

// Inicializa quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    
    // Adiciona event listeners para os CTAs
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-primary-video, .cta-button-large');
    ctaButtons.forEach((button, index) => {
    button.addEventListener('click', function() {
        let ctaType = 'generic';
        if (this.closest('.hero')) ctaType = 'hero';
        else if (this.closest('.usage')) ctaType = 'usage'; // Corrigido para 'usage'
        else if (this.closest('.comprar-section')) ctaType = 'comprar';
        
        console.log(`Botão clicado: ${this.className}, Tipo: ${ctaType}`); // Depuração
        handleCTAClick(ctaType);
    });
});
    
    // Event listener para scroll (animações)
    window.addEventListener('scroll', animateOnScroll);
    
    // Inicializa animações
    animateOnScroll();
});

// ===== FUNÇÕES UTILITÁRIAS =====

// Função para detectar dispositivo móvel
function isMobile() {
    return window.innerWidth <= 768;
}

// Função para debounce (otimização de performance)
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Aplica debounce no scroll para melhor performance
const debouncedAnimateOnScroll = debounce(animateOnScroll, 10);
window.addEventListener('scroll', debouncedAnimateOnScroll);

// ===== FUNÇÕES DE TRACKING (OPCIONAL) =====

// Função para tracking de eventos (Google Analytics, Facebook Pixel, etc.)
function trackEvent(eventName, eventData = {}) {
    // Exemplo para Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
    
    // Exemplo para Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, eventData);
    }
    
    console.log(`Evento rastreado: ${eventName}`, eventData);
}

// ===== CONFIGURAÇÕES DE PERFORMANCE =====

// Lazy loading para imagens (quando implementadas)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Inicializa lazy loading quando disponível
if ('IntersectionObserver' in window) {
    document.addEventListener('DOMContentLoaded', lazyLoadImages);
}

// Função para configurar os textos nas linhas diagonais
function setupDiagonalText() {
    const diagonalLines = document.querySelectorAll('.diagonal-line');
    
    // Listas de textos para cada linha
    const textsDiagonal1 = ['Disciplina', 'Transformação', 'Hábitos', 'Conquista'];
    const textsDiagonal2 = ['Transformação', 'Disciplina', 'Conquista', 'Hábitos'];
    
    diagonalLines.forEach((line, index) => {
        const texts = index === 0 ? textsDiagonal1 : textsDiagonal2; // Escolhe a lista de textos
        const lineWidth = window.innerWidth * 1.2; // 120% da largura da tela
        const textWidth = 120; // Estimativa da largura média de cada texto (ajuste conforme necessário)
        const textCount = Math.ceil((lineWidth * 2) / (textWidth + 30)); // Inclui margem de 30px
        
        // Limpa o conteúdo existente
        line.innerHTML = '';
        
        // Adiciona textos duas vezes para loop contínuo
        for (let i = 0; i < textCount * 2; i++) {
            const textElement = document.createElement('span');
            textElement.className = 'line-text';
            textElement.textContent = texts[i % texts.length]; // Alterna entre os textos
            line.appendChild(textElement);
        }
        
        // Armazena a largura total da primeira sequência para a animação
        line.dataset.textSequenceWidth = (textCount * (textWidth + 30)) + 'px';
    });
    
    // Ajusta a animação para usar a largura da sequência
    document.querySelectorAll('.diagonal-line').forEach(line => {
        const sequenceWidth = parseFloat(line.dataset.textSequenceWidth);
        line.style.animation = `infinite-scroll 20s linear infinite`;
        line.style.setProperty('--sequence-width', `-${sequenceWidth}px`);
    });
}

// Configuração inicial e ao redimensionar
document.addEventListener('DOMContentLoaded', () => {
    setupDiagonalText();
    window.addEventListener('resize', setupDiagonalText);
});

// Tabs da seção About
document.querySelectorAll(".tab-button").forEach(button => {
  button.addEventListener("click", () => {
    const tabId = button.getAttribute("data-tab");

    // Remove "active" de todos
    document.querySelectorAll(".tab-button").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(content => content.classList.remove("active"));

    // Ativa o clicado
    button.classList.add("active");
    document.getElementById(tabId).classList.add("active");
  });
});

// No final do initializePage()
if (isMobile()) {
    // Pausa auto-rotação de testimonials se for mobile
    // clearInterval(autoRotationInterval); // Se você ativar o setInterval

    // Simplifica animações
    document.querySelectorAll('.diagonal-line').forEach(line => {
        line.style.animation = 'none';
    });
}

// Atualize a função isMobile() para disparar resize
window.addEventListener('resize', () => {
    if (isMobile()) {
        // Lógica similar acima
    }
});