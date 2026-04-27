// 다크모드 — OS 시스템 설정과 이전 선택값을 함께 고려
// (사용자가 명시적으로 선택한 값이 있으면 그걸 우선 적용)
(function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = saved ? saved === 'dark' : prefersDark;
  document.documentElement.classList.toggle('dark', isDark);
})();

document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const header = document.getElementById('site-header');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
  const sections = document.querySelectorAll('main section[id]');

  // ===== 다크모드 토글 =====
  themeToggle?.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  // ===== 모바일 메뉴 토글 =====
  // max-height를 동적으로 계산해 애니메이션 — scrollHeight를 써야 콘텐츠 양에 관계없이 부드럽게 동작
  menuToggle?.addEventListener('click', () => {
    const isOpen = mobileMenu.style.maxHeight && mobileMenu.style.maxHeight !== '0px';
    mobileMenu.style.maxHeight = isOpen ? '0px' : mobileMenu.scrollHeight + 'px';
  });

  // 모바일 메뉴 링크 클릭 시 자동으로 닫기
  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.style.maxHeight = '0px';
    });
  });

  // ===== 스크롤 시 헤더 스타일 변경 =====
  const onScroll = () => {
    if (window.scrollY > 10) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ===== 스크롤 리빌 애니메이션 =====
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // ===== 현재 섹션에 해당하는 네비 링크 활성화 =====
  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    // 뷰포트 중앙 근처 섹션을 활성으로 잡기 위해 rootMargin 조정
    { rootMargin: '-40% 0px -55% 0px' }
  );
  sections.forEach((section) => activeObserver.observe(section));
});
