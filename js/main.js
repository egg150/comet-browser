// ============================================
// COMET LANDING PAGE - JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });

        // Close mobile menu when clicking on a link
        const mobileMenuLinks = mobileMenu.querySelectorAll('a');
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // ============================================
    // FAQ ACCORDION
    // ============================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');

        question.addEventListener('click', function() {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    const otherIcon = otherItem.querySelector('.faq-icon');
                    otherAnswer.classList.remove('active');
                    otherIcon.classList.remove('rotate');
                }
            });

            // Toggle current item
            answer.classList.toggle('active');
            icon.classList.toggle('rotate');
        });
    });

    // ============================================
    // SMOOTH SCROLLING
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip if href is just "#"
            if (href === '#') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // SCROLL REVEAL ANIMATION
    // ============================================
    const revealElements = document.querySelectorAll('.feature-card, .twitter-card');

    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                revealOnScroll.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealOnScroll.observe(element);
    });

    // ============================================
    // HEADER SCROLL EFFECT
    // ============================================
    const header = document.querySelector('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add shadow when scrolling
        if (currentScroll > 10) {
            header.classList.add('shadow-lg');
        } else {
            header.classList.remove('shadow-lg');
        }

        lastScroll = currentScroll;
    });

    // ============================================
    // CTA BUTTON CLICK TRACKING
    // ============================================
    const ctaButtons = document.querySelectorAll('[href="#download"]');

    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Track CTA clicks (integrate with your analytics)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    'event_category': 'CTA',
                    'event_label': this.textContent.trim(),
                    'value': 1
                });
            }

            console.log('CTA Clicked:', this.textContent.trim());
        });
    });

    // ============================================
    // LANGUAGE SELECTOR WITH SMART AUTO-TRANSLATE
    // ============================================
    const languageSelector = document.getElementById('languageSelector');

    // Smart Auto-Translate Function
    function smartAutoTranslate(lang) {
        if (!translations || !translations[lang]) {
            console.warn('Translation not found for language:', lang);
            return;
        }

        const trans = translations[lang];

        // Navigation Menu
        const navLinks = document.querySelectorAll('header nav a');
        const navTexts = {
            'Features': 'nav.features',
            'Rewards': 'nav.rewards',
            'Reviews': 'nav.reviews',
            'FAQ': 'nav.faq',
            'Get Started': 'nav.getStarted',
            '功能特性': 'nav.features',
            '奖励计划': 'nav.rewards',
            '用户评价': 'nav.reviews',
            '常见问题': 'nav.faq',
            '立即开始': 'nav.getStarted',
            '機能': 'nav.features',
            '報酬': 'nav.rewards',
            'レビュー': 'nav.reviews',
            'よくある質問': 'nav.faq',
            '始める': 'nav.getStarted'
        };

        navLinks.forEach(link => {
            const currentText = link.textContent.trim();
            const key = navTexts[currentText];
            if (key && trans[key]) {
                link.textContent = trans[key];
            }
        });

        // Hero Section
        const heroH1 = document.querySelector('#hero h1');
        if (heroH1) {
            const span1 = heroH1.querySelector('span:first-child');
            const span2 = heroH1.querySelector('span:last-child');
            if (span1 && trans['hero.title1']) {
                span1.textContent = trans['hero.title1'];
            }
            if (span2 && trans['hero.title2']) {
                span2.textContent = trans['hero.title2'];
            }
        }

        const heroSubtitle = document.querySelector('#hero p.text-xl');
        if (heroSubtitle && trans['hero.subtitle']) {
            heroSubtitle.innerHTML = trans['hero.subtitle'];
        }

        const heroCTA = document.querySelector('#heroCTA');
        if (heroCTA && trans['hero.cta']) {
            heroCTA.textContent = trans['hero.cta'];
        }

        const heroBonus = document.querySelector('#hero p.text-lg.text-gray-600');
        if (heroBonus && trans['hero.bonus']) {
            heroBonus.innerHTML = trans['hero.bonus'];
        }

        // Trust Badges
        const badges = document.querySelectorAll('#hero .bg-white.px-6.py-3.rounded-lg');
        if (badges.length >= 3) {
            // Badge 1
            const badge1Title = badges[0].querySelector('.font-bold.text-lg');
            const badge1Subtitle = badges[0].querySelector('.text-sm.text-gray-600');
            if (badge1Subtitle && trans['hero.badge1.subtitle']) {
                badge1Subtitle.textContent = trans['hero.badge1.subtitle'];
            }

            // Badge 2
            const badge2Title = badges[1].querySelector('.font-bold.text-lg');
            const badge2Subtitle = badges[1].querySelector('.text-sm.text-gray-600');
            if (badge2Title && trans['hero.badge2.title']) {
                badge2Title.textContent = trans['hero.badge2.title'];
            }
            if (badge2Subtitle && trans['hero.badge2.subtitle']) {
                badge2Subtitle.textContent = trans['hero.badge2.subtitle'];
            }

            // Badge 3
            const badge3Title = badges[2].querySelector('.font-bold.text-lg');
            const badge3Subtitle = badges[2].querySelector('.text-sm.text-gray-600');
            if (badge3Title && trans['hero.badge3.title']) {
                badge3Title.textContent = trans['hero.badge3.title'];
            }
            if (badge3Subtitle && trans['hero.badge3.subtitle']) {
                badge3Subtitle.textContent = trans['hero.badge3.subtitle'];
            }
        }

        // Features Section Title
        const featuresTitle = document.querySelector('#features h2');
        if (featuresTitle && trans['features.title']) {
            featuresTitle.innerHTML = trans['features.title'];
        }

        // Feature Cards
        const featureCards = document.querySelectorAll('#features .feature-card');
        if (featureCards.length >= 6) {
            for (let i = 1; i <= 6; i++) {
                const card = featureCards[i - 1];
                const title = card.querySelector('h3');
                const desc = card.querySelector('p.text-gray-700');

                if (title && trans[`features.${i}.title`]) {
                    title.textContent = trans[`features.${i}.title`];
                }
                if (desc && trans[`features.${i}.desc`]) {
                    desc.textContent = trans[`features.${i}.desc`];
                }
            }
        }

        // Rewards Section
        const rewardsTitle = document.querySelector('#rewards h2');
        if (rewardsTitle && trans['rewards.title']) {
            rewardsTitle.innerHTML = trans['rewards.title'];
        }

        // Testimonials Section
        const testimonialsTitle = document.querySelector('#testimonials h2');
        if (testimonialsTitle && trans['testimonials.title']) {
            testimonialsTitle.textContent = trans['testimonials.title'];
        }

        // Download Section
        const downloadTitle = document.querySelector('#download h2');
        if (downloadTitle && trans['download.title']) {
            downloadTitle.innerHTML = trans['download.title'];
        }

        // FAQ Section
        const faqTitle = document.querySelector('#faq h2');
        if (faqTitle && trans['faq.title']) {
            faqTitle.textContent = trans['faq.title'];
        }

        // Final CTA Section
        const finalTitle = document.querySelector('.bg-gradient-to-br.from-comet-blue h2');
        if (finalTitle && trans['final.title']) {
            finalTitle.textContent = trans['final.title'];
        }

        const finalSubtitle = document.querySelector('.bg-gradient-to-br.from-comet-blue p.text-xl');
        if (finalSubtitle && trans['final.subtitle']) {
            finalSubtitle.textContent = trans['final.subtitle'];
        }

        // Footer
        const footerTagline = document.querySelector('footer p.text-sm');
        if (footerTagline && trans['footer.tagline']) {
            footerTagline.textContent = trans['footer.tagline'];
        }

        console.log(`✅ Page translated to: ${lang === 'zh' ? '中文' : lang === 'ja' ? '日本語' : 'English'}`);
    }

    if (languageSelector) {
        // Set initial value based on saved preference or default
        const savedLang = localStorage.getItem('preferredLanguage') || 'en';
        languageSelector.value = savedLang;

        // Apply initial translation if not English
        if (savedLang !== 'en' && typeof translations !== 'undefined') {
            smartAutoTranslate(savedLang);
        }

        languageSelector.addEventListener('change', function() {
            const selectedLang = this.value;

            // Translate the page
            if (typeof translations !== 'undefined') {
                smartAutoTranslate(selectedLang);
                localStorage.setItem('preferredLanguage', selectedLang);

                // Show success message
                const toast = document.createElement('div');
                toast.className = 'fixed top-20 right-4 bg-success-green text-white px-6 py-3 rounded-lg shadow-lg z-50';
                toast.innerHTML = `✅ 语言已切换到 ${selectedLang === 'zh' ? '中文' : selectedLang === 'ja' ? '日本語' : 'English'}`;
                document.body.appendChild(toast);

                setTimeout(() => {
                    toast.style.opacity = '0';
                    toast.style.transition = 'opacity 0.5s';
                    setTimeout(() => toast.remove(), 500);
                }, 2000);
            } else {
                console.error('translations object not found. Make sure i18n.js is loaded.');
            }
        });
    }

    // ============================================
    // COPY INVITE LINK FUNCTIONALITY
    // ============================================
    function createCopyLinkButton() {
        const downloadSection = document.getElementById('download');
        if (!downloadSection) return;

        const inviteLink = 'https://pplx.ai/y789164996170'; // Your Comet Browser invite link

        // Create copy button
        const copyButton = document.createElement('button');
        copyButton.className = 'mt-6 px-6 py-3 bg-gray-100 text-gray-800 rounded-lg font-semibold hover:bg-gray-200 transition flex items-center justify-center mx-auto';
        copyButton.innerHTML = '📋 Copy Invite Link';

        copyButton.addEventListener('click', function() {
            navigator.clipboard.writeText(inviteLink).then(() => {
                // Success feedback
                copyButton.innerHTML = '✅ Copied!';
                copyButton.classList.add('bg-success-green', 'text-white');
                copyButton.classList.remove('bg-gray-100', 'text-gray-800');

                setTimeout(() => {
                    copyButton.innerHTML = '📋 Copy Invite Link';
                    copyButton.classList.remove('bg-success-green', 'text-white');
                    copyButton.classList.add('bg-gray-100', 'text-gray-800');
                }, 2000);

                // Track copy event
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'copy_link', {
                        'event_category': 'Engagement',
                        'event_label': 'Invite Link Copied'
                    });
                }
            }).catch(err => {
                console.error('Failed to copy:', err);
                alert('Failed to copy link. Please copy manually: ' + inviteLink);
            });
        });

        // Insert button after download CTA
        const downloadCTA = downloadSection.querySelector('a[href*="INVITE_LINK"]');
        if (downloadCTA && downloadCTA.parentElement) {
            downloadCTA.parentElement.appendChild(copyButton);
        }
    }

    createCopyLinkButton();

    // ============================================
    // COUNTDOWN TIMER (Optional - for urgency)
    // ============================================
    function createCountdownTimer() {
        // Set countdown end date (e.g., 7 days from now)
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + 7);

        const timerElement = document.createElement('div');
        timerElement.className = 'text-center mt-4 font-bold text-warning-orange';
        timerElement.id = 'countdown';

        function updateTimer() {
            const now = new Date().getTime();
            const distance = endDate - now;

            if (distance < 0) {
                timerElement.innerHTML = '⏰ Offer Ended';
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            timerElement.innerHTML = `⏰ Offer ends in: ${days}d ${hours}h ${minutes}m ${seconds}s`;
        }

        // Uncomment to enable countdown
        // const rewardsSection = document.getElementById('rewards');
        // if (rewardsSection) {
        //     rewardsSection.querySelector('.text-center').appendChild(timerElement);
        //     updateTimer();
        //     setInterval(updateTimer, 1000);
        // }
    }

    // createCountdownTimer(); // Uncomment to enable

    // ============================================
    // SCROLL TO TOP BUTTON
    // ============================================
    function createScrollToTopButton() {
        const scrollBtn = document.createElement('button');
        scrollBtn.innerHTML = '↑';
        scrollBtn.className = 'fixed bottom-8 right-8 w-12 h-12 bg-comet-blue text-white rounded-full shadow-lg hover:bg-blue-700 transition opacity-0 pointer-events-none z-50 text-xl font-bold';
        scrollBtn.id = 'scrollToTop';

        document.body.appendChild(scrollBtn);

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollBtn.classList.remove('opacity-0', 'pointer-events-none');
            } else {
                scrollBtn.classList.add('opacity-0', 'pointer-events-none');
            }
        });

        scrollBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    createScrollToTopButton();

    // ============================================
    // LAZY LOADING IMAGES
    // ============================================
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ============================================
    // TRACK OUTBOUND LINKS
    // ============================================
    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const url = this.href;

            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    'event_category': 'Outbound Link',
                    'event_label': url,
                    'transport_type': 'beacon'
                });
            }

            console.log('Outbound link clicked:', url);
        });
    });

    // ============================================
    // FORM VALIDATION (if you add email capture)
    // ============================================
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    // Example email capture form handler
    const emailForms = document.querySelectorAll('form[data-email-capture]');
    emailForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;

            if (!validateEmail(email)) {
                alert('Please enter a valid email address');
                return;
            }

            // Send to your backend/email service
            console.log('Email captured:', email);

            // Show success message
            alert('Thank you! Check your email for the download link.');

            // Track conversion
            if (typeof gtag !== 'undefined') {
                gtag('event', 'conversion', {
                    'event_category': 'Email Capture',
                    'event_label': email
                });
            }
        });
    });

    // ============================================
    // DETECT AD BLOCKERS (Optional)
    // ============================================
    function detectAdBlocker() {
        // Simple ad blocker detection
        const adTest = document.createElement('div');
        adTest.innerHTML = '&nbsp;';
        adTest.className = 'adsbox';
        document.body.appendChild(adTest);

        setTimeout(() => {
            if (adTest.offsetHeight === 0) {
                console.log('Ad blocker detected');
                // You might want to show a message or adjust content
            }
            document.body.removeChild(adTest);
        }, 100);
    }

    // detectAdBlocker(); // Uncomment to enable

    // ============================================
    // PERFORMANCE MONITORING
    // ============================================
    if ('PerformanceObserver' in window) {
        // Measure Largest Contentful Paint
        const lcpObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];

            console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);

            if (typeof gtag !== 'undefined') {
                gtag('event', 'LCP', {
                    'event_category': 'Performance',
                    'value': Math.round(lastEntry.renderTime || lastEntry.loadTime)
                });
            }
        });

        try {
            lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
        } catch (e) {
            console.log('LCP observation not supported');
        }
    }

    // ============================================
    // PREFETCH DOWNLOAD RESOURCES
    // ============================================
    function prefetchDownloadResources() {
        const downloadLink = 'https://pplx.ai/y789164996170';

        // Prefetch the download page when user hovers over CTA
        const ctaButtons = document.querySelectorAll('[href*="download"], [href*="INVITE_LINK"]');

        ctaButtons.forEach(button => {
            button.addEventListener('mouseenter', function() {
                const link = document.createElement('link');
                link.rel = 'prefetch';
                link.href = downloadLink;
                document.head.appendChild(link);
            }, { once: true });
        });
    }

    prefetchDownloadResources();

    // ============================================
    // SOCIAL SHARE FUNCTIONALITY
    // ============================================
    function createSocialShareButtons() {
        const shareData = {
            title: 'Free Comet Browser Invite',
            text: 'Get FREE Perplexity Pro + AI Browser. Limited invite program!',
            url: window.location.href
        };

        // Check if Web Share API is supported
        if (navigator.share) {
            const shareButton = document.createElement('button');
            shareButton.className = 'px-6 py-3 bg-comet-purple text-white rounded-lg font-semibold hover:bg-purple-700 transition';
            shareButton.innerHTML = '🔗 Share This Page';

            shareButton.addEventListener('click', async () => {
                try {
                    await navigator.share(shareData);
                    console.log('Shared successfully');
                } catch (err) {
                    console.log('Error sharing:', err);
                }
            });

            // Add to footer or appropriate location
            // document.querySelector('footer .max-w-7xl').appendChild(shareButton);
        }
    }

    createSocialShareButtons();

    // ============================================
    // INITIALIZE ALL FEATURES
    // ============================================
    console.log('🚀 Comet Landing Page loaded successfully!');
    console.log('📊 Analytics tracking:', typeof gtag !== 'undefined' ? 'Active' : 'Inactive');

    // Track page view
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            'page_title': document.title,
            'page_location': window.location.href
        });
    }
});

// ============================================
// SERVICE WORKER REGISTRATION (Optional - for PWA)
// ============================================
if ('serviceWorker' in navigator) {
    // Uncomment to enable service worker
    // window.addEventListener('load', () => {
    //     navigator.serviceWorker.register('/sw.js')
    //         .then(reg => console.log('Service Worker registered:', reg))
    //         .catch(err => console.log('Service Worker registration failed:', err));
    // });
}

// ============================================
// EXPORT FOR TESTING (if using modules)
// ============================================
// export { validateEmail, detectAdBlocker };
