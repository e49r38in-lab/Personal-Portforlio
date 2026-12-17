/**
 * 김지현 (Jihyun Kim) Portfolio - Main Script
 * Version: 1.0
 */

document.addEventListener('DOMContentLoaded', () => {
    // 내비게이션 메뉴 부드러운 스크롤 (Smooth Scroll)
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    console.log('포트폴리오 시스템이 준비되었습니다.');
});
