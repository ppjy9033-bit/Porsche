document.addEventListener('DOMContentLoaded', () => {
    
    // 1. 스크롤 헤더 효과 (통합 정리)
    const header = document.querySelector('.p-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
            header.style.padding = "10px 0";
            header.style.background = "rgba(0, 0, 0, 0.95)";
        } else {
            header.classList.remove('scrolled');
            header.style.padding = "20px 0";
            header.style.background = "rgba(0, 0, 0, 0.8)";
        }
    });

    // 2. 섹션 나타나기 효과 (Scroll Reveal)
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.p-model-item, .p-section-title, .p-about-img');
    revealElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(50px)";
        el.style.transition = "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
        observer.observe(el);
    });

    // 3. 모바일 메뉴 슬라이드 기능 (추가됨)
    const menuBtn = document.getElementById('menuBtn');
    const closeBtn = document.getElementById('closeBtn');
    const menuOverlay = document.getElementById('menuOverlay');

    // 요소가 존재할 때만 실행 (에러 방지)
    if (menuBtn && closeBtn && menuOverlay) {
        menuBtn.addEventListener('click', () => {
            menuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; 
        });

        closeBtn.addEventListener('click', () => {
            menuOverlay.classList.remove('active');
            document.body.style.overflow = 'auto'; 
        });

        menuOverlay.addEventListener('click', (e) => {
            if (e.target === menuOverlay) {
                menuOverlay.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
}); // DOMContentLoaded 끝
