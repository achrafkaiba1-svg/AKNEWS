// script.js

// Translations Object
const translations = {
    ar: {
        home: "الرئيسية",
        politics: "سياسة",
        tech: "تكنولوجيا",
        sports: "رياضة",
        culture: "ثقافة",
        economy: "اقتصاد",
        subscribe: "اشترك",
        breaking: "عاجل",
        latest: "آخر الأخبار",
        viewAll: "عرض الكل",
        loadMore: "تحميل المزيد",
        newsletterTitle: "اشترك في نشرتنا الإخبارية",
        newsletterDesc: "احصل على أهم الأخبار والتحديثات مباشرة إلى بريدك الإلكتروني",
        emailPlaceholder: "أدخل بريدك الإلكتروني",
        subscribeBtn: "اشترك الآن",
        comments: "التعليقات والمناقشة",
        postComment: "نشر التعليق",
        footerDesc: "منصة إخبارية مستقلة تقدم الحقيقة بموضوعية وشفافية. نغطي أهم الأحداث المحلية والعالمية.",
        quickLinks: "روابط سريعة",
        about: "من نحن",
        contact: "اتصل بنا",
        privacy: "سياسة الخصوصية",
        contactUs: "تواصل معنا",
        rights: "جميع الحقوق محفوظة",
        subscribeTitle: "اشترك في AKNEWS",
        subscribeDesc: "احصل على إشعارات فورية بأهم الأخبار",
        confirmSubscribe: "تأكيد الاشتراك",
        suggestTitle: "اقترح عنواناً بديلاً",
        suggestDesc: "ساعدنا في تحسين عناويننا",
        sendSuggestion: "إرسال الاقتراح",
        toastSubscribe: "تم الاشتراك بنجاح! ✓",
        toastComment: "تم نشر تعليقك بنجاح! ✓",
        toastSuggestion: "شكراً لاقتراحك! سنتابعه قريباً ✓"
    },
    en: {
        home: "Home",
        politics: "Politics",
        tech: "Technology",
        sports: "Sports",
        culture: "Culture",
        economy: "Economy",
        subscribe: "Subscribe",
        breaking: "Breaking",
        latest: "Latest News",
        viewAll: "View All",
        loadMore: "Load More",
        newsletterTitle: "Subscribe to our Newsletter",
        newsletterDesc: "Get the latest news and updates directly to your email",
        emailPlaceholder: "Enter your email",
        subscribeBtn: "Subscribe Now",
        comments: "Comments & Discussion",
        postComment: "Post Comment",
        footerDesc: "An independent news platform delivering truth with objectivity and transparency. Covering major local and global events.",
        quickLinks: "Quick Links",
        about: "About Us",
        contact: "Contact",
        privacy: "Privacy Policy",
        contactUs: "Contact Us",
        rights: "All Rights Reserved",
        subscribeTitle: "Subscribe to AKNEWS",
        subscribeDesc: "Get instant notifications for breaking news",
        confirmSubscribe: "Confirm Subscription",
        suggestTitle: "Suggest an Alternative Title",
        suggestDesc: "Help us improve our headlines",
        sendSuggestion: "Send Suggestion",
        toastSubscribe: "Subscribed successfully! ✓",
        toastComment: "Comment posted successfully! ✓",
        toastSuggestion: "Thanks for your suggestion! We'll review it soon ✓"
    },
    fr: {
        home: "Accueil",
        politics: "Politique",
        tech: "Technologie",
        sports: "Sport",
        culture: "Culture",
        economy: "Économie",
        subscribe: "S'abonner",
        breaking: "Urgent",
        latest: "Dernières Nouvelles",
        viewAll: "Voir Tout",
        loadMore: "Charger Plus",
        newsletterTitle: "Abonnez-vous à notre Newsletter",
        newsletterDesc: "Recevez les dernières nouvelles directement dans votre email",
        emailPlaceholder: "Entrez votre email",
        subscribeBtn: "S'abonner",
        comments: "Commentaires et Discussion",
        postComment: "Publier",
        footerDesc: "Une plateforme d'information indépendante livrant la vérité avec objectivité et transparence.",
        quickLinks: "Liens Rapides",
        about: "À Propos",
        contact: "Contact",
        privacy: "Politique de Confidentialité",
        contactUs: "Contactez-nous",
        rights: "Tous Droits Réservés",
        subscribeTitle: "Abonnez-vous à AKNEWS",
        subscribeDesc: "Recevez des notifications instantanées",
        confirmSubscribe: "Confirmer",
        suggestTitle: "Suggérer un Titre Alternatif",
        suggestDesc: "Aidez-nous à améliorer nos titres",
        sendSuggestion: "Envoyer",
        toastSubscribe: "Abonnement réussi! ✓",
        toastComment: "Commentaire publié! ✓",
        toastSuggestion: "Merci pour votre suggestion! ✓"
    },
    es: {
        home: "Inicio",
        politics: "Política",
        tech: "Tecnología",
        sports: "Deportes",
        culture: "Cultura",
        economy: "Economía",
        subscribe: "Suscribirse",
        breaking: "Urgente",
        latest: "Últimas Noticias",
        viewAll: "Ver Todo",
        loadMore: "Cargar Más",
        newsletterTitle: "Suscríbete a nuestro Boletín",
        newsletterDesc: "Recibe las últimas noticias directamente en tu email",
        emailPlaceholder: "Ingresa tu email",
        subscribeBtn: "Suscribirse",
        comments: "Comentarios y Discusión",
        postComment: "Publicar",
        footerDesc: "Una plataforma de noticias independiente que entrega la verdad con objetividad y transparencia.",
        quickLinks: "Enlaces Rápidos",
        about: "Nosotros",
        contact: "Contacto",
        privacy: "Política de Privacidad",
        contactUs: "Contáctanos",
        rights: "Todos los Derechos Reservados",
        subscribeTitle: "Suscríbete a AKNEWS",
        subscribeDesc: "Recibe notificaciones instantáneas",
        confirmSubscribe: "Confirmar",
        suggestTitle: "Sugerir un Título Alternativo",
        suggestDesc: "Ayúdanos a mejorar nuestros titulares",
        sendSuggestion: "Enviar",
        toastSubscribe: "¡Suscripción exitosa! ✓",
        toastComment: "¡Comentario publicado! ✓",
        toastSuggestion: "¡Gracias por tu sugerencia! ✓"
    },
    de: {
        home: "Startseite",
        politics: "Politik",
        tech: "Technologie",
        sports: "Sport",
        culture: "Kultur",
        economy: "Wirtschaft",
        subscribe: "Abonnieren",
        breaking: "Eilmeldung",
        latest: "Neueste Nachrichten",
        viewAll: "Alle Anzeigen",
        loadMore: "Mehr Laden",
        newsletterTitle: "Abonniere unseren Newsletter",
        newsletterDesc: "Erhalte die neuesten Nachrichten direkt in deine Email",
        emailPlaceholder: "Email eingeben",
        subscribeBtn: "Abonnieren",
        comments: "Kommentare & Diskussion",
        postComment: "Kommentieren",
        footerDesc: "Eine unabhängige Nachrichtenplattform, die Wahrheit mit Objektivität und Transparenz liefert.",
        quickLinks: "Schnelllinks",
        about: "Über Uns",
        contact: "Kontakt",
        privacy: "Datenschutz",
        contactUs: "Kontaktiere Uns",
        rights: "Alle Rechte Vorbehalten",
        subscribeTitle: "Abonniere AKNEWS",
        subscribeDesc: "Erhalte sofortige Benachrichtigungen",
        confirmSubscribe: "Bestätigen",
        suggestTitle: "Alternativen Titel Vorschlagen",
        suggestDesc: "Hilf uns, unsere Überschriften zu verbessern",
        sendSuggestion: "Senden",
        toastSubscribe: "Erfolgreich abonniert! ✓",
        toastComment: "Kommentar veröffentlicht! ✓",
        toastSuggestion: "Danke für deinen Vorschlag! ✓"
    }
};

// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const langToggle = document.getElementById('langToggle');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const subscribeBtn = document.getElementById('subscribeBtn');
const subscribeModal = document.getElementById('subscribeModal');
const closeModal = document.getElementById('closeModal');
const suggestModal = document.getElementById('suggestModal');
const closeSuggestModal = document.getElementById('closeSuggestModal');
const toast = document.getElementById('toast');
const newsGrid = document.getElementById('newsGrid');
const loadMoreBtn = document.getElementById('loadMore');

// State
let currentLang = 'ar';
let currentTheme = localStorage.getItem('theme') || 'light';
let articleCount = 6;
let currentCategory = 'home'; // Track current category filter

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    initEventListeners();
    initTicker();
    loadComments();
});

// Theme Functions
function initTheme() {
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
    }
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
}

// Language Functions
function initLanguage() {
    const savedLang = localStorage.getItem('language') || 'ar';
    changeLanguage(savedLang);
}

function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    // Update HTML direction
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    
    // Update current language display
    document.querySelector('.current-lang').textContent = lang.toUpperCase();
    
    // Update all translatable elements
    document.querySelectorAll('[data-lang]').forEach(element => {
        const key = element.getAttribute('data-lang');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-lang-placeholder]').forEach(element => {
        const key = element.getAttribute('data-lang-placeholder');
        if (translations[lang] && translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });
    
    // Update document font
    if (lang === 'ar') {
        document.body.style.fontFamily = 'var(--font-arabic)';
    } else {
        document.body.style.fontFamily = 'var(--font-latin)';
    }
}

// Event Listeners
function initEventListeners() {
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Language toggle
    document.querySelectorAll('.lang-dropdown button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            changeLanguage(e.target.getAttribute('data-lang'));
        });
    });
    
    // Mobile menu
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
    
    // Subscribe modal
    subscribeBtn.addEventListener('click', () => {
        subscribeModal.classList.add('active');
    });
    
    closeModal.addEventListener('click', () => {
        subscribeModal.classList.remove('active');
    });
    
    // Suggest modal close
    closeSuggestModal.addEventListener('click', () => {
        suggestModal.classList.remove('active');
    });
    
    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target === subscribeModal) {
            subscribeModal.classList.remove('active');
        }
        if (e.target === suggestModal) {
            suggestModal.classList.remove('active');
        }
    });
    
    // Newsletter form
    document.getElementById('newsletterForm').addEventListener('submit', handleNewsletterSubmit);
    document.getElementById('modalSubscribeForm').addEventListener('submit', handleNewsletterSubmit);
    
    // Comment form
    document.getElementById('commentForm').addEventListener('submit', handleCommentSubmit);
    
    // Suggest form
    document.getElementById('suggestForm').addEventListener('submit', handleSuggestSubmit);
    
    // Suggest title buttons
    document.querySelectorAll('.suggest-title-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const articleId = e.currentTarget.getAttribute('data-id');
            document.getElementById('suggestArticleId').value = articleId;
            suggestModal.classList.add('active');
        });
    });
    
    // Load more
    loadMoreBtn.addEventListener('click', loadMoreArticles);
    
    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
    
    // Category filtering for navigation links
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const category = this.getAttribute('href').substring(1); // Remove #
            filterNewsByCategory(category);
            updateActiveNavLink(this);
        });
    });
    
    // Logo click to go to homepage
    document.querySelector('.logo').addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        filterNewsByCategory('home');
        updateActiveNavLink(document.querySelector('.nav-link[href="#home"]'));
    });
    
    // Navigation active state
    window.addEventListener('scroll', updateActiveNav);
}

// Form Handlers
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Simulate API call
    setTimeout(() => {
        showToast(translations[currentLang].toastSubscribe, 'success');
        e.target.reset();
        subscribeModal.classList.remove('active');
        
        // Store subscription in localStorage
        let subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]');
        subscribers.push({ email, date: new Date().toISOString() });
        localStorage.setItem('subscribers', JSON.stringify(subscribers));
    }, 500);
}

function handleCommentSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('commentName').value;
    const text = document.getElementById('commentText').value;
    
    const comment = {
        name,
        text,
        date: new Date().toLocaleDateString(currentLang === 'ar' ? 'ar-MA' : 'en-US'),
        id: Date.now()
    };
    
    // Save to localStorage
    let comments = JSON.parse(localStorage.getItem('comments') || '[]');
    comments.unshift(comment);
    localStorage.setItem('comments', JSON.stringify(comments));
    
    // Add to UI
    addCommentToUI(comment);
    
    showToast(translations[currentLang].toastComment, 'success');
    e.target.reset();
}

function handleSuggestSubmit(e) {
    e.preventDefault();
    const articleId = document.getElementById('suggestArticleId').value;
    const title = document.getElementById('suggestedTitle').value;
    const reason = document.getElementById('suggestReason').value;
    
    // Store suggestion
    let suggestions = JSON.parse(localStorage.getItem('suggestions') || '[]');
    suggestions.push({ articleId, title, reason, date: new Date().toISOString() });
    localStorage.setItem('suggestions', JSON.stringify(suggestions));
    
    showToast(translations[currentLang].toastSuggestion, 'success');
    e.target.reset();
    suggestModal.classList.remove('active');
}

// Comments Functions
function loadComments() {
    const comments = JSON.parse(localStorage.getItem('comments') || '[]');
    const commentsList = document.getElementById('commentsList');
    
    // Clear existing except the first two dummy ones if they exist
    commentsList.innerHTML = '';
    
    comments.forEach(comment => addCommentToUI(comment));
}

function addCommentToUI(comment) {
    const commentsList = document.getElementById('commentsList');
    const commentDiv = document.createElement('div');
    commentDiv.className = 'comment';
    commentDiv.innerHTML = `
        <div class="comment-header">
            <strong>${escapeHtml(comment.name)}</strong>
            <span>${comment.date}</span>
        </div>
        <p>${escapeHtml(comment.text)}</p>
    `;
    commentsList.insertBefore(commentDiv, commentsList.firstChild);
}

// Load More Articles
function loadMoreArticles() {
    const categories = ['politics', 'tech', 'sports', 'culture', 'economy'];
    const categoryTitles = {
        politics: [
            "قمة عربية طارئة لمناقشة التطورات الإقليمية",
            "انتخابات برلمانية جديدة في دولة مجاورة",
            "اتفاقية سلام تاريخية بين دولتين متنازعتين"
        ],
        tech: [
            "روبوتات ذكية تدخل المستشفيات المغربية",
            "تطبيق مغربي جديد يحصل على تمويل مليوني دولار",
            "المغرب يطلق قمراً صناعياً للاستشعار عن بعد"
        ],
        sports: [
            "المنتخب المغربي يستعد لمواجهة مصيرية في التصفيات",
            "بطولة العالم للألعاب الإلكترونية تصل إلى الرباط",
            "نتائج مثيرة في الدوري المغربي الجولة 20"
        ],
        culture: [
            "مهرجان فني دولي ينطلق في مراكش بمشاركة 40 دولة",
            "افتتاح متحف جديد للفن المعاصر في الدار البيضاء",
            "اكتشاف أثري جديد في جنوب المغرب يعيد كتابة التاريخ"
        ],
        economy: [
            "الدرهم المغربي يحقق استقراراً أمام العملات الأجنبية",
            "شركات النفط العالمية تستثمر في الطاقة المتجددة",
            "تقرير بنك المغرب يكشف مؤشرات اقتصادية إيجابية"
        ]
    };
    
    let selectedCategory = currentCategory;
    if (selectedCategory === 'home') {
        selectedCategory = categories[Math.floor(Math.random() * categories.length)];
    }
    
    const titles = categoryTitles[selectedCategory] || categoryTitles['politics'];
    
    for (let i = 0; i < 3; i++) {
        const title = titles[i % titles.length];
        const article = document.createElement('article');
        article.className = 'news-card';
        article.setAttribute('data-category', selectedCategory);
        article.innerHTML = `
            <div class="card-image">
                <img src="https://images.unsplash.com/photo-${1500000000000 + articleCount}?w=400&h=300&fit=crop" alt="خبر">
                <span class="category-badge ${selectedCategory}">${translations[currentLang][selectedCategory] || selectedCategory}</span>
            </div>
            <div class="card-content">
                <h3>${title}</h3>
                <p>تفاصيل الخبر والمعلومات الكاملة عن هذا الحدث المهم...</p>
                <div class="card-meta">
                    <span>منذ ${articleCount} ساعات</span>
                    <button class="suggest-title-btn" data-id="${articleCount}" title="اقترح عنواناً بديلاً">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        
        // Add event listener to new suggest button
        const suggestBtn = article.querySelector('.suggest-title-btn');
        suggestBtn.addEventListener('click', (e) => {
            document.getElementById('suggestArticleId').value = articleCount;
            suggestModal.classList.add('active');
        });
        
        newsGrid.appendChild(article);
        articleCount++;
    }
    
    // Animate new items
    const newCards = newsGrid.querySelectorAll('.news-card:nth-last-child(-n+3)');
    newCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// News Ticker
function initTicker() {
    const ticker = document.getElementById('tickerItems');
    if (!ticker) return;
    
    // Clone items for infinite scroll
    const items = ticker.innerHTML;
    ticker.innerHTML = items + items;
}

// Toast Notification
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Fetch content function (simulated API call)
async function fetchNewsByCategory(category) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Simulated API response
    const mockData = {
        politics: [
            { title: "قمة عربية طارئة لمناقشة التطورات الإقليمية", excerpt: "قادة الدول العربية يجتمعون لبحث سبل مواجهة التحديات المشتركة..." },
            { title: "انتخابات برلمانية جديدة في دولة مجاورة", excerpt: "الاستعدادات جارية للانتخابات البرلمانية المقبلة..." }
        ],
        tech: [
            { title: "روبوتات ذكية تدخل المستشفيات المغربية", excerpt: "تجربة pioneers في مجال الرعاية الصحية الذكية..." },
            { title: "تطبيق مغربي جديد يحصل على تمويل مليوني دولار", excerpt: "نجاح startup مغربي في جذب استثمارات دولية..." }
        ],
        sports: [
            { title: "المنتخب المغربي يستعد لمواجهة مصيرية", excerpt: "تحضيرات مكثفة للتصفيات القادمة..." },
            { title: "بطولة العالم للألعاب الإلكترونية تصل إلى الرباط", excerpt: "حدث رياضي إلكتروني كبير في المغرب..." }
        ],
        culture: [
            { title: "مهرجان فني دولي في مراكش", excerpt: "مشاركة 40 دولة في المهرجان الفني..." },
            { title: "افتتاح متحف جديد للفن المعاصر", excerpt: "تحف فنية نادرة في الدار البيضاء..." }
        ],
        economy: [
            { title: "الدرهم المغربي يحقق استقراراً", excerpt: "مؤشرات اقتصادية إيجابية من بنك المغرب..." },
            { title: "شركات النفط تستثمر في الطاقة المتجددة", excerpt: "تحول في استراتيجيات الطاقة العالمية..." }
        ]
    };
    
    return mockData[category] || [];
}

function updateActiveNavLink(activeLink) {
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe news cards
setTimeout(() => {
    document.querySelectorAll('.news-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}, 100);

// Service Worker Registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('data:text/javascript,').catch(() => {
            // Silent fail - not critical for basic functionality
        });
    });
}

// Export for potential module use
window.AKNEWS = {
    changeLanguage,
    toggleTheme,
    showToast
};