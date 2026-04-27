// 다크 모드 토글 — localStorage 우선, 없으면 시스템 설정 반영
const initDarkMode = () => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');

  const apply = (isDark) => {
    root.classList.toggle('dark', isDark);
    toggle?.setAttribute('aria-pressed', String(isDark));
  };

  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  apply(stored === 'dark' || (!stored && prefersDark));

  toggle?.addEventListener('click', () => {
    const next = !root.classList.contains('dark');
    apply(next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  });
};

// 모바일 햄버거 메뉴 — 링크 클릭 시 자동 닫힘
const initMobileMenu = () => {
  const button = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!button || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle('hidden', !open);
    button.setAttribute('aria-expanded', String(open));
  };

  button.addEventListener('click', () => {
    setOpen(menu.classList.contains('hidden'));
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
};

// 스크롤 스파이 — 현재 보이는 섹션에 해당하는 네비 링크 강조
const initScrollSpy = () => {
  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('[data-nav-link]');
  if (!sections.length || !links.length) return;

  const setActive = (id) => {
    links.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        .slice(0, 1)
        .forEach((entry) => setActive(entry.target.id));
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
  );

  sections.forEach((section) => observer.observe(section));
};

// 스크롤 진입 시 페이드인
const initScrollAnimations = () => {
  const elements = document.querySelectorAll('.fade-in');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
};

// 현재 연도 — 푸터 저작권 표기에 사용
const initCurrentYear = () => {
  const el = document.getElementById('current-year');
  if (el) el.textContent = String(new Date().getFullYear());
};

document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  initMobileMenu();
  initScrollSpy();
  initScrollAnimations();
  initCurrentYear();
});
