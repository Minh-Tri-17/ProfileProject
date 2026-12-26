/* =========================================================
   Nguyễn Minh Trí — Personal profile · vanilla JS
   ========================================================= */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  };

  /* -------------------------------------------------------
     i18n — English text lives in the HTML, Vietnamese here
     ------------------------------------------------------- */
  const VI = {
    'nav.about': 'Giới thiệu',
    'nav.experience': 'Kinh nghiệm',
    'nav.projects': 'Dự án',
    'nav.skills': 'Kỹ năng',
    'nav.contact': 'Liên hệ',

    'hero.status': 'Sẵn sàng cho cơ hội mới',
    'hero.intro': 'Lập trình viên Backend với hơn 3 năm kinh nghiệm thiết kế, phát triển và tối ưu các hệ thống doanh nghiệp (ERP, HRIS) bằng hệ sinh thái .NET — mạnh về RESTful API, tối ưu truy vấn SQL Server, Clean Architecture và bảo mật JWT/RBAC.',
    'hero.based': 'Khu vực',
    'hero.location': 'TP. Hồ Chí Minh',
    'hero.time': 'Giờ địa phương',
    'hero.badge': 'Thời gian phản hồi API',
    'hero.scroll': 'Cuộn',

    'btn.cv': 'Tải CV',
    'btn.projects': 'Xem dự án',
    'btn.code': 'Mã nguồn',
    'btn.demo': 'Xem demo',
    'btn.mail': 'Gửi email',

    'stat.years': 'Năm kinh nghiệm',
    'stat.users': 'Người dùng hoạt động',
    'stat.clients': 'Khách hàng doanh nghiệp',
    'stat.api': 'Cải thiện phản hồi API',

    'about.title': 'Tôi xây dựng backend <em>vững vàng</em> dưới tải lớn.',
    'about.p1': 'Tôi là Trí — kỹ sư phần mềm tại EMSC, nơi phần lớn thời gian của tôi gắn với các hệ thống nhân sự được hàng nghìn nhân viên sử dụng mỗi ngày. Tôi tập trung vào phần người dùng ít khi nhìn thấy nhưng luôn cảm nhận được: API contract rõ ràng, truy xuất dữ liệu ổn định và những câu truy vấn vẫn nhanh khi dữ liệu ngày càng lớn.',
    'about.p2': 'Ở phía frontend, tôi làm việc với Angular và TypeScript — điều giúp tôi thiết kế API luôn đặt người sử dụng nó lên trước, và giữ cho việc phối hợp giữa đội backend và frontend luôn ngắn gọn, chính xác.',
    'info.name': 'Họ tên',
    'info.dob': 'Ngày sinh',
    'info.dobVal': '17/08/2001',
    'info.loc': 'Khu vực',
    'info.phone': 'Điện thoại',

    'exp.title': 'Hành trình <em>làm nghề</em>.',
    'exp.period': '2023 — Hiện tại',
    'exp.now': 'Đang làm việc',
    'exp.b1': 'Phát triển và bảo trì các phân hệ quản trị nhân sự (HRIS) triển khai cho các khách hàng doanh nghiệp lớn, phục vụ ổn định <strong>hơn 10.000 người dùng</strong> hoạt động.',
    'exp.b2': 'Thiết kế RESTful API, tối ưu truy vấn Entity Framework &amp; LINQ, tái cấu trúc index SQL Server giúp cải thiện thời gian phản hồi API khoảng <strong>20%</strong>.',
    'exp.b3': 'Phối hợp với đội ngũ Frontend thống nhất API contract, refactor mã nguồn cũ và quản lý source code trên Azure DevOps Server.',
    'exp.clients': 'Khách hàng',

    'proj.title': 'Dự án <em>nổi bật</em>.',
    'proj.sub': 'Các dự án cá nhân nơi tôi thử nghiệm kiến trúc doanh nghiệp từ đầu đến cuối — từ thiết kế cơ sở dữ liệu, API cho đến giao diện.',
    'proj.source': 'Mã nguồn',
    'proj.live': 'Đã triển khai',
    'proj.more': 'Xem thêm trên GitHub',
    'p1.sub': 'Cổng thông tin doanh nghiệp Angular',
    'p1.desc': 'Cổng thông tin doanh nghiệp xây dựng bằng Angular, kết nối với NexusOS API — tổ chức theo module tính năng, service định kiểu chặt chẽ và giao diện nhất quán cho nghiệp vụ nhân sự hằng ngày.',
    'p1.hint': 'Hướng dẫn đăng nhập: chọn <kbd>Director</kbd> → <kbd>EMPID</kbd> → <kbd>Login</kbd>',
    'p2.sub': 'API ERP &amp; HRM trên .NET Core',
    'p2.desc': 'REST API dạng module cho nền tảng ERP &amp; HRM — bao gồm quản trị nhân sự, cơ cấu tổ chức và phân quyền, xây dựng theo Clean Architecture, bảo mật bằng JWT và phân quyền theo vai trò.',
    'p3.sub': 'Từ điển &amp; Kho Flashcard',
    'p3.desc': 'Ứng dụng web gọn nhẹ để tra cứu từ vựng tiếng Anh và lưu vào bộ flashcard cá nhân để ôn tập — nhanh, đơn giản và chạy hoàn toàn trên trình duyệt.',
    'p4.sub': 'Hệ thống hoạch định nguồn lực doanh nghiệp',
    'p4.desc': 'Hệ thống ERP trên .NET 10 theo Clean Architecture, sử dụng EF Core &amp; SQL Server, xác thực JWT và gửi thông báo email qua SMTP.',
    'p5.sub': 'Hệ thống Backend API dạng module',
    'p5.desc': 'Backend API dạng module theo kiến trúc phân lớp — API, BLL, DAL và Util — xây dựng trên ASP.NET Core Web API, EF Core, SQL Server và JWT.',

    'skills.title': 'Bộ <em>công cụ</em>.',
    'sk.be': 'Backend &amp; Kiến trúc',
    'sk.db': 'Cơ sở dữ liệu &amp; Caching',
    'sk.tools': 'Công cụ &amp; DevOps',
    'tk.dotnet': 'API cốt lõi · .NET 8/9/10 &amp; Framework',
    'tk.aspnet': 'Web API, MVC &amp; Dịch vụ RESTful',
    'tk.clean': 'Phân lớp, Repository &amp; DI Pattern',
    'tk.jwt': 'Xác thực Token &amp; Phân quyền vai trò',
    'tk.sql': 'Thiết kế CSDL, Index &amp; Tối ưu truy vấn',
    'tk.ef': 'ORM, Migration &amp; Truy xuất dữ liệu',
    'tk.redis': 'Caching &amp; Lưu trữ Session',
    'tk.angular': 'Ứng dụng SPA &amp; Portal doanh nghiệp',
    'tk.ts': 'Logic Frontend định kiểu chặt chẽ',
    'tk.js': 'Tương tác Web &amp; DOM hiện đại',
    'tk.ui': 'Giao diện Responsive &amp; Bootstrap',
    'tk.azure': 'Quản lý Source &amp; Quy trình nhóm',
    'tk.docker': 'Đóng gói Container &amp; Môi trường',
    'tk.git': 'Quản lý nhánh &amp; Review mã nguồn',
    'tk.iis': 'Triển khai Web Server Windows',

    'edu.label': 'Học vấn',
    'edu.school': 'Đại học Nam Cần Thơ',
    'edu.degree': 'Kỹ sư Công nghệ Thông tin',

    'contact.title': 'Cùng xây dựng điều gì đó <em>bền vững</em>.',
    'contact.text': 'Tôi đang tìm kiếm cơ hội ở vị trí Backend hoặc Full-stack. Cách nhanh nhất để liên hệ là qua email — tôi thường phản hồi trong vòng một ngày.',

    'footer.note': 'Thiết kế &amp; xây dựng bằng HTML, CSS và JavaScript thuần.',
    'footer.top': 'Lên đầu trang',
  };
  const META = {
    en: { title: 'Nguyễn Minh Trí — Backend / Full-stack Developer', copied: 'Email copied to clipboard' },
    vi: { title: 'Nguyễn Minh Trí — Lập trình viên Backend / Full-stack', copied: 'Đã sao chép email' },
  };

  const i18nNodes = $$('[data-i18n]');
  const EN = {};
  i18nNodes.forEach((n) => { EN[n.dataset.i18n] = n.innerHTML.trim(); });
  let lang = 'en';

  function setLang(next) {
    lang = next === 'vi' ? 'vi' : 'en';
    const dict = lang === 'vi' ? VI : EN;
    i18nNodes.forEach((n) => {
      const v = dict[n.dataset.i18n];
      if (v != null) n.innerHTML = v;
    });
    root.lang = lang;
    document.title = META[lang].title;
    store.set('lang', lang);
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  const savedLang = store.get('lang');
  setLang(savedLang || ((navigator.language || '').toLowerCase().startsWith('vi') ? 'vi' : 'en'));

  $('#langToggle').addEventListener('click', () => {
    const next = lang === 'en' ? 'vi' : 'en';
    // soft cross-fade of translated text
    i18nNodes.forEach((n) => { n.style.transition = 'opacity .18s'; n.style.opacity = '0'; });
    setTimeout(() => {
      setLang(next);
      i18nNodes.forEach((n) => { n.style.opacity = ''; });
      setTimeout(() => i18nNodes.forEach((n) => { n.style.transition = ''; }), 220);
    }, 180);
  });

  /* -------------------------------------------------------
     Theme (with circular view-transition reveal)
     ------------------------------------------------------- */
  const metaTheme = $('meta[name="theme-color"]');
  const applyTheme = (t) => {
    root.dataset.theme = t;
    store.set('theme', t);
    metaTheme.setAttribute('content', t === 'dark' ? '#0f0f0e' : '#eef6fa');
  };
  applyTheme(root.dataset.theme || 'light');

  $('#themeToggle').addEventListener('click', (e) => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || reduceMotion) { applyTheme(next); return; }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(() => applyTheme(next));
    vt.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
  });

  /* -------------------------------------------------------
     Header: scrolled state + 2.5D Request/Response scroll
     ------------------------------------------------------- */
  const header = $('#header');
  const scrollProgress = $('#scrollProgress');
  const scrollProgressVal = $('#scrollProgressVal');
  const watermarks = $$('[data-parallax-num]');
  let lastY = scrollY;
  let scrollIdleTimer = 0;
  let resFired = false;
  let resClearTimer = 0;

  const updateScrollEffects = () => {
    const y = scrollY;
    const dy = y - lastY;
    header.classList.toggle('is-scrolled', y > 12);
    lastY = y;

    if (scrollProgress) {
      const maxScroll = root.scrollHeight - innerHeight;
      const p = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;
      const vel = Math.max(-7, Math.min(7, -dy * 0.16));
      const pct = Math.round(p * 100);
      scrollProgress.style.setProperty('--scroll-p', p.toFixed(4));
      scrollProgress.style.setProperty('--vel', `${vel.toFixed(1)}px`);
      scrollProgress.style.setProperty('--val-o', y > 20 ? '1' : '0');
      scrollProgress.classList.toggle('is-active', y > 20);
      scrollProgress.classList.toggle('is-done', pct >= 98);

      // Fire green Response packet from 200 -> REQ once when reaching bottom
      if (pct >= 98 && !resFired) {
        resFired = true;
        scrollProgress.classList.remove('is-responding');
        void scrollProgress.offsetWidth;
        scrollProgress.classList.add('is-responding');
        clearTimeout(resClearTimer);
        resClearTimer = setTimeout(() => {
          scrollProgress.classList.remove('is-responding');
        }, 1100);
      } else if (pct < 92) {
        resFired = false;
      }

      if (scrollProgressVal) {
        const prefix = pct >= 98 ? '200' : 'REQ';
        scrollProgressVal.textContent = `${prefix} · ${String(pct).padStart(2, '0')}%`;
      }
      clearTimeout(scrollIdleTimer);
      scrollIdleTimer = setTimeout(() => {
        scrollProgress.style.setProperty('--vel', '0px');
        scrollProgress.style.setProperty('--val-o', '0');
      }, 650);
    }

    // Background watermark numerals depth scroll parallax (2-layer depth)
    if (!reduceMotion && watermarks.length) {
      const vh = innerHeight;
      for (let i = 0; i < watermarks.length; i++) {
        const wm = watermarks[i];
        const sec = wm.parentElement;
        if (!sec) continue;
        const r = sec.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) continue;
        const delta = (vh * 0.5 - (r.top + r.height * 0.35)) * 0.22;
        const shift = Math.max(-110, Math.min(110, delta));
        wm.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      }
    }
  };

  if (finePointer && !reduceMotion && scrollProgress) {
    let spTx = 0, spTy = 4, spCx = 0, spCy = 4, spRaf = 0;
    const tickRail = () => {
      spCx += (spTx - spCx) * 0.09;
      spCy += (spTy - spCy) * 0.09;
      scrollProgress.style.setProperty('--tilt-x', `${spCx.toFixed(2)}deg`);
      scrollProgress.style.setProperty('--tilt-y', `${spCy.toFixed(2)}deg`);
      if (Math.abs(spTx - spCx) > 0.01 || Math.abs(spTy - spCy) > 0.01) {
        spRaf = requestAnimationFrame(tickRail);
      } else {
        spRaf = 0;
      }
    };
    addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      spTx = -ny * 8;         // max ±4°
      spTy = 4 + nx * 8;      // 0° to 8°
      if (!spRaf) spRaf = requestAnimationFrame(tickRail);
    }, { passive: true });
    document.addEventListener('pointerleave', () => {
      spTx = 0; spTy = 4;
      if (!spRaf) spRaf = requestAnimationFrame(tickRail);
    });
  }

  /* Mobile menu */
  const menuBtn = $('#menuBtn');
  const mobileMenu = $('#mobileMenu');
  const toggleMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  };
  menuBtn.addEventListener('click', () => toggleMenu(!document.body.classList.contains('menu-open')));
  $$('a', mobileMenu).forEach((a) => a.addEventListener('click', () => toggleMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleMenu(false); });
  matchMedia('(min-width: 961px)').addEventListener('change', (e) => { if (e.matches) toggleMenu(false); });

  /* Active nav link + Sliding Glass Pill (60fps Spring Physics + Scroll-Spy) */
  const primaryNav = $('#primaryNav');
  const navPill = $('#navPill');
  const navLinks = $$('.nav__link');
  let activeNavLink = null;
  let hoveredNavLink = null;

  // Damped spring state for silky momentum-preserving glide
  let pillX = 0, pillW = 0, pillVx = 0, pillVw = 0;
  let pillTx = 0, pillTw = 0, pillVisible = false, pillRaf = 0;
  const PILL_STIFFNESS = 0.14;
  const PILL_DAMPING = 0.74;

  const renderNavPill = () => {
    const squashY = 1 - Math.min(0.055, Math.abs(pillVx) * 0.0022);
    navPill.style.width = `${pillW.toFixed(2)}px`;
    navPill.style.transform = `translate3d(${pillX.toFixed(2)}px, 0, 0) scaleY(${squashY.toFixed(4)})`;
  };

  const tickNavPill = () => {
    pillVx = (pillVx + (pillTx - pillX) * PILL_STIFFNESS) * PILL_DAMPING;
    pillVw = (pillVw + (pillTw - pillW) * PILL_STIFFNESS) * PILL_DAMPING;
    pillX += pillVx;
    pillW += pillVw;
    renderNavPill();

    const settled =
      Math.abs(pillTx - pillX) < 0.06 &&
      Math.abs(pillTw - pillW) < 0.06 &&
      Math.abs(pillVx) < 0.04 &&
      Math.abs(pillVw) < 0.04;

    if (!settled) {
      pillRaf = requestAnimationFrame(tickNavPill);
    } else {
      pillX = pillTx;
      pillW = pillTw;
      pillVx = 0;
      pillVw = 0;
      renderNavPill();
      pillRaf = 0;
    }
  };

  const moveNavPill = (target, instant = false) => {
    if (!navPill) return;
    if (!target) {
      pillVisible = false;
      navPill.classList.remove('is-visible');
      return;
    }
    pillTx = target.offsetLeft;
    pillTw = target.offsetWidth;

    // Snap immediately when blooming from hidden or on resize/reduced-motion
    if (instant || !pillVisible || reduceMotion) {
      pillX = pillTx;
      pillW = pillTw;
      pillVx = 0;
      pillVw = 0;
      renderNavPill();
      pillVisible = true;
      navPill.classList.add('is-visible');
      return;
    }

    pillVisible = true;
    navPill.classList.add('is-visible');
    if (!pillRaf) pillRaf = requestAnimationFrame(tickNavPill);
  };

  const setActiveNav = (link) => {
    activeNavLink = link || null;
    navLinks.forEach((l) => l.classList.toggle('is-active', l === activeNavLink));
    if (!hoveredNavLink) moveNavPill(activeNavLink);
  };

  if (primaryNav && navPill) {
    navLinks.forEach((link) => {
      link.addEventListener('pointerenter', () => {
        hoveredNavLink = link;
        moveNavPill(link);
      });
      link.addEventListener('click', () => {
        setActiveNav(link);
      });
    });

    primaryNav.addEventListener('pointerleave', () => {
      hoveredNavLink = null;
      moveNavPill(activeNavLink);
    });

    // Re-measure pill width/position on resize, font load & EN/VI toggle
    const syncNavPill = () => moveNavPill(hoveredNavLink || activeNavLink, true);
    addEventListener('resize', syncNavPill, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncNavPill);
    }
    document.addEventListener('langchange', syncNavPill);
  }

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      if (en.target.id === 'hero') {
        setActiveNav(null);
        return;
      }
      const match = navLinks.find((l) => l.getAttribute('href') === `#${en.target.id}`);
      if (match) setActiveNav(match);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach((s) => navObserver.observe(s));

  /* -------------------------------------------------------
     Reveal on scroll + count up
     ------------------------------------------------------- */
  const fmt = (n, group) => (group ? n.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US') : String(n));
  const countUp = (el) => {
    const target = +el.dataset.count;
    const group = el.dataset.format === '1';
    if (reduceMotion) { el.textContent = fmt(target, group); return; }
    const dur = 1600;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(Math.round(target * eased), group);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      $$('[data-count]', en.target).forEach(countUp);
      revealObserver.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal, .reveal-3d').forEach((el) => revealObserver.observe(el));

  /* -------------------------------------------------------
     Hero 2.5D scene — pointer + scroll depth
     ------------------------------------------------------- */
  const hero = $('#hero');
  const sceneInner = $('#sceneInner');
  const depthEls = $$('[data-depth]');
  let heroVisible = true;
  let tx = 0, ty = 0, cx = 0, cy = 0;

  new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; }).observe(hero);

  if (finePointer) {
    addEventListener('pointermove', (e) => {
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
    }, { passive: true });
    document.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
  }

  const heroLoop = (t) => {
    if (heroVisible && !reduceMotion) {
      if (!finePointer) { // gentle idle drift on touch devices
        tx = Math.sin(t / 2600) * 0.3;
        ty = Math.cos(t / 3400) * 0.22;
      }
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      const sp = Math.min(scrollY / (hero.offsetHeight || innerHeight), 1);
      const rx = Math.max(-7.5, Math.min(7.5, -cy * 10 + sp * 4 + 1.5));
      const ry = Math.max(-7.5, Math.min(7.5, cx * 12 - 2));
      sceneInner.style.transform =
        `translate3d(0, ${(sp * 36).toFixed(1)}px, ${(-sp * 110).toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      depthEls.forEach((el) => {
        const d = +el.dataset.depth;
        el.style.translate = `${(cx * d).toFixed(2)}px ${(cy * d - sp * 52).toFixed(2)}px`;
      });
    }
    requestAnimationFrame(heroLoop);
  };
  requestAnimationFrame(heroLoop);

  /* -------------------------------------------------------
     Hero Live Terminal — Initial Stream + Interactive Re-fetch
     ------------------------------------------------------- */
  (() => {
    const win = $('#apiTerminal');
    const reqBtn = $('#apiReqBtn');
    const statusBtn = $('#apiStatusBtn');
    const endpointEl = $('#apiEndpoint');
    const statusText = $('#apiStatusText');
    const msEl = $('#apiMs');
    const lines = $$('#apiCode .win__line');
    if (!win || !reqBtn || !statusBtn || !endpointEl || !msEl || !lines.length) return;

    const ENDPOINT = endpointEl.textContent.trim();
    let currentMs = 38;
    let busy = false;
    let timers = [];

    const clearTimers = () => {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
    };

    const nextLatency = () => {
      let v = 31 + Math.floor(Math.random() * 12); // 31ms – 42ms
      if (v === currentMs) v = v >= 42 ? 31 : v + 1;
      currentMs = v;
      return v;
    };

    const triggerScan = () => {
      win.classList.remove('is-scanning');
      void win.offsetWidth;
      win.classList.add('is-scanning');
      timers.push(setTimeout(() => win.classList.remove('is-scanning'), 620));
    };

    const streamLines = (delayPerLine = 38, onDone) => {
      lines.forEach((line) => line.classList.add('is-hidden'));
      lines.forEach((line, idx) => {
        timers.push(setTimeout(() => {
          line.classList.remove('is-hidden');
          if (idx === lines.length - 1 && onDone) onDone();
        }, idx * delayPerLine));
      });
    };

    const runInitialStream = () => {
      if (reduceMotion) return;
      busy = true;
      endpointEl.textContent = '';
      lines.forEach((line) => line.classList.add('is-hidden'));
      win.classList.add('is-fetching');
      if (statusText) statusText.textContent = 'FETCH';

      // 1. Type endpoint path clearly after card fades into view (48ms/char)
      const startDelay = 420;
      const charDelay = 48;
      for (let i = 1; i <= ENDPOINT.length; i++) {
        timers.push(setTimeout(() => {
          endpointEl.textContent = ENDPOINT.slice(0, i);
        }, startDelay + i * charDelay));
      }

      // 2. Flip to 200 OK & stream JSON lines (45ms/line)
      const afterType = startDelay + ENDPOINT.length * charDelay + 140;
      timers.push(setTimeout(() => {
        win.classList.remove('is-fetching');
        if (statusText) statusText.textContent = '200 OK';
        triggerScan();
        streamLines(45, () => { busy = false; });
      }, afterType));
    };

    const refetch = () => {
      if (busy) return;
      clearTimers();
      const ms = nextLatency();

      if (reduceMotion) {
        msEl.textContent = `${ms} ms`;
        return;
      }

      busy = true;
      win.classList.add('is-fetching');
      if (statusText) statusText.textContent = 'FETCH';
      lines.forEach((line) => line.classList.add('is-hidden'));
      triggerScan();

      timers.push(setTimeout(() => {
        win.classList.remove('is-fetching');
        if (statusText) statusText.textContent = '200 OK';
        msEl.textContent = `${ms} ms`;
        msEl.classList.add('is-updated');
        timers.push(setTimeout(() => msEl.classList.remove('is-updated'), 650));
        streamLines(42, () => { busy = false; });
      }, 160));
    };

    reqBtn.addEventListener('click', refetch);
    statusBtn.addEventListener('click', refetch);
    runInitialStream();
  })();

  /* -------------------------------------------------------
     Project cards — Window Depth Effect with Lerp (0.09) in rAF
     ------------------------------------------------------- */
  if (finePointer && !reduceMotion) {
    const CARD_LERP = 0.09;
    $$('.tilt').forEach((card) => {
      let tx = 0, ty = 0, cx = 0, cy = 0;
      let tgx = 50, tgy = 50, cgx = 50, cgy = 50;
      let maxTilt = 2.5;
      let raf = 0;

      const tickCard = () => {
        cx += (tx - cx) * CARD_LERP;
        cy += (ty - cy) * CARD_LERP;
        cgx += (tgx - cgx) * CARD_LERP;
        cgy += (tgy - cgy) * CARD_LERP;

        card.style.setProperty('--rx', `${(-cy * maxTilt * 2).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(cx * maxTilt * 2).toFixed(2)}deg`);
        card.style.setProperty('--px', cx.toFixed(4));
        card.style.setProperty('--py', cy.toFixed(4));
        card.style.setProperty('--gx', `${cgx.toFixed(1)}%`);
        card.style.setProperty('--gy', `${cgy.toFixed(1)}%`);

        const settled =
          Math.abs(tx - cx) < 0.0006 &&
          Math.abs(ty - cy) < 0.0006 &&
          Math.abs(tgx - cgx) < 0.08 &&
          Math.abs(tgy - cgy) < 0.08;

        if (!settled) {
          raf = requestAnimationFrame(tickCard);
        } else {
          raf = 0;
        }
      };

      const wake = () => { if (!raf) raf = requestAnimationFrame(tickCard); };

      card.addEventListener('pointerenter', () => {
        card.classList.add('is-hover');
        maxTilt = card.offsetWidth > 700 ? 1.5 : 2.5;
      });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        tx = x - 0.5;
        ty = y - 0.5;
        tgx = x * 100;
        tgy = y * 100;
        wake();
      });
      card.addEventListener('pointerleave', () => {
        card.classList.remove('is-hover');
        tx = 0; ty = 0;
        tgx = 50; tgy = 50;
        wake();
      });
    });

    /* Projects Grid — Linear/Vercel Spotlight 1px Border across nearby cards */
    const projectsGrid = $('.projects');
    if (projectsGrid) {
      const projectCards = $$('.project', projectsGrid);
      let spotRaf = 0;
      let lastEvt = null;

      const updateSpotlight = () => {
        spotRaf = 0;
        if (!lastEvt) return;
        const { clientX, clientY } = lastEvt;
        for (let i = 0; i < projectCards.length; i++) {
          const card = projectCards[i];
          const r = card.getBoundingClientRect();
          card.style.setProperty('--spot-x', `${(clientX - r.left).toFixed(1)}px`);
          card.style.setProperty('--spot-y', `${(clientY - r.top).toFixed(1)}px`);
        }
      };

      projectsGrid.addEventListener('pointerenter', () => {
        projectsGrid.classList.add('has-pointer');
      });
      projectsGrid.addEventListener('pointermove', (e) => {
        lastEvt = e;
        if (!spotRaf) spotRaf = requestAnimationFrame(updateSpotlight);
      }, { passive: true });
      projectsGrid.addEventListener('pointerleave', () => {
        projectsGrid.classList.remove('has-pointer');
        lastEvt = null;
      });
    }
  }

  /* -------------------------------------------------------
     Buttons — Inject Liquid Wave + Rising Bubbles layers
     ------------------------------------------------------- */
  (() => {
    const WAVE_SVG =
      '<svg class="btn__wave btn__wave--back" viewBox="0 0 240 80" preserveAspectRatio="none" aria-hidden="true">' +
        '<path fill="currentColor" d="M0,12 C30,2 60,22 120,12 C180,2 210,22 240,12 L240,80 L0,80 Z"/>' +
      '</svg>' +
      '<svg class="btn__wave btn__wave--front" viewBox="0 0 240 80" preserveAspectRatio="none" aria-hidden="true">' +
        '<path fill="currentColor" d="M0,16 C40,26 80,6 120,16 C160,26 200,6 240,16 L240,80 L0,80 Z"/>' +
      '</svg>';

    // 6 organic bubbles per button: [left%, sizePx, durationSec, delaySec, wobblePx]
    const BUBBLES = [
      [14, 4, 2.7, -0.4,  4],
      [29, 6, 3.6, -1.9, -5],
      [46, 3.5, 2.4, -1.1, 3],
      [62, 7, 4.0, -2.8, -4],
      [76, 4.5, 3.1, -0.7, 5],
      [88, 3, 2.5, -2.1, -3],
    ];

    const bubblesHTML = BUBBLES.map(([x, s, d, del, w]) =>
      `<i style="--bx:${x}%;--bs:${s}px;--bd:${d}s;--bdel:${del}s;--bw:${w}px"></i>`
    ).join('');

    $$('.btn').forEach((btn) => {
      if (btn.querySelector('.btn__liquid')) return;
      const liquid = document.createElement('span');
      liquid.className = 'btn__liquid';
      liquid.setAttribute('aria-hidden', 'true');
      liquid.innerHTML = WAVE_SVG;

      const bubbles = document.createElement('span');
      bubbles.className = 'btn__bubbles';
      bubbles.setAttribute('aria-hidden', 'true');
      bubbles.innerHTML = bubblesHTML;

      btn.prepend(liquid, bubbles);
    });
  })();

  /* -------------------------------------------------------
     Scroll handler (rAF-throttled)
     ------------------------------------------------------- */
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { updateScrollEffects(); ticking = false; });
  }, { passive: true });
  updateScrollEffects();

  /* -------------------------------------------------------
     Copy email + toast
     ------------------------------------------------------- */
  const toast = $('#toast');
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-show'), 2200);
  };
  $('#copyEmail').addEventListener('click', async (e) => {
    const email = e.currentTarget.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = Object.assign(document.createElement('textarea'), { value: email });
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    showToast(META[lang].copied);
  });

  /* -------------------------------------------------------
     Local time (Ho Chi Minh City) + footer year
     ------------------------------------------------------- */
  const clock = $('#clock');
  const timeFmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Ho_Chi_Minh' });
  const updateClock = () => { clock.textContent = timeFmt.format(new Date()); };
  updateClock();
  setInterval(updateClock, 20000);
  $('#year').textContent = new Date().getFullYear();

  /* -------------------------------------------------------
     Ambient rising micro-effervescence background (Canvas 2D)
     ------------------------------------------------------- */
  const bubbleCanvas = $('#bgBubbles');
  if (bubbleCanvas && !reduceMotion) {
    const ctx = bubbleCanvas.getContext('2d');
    let bw = 0, bh = 0, dpr = 1;
    let bubbles = [];
    let dust = [];
    let plankton = [];
    let fishes = [];
    let turtles = [];
    let jellies = [];

    const makeTurtle = (index) => {
      const goRight = index % 2 === 0;
      const near = index === 0;
      const scale = near ? 0.92 + Math.random() * 0.22 : 0.68 + Math.random() * 0.16;
      const baseSpeed = near ? 0.3 + Math.random() * 0.1 : 0.22 + Math.random() * 0.08;
      return {
        x: Math.random() * (bw || innerWidth),
        y: (0.18 + Math.random() * 0.64) * (bh || innerHeight),
        angle: goRight ? (Math.random() - 0.5) * 0.35 : Math.PI + (Math.random() - 0.5) * 0.35,
        targetAngle: goRight ? 0 : Math.PI,
        baseSpeed,
        speed: baseSpeed,
        scale,
        near,
        strokePhase: Math.random() * Math.PI * 2,
        wanderTimer: 120 + Math.random() * 180,
        accent: index === 0,
        alpha: near ? 0.16 + Math.random() * 0.04 : 0.1 + Math.random() * 0.04,
        fleeCooldown: 0,
      };
    };

    const drawTurtle = (t, isDark) => {
      const stroke = Math.sin(t.strokePhase);
      const rearStroke = Math.sin(t.strokePhase - 1.3);
      const a = t.alpha * (isDark ? 1 : 1.18);

      const shellRgb = t.accent
        ? (isDark ? '255, 126, 82' : '13, 148, 136')
        : (isDark ? '210, 206, 196' : '24, 92, 130');
      const limbRgb = t.accent
        ? (isDark ? '255, 168, 128' : '56, 189, 248')
        : (isDark ? '235, 230, 220' : '56, 136, 178');

      ctx.save();
      ctx.translate(t.x, t.y);
      ctx.rotate(t.angle);
      ctx.scale(t.scale, t.scale);

      // Front wing-like flippers rowing synchronously
      const flap = stroke * 0.42;
      ctx.fillStyle = `rgba(${limbRgb}, ${(a * 0.72).toFixed(3)})`;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(6, side * 9);
        ctx.rotate(side * (0.35 + flap));
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(6, side * 10, -2, side * 24, -12, side * 23);
        ctx.bezierCurveTo(-11, side * 13, -7, side * 4, -5, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Rear rudder flippers
      const rearFlap = rearStroke * 0.25;
      ctx.fillStyle = `rgba(${limbRgb}, ${(a * 0.58).toFixed(3)})`;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(-14, side * 6.5);
        ctx.rotate(side * (0.45 + rearFlap));
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-5, side * 9, -11, side * 8.5);
        ctx.quadraticCurveTo(-9, side * 3, -3, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Head & tiny tail
      ctx.fillStyle = `rgba(${limbRgb}, ${(a * 0.85).toFixed(3)})`;
      ctx.beginPath();
      ctx.ellipse(20.5, 0, 6.2, 4.3, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-17, -1.6);
      ctx.lineTo(-22.5, 0);
      ctx.lineTo(-17, 1.6);
      ctx.closePath();
      ctx.fill();

      // Teardrop carapace (shell)
      const sg = ctx.createRadialGradient(2, -2, 2, 0, 0, 19);
      sg.addColorStop(0, `rgba(${shellRgb}, ${(a * 1.2).toFixed(3)})`);
      sg.addColorStop(0.75, `rgba(${shellRgb}, ${(a * 0.88).toFixed(3)})`);
      sg.addColorStop(1, `rgba(${limbRgb}, ${(a * 0.48).toFixed(3)})`);
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.moveTo(16, 0);
      ctx.bezierCurveTo(15, -13, -6, -15, -18, 0);
      ctx.bezierCurveTo(-6, 15, 15, 13, 16, 0);
      ctx.closePath();
      ctx.fill();

      // Delicate geometric shell scute lines
      ctx.strokeStyle = `rgba(255, 255, 255, ${(a * (isDark ? 0.34 : 0.65)).toFixed(3)})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.lineTo(-12, 0);
      ctx.moveTo(4, -7);
      ctx.lineTo(7, 0);
      ctx.lineTo(4, 7);
      ctx.moveTo(-5, -8.5);
      ctx.lineTo(-1, 0);
      ctx.lineTo(-5, 8.5);
      ctx.stroke();

      ctx.restore();
    };

    const makeJelly = (index) => {
      const near = index % 2 === 0;
      const scale = near ? 0.88 + Math.random() * 0.28 : 0.6 + Math.random() * 0.2;
      return {
        x: Math.random() * (bw || innerWidth),
        y: Math.random() * (bh || innerHeight),
        vx: (Math.random() - 0.5) * 0.2,
        vy: -(0.18 + Math.random() * 0.14),
        tilt: (Math.random() - 0.5) * 0.4,
        targetTilt: (Math.random() - 0.5) * 0.35,
        scale,
        near,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.032 + Math.random() * 0.014,
        wanderTimer: 90 + Math.random() * 140,
        accent: index % 2 === 0,
        alpha: near ? 0.18 + Math.random() * 0.06 : 0.11 + Math.random() * 0.04,
        fleeCooldown: 0,
      };
    };

    const drawJelly = (j, isDark) => {
      const pulse = Math.sin(j.pulsePhase);
      const a = j.alpha * (isDark ? 1 : 1.22);

      const bellRgb = j.accent
        ? (isDark ? '255, 132, 92' : '14, 165, 233')
        : (isDark ? '228, 224, 214' : '13, 148, 136');
      const glowRgb = j.accent
        ? (isDark ? '255, 186, 148' : '125, 211, 252')
        : (isDark ? '250, 246, 240' : '94, 234, 212');

      const bellW = 14 - pulse * 2.4; // narrows on contraction
      const bellH = 12 + pulse * 1.8; // elongates on contraction

      ctx.save();
      ctx.translate(j.x, j.y);
      ctx.rotate(j.tilt);
      ctx.scale(j.scale, j.scale);

      // 5 flowing translucent tentacles trailing below bell
      ctx.lineCap = 'round';
      for (let k = -2; k <= 2; k++) {
        const tx0 = k * (bellW * 0.32);
        const len = 24 + (2 - Math.abs(k)) * 6;
        const w1 = Math.sin(j.pulsePhase - 0.8 + k * 0.7) * 4.5;
        const w2 = Math.sin(j.pulsePhase - 1.9 + k * 0.7) * 7.5;
        ctx.strokeStyle = `rgba(${glowRgb}, ${(a * (0.45 + (2 - Math.abs(k)) * 0.1)).toFixed(3)})`;
        ctx.lineWidth = k === 0 ? 1.15 : 0.85;
        ctx.beginPath();
        ctx.moveTo(tx0, 1);
        ctx.bezierCurveTo(
          tx0 + w1, len * 0.35,
          tx0 - w1 * 0.7, len * 0.7,
          tx0 + w2, len
        );
        ctx.stroke();
      }

      // Soft bioluminescent inner glow inside the bell
      const ig = ctx.createRadialGradient(0, -bellH * 0.35, 1, 0, -bellH * 0.25, bellW * 1.15);
      ig.addColorStop(0, `rgba(${glowRgb}, ${(a * 0.95).toFixed(3)})`);
      ig.addColorStop(0.55, `rgba(${bellRgb}, ${(a * 0.55).toFixed(3)})`);
      ig.addColorStop(1, `rgba(${bellRgb}, 0)`);
      ctx.fillStyle = ig;
      ctx.beginPath();
      ctx.arc(0, -bellH * 0.25, bellW * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Translucent dome bell with gently scalloped rim
      const bg = ctx.createLinearGradient(0, -bellH, 0, 2);
      bg.addColorStop(0, `rgba(${bellRgb}, ${(a * 1.15).toFixed(3)})`);
      bg.addColorStop(0.75, `rgba(${bellRgb}, ${(a * 0.65).toFixed(3)})`);
      bg.addColorStop(1, `rgba(${glowRgb}, ${(a * 0.85).toFixed(3)})`);
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(-bellW, 1);
      ctx.bezierCurveTo(-bellW * 1.05, -bellH * 1.15, bellW * 1.05, -bellH * 1.15, bellW, 1);
      ctx.quadraticCurveTo(bellW * 0.5, 4 - pulse, 0, 1.5);
      ctx.quadraticCurveTo(-bellW * 0.5, 4 - pulse, -bellW, 1);
      ctx.closePath();
      ctx.fill();

      // Delicate dome rim highlight
      ctx.strokeStyle = `rgba(255, 255, 255, ${(a * (isDark ? 0.4 : 0.7)).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-bellW * 0.78, -bellH * 0.35);
      ctx.quadraticCurveTo(0, -bellH * 0.96, bellW * 0.78, -bellH * 0.35);
      ctx.stroke();

      ctx.restore();
    };

    const makeFish = (index) => {
      const near = index % 2 === 0;
      const goRight = index % 2 === 0;
      const scale = near ? 0.95 + Math.random() * 0.35 : 0.62 + Math.random() * 0.24;
      const baseSpeed = near ? 0.55 + Math.random() * 0.25 : 0.36 + Math.random() * 0.18;
      return {
        x: Math.random() * (bw || innerWidth),
        y: (0.14 + Math.random() * 0.72) * (bh || innerHeight),
        angle: goRight ? (Math.random() - 0.5) * 0.4 : Math.PI + (Math.random() - 0.5) * 0.4,
        targetAngle: goRight ? 0 : Math.PI,
        baseSpeed,
        speed: baseSpeed,
        scale,
        near,
        tailPhase: Math.random() * Math.PI * 2,
        wanderTimer: 40 + Math.random() * 140,
        accent: index % 3 === 0,
        alpha: near ? 0.19 + Math.random() * 0.06 : 0.11 + Math.random() * 0.05,
        fleeCooldown: 0,
      };
    };

    const drawFish = (f, isDark) => {
      const wag = Math.sin(f.tailPhase);
      const wag2 = Math.sin(f.tailPhase - 1.15);
      const s = f.scale;
      const a = f.alpha * (isDark ? 1 : 1.15);

      const bodyRgb = f.accent
        ? (isDark ? '255, 118, 76' : '2, 132, 199')
        : (isDark ? '220, 214, 204' : '24, 84, 122');
      const finRgb = f.accent
        ? (isDark ? '255, 168, 128' : '56, 189, 248')
        : (isDark ? '245, 240, 232' : '56, 136, 178');

      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.scale(s, s);

      // Pectoral fins (gently rowing)
      const finWave = wag * 2.2;
      ctx.fillStyle = `rgba(${finRgb}, ${(a * 0.55).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(4, -3.5);
      ctx.quadraticCurveTo(-2, -13 - finWave * 0.5, -10, -10 - finWave);
      ctx.quadraticCurveTo(-5, -5, -2, -3);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(4, 3.5);
      ctx.quadraticCurveTo(-2, 13 + finWave * 0.5, -10, 10 + finWave);
      ctx.quadraticCurveTo(-5, 5, -2, 3);
      ctx.closePath();
      ctx.fill();

      // Flowing forked tail fin (sinuous S-curve)
      const tailMidY = wag * 4.5;
      const tailEndY = wag2 * 9.5;
      ctx.fillStyle = `rgba(${finRgb}, ${(a * 0.65).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(-16, tailMidY * 0.55);
      ctx.quadraticCurveTo(-24, tailMidY - 5, -31, tailEndY - 8.5);
      ctx.quadraticCurveTo(-26, tailEndY * 0.85, -24, tailEndY * 0.72);
      ctx.quadraticCurveTo(-26, tailEndY * 0.85, -31, tailEndY + 8.5);
      ctx.quadraticCurveTo(-24, tailMidY + 5, -16, tailMidY * 0.55);
      ctx.closePath();
      ctx.fill();

      // Sleek tapered koi/ocean fish body with subtle longitudinal gradient
      const bg = ctx.createLinearGradient(16, 0, -20, 0);
      bg.addColorStop(0, `rgba(${bodyRgb}, ${(a * 1.15).toFixed(3)})`);
      bg.addColorStop(0.65, `rgba(${bodyRgb}, ${(a * 0.88).toFixed(3)})`);
      bg.addColorStop(1, `rgba(${finRgb}, ${(a * 0.45).toFixed(3)})`);
      ctx.fillStyle = bg;

      ctx.beginPath();
      ctx.moveTo(16, 0);
      ctx.bezierCurveTo(12, -7.2, -2, -6.5 + wag * 1.4, -18, tailMidY * 0.55);
      ctx.bezierCurveTo(-2, 6.5 + wag * 1.4, 12, 7.2, 16, 0);
      ctx.closePath();
      ctx.fill();

      // Subtle dorsal spine ridge highlight
      ctx.strokeStyle = `rgba(255, 255, 255, ${(a * (isDark ? 0.35 : 0.65)).toFixed(3)})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.quadraticCurveTo(-4, wag * 1.6, -15, tailMidY * 0.5);
      ctx.stroke();

      ctx.restore();
    };

    const makeDust = () => {
      // 2 depth layers: 0 = far/tiny (5-8px parallax), 1 = near/soft (10-15px parallax)
      const near = Math.random() < 0.42;
      return {
        x: Math.random() * bw,
        y: Math.random() * bh,
        r: near ? 1.4 + Math.random() * 0.9 : 0.75 + Math.random() * 0.65,
        near,
        parallax: near ? 10 + Math.random() * 5 : 5 + Math.random() * 3,
        vx: (Math.random() - 0.5) * (near ? 0.14 : 0.08),
        vy: -(0.04 + Math.random() * (near ? 0.1 : 0.05)),
        shimmerSpeed: 0.008 + Math.random() * 0.015,
        shimmerPhase: Math.random() * Math.PI * 2,
        accent: Math.random() < 0.3,
        alpha: near ? 0.16 + Math.random() * 0.14 : 0.09 + Math.random() * 0.11,
      };
    };

    const makeBubble = (randomY = false) => {
      // Depth layer: 0 = far/bokeh, 1 = mid/champagne micro, 2 = crisp delicate ring
      const depth = Math.random();
      const isBokeh = depth < 0.25;
      const r = isBokeh
        ? 6 + Math.random() * 10 // soft far bokeh (6px – 16px)
        : 1.2 + Math.pow(Math.random(), 2.2) * 4.8; // fine micro bubble (1.2px – 6px)
      return {
        x: Math.random() * bw,
        y: randomY ? Math.random() * bh : bh + r + Math.random() * 80,
        r,
        isBokeh,
        depth,
        dx: 0,
        dy: 0,
        vy: isBokeh
          ? 0.12 + Math.random() * 0.14
          : 0.22 + (7 - r) * 0.045 + Math.random() * 0.18,
        amp: isBokeh ? 0.12 + Math.random() * 0.18 : 0.15 + Math.random() * 0.35,
        freq: 0.005 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.012 + Math.random() * 0.018,
        pulsePhase: Math.random() * Math.PI * 2,
        accent: Math.random() < 0.28,
        alpha: isBokeh ? 0.055 + Math.random() * 0.05 : 0.14 + Math.random() * 0.2,
      };
    };

    const PLANKTON_COLORS = [
      '76, 194, 131',   // #4cc283 bioluminescent teal-green
      '255, 106, 61',   // #ff6a3d deep-sea coral
      '56, 189, 248',   // #38bdf8 electric cyan
      '255, 209, 102',  // #ffd166 warm amber
      '167, 139, 250',  // #a78bfa bioluminescent violet
      '244, 114, 182',  // #f472b6 jellyfish pink
      '163, 230, 53',   // #a3e635 deep-sea lime
    ];

    const makePlankton = () => {
      const r = 1.5 + Math.random() * 2.1;
      return {
        x: Math.random() * bw,
        y: Math.random() * bh,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.08 - Math.random() * 0.18,
        dx: 0,
        dy: 0,
        r,
        rgb: PLANKTON_COLORS[Math.floor(Math.random() * PLANKTON_COLORS.length)],
        hasTail: Math.random() < 0.36,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.025 + Math.random() * 0.03,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.018 + Math.random() * 0.028,
        flare: 0,
      };
    };

    const SUNBEAMS = [
      { angle: -0.64, topW: 16, botW: 96, phase: 0.2, speed: 0.26, alpha: 0.11 },
      { angle: -0.44, topW: 24, botW: 132, phase: 1.1, speed: 0.22, alpha: 0.15 },
      { angle: -0.25, topW: 18, botW: 108, phase: 2.0, speed: 0.28, alpha: 0.13 },
      { angle: -0.07, topW: 28, botW: 150, phase: 2.9, speed: 0.2, alpha: 0.16 },
      { angle: 0.11, topW: 20, botW: 118, phase: 3.7, speed: 0.25, alpha: 0.14 },
      { angle: 0.29, topW: 26, botW: 142, phase: 4.5, speed: 0.21, alpha: 0.15 },
      { angle: 0.48, topW: 18, botW: 110, phase: 5.3, speed: 0.27, alpha: 0.12 },
      { angle: 0.66, topW: 14, botW: 88, phase: 6.0, speed: 0.23, alpha: 0.095 },
    ];

    const drawShallowSunlight = (t) => {
      ctx.save();
      const sunX = bw * 0.5;
      const sunY = -48;

      // 1. Top-center sunlit water-surface halo (subtle, consistent across scroll)
      const haloR = Math.max(bw * 0.28, 200);
      const halo = ctx.createRadialGradient(sunX, 0, 0, sunX, 0, haloR);
      halo.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
      halo.addColorStop(0.4, 'rgba(240, 251, 255, 0.12)');
      halo.addColorStop(1, 'rgba(240, 251, 255, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, bw, haloR);

      // 2. Stylized cartoon sunbeams fanning downward from top-center
      const rayLen = bh * 0.88;
      for (let i = 0; i < SUNBEAMS.length; i++) {
        const ray = SUNBEAMS[i];
        const sway = Math.sin(t * ray.speed + ray.phase) * 0.018;
        const pulse = 0.85 + 0.15 * Math.sin(t * (ray.speed * 1.3) + ray.phase);
        const ang = ray.angle + sway;
        const nx = Math.cos(ang);
        const ny = Math.sin(ang);

        const ex = sunX + ny * rayLen;
        const ey = sunY + nx * rayLen;

        const grad = ctx.createLinearGradient(sunX, 0, ex, ey);
        grad.addColorStop(0, `rgba(255, 255, 255, ${(ray.alpha * pulse).toFixed(3)})`);
        grad.addColorStop(0.42, `rgba(245, 252, 255, ${(ray.alpha * 0.52 * pulse).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(245, 252, 255, 0)');

        ctx.beginPath();
        ctx.moveTo(sunX - ray.topW * 0.5, sunY);
        ctx.lineTo(sunX + ray.topW * 0.5, sunY);
        ctx.lineTo(ex + ray.botW * 0.5, ey);
        ctx.lineTo(ex - ray.botW * 0.5, ey);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // 3. Illustrated water-surface caustic ripples (top surface only, fading downward)
      const step = bw < 640 ? 32 : 24;
      const surfaceBands = [
        { baseY: bh * 0.035, amp: 8, freq: 0.014, speed: 0.85, alpha: 0.24, width: 3.0 },
        { baseY: bh * 0.07, amp: 11, freq: 0.011, speed: -0.65, alpha: 0.2, width: 2.6 },
        { baseY: bh * 0.115, amp: 13, freq: 0.0095, speed: 0.55, alpha: 0.16, width: 2.2 },
        { baseY: bh * 0.165, amp: 14, freq: 0.0085, speed: -0.5, alpha: 0.11, width: 1.8 },
        { baseY: bh * 0.22, amp: 12, freq: 0.01, speed: 0.45, alpha: 0.065, width: 1.5 },
      ];
      ctx.lineCap = 'round';
      for (let b = 0; b < surfaceBands.length; b++) {
        const band = surfaceBands[b];
        const bandGrad = ctx.createLinearGradient(0, 0, bw, 0);
        bandGrad.addColorStop(0, `rgba(255, 255, 255, ${(band.alpha * 0.35).toFixed(3)})`);
        bandGrad.addColorStop(0.5, `rgba(255, 255, 255, ${band.alpha.toFixed(3)})`);
        bandGrad.addColorStop(1, `rgba(255, 255, 255, ${(band.alpha * 0.35).toFixed(3)})`);

        ctx.beginPath();
        for (let x = -step; x <= bw + step; x += step) {
          const y =
            band.baseY +
            Math.sin(x * band.freq + t * band.speed + b * 1.4) * band.amp +
            Math.cos(x * band.freq * 1.8 - t * band.speed * 0.75 + b) * (band.amp * 0.4);
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = bandGrad;
        ctx.lineWidth = band.width;
        ctx.stroke();
      }
      ctx.restore();
    };

    const resizeBubbles = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      const rect = bubbleCanvas.getBoundingClientRect();
      bw = rect.width || innerWidth;
      bh = rect.height || innerHeight;
      bubbleCanvas.width = Math.round(bw * dpr);
      bubbleCanvas.height = Math.round(bh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const targetCount = Math.max(22, Math.min(48, Math.round((bw * bh) / 34000)));
      while (bubbles.length < targetCount) bubbles.push(makeBubble(true));
      if (bubbles.length > targetCount) bubbles.length = targetCount;

      const dustCount = Math.max(20, Math.min(30, Math.round((bw * bh) / 48000)));
      while (dust.length < dustCount) dust.push(makeDust());
      if (dust.length > dustCount) dust.length = dustCount;

      const planktonCount = Math.max(14, Math.min(28, Math.round((bw * bh) / 52000)));
      while (plankton.length < planktonCount) plankton.push(makePlankton());
      if (plankton.length > planktonCount) plankton.length = planktonCount;

      const fishCount = bw < 640 ? 3 : 5;
      while (fishes.length < fishCount) fishes.push(makeFish(fishes.length));
      if (fishes.length > fishCount) fishes.length = fishCount;

      const turtleCount = bw < 640 ? 1 : 2;
      while (turtles.length < turtleCount) turtles.push(makeTurtle(turtles.length));
      if (turtles.length > turtleCount) turtles.length = turtleCount;

      const jellyCount = bw < 640 ? 2 : 3;
      while (jellies.length < jellyCount) jellies.push(makeJelly(jellies.length));
      if (jellies.length > jellyCount) jellies.length = jellyCount;
    };
    resizeBubbles();
    addEventListener('resize', resizeBubbles, { passive: true });
    if ('ResizeObserver' in window) {
      new ResizeObserver(resizeBubbles).observe(bubbleCanvas);
    }

    // Interactive Bubble Current + Deep-Water Parallax Dust
    const wakeBubbles = [];
    const CURRENT_RADIUS = 120;
    let ptrX = -999, ptrY = -999, ptrActive = false;
    let ptrVx = 0, ptrVy = 0;
    let dustTx = 0, dustTy = 0, dustCx = 0, dustCy = 0;
    let lastWakeSpawn = 0;

    const spawnWakeBubbles = (x, y, vx, vy, count) => {
      for (let k = 0; k < count; k++) {
        if (wakeBubbles.length >= 24) wakeBubbles.shift();
        const r = 1.0 + Math.random() * 1.9;
        wakeBubbles.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          r,
          vx: vx * (0.04 + Math.random() * 0.05) + (Math.random() - 0.5) * 0.45,
          vy: -(0.35 + Math.random() * 0.45) + vy * 0.03,
          age: 0,
          maxAge: 46 + Math.round(Math.random() * 24),
          accent: Math.random() < 0.42,
          alpha: 0.22 + Math.random() * 0.14,
        });
      }
    };

    if (finePointer) {
      addEventListener('pointermove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        if (ptrActive) {
          const mvx = x - ptrX;
          const mvy = y - ptrY;
          ptrVx = ptrVx * 0.45 + mvx * 0.55;
          ptrVy = ptrVy * 0.45 + mvy * 0.55;

          const speed = Math.hypot(mvx, mvy);
          const now = performance.now();
          if (speed > 18 && now - lastWakeSpawn > 55) {
            spawnWakeBubbles(x, y, mvx, mvy, speed > 42 ? 2 : 1);
            lastWakeSpawn = now;
          }
        }
        ptrX = x;
        ptrY = y;
        ptrActive = true;
        dustTx = x / (bw || 1) - 0.5;
        dustTy = y / (bh || 1) - 0.5;
      }, { passive: true });

      document.addEventListener('pointerleave', () => {
        ptrActive = false;
        ptrVx = 0;
        ptrVy = 0;
        dustTx = 0;
        dustTy = 0;
      });
    }

    let lastScrollForBubbles = scrollY;
    let smoothScrollBoost = 0;
    const drawBubbles = () => {
      const nextDpr = Math.min(devicePixelRatio || 1, 2);
      const cw = bubbleCanvas.clientWidth || innerWidth;
      const ch = bubbleCanvas.clientHeight || innerHeight;
      if (nextDpr !== dpr || Math.abs(cw - bw) > 1 || Math.abs(ch - bh) > 1) {
        resizeBubbles();
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, bubbleCanvas.width, bubbleCanvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const isDark = root.dataset.theme === 'dark';
      const scrollDelta = scrollY - lastScrollForBubbles;
      lastScrollForBubbles = scrollY;
      smoothScrollBoost += (Math.max(-2.5, Math.min(4, scrollDelta * 0.08)) - smoothScrollBoost) * 0.12;

      const ptrSpeed = Math.hypot(ptrVx, ptrVy);
      ptrVx *= 0.85;
      ptrVy *= 0.85;

      // Smooth Lerp for opposite-to-cursor deep-water parallax dust
      dustCx += (dustTx - dustCx) * 0.06;
      dustCy += (dustTy - dustCy) * 0.06;

      // -1. Sunlit shallow-sea god rays & water caustics (Light mode only)
      if (!isDark) {
        drawShallowSunlight(performance.now() * 0.001);
      }

      // 0. Render 2-layer deep-water parallax dust motes
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.shimmerPhase += d.shimmerSpeed;
        d.x += d.vx;
        d.y += d.vy - smoothScrollBoost * (d.near ? 0.35 : 0.16);

        if (d.x < -20) d.x = bw + 20;
        else if (d.x > bw + 20) d.x = -20;
        if (d.y < -20) d.y = bh + 20;
        else if (d.y > bh + 20) d.y = -20;

        // Opposite direction of cursor movement (5-15px amplitude)
        const px = d.x - dustCx * d.parallax * 2;
        const py = d.y - dustCy * d.parallax * 2;
        const shimmer = 0.65 + 0.35 * Math.sin(d.shimmerPhase);
        const a = Math.min(0.65, d.alpha * shimmer * (isDark ? 1 : 1.75));

        const rgb = d.accent
          ? (isDark ? '255, 148, 108' : '2, 132, 199')
          : (isDark ? '240, 236, 228' : '38, 102, 142');

        // Soft underwater glow halo for near-layer dust
        if (d.near) {
          const glow = ctx.createRadialGradient(px, py, 0, px, py, d.r * 2.8);
          glow.addColorStop(0, `rgba(${rgb}, ${(a * 0.55).toFixed(3)})`);
          glow.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.beginPath();
          ctx.arc(px, py, d.r * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = glow;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(px, py, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
        ctx.fill();
      }

      // 0.25 Bioluminescent deep-sea plankton (Dark mode only)
      if (isDark && plankton.length) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < plankton.length; i++) {
          const p = plankton[i];
          p.wobblePhase += p.wobbleSpeed;
          p.pulsePhase += p.pulseSpeed;

          const swayX = Math.cos(p.wobblePhase) * 0.16;
          const swayY = Math.sin(p.wobblePhase * 0.7) * 0.08;

          // Stirred bioluminescence when cursor moves nearby
          if (ptrActive) {
            const cdx = p.x - ptrX;
            const cdy = p.y - ptrY;
            const cdist = Math.hypot(cdx, cdy);
            if (cdist > 1 && cdist < 135) {
              const force = (1 - cdist / 135) * 0.26;
              p.dx += (cdx / cdist) * force;
              p.dy += (cdy / cdist) * force;
              p.flare = Math.min(1, p.flare + 0.14);
            }
          }
          p.dx *= 0.94;
          p.dy *= 0.94;
          p.flare *= 0.96;

          p.x += p.vx + swayX + p.dx;
          p.y += p.vy + swayY + p.dy - smoothScrollBoost * 0.28;

          if (p.x < -25) p.x = bw + 25;
          else if (p.x > bw + 25) p.x = -25;
          if (p.y < -25) p.y = bh + 25;
          else if (p.y > bh + 25) p.y = -25;

          const pulse = 0.28 + 0.52 * (0.5 + 0.5 * Math.sin(p.pulsePhase));
          const intensity = Math.min(1, pulse + p.flare * 0.55);
          const haloR = p.r * (4.2 + p.flare * 2.2);

          const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
          halo.addColorStop(0, `rgba(${p.rgb}, ${(intensity * 0.72).toFixed(3)})`);
          halo.addColorStop(0.35, `rgba(${p.rgb}, ${(intensity * 0.24).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${p.rgb}, 0)`);

          ctx.beginPath();
          ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
          ctx.fillStyle = halo;
          ctx.fill();

          // Tiny bright bioluminescent nucleus
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.55, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${(intensity * 0.85).toFixed(3)})`;
          ctx.fill();

          // Delicate trailing cilia wisp on select plankton
          if (p.hasTail) {
            const tailLen = p.r * 4.5;
            const wag = Math.sin(p.wobblePhase * 1.8) * (p.r * 1.4);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.quadraticCurveTo(
              p.x - swayX * 14 + wag * 0.6,
              p.y + tailLen * 0.5,
              p.x - swayX * 22 - wag,
              p.y + tailLen
            );
            ctx.strokeStyle = `rgba(${p.rgb}, ${(intensity * 0.45).toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.lineCap = 'round';
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // 0.5 Update & render graceful swimming fish silhouettes
      for (let i = 0; i < fishes.length; i++) {
        const f = fishes[i];
        f.wanderTimer -= 1;
        if (f.wanderTimer <= 0) {
          f.targetAngle = f.angle + (Math.random() - 0.5) * 0.75;
          f.wanderTimer = 90 + Math.random() * 170;
        }

        // Gently keep fish within comfortable vertical swimming band
        if (f.y < bh * 0.08) f.targetAngle = Math.atan2(0.35, Math.cos(f.angle) || 1);
        else if (f.y > bh * 0.92) f.targetAngle = Math.atan2(-0.35, Math.cos(f.angle) || 1);

        // Smoothly steer away if cursor approaches within 150px
        if (f.fleeCooldown > 0) f.fleeCooldown -= 1;
        if (ptrActive) {
          const fx = f.x - ptrX;
          const fy = f.y - ptrY;
          const dist = Math.hypot(fx, fy);
          if (dist > 1 && dist < 150) {
            f.targetAngle = Math.atan2(fy, fx);
            f.speed = Math.min(f.baseSpeed * 3.1, f.speed + 0.14);
            if (f.fleeCooldown === 0) {
              spawnWakeBubbles(
                f.x - Math.cos(f.angle) * 20 * f.scale,
                f.y - Math.sin(f.angle) * 20 * f.scale,
                -Math.cos(f.angle) * 8,
                -Math.sin(f.angle) * 8,
                1
              );
              f.fleeCooldown = 28;
            }
          }
        }

        // Shortest-angle turn interpolation + speed relaxation
        let diff = f.targetAngle - f.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        f.angle += diff * 0.035;
        f.speed += (f.baseSpeed - f.speed) * 0.03;

        f.tailPhase += 0.085 + f.speed * 0.11;
        f.x += Math.cos(f.angle) * f.speed;
        f.y += Math.sin(f.angle) * f.speed - smoothScrollBoost * (f.near ? 0.45 : 0.22);

        // Seamless offscreen wrap
        const pad = 70;
        if (f.x < -pad) f.x = bw + pad;
        else if (f.x > bw + pad) f.x = -pad;
        if (f.y < -pad) f.y = bh + pad;
        else if (f.y > bh + pad) f.y = -pad;

        drawFish(f, isDark);
      }

      // 0.6 Update & render serene sea turtles
      for (let i = 0; i < turtles.length; i++) {
        const t = turtles[i];
        t.wanderTimer -= 1;
        if (t.wanderTimer <= 0) {
          t.targetAngle = t.angle + (Math.random() - 0.5) * 0.55;
          t.wanderTimer = 140 + Math.random() * 200;
        }
        if (t.y < bh * 0.1) t.targetAngle = Math.atan2(0.3, Math.cos(t.angle) || 1);
        else if (t.y > bh * 0.9) t.targetAngle = Math.atan2(-0.3, Math.cos(t.angle) || 1);

        if (t.fleeCooldown > 0) t.fleeCooldown -= 1;
        if (ptrActive) {
          const tx = t.x - ptrX;
          const ty = t.y - ptrY;
          const dist = Math.hypot(tx, ty);
          if (dist > 1 && dist < 160) {
            t.targetAngle = Math.atan2(ty, tx);
            t.speed = Math.min(t.baseSpeed * 2.3, t.speed + 0.06);
            if (t.fleeCooldown === 0) {
              spawnWakeBubbles(t.x - Math.cos(t.angle) * 18 * t.scale, t.y - Math.sin(t.angle) * 18 * t.scale, -Math.cos(t.angle) * 5, -Math.sin(t.angle) * 5, 1);
              t.fleeCooldown = 40;
            }
          }
        }

        let tDiff = t.targetAngle - t.angle;
        while (tDiff > Math.PI) tDiff -= Math.PI * 2;
        while (tDiff < -Math.PI) tDiff += Math.PI * 2;
        t.angle += tDiff * 0.022;
        t.speed += (t.baseSpeed - t.speed) * 0.025;

        // Flipper rowing cycle creates gentle forward glide surge
        t.strokePhase += 0.036 + t.speed * 0.065;
        const glideBoost = Math.max(0, Math.cos(t.strokePhase)) * 0.14;
        const move = t.speed + glideBoost;
        t.x += Math.cos(t.angle) * move;
        t.y += Math.sin(t.angle) * move - smoothScrollBoost * (t.near ? 0.38 : 0.18);

        const pad = 80;
        if (t.x < -pad) t.x = bw + pad;
        else if (t.x > bw + pad) t.x = -pad;
        if (t.y < -pad) t.y = bh + pad;
        else if (t.y > bh + pad) t.y = -pad;

        drawTurtle(t, isDark);
      }

      // 0.7 Update & render pulsating jellyfish
      for (let i = 0; i < jellies.length; i++) {
        const j = jellies[i];
        j.pulsePhase += j.pulseSpeed;
        j.wanderTimer -= 1;
        if (j.wanderTimer <= 0) {
          j.targetTilt = (Math.random() - 0.5) * 0.55;
          j.wanderTimer = 110 + Math.random() * 170;
        }

        if (j.fleeCooldown > 0) j.fleeCooldown -= 1;
        if (ptrActive) {
          const jx = j.x - ptrX;
          const jy = j.y - ptrY;
          const dist = Math.hypot(jx, jy);
          if (dist > 1 && dist < 140) {
            const push = ((140 - dist) / 140) * 0.12;
            j.vx += (jx / dist) * push;
            j.vy += (jy / dist) * push;
            j.targetTilt = Math.max(-0.6, Math.min(0.6, (jx / dist) * 0.55));
            if (j.fleeCooldown === 0) {
              spawnWakeBubbles(j.x, j.y + 12 * j.scale, 0, 2, 1);
              j.fleeCooldown = 38;
            }
          }
        }

        j.tilt += (j.targetTilt - j.tilt) * 0.025;
        // Bell contraction creates upward-tilted propulsion pulse
        const thrust = Math.max(0, Math.sin(j.pulsePhase)) * 0.028;
        j.vx = j.vx * 0.965 + Math.sin(j.tilt) * thrust;
        j.vy = j.vy * 0.965 - Math.cos(j.tilt) * thrust - 0.004;

        j.x += j.vx;
        j.y += j.vy - smoothScrollBoost * (j.near ? 0.35 : 0.18);

        const pad = 75;
        if (j.x < -pad) j.x = bw + pad;
        else if (j.x > bw + pad) j.x = -pad;
        if (j.y < -pad) j.y = bh + pad;
        else if (j.y > bh + pad) j.y = -pad;

        drawJelly(j, isDark);
      }

      // 1. Update & render ambient bubbles with fluid cursor parting
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.phase += b.freq;
        b.pulsePhase += b.pulseSpeed;

        if (ptrActive) {
          const rx = b.x - ptrX;
          const ry = b.y - ptrY;
          const dist = Math.hypot(rx, ry);
          if (dist > 0.5 && dist < CURRENT_RADIUS) {
            const falloff = Math.pow(1 - dist / CURRENT_RADIUS, 2);
            const depthWeight = b.isBokeh ? 0.4 : (0.55 + b.depth * 0.55);
            const repel = (0.48 + Math.min(ptrSpeed, 30) * 0.032) * falloff * depthWeight;
            b.dx += (rx / dist) * repel + ptrVx * 0.018 * falloff * depthWeight;
            b.dy += (ry / dist) * repel * 0.65 + ptrVy * 0.015 * falloff * depthWeight;
          }
        }

        // Apply buoyant rise + damped fluid displacement
        b.x += Math.sin(b.phase) * b.amp + b.dx;
        b.y -= b.vy + smoothScrollBoost * (0.4 + b.depth * 0.7) - b.dy;
        b.dx *= 0.92;
        b.dy *= 0.92;

        if (b.y < -b.r - 24) {
          Object.assign(b, makeBubble(false));
        } else if (b.y > bh + b.r + 90) {
          b.y = -b.r;
        } else if (b.x < -b.r - 30) {
          b.x = bw + b.r;
        } else if (b.x > bw + b.r + 30) {
          b.x = -b.r;
        }

        // Smooth fade near top & bottom viewport edges + gentle breathing
        const edgeFade = Math.min(1, Math.max(0, Math.min(b.y / 110, (bh - b.y) / 110)));
        const breathe = 0.82 + 0.18 * Math.sin(b.pulsePhase);
        const a = Math.min(0.75, b.alpha * edgeFade * breathe * (isDark ? 1 : 1.85));
        if (a <= 0.004) continue;

        const rgb = b.accent
          ? (isDark ? '255, 118, 76' : '2, 132, 199')
          : (isDark ? '228, 224, 214' : '38, 102, 142');

        if (b.isBokeh) {
          // Soft out-of-focus depth halo
          const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
          g.addColorStop(0, `rgba(${rgb}, ${(a * (isDark ? 0.9 : 1.05)).toFixed(3)})`);
          g.addColorStop(0.6, `rgba(${rgb}, ${(a * (isDark ? 0.35 : 0.48)).toFixed(3)})`);
          g.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
        } else {
          // Crisp champagne micro-bubble: hollow center, delicate rim & crescent glint
          const g = ctx.createRadialGradient(b.x, b.y, b.r * 0.15, b.x, b.y, b.r);
          g.addColorStop(0, `rgba(${rgb}, 0)`);
          g.addColorStop(0.72, `rgba(${rgb}, ${(a * (isDark ? 0.18 : 0.28)).toFixed(3)})`);
          g.addColorStop(1, `rgba(${rgb}, ${(a * (isDark ? 0.55 : 0.72)).toFixed(3)})`);

          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();

          ctx.lineWidth = isDark ? 0.65 : 1.0;
          ctx.strokeStyle = `rgba(${rgb}, ${(a * (isDark ? 0.75 : 0.95)).toFixed(3)})`;
          ctx.stroke();

          // Tiny upper-left crescent highlight
          if (b.r > 2.2) {
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r * 0.72, -Math.PI * 0.88, -Math.PI * 0.42);
            ctx.lineWidth = isDark ? 0.75 : 1.0;
            ctx.strokeStyle = isDark
              ? `rgba(255, 255, 255, ${(a * 0.85).toFixed(3)})`
              : `rgba(255, 255, 255, ${Math.min(1, a * 1.4).toFixed(3)})`;
            ctx.stroke();
          }
        }
      }

      // 2. Render ephemeral tiny wake-trail bubbles spawned by fast cursor movement
      for (let i = wakeBubbles.length - 1; i >= 0; i--) {
        const wb = wakeBubbles[i];
        wb.age += 1;
        if (wb.age >= wb.maxAge) {
          wakeBubbles.splice(i, 1);
          continue;
        }
        wb.x += wb.vx;
        wb.y += wb.vy;
        wb.vx *= 0.94;
        wb.vy = wb.vy * 0.96 - 0.015; // gentle upward buoyancy

        const p = wb.age / wb.maxAge;
        const fade = Math.min(1, p * 5) * Math.pow(1 - p, 1.5);
        const a = Math.min(0.8, wb.alpha * fade * (isDark ? 1 : 1.8));
        if (a <= 0.004) continue;

        const rgb = wb.accent
          ? (isDark ? '255, 118, 76' : '2, 132, 199')
          : (isDark ? '228, 224, 214' : '38, 102, 142');

        ctx.beginPath();
        ctx.arc(wb.x, wb.y, wb.r, 0, Math.PI * 2);
        ctx.lineWidth = isDark ? 0.6 : 0.95;
        ctx.strokeStyle = `rgba(${rgb}, ${(a * 0.95).toFixed(3)})`;
        ctx.stroke();
      }

      requestAnimationFrame(drawBubbles);
    };
    requestAnimationFrame(drawBubbles);
  }

  /* -------------------------------------------------------
     Interactive 2.5D Sea Bunny Companion (Preset Q&A Chat Module)
     ------------------------------------------------------- */
  (() => {
    const widget = document.getElementById('roboWidget');
    const btn = document.getElementById('roboBtn');
    const food = document.getElementById('roboFood');
    const heartsWrap = document.getElementById('bunnyHearts');
    const headTilt = document.getElementById('roboHeadTilt');
    const eyes = document.getElementById('roboEyes');
    const speech = document.getElementById('roboSpeech');
    const chat = document.getElementById('roboChat');
    const chatTitle = document.getElementById('roboChatTitle');
    const chatSub = document.getElementById('roboChatSub');
    const chatLog = document.getElementById('roboChatLog');
    const chatQLabel = document.getElementById('roboChatQLabel');
    const chatQuestions = document.getElementById('roboChatQuestions');
    const resetBtn = document.getElementById('roboChatReset');
    const closeBtn = document.getElementById('roboChatClose');
    if (
      !widget || !btn || !headTilt || !eyes || !speech ||
      !chat || !chatLog || !chatQuestions
    ) return;

    const BOT_DATA = {
      vi: {
        speech: 'Nhấn để hỏi mình về Trí nhé! 💬',
        foodLabel: 'Kéo lá rong biển cho thỏ biển ăn',
        fedLines: [
          'Ngon quá~ Cảm ơn bạn! 💚',
          'Măm măm! No căng bụng rồi ✨',
          'Hehe, thích quá đi~ 🐰',
          'Rong biển tươi quá! Cảm ơn nhé 🫧',
        ],
        title: 'Trợ lý của Trí',
        sub: 'Chọn câu hỏi có sẵn bên dưới',
        qLabel: '5 câu hỏi gợi ý',
        welcome: 'Chào bạn! Mình là trợ lý thỏ biển của Trí 🐰 Bạn hãy chọn một trong 5 câu hỏi bên dưới, mình sẽ tổng hợp bảng tóm tắt ngắn gọn từ hồ sơ của Trí cho bạn nhé.',
        colItem: 'Hạng mục',
        colDetail: 'Tóm tắt',
        items: [
          {
            id: 'overview',
            chip: 'Giới thiệu chung',
            question: 'Trí là ai và định hướng chuyên môn thế nào?',
            intro: 'Mình giới thiệu nhanh nhé: Trí là kỹ sư phần mềm thiên về Backend trên hệ sinh thái .NET, đồng thời làm được cả Frontend với Angular nên phối hợp API rất mượt.',
            rows: [
              ['Họ tên & năm sinh', 'Nguyễn Minh Trí (17/08/2001)'],
              ['Vị trí', 'Backend / Full-stack Developer (.NET & Angular)'],
              ['Khu vực', 'TP. Hồ Chí Minh (GMT+7)'],
              ['Trạng thái', 'Đang sẵn sàng cho cơ hội công việc mới'],
              ['Học vấn', 'Kỹ sư CNTT — ĐH Nam Cần Thơ (2019–2023), GPA 8.0/10'],
              ['Điểm mạnh cốt lõi', 'Thiết kế RESTful API rõ ràng, tối ưu truy vấn SQL Server và kiến trúc Clean Architecture'],
            ],
            note: 'Trí ưu tiên sự ổn định và tốc độ xử lý của hệ thống khi dữ liệu tăng dần.',
          },
          {
            id: 'experience',
            chip: 'Kinh nghiệm làm việc',
            question: 'Kinh nghiệm làm việc thực tế của Trí ra sao?',
            intro: 'Từ năm 2023 đến nay, Trí đang làm Software Engineer tại EMSC, trực tiếp phát triển các phân hệ nhân sự (HRIS) cho doanh nghiệp lớn.',
            rows: [
              ['Thời gian & Công ty', '2023 — Hiện tại · EMSC (Enterprise Management Software Corp.)'],
              ['Thâm niên', 'Hơn 3 năm kinh nghiệm'],
              ['Quy mô phục vụ', 'Hơn 10.000 người dùng hoạt động ổn định'],
              ['Hiệu năng đạt được', 'Giảm ~20% thời gian phản hồi API nhờ tối ưu EF Core/LINQ & index SQL Server'],
              ['Quy trình làm việc', 'Phối hợp Frontend chốt API contract, refactor code cũ, quản lý source trên Azure DevOps Server'],
              ['Khách hàng tiêu biểu', '6+ doanh nghiệp: Aeon Delight, Transimex, Coteccons, BM Windows, TMI Vietnam, SaSin'],
            ],
            note: 'Phần lớn bài toán Trí xử lý xoay quanh hệ thống HRIS/ERP vận hành thực tế.',
          },
          {
            id: 'skills',
            chip: 'Công nghệ & kỹ năng',
            question: 'Trí sử dụng những công nghệ và kỹ năng nào?',
            intro: 'Bộ công cụ của Trí tập trung vào .NET ở phía máy chủ, SQL Server/Redis cho dữ liệu và Angular cho giao diện quản trị.',
            rows: [
              ['Backend & Kiến trúc', 'C# / .NET Core (.NET 8/9/10 & Framework), ASP.NET Core (Web API, MVC), Clean Architecture, Repository & DI, JWT & RBAC'],
              ['CSDL & Caching', 'SQL Server (thiết kế schema, indexing, tối ưu truy vấn), EF Core & LINQ, Redis (caching & session)'],
              ['Frontend', 'Angular (SPA/Portal), TypeScript, JavaScript (ES6+), HTML5 / CSS3 / SCSS, Bootstrap'],
              ['Công cụ & Triển khai', 'Azure DevOps, Docker, Git, IIS (Windows Web Server)'],
            ],
            note: 'Nhờ nắm cả Angular lẫn .NET, Trí thiết kế API sát với nhu cầu hiển thị thực tế.',
          },
          {
            id: 'projects',
            chip: 'Dự án nổi bật',
            question: 'Trí đã xây dựng những dự án nổi bật nào?',
            intro: 'Trong hồ sơ hiện có 5 dự án cá nhân tiêu biểu — đa số mô phỏng hệ thống doanh nghiệp từ database, API đến giao diện.',
            rows: [
              ['NexusOS Frontend', 'Cổng thông tin doanh nghiệp bằng Angular & TypeScript kết nối trực tiếp với NexusOS API, đã deploy live trên Vercel'],
              ['NexusOS Backend', 'REST API ERP & HRM dạng module bằng ASP.NET Core, EF Core, SQL Server, Clean Architecture, JWT/RBAC'],
              ['NextERP', 'Hệ thống ERP trên .NET 10 theo Clean Architecture, dùng EF Core, SQL Server, JWT và gửi mail SMTP'],
              ['ZenOSBE', 'Backend API phân lớp (API · BLL · DAL · Util) dùng ASP.NET Core Web API, EF Core, SQL Server, JWT'],
              ['English Dictionary', 'Web tra từ điển & lưu flashcard ôn tập bằng JS/HTML5/CSS3, đã deploy live trên GitHub Pages'],
            ],
            note: 'Bạn có thể bấm vào từng thẻ dự án ở mục 03 để xem mã nguồn GitHub hoặc bản demo.',
          },
          {
            id: 'contact',
            chip: 'Liên hệ & tải CV',
            question: 'Làm sao để liên hệ hoặc tải CV của Trí?',
            intro: 'Nếu bạn muốn trao đổi về cơ hội hợp tác hoặc vị trí Backend/Full-stack, mình đã gom sẵn các kênh liên hệ chính thức của Trí bên dưới.',
            rows: [
              ['Email (nhanh nhất)', '<a href="mailto:tri.nguyen.sft@gmail.com">tri.nguyen.sft@gmail.com</a> (thường phản hồi trong 1 ngày)'],
              ['Điện thoại', '<a href="tel:+84962643027">0962 643 027</a>'],
              ['CV (PDF)', '<a href="assets/Nguyen-Minh-Tri_Backend-Developer.pdf" download="Nguyen-Minh-Tri_Backend-Developer.pdf">Tải CV Nguyễn Minh Trí</a>'],
              ['GitHub', '<a href="https://github.com/Minh-Tri-17" target="_blank" rel="noopener">github.com/Minh-Tri-17</a>'],
              ['LinkedIn / Facebook', '<a href="https://www.linkedin.com/in/tr%C3%AD-nguy%E1%BB%85n-2b11b33b1/" target="_blank" rel="noopener">LinkedIn</a> · <a href="https://www.facebook.com/minhtri8552" target="_blank" rel="noopener">Facebook</a>'],
            ],
            note: 'Rất vui nếu bạn kết nối với Trí qua email hoặc LinkedIn!',
          },
        ],
      },
      en: {
        speech: 'Click to ask me about Trí! 💬',
        foodLabel: 'Drag sea kelp to feed the sea bunny',
        fedLines: [
          'Yummy~ Thank you! 💚',
          'Nom nom! So tasty ✨',
          'Hehe, happy sea bunny~ 🐰',
          'Fresh sea kelp! Love it 🫧',
        ],
        title: "Trí's Assistant",
        sub: 'Choose a preset question below',
        qLabel: '5 suggested questions',
        welcome: "Hi there! I'm Trí's sea bunny assistant 🐰 Pick one of the 5 questions below and I'll put together a clear summary table based strictly on his profile.",
        colItem: 'Topic',
        colDetail: 'Summary',
        items: [
          {
            id: 'overview',
            chip: 'About Trí',
            question: 'Who is Trí & what is his main focus?',
            intro: 'Here is a quick overview: Trí is a Backend-focused Software Engineer working primarily in the .NET ecosystem, with Angular frontend experience that helps him design practical APIs.',
            rows: [
              ['Name & DOB', 'Nguyễn Minh Trí (17 Aug 2001)'],
              ['Role', 'Backend / Full-stack Developer (.NET & Angular)'],
              ['Location', 'Ho Chi Minh City (GMT+7)'],
              ['Availability', 'Available for new opportunities'],
              ['Education', "Engineer's Degree in IT — Nam Can Tho University (2019–2023), GPA 8.0/10"],
              ['Core Focus', 'Clean RESTful APIs, SQL Server query tuning, and Clean Architecture'],
            ],
            note: 'He focuses on keeping backend systems predictable and fast as data scales.',
          },
          {
            id: 'experience',
            chip: 'Experience',
            question: "What is Trí's real-world work experience?",
            intro: 'Since 2023, Trí has been working as a Software Engineer at EMSC, building and maintaining enterprise HRIS modules.',
            rows: [
              ['Period & Company', '2023 — Present · EMSC (Enterprise Management Software Corp.)'],
              ['Experience', '3+ years'],
              ['Scale', '10,000+ active users served reliably'],
              ['Performance Impact', '~20% faster API response via EF Core/LINQ tuning & SQL Server index restructuring'],
              ['Daily Workflow', 'Align API contracts with frontend, refactor legacy code, manage source on Azure DevOps Server'],
              ['Enterprise Clients', '6+ clients: Aeon Delight, Transimex, Coteccons, BM Windows, TMI Vietnam, SaSin'],
            ],
            note: 'His day-to-day work centers on production HRIS and ERP systems.',
          },
          {
            id: 'skills',
            chip: 'Tech Stack',
            question: 'What technologies & skills does Trí use?',
            intro: "Trí's toolkit spans .NET on the server, SQL Server and Redis for data, Angular on the frontend, plus Windows/container tooling.",
            rows: [
              ['Backend & Architecture', 'C# / .NET Core (.NET 8/9/10 & Framework), ASP.NET Core (Web API, MVC), Clean Architecture, Repository & DI, JWT & RBAC'],
              ['Database & Caching', 'SQL Server (schema, indexing, query tuning), EF Core & LINQ, Redis (caching & session store)'],
              ['Frontend', 'Angular (enterprise SPA/portal), TypeScript, JavaScript (ES6+), HTML5 / CSS3 / SCSS, Bootstrap'],
              ['Tools & DevOps', 'Azure DevOps, Docker, Git, IIS (Windows Web Server)'],
            ],
            note: 'Understanding both backend and Angular keeps API integration concise.',
          },
          {
            id: 'projects',
            chip: 'Projects',
            question: 'What notable projects has Trí built?',
            intro: 'His portfolio highlights 5 personal projects — mostly end-to-end enterprise architectures covering database, API, and UI.',
            rows: [
              ['NexusOS Frontend', 'Enterprise HR portal built with Angular & TypeScript on top of the NexusOS API, live on Vercel'],
              ['NexusOS Backend', 'Modular ERP & HRM REST API using ASP.NET Core, EF Core, SQL Server, Clean Architecture & JWT/RBAC'],
              ['NextERP', '.NET 10 ERP system following Clean Architecture with EF Core, SQL Server, JWT, and SMTP email'],
              ['ZenOSBE', 'Layered backend API (API · BLL · DAL · Util) built with ASP.NET Core Web API, EF Core, SQL Server & JWT'],
              ['English Dictionary', 'Browser-based dictionary & flashcard vault built with JS/HTML5/CSS3, live on GitHub Pages'],
            ],
            note: 'You can open any project card in Section 03 for its GitHub repo or live demo.',
          },
          {
            id: 'contact',
            chip: 'Contact & CV',
            question: 'How can I contact Trí or download his CV?',
            intro: 'Trí is open to Backend and Full-stack roles. Here are all the direct ways to reach him or grab his CV:',
            rows: [
              ['Email (fastest)', '<a href="mailto:tri.nguyen.sft@gmail.com">tri.nguyen.sft@gmail.com</a> (usually replies within a day)'],
              ['Phone', '<a href="tel:+84962643027">0962 643 027</a>'],
              ['CV (PDF)', '<a href="assets/Nguyen-Minh-Tri_Backend-Developer.pdf" download="Nguyen-Minh-Tri_Backend-Developer.pdf">Download CV (PDF)</a>'],
              ['GitHub', '<a href="https://github.com/Minh-Tri-17" target="_blank" rel="noopener">github.com/Minh-Tri-17</a>'],
              ['LinkedIn / Facebook', '<a href="https://www.linkedin.com/in/tr%C3%AD-nguy%E1%BB%85n-2b11b33b1/" target="_blank" rel="noopener">LinkedIn</a> · <a href="https://www.facebook.com/minhtri8552" target="_blank" rel="noopener">Facebook</a>'],
            ],
            note: 'Feel free to reach out via email or LinkedIn anytime!',
          },
        ],
      },
    };

    let isOpen = false;
    let isTyping = false;
    let typingTimer = 0;
    let happyTimer = 0;
    let speechTimer = 0;
    let eatTimer = 0;
    let respawnTimer = 0;
    let fedIndex = 0;
    let activeId = null;
    const askedIds = new Set();

    const getLang = () => (root.lang === 'vi' ? 'vi' : 'en');

    const scrollLogToBottom = () => {
      chatLog.scrollTop = chatLog.scrollHeight;
    };

    const appendBotWelcome = () => {
      const t = BOT_DATA[getLang()];
      const msg = document.createElement('div');
      msg.className = 'robo-msg robo-msg--bot';
      msg.innerHTML = `<p class="robo-msg__intro">${t.welcome}</p>`;
      chatLog.appendChild(msg);
    };

    const updateQuestionStates = () => {
      chatQuestions.querySelectorAll('.robo-q-btn').forEach((el) => {
        const id = el.dataset.qid;
        el.classList.toggle('is-asked', askedIds.has(id));
        el.classList.toggle('is-active', id === activeId);
      });
    };

    const renderQuestions = () => {
      const t = BOT_DATA[getLang()];
      chatQuestions.innerHTML = '';
      t.items.forEach((item, idx) => {
        const qBtn = document.createElement('button');
        qBtn.type = 'button';
        qBtn.className = 'robo-q-btn';
        qBtn.dataset.qid = item.id;
        qBtn.title = item.question;
        qBtn.innerHTML = `<span class="robo-q-btn__num">0${idx + 1}</span><span>${item.chip}</span>`;
        qBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          handleQuestionClick(item.id);
        });
        chatQuestions.appendChild(qBtn);
      });
      updateQuestionStates();
    };

    const syncLocale = () => {
      const t = BOT_DATA[getLang()];
      if (!speechTimer) speech.textContent = t.speech;
      if (food) {
        food.setAttribute('aria-label', t.foodLabel);
        food.title = t.foodLabel;
      }
      if (chatTitle) chatTitle.textContent = t.title;
      if (chatSub) chatSub.textContent = t.sub;
      if (chatQLabel) chatQLabel.textContent = t.qLabel;
      renderQuestions();
    };

    const appendSummaryReply = (item, t) => {
      const msg = document.createElement('div');
      msg.className = 'robo-msg robo-msg--bot';

      const rowsHtml = item.rows
        .map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`)
        .join('');

      msg.innerHTML = `
        <p class="robo-msg__intro">${item.intro}</p>
        <div class="robo-table-wrap">
          <table class="robo-table">
            <thead>
              <tr><th>${t.colItem}</th><th>${t.colDetail}</th></tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
        ${item.note ? `<p class="robo-msg__note">${item.note}</p>` : ''}
      `;
      chatLog.appendChild(msg);
      scrollLogToBottom();
    };

    const handleQuestionClick = (qid) => {
      if (isTyping) return;
      const t = BOT_DATA[getLang()];
      const item = t.items.find((x) => x.id === qid);
      if (!item) return;

      activeId = qid;
      askedIds.add(qid);
      updateQuestionStates();

      const userMsg = document.createElement('div');
      userMsg.className = 'robo-msg robo-msg--user';
      userMsg.textContent = item.question;
      chatLog.appendChild(userMsg);
      scrollLogToBottom();

      btn.classList.add('is-happy');
      clearTimeout(happyTimer);
      happyTimer = setTimeout(() => btn.classList.remove('is-happy'), 1000);

      if (reduceMotion) {
        appendSummaryReply(item, t);
        return;
      }

      isTyping = true;
      const typing = document.createElement('div');
      typing.className = 'robo-typing';
      typing.setAttribute('aria-hidden', 'true');
      typing.innerHTML = '<i></i><i></i><i></i>';
      chatLog.appendChild(typing);
      scrollLogToBottom();

      clearTimeout(typingTimer);
      typingTimer = setTimeout(() => {
        typing.remove();
        appendSummaryReply(item, t);
        isTyping = false;
      }, 320);
    };

    const setOpen = (next) => {
      isOpen = Boolean(next);
      widget.classList.toggle('is-open', isOpen);
      btn.setAttribute('aria-expanded', String(isOpen));
      chat.setAttribute('aria-hidden', String(!isOpen));

      btn.classList.remove('is-bouncing');
      void btn.offsetWidth;
      btn.classList.add('is-bouncing');

      btn.classList.add('is-happy');
      clearTimeout(happyTimer);
      happyTimer = setTimeout(() => btn.classList.remove('is-happy'), 1000);
    };

    const resetChat = () => {
      clearTimeout(typingTimer);
      isTyping = false;
      activeId = null;
      askedIds.clear();
      chatLog.innerHTML = '';
      appendBotWelcome();
      updateQuestionStates();
    };

    // Initialize UI
    syncLocale();
    appendBotWelcome();

    // Prevent clicks inside chat panel from triggering outside-click close
    chat.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    // Toggle chat on robot click
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!isOpen);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setOpen(false);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        resetChat();
      });
    }

    // Close on Escape or outside click
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) setOpen(false);
    });

    document.addEventListener('click', (e) => {
      if (!isOpen) return;
      const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
      if (!path.includes(widget) && !widget.contains(e.target)) {
        setOpen(false);
      }
    });

    // Sync immediately when language changes
    document.addEventListener('langchange', () => {
      syncLocale();
      if (askedIds.size === 0) {
        chatLog.innerHTML = '';
        appendBotWelcome();
      }
    });

    // Drag-to-feed interaction (mouse & touch via Pointer Events)
    const spawnHearts = () => {
      if (!heartsWrap || reduceMotion) return;
      const glyphs = [
        { char: '♥', cls: '', x: -18, delay: 0 },
        { char: '✦', cls: ' bunny-heart--sparkle', x: 4, delay: 110 },
        { char: '♥', cls: '', x: 20, delay: 220 },
      ];
      glyphs.forEach(({ char, cls, x, delay }) => {
        const el = document.createElement('span');
        el.className = `bunny-heart${cls}`;
        el.textContent = char;
        el.style.setProperty('--hx', `${x}px`);
        el.style.animationDelay = `${delay}ms`;
        heartsWrap.appendChild(el);
        setTimeout(() => el.remove(), 1250 + delay);
      });
    };

    const feedSeaBunny = () => {
      if (!food || food.classList.contains('is-eaten')) return;
      const t = BOT_DATA[getLang()];

      btn.classList.remove('is-eager', 'is-eating');
      void btn.offsetWidth;
      btn.classList.add('is-eating', 'is-happy');
      food.classList.remove('is-dragging', 'is-respawning');
      food.classList.add('is-eaten');
      food.style.transform = '';

      spawnHearts();

      // Show a cute temporary feeding reaction in the speech bubble
      speech.textContent = t.fedLines[fedIndex % t.fedLines.length];
      fedIndex += 1;
      clearTimeout(speechTimer);
      speechTimer = setTimeout(() => {
        speechTimer = 0;
        speech.textContent = BOT_DATA[getLang()].speech;
      }, 2500);

      clearTimeout(happyTimer);
      happyTimer = setTimeout(() => btn.classList.remove('is-happy'), 1400);

      clearTimeout(eatTimer);
      eatTimer = setTimeout(() => btn.classList.remove('is-eating'), 980);

      // Respawn a fresh kelp snack after a short beat
      clearTimeout(respawnTimer);
      respawnTimer = setTimeout(() => {
        food.classList.remove('is-eaten');
        food.classList.add('is-respawning');
        setTimeout(() => food.classList.remove('is-respawning'), 520);
      }, 1700);
    };

    if (food) {
      let dragging = false;
      let moved = false;
      let startX = 0;
      let startY = 0;
      let foodX = 0;
      let foodY = 0;
      let dragPointerId = null;

      // Sea bunny chase state (offset from resting dock position via CSS `translate`)
      let chaseX = 0;
      let chaseY = 0;
      let homeX = 0;
      let homeY = 0;
      let chaseRaf = 0;
      let returningHome = false;
      let returnDelayTimer = 0;

      const updateHomeAnchor = () => {
        const r = btn.getBoundingClientRect();
        homeX = r.left + r.width * 0.5 - chaseX;
        homeY = r.top + r.height * 0.5 - chaseY;
      };

      const applyChasePos = () => {
        if (Math.abs(chaseX) < 0.25 && Math.abs(chaseY) < 0.25) {
          chaseX = 0;
          chaseY = 0;
          btn.style.translate = '';
          widget.classList.remove('is-chasing');
        } else {
          btn.style.translate = `${chaseX.toFixed(1)}px ${chaseY.toFixed(1)}px`;
          widget.classList.add('is-chasing');
        }
      };

      const tickChase = () => {
        chaseRaf = 0;
        if (reduceMotion) return;

        if (dragging && moved) {
          const curX = homeX + chaseX;
          const curY = homeY + chaseY;
          const vx = foodX - curX;
          const vy = foodY - curY;
          const dist = Math.hypot(vx, vy);

          // Flip facing direction smoothly so the gill tail always trails behind
          if (vx > 14) {
            btn.classList.add('is-facing-right');
          } else if (vx < -14) {
            btn.classList.remove('is-facing-right');
          }

          // Start chasing when food is pulled away; stop gently right next to the snack
          const isFar = dist > 56;
          if (isFar) {
            const step = Math.min((dist - 44) * 0.085, 6.2);
            const nx = vx / dist;
            const ny = vy / dist;
            const margin = 56;
            const nextCenterX = Math.max(margin, Math.min(innerWidth - margin, curX + nx * step));
            const nextCenterY = Math.max(margin, Math.min(innerHeight - margin, curY + ny * step));
            chaseX = nextCenterX - homeX;
            chaseY = nextCenterY - homeY;
            applyChasePos();
          }

          btn.classList.toggle('is-chasing', isFar && dist > 72);
          btn.classList.toggle('is-eager', dist < 118);
          chaseRaf = requestAnimationFrame(tickChase);
          return;
        }

        if (returningHome) {
          if (-chaseX > 10) {
            btn.classList.add('is-facing-right');
          } else if (-chaseX < -10) {
            btn.classList.remove('is-facing-right');
          }
          chaseX += (0 - chaseX) * 0.095;
          chaseY += (0 - chaseY) * 0.095;
          const rem = Math.hypot(chaseX, chaseY);
          if (rem < 0.8) {
            chaseX = 0;
            chaseY = 0;
            returningHome = false;
            btn.classList.remove('is-chasing', 'is-facing-right');
            applyChasePos();
            return;
          }
          btn.classList.toggle('is-chasing', rem > 12);
          applyChasePos();
          chaseRaf = requestAnimationFrame(tickChase);
        }
      };

      const startChaseLoop = () => {
        if (!chaseRaf && !reduceMotion) {
          chaseRaf = requestAnimationFrame(tickChase);
        }
      };

      const scheduleReturnHome = (delayMs = 0) => {
        clearTimeout(returnDelayTimer);
        if (Math.hypot(chaseX, chaseY) < 0.8) {
          returningHome = false;
          btn.classList.remove('is-chasing', 'is-facing-right');
          applyChasePos();
          return;
        }
        if (delayMs > 0) {
          btn.classList.remove('is-chasing');
          returnDelayTimer = setTimeout(() => {
            returningHome = true;
            startChaseLoop();
          }, delayMs);
        } else {
          returningHome = true;
          startChaseLoop();
        }
      };

      const isOverBunny = (clientX, clientY, pad = 20) => {
        const r = btn.getBoundingClientRect();
        return (
          clientX >= r.left - pad &&
          clientX <= r.right + pad &&
          clientY >= r.top - pad &&
          clientY <= r.bottom + pad
        );
      };

      const isNearBunny = (clientX, clientY) => {
        const r = btn.getBoundingClientRect();
        const cx = r.left + r.width * 0.45;
        const cy = r.top + r.height * 0.56;
        return Math.hypot(clientX - cx, clientY - cy) < 118;
      };

      const endDrag = (e, cancelled = false) => {
        if (!dragging || e.pointerId !== dragPointerId) return;
        dragging = false;
        dragPointerId = null;
        if (food.hasPointerCapture(e.pointerId)) {
          food.releasePointerCapture(e.pointerId);
        }
        food.classList.remove('is-dragging');
        btn.classList.remove('is-eager', 'is-chasing');

        if (!cancelled && moved && isOverBunny(e.clientX, e.clientY)) {
          feedSeaBunny();
          // Let the sea bunny finish munching happily before swimming back home
          scheduleReturnHome(920);
        } else {
          food.style.transform = '';
          scheduleReturnHome(0);
        }
      };

      food.addEventListener('pointerdown', (e) => {
        if (food.classList.contains('is-eaten')) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        e.stopPropagation();
        e.preventDefault();
        clearTimeout(returnDelayTimer);
        returningHome = false;
        updateHomeAnchor();
        dragging = true;
        moved = false;
        dragPointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        foodX = e.clientX;
        foodY = e.clientY;
        food.setPointerCapture(e.pointerId);
        food.classList.add('is-dragging');
      });

      food.addEventListener('pointermove', (e) => {
        if (!dragging || e.pointerId !== dragPointerId) return;
        foodX = e.clientX;
        foodY = e.clientY;
        const dx = foodX - startX;
        const dy = foodY - startY;
        if (Math.hypot(dx, dy) > 4) {
          moved = true;
          startChaseLoop();
        }
        const tilt = Math.max(-18, Math.min(18, dx * 0.18));
        food.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.14) rotate(${tilt.toFixed(1)}deg)`;
        if (reduceMotion) {
          btn.classList.toggle('is-eager', isNearBunny(foodX, foodY));
        }
      });

      food.addEventListener('pointerup', (e) => endDrag(e, false));
      food.addEventListener('pointercancel', (e) => endDrag(e, true));

      // Keep anchor accurate on viewport resize
      addEventListener('resize', () => {
        if (!dragging && Math.hypot(chaseX, chaseY) > 0) {
          scheduleReturnHome(0);
        }
      }, { passive: true });

      // Prevent click bubbling to outside-click chat close; allow keyboard Enter/Space to feed
      food.addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.detail === 0) feedSeaBunny();
      });
    }

    // Disable continuous mouse tracking on touch devices or reduced-motion
    if (!finePointer || reduceMotion) return;

    let targetEyeX = 0, targetEyeY = 0;
    let curEyeX = 0, curEyeY = 0;
    let targetRotX = 0, targetRotY = 0;
    let curRotX = 0, curRotY = 0;

    const MAX_EYE_OFFSET = 4.6; // SVG units clamp inside sea bunny face
    const MAX_HEAD_TILT = 8;    // Restrained ±8° 2.5D tilt
    const LERP = 0.09;          // Smooth 60fps linear interpolation factor

    addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width * 0.5;
      const centerY = rect.top + rect.height * 0.44;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const angle = Math.atan2(dy, dx);
      const dist = Math.hypot(dx, dy);

      // Normalized distance falloff (0 -> 1 over 320px radius)
      const factor = Math.min(dist / 320, 1);

      targetEyeX = Math.cos(angle) * MAX_EYE_OFFSET * factor;
      targetEyeY = Math.sin(angle) * (MAX_EYE_OFFSET * 0.78) * factor;

      targetRotY = (dx / Math.max(innerWidth * 0.5, 320)) * MAX_HEAD_TILT;
      targetRotX = -(dy / Math.max(innerHeight * 0.5, 320)) * (MAX_HEAD_TILT * 0.85);
      targetRotY = Math.max(-MAX_HEAD_TILT, Math.min(MAX_HEAD_TILT, targetRotY));
      targetRotX = Math.max(-MAX_HEAD_TILT, Math.min(MAX_HEAD_TILT, targetRotX));
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      targetEyeX = 0;
      targetEyeY = 0;
      targetRotX = 0;
      targetRotY = 0;
    });

    const tickRobo = () => {
      curEyeX += (targetEyeX - curEyeX) * LERP;
      curEyeY += (targetEyeY - curEyeY) * LERP;
      curRotX += (targetRotX - curRotX) * LERP;
      curRotY += (targetRotY - curRotY) * LERP;

      const eyeX = btn.classList.contains('is-facing-right') ? -curEyeX : curEyeX;
      eyes.setAttribute(
        'transform',
        `translate(${eyeX.toFixed(2)} ${curEyeY.toFixed(2)})`
      );
      headTilt.style.transform =
        `perspective(520px) rotateX(${curRotX.toFixed(2)}deg) rotateY(${curRotY.toFixed(2)}deg)`;

      requestAnimationFrame(tickRobo);
    };
    requestAnimationFrame(tickRobo);
  })();

  /* -------------------------------------------------------
     Ocean Data Currents (SVG overlay for #skills)
     ------------------------------------------------------- */
  (() => {
    const toolkit = $('#toolkit');
    const svg = $('#toolkitWires');
    if (!toolkit || !svg) return;

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const cards = $$('.tk-card[data-node]', toolkit);
    if (!cards.length) return;

    const cardMap = new Map();
    const adj = new Map();
    cards.forEach((card) => {
      const id = card.dataset.node;
      cardMap.set(id, card);
      adj.set(id, new Set());
    });

    // Build unique undirected edges from data-links
    const edgeKeys = new Set();
    const edges = [];
    cards.forEach((card) => {
      const from = card.dataset.node;
      const links = (card.dataset.links || '').split(',').map((s) => s.trim()).filter(Boolean);
      links.forEach((to) => {
        if (!cardMap.has(to) || from === to) return;
        adj.get(from).add(to);
        adj.get(to).add(from);
        const key = from < to ? `${from}__${to}` : `${to}__${from}`;
        if (edgeKeys.has(key)) return;
        edgeKeys.add(key);
        edges.push({ a: from, b: to, idx: edges.length });
      });
    });

    const wiresLayer = document.createElementNS(SVG_NS, 'g');
    const particlesLayer = document.createElementNS(SVG_NS, 'g');
    const sonarLayer = document.createElementNS(SVG_NS, 'g');
    svg.append(wiresLayer, particlesLayer, sonarLayer);

    // Create SVG elements per edge (soft aura + 2 undulating water filaments + drifting bubbles)
    edges.forEach((edge) => {
      const aura = document.createElementNS(SVG_NS, 'path');
      aura.setAttribute('class', 'tk-stream-aura');

      const main = document.createElementNS(SVG_NS, 'path');
      main.setAttribute('class', 'tk-stream-ribbon tk-stream-ribbon--main');

      const sub = document.createElementNS(SVG_NS, 'path');
      sub.setAttribute('class', 'tk-stream-ribbon tk-stream-ribbon--sub');

      const particles = [];
      if (!reduceMotion) {
        [
          { r: 3.8, dur: '3.1s', begin: '0s', track: 'main' },
          { r: 2.2, dur: '3.9s', begin: '-1.6s', track: 'sub' },
          { r: 2.9, dur: '4.4s', begin: '-2.7s', track: 'main' },
        ].forEach((cfg) => {
          const p = document.createElementNS(SVG_NS, 'circle');
          p.setAttribute('class', 'tk-particle');
          p.setAttribute('r', String(cfg.r));

          const anim = document.createElementNS(SVG_NS, 'animateMotion');
          anim.setAttribute('dur', cfg.dur);
          anim.setAttribute('repeatCount', 'indefinite');
          anim.setAttribute('begin', cfg.begin);
          p.appendChild(anim);

          particlesLayer.appendChild(p);
          particles.push({ el: p, anim, track: cfg.track });
        });
      }

      wiresLayer.append(aura, main, sub);
      edge.aura = aura;
      edge.main = main;
      edge.sub = sub;
      edge.particles = particles;
      edge.paths = { mainF: '', mainR: '', subF: '', subR: '' };
    });

    const getCenter = (card, rootRect) => {
      const r = card.getBoundingClientRect();
      return {
        x: r.left - rootRect.left + r.width * 0.5,
        y: r.top - rootRect.top + r.height * 0.5,
        w: r.width,
        h: r.height,
      };
    };

    // Smooth multi-crest sinusoidal ocean ribbon between two points
    const buildSinuousPath = (p1, p2, amplitude, waves, phase, envPower = 1) => {
      const steps = 20;
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const dist = Math.hypot(dx, dy) || 1;
      const nx = -dy / dist;
      const ny = dx / dist;

      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        // Bell envelope so wave tapers smoothly into both cards
        const env = Math.pow(Math.sin(t * Math.PI), envPower);
        const offset = Math.sin(t * Math.PI * waves + phase) * amplitude * env;
        pts.push({
          x: p1.x + dx * t + nx * offset,
          y: p1.y + dy * t + ny * offset,
        });
      }

      const toSmoothSvg = (arr) => {
        let d = `M ${arr[0].x.toFixed(1)} ${arr[0].y.toFixed(1)}`;
        for (let i = 1; i < arr.length - 1; i++) {
          const mx = (arr[i].x + arr[i + 1].x) * 0.5;
          const my = (arr[i].y + arr[i + 1].y) * 0.5;
          d += ` Q ${arr[i].x.toFixed(1)} ${arr[i].y.toFixed(1)}, ${mx.toFixed(1)} ${my.toFixed(1)}`;
        }
        const last = arr[arr.length - 1];
        d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
        return d;
      };

      return {
        forward: toSmoothSvg(pts),
        reverse: toSmoothSvg([...pts].reverse()),
      };
    };

    const buildWavePaths = (p1, p2, idx) => {
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const dist = Math.hypot(dx, dy) || 1;
      const sameRow = Math.abs(dy) < 35;

      if (sameRow) {
        // Sweep ocean currents clearly above or below the row so cards don't hide them
        const goRight = dx >= 0;
        const dir = (idx % 2 === 0 ? 1 : -1) * (goRight ? 1 : -1);
        const hops = Math.max(1, Math.round(Math.abs(dx) / (p1.w + 14)));
        const clearance = p1.h * 0.62 + (hops - 1) * 20;

        // Start/end near top or bottom edge of the cards on the same row
        const edgeShiftY = (idx % 2 === 0 ? 1 : -1) * p1.h * 0.34;
        const a1 = { x: p1.x, y: p1.y + edgeShiftY };
        const a2 = { x: p2.x, y: p2.y + edgeShiftY };

        const main = buildSinuousPath(a1, a2, clearance * dir, 1, 0, 0.85);
        const sub = buildSinuousPath(a1, a2, (clearance + 14) * dir, 1.35, 0.35, 0.85);
        return {
          mainF: main.forward,
          mainR: main.reverse,
          subF: sub.forward,
          subR: sub.reverse,
        };
      }

      const sign = idx % 2 === 0 ? 1 : -1;
      const ampMain = Math.min(36, dist * 0.12) * sign;
      const ampSub = Math.min(28, dist * 0.09) * -sign;
      const waves = dist > 420 ? 2.4 : 1.7;

      const main = buildSinuousPath(p1, p2, ampMain, waves, 0);
      const sub = buildSinuousPath(p1, p2, ampSub, waves + 0.4, 0.7);
      return {
        mainF: main.forward,
        mainR: main.reverse,
        subF: sub.forward,
        subR: sub.reverse,
      };
    };

    let layoutRaf = 0;
    const layoutWires = () => {
      layoutRaf = 0;
      const rootRect = toolkit.getBoundingClientRect();
      if (!rootRect.width || !rootRect.height) return;

      svg.setAttribute('viewBox', `0 0 ${rootRect.width.toFixed(1)} ${rootRect.height.toFixed(1)}`);

      const centers = new Map();
      cards.forEach((card) => {
        centers.set(card.dataset.node, getCenter(card, rootRect));
      });

      edges.forEach((edge) => {
        const p1 = centers.get(edge.a);
        const p2 = centers.get(edge.b);
        if (!p1 || !p2) return;
        const paths = buildWavePaths(p1, p2, edge.idx);
        edge.paths = paths;
        edge.aura.setAttribute('d', paths.mainF);
        edge.main.setAttribute('d', paths.mainF);
        edge.sub.setAttribute('d', paths.subF);
        edge.particles.forEach((p) => {
          p.anim.setAttribute('path', p.track === 'sub' ? paths.subF : paths.mainF);
        });
      });
    };

    const scheduleLayout = () => {
      if (!layoutRaf) layoutRaf = requestAnimationFrame(layoutWires);
    };

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(scheduleLayout);
      ro.observe(toolkit);
    }
    addEventListener('resize', scheduleLayout, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleLayout);
    }
    scheduleLayout();

    const spawnSonar = (cx, cy, radius, color, isEcho = false, delayMs = 0) => {
      if (reduceMotion) return null;
      const spawn = () => {
        const c = document.createElementNS(SVG_NS, 'circle');
        c.setAttribute('cx', cx.toFixed(1));
        c.setAttribute('cy', cy.toFixed(1));
        c.setAttribute('r', radius.toFixed(1));
        c.setAttribute('class', isEcho ? 'tk-sonar tk-sonar--echo' : 'tk-sonar');
        if (color) c.style.setProperty('--sonar-color', color);
        sonarLayer.appendChild(c);

        const cleanup = () => c.remove();
        c.addEventListener('animationend', cleanup, { once: true });
        setTimeout(cleanup, 1300);
      };
      return delayMs > 0 ? setTimeout(spawn, delayMs) : (spawn(), null);
    };

    let activeId = null;
    let sonarTimers = [];

    const clearSonarTimers = () => {
      sonarTimers.forEach((t) => clearTimeout(t));
      sonarTimers = [];
    };

    const deactivate = () => {
      activeId = null;
      clearSonarTimers();
      toolkit.classList.remove('has-active');
      cards.forEach((c) => c.classList.remove('is-active', 'is-linked'));
      edges.forEach((edge) => {
        edge.aura.classList.remove('is-active');
        edge.main.classList.remove('is-active');
        edge.sub.classList.remove('is-active');
        edge.particles.forEach((p) => p.el.classList.remove('is-active'));
      });
    };

    const activate = (card) => {
      const id = card.dataset.node;
      if (activeId === id) return;
      deactivate();
      activeId = id;

      const rootRect = toolkit.getBoundingClientRect();
      const brand = getComputedStyle(card).getPropertyValue('--brand').trim() || '';
      const linked = adj.get(id) || new Set();

      toolkit.classList.add('has-active');
      card.classList.add('is-active');

      // Gentle water-ripple from hovered card
      const origin = getCenter(card, rootRect);
      const pingR = Math.max(origin.w, origin.h) * 0.42;
      spawnSonar(origin.x, origin.y, pingR, brand, false, 0);
      const t2 = spawnSonar(origin.x, origin.y, pingR * 0.86, brand, false, 180);
      if (t2) sonarTimers.push(t2);

      // Highlight connected cards + soft echo ripples
      linked.forEach((nid) => {
        const nCard = cardMap.get(nid);
        if (!nCard) return;
        nCard.classList.add('is-linked');
        const nc = getCenter(nCard, rootRect);
        const nBrand = getComputedStyle(nCard).getPropertyValue('--brand').trim() || brand;
        const echoT = spawnSonar(nc.x, nc.y, Math.max(nc.w, nc.h) * 0.34, nBrand, true, 200);
        if (echoT) sonarTimers.push(echoT);
      });

      // Reveal multi-strand ocean currents & orient drifting particles outward
      edges.forEach((edge) => {
        if (edge.a !== id && edge.b !== id) return;
        const isOut = edge.a === id;
        const mainDir = isOut ? edge.paths.mainF : edge.paths.mainR;
        const subDir = isOut ? edge.paths.subF : edge.paths.subR;

        edge.aura.setAttribute('d', mainDir);
        edge.main.setAttribute('d', mainDir);
        edge.sub.setAttribute('d', subDir);

        [edge.aura, edge.main, edge.sub].forEach((el) => {
          if (brand) el.style.setProperty('--wire-color', brand);
          el.classList.add('is-active');
        });

        edge.particles.forEach((p) => {
          p.anim.setAttribute('path', p.track === 'sub' ? subDir : mainDir);
          if (brand) p.el.style.setProperty('--wire-color', brand);
          p.el.classList.add('is-active');
        });
      });
    };

    cards.forEach((card) => {
      card.addEventListener('pointerenter', () => activate(card));
      card.addEventListener('pointerleave', deactivate);
      card.addEventListener('click', () => {
        if (!finePointer) {
          if (activeId === card.dataset.node) deactivate();
          else activate(card);
        }
      });
    });
  })();
})();
