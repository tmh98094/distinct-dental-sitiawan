/* ==========================================================================
   Distinct Dental Sitiawan — Shared Multi-Page Header, Mega-Menu & Footer
   ========================================================================== */

(function () {
  'use strict';

  const page = document.body.getAttribute('data-page') || 'home';
  const hideClosingCta = document.body.getAttribute('data-hide-closing') === 'true';

  const aboutActive = page === 'about' || page === 'team';
  const txActive = ['treatments', 'aligners', 'implants', 'veneers', 'general'].includes(page);
  const patientActive = page === 'new-patients' || page === 'payment-options';
  const contactActive = page === 'contact';

  const topChrome = document.getElementById('site-chrome-top');
  const bottomChrome = document.getElementById('site-chrome-bottom');

  const arrowSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>';
  const chevronSvg = '<svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
  const brandMarkPaths = '<rect x="8.5" y="1" width="47.5" height="7.6" fill="currentColor"/><path d="M14.5 25.5 L9.5 44 C7.7 50.8 12.2 55.8 19.5 55.8 L52.2 55.8" stroke="currentColor" stroke-width="7.6" stroke-linecap="butt" stroke-linejoin="round"/><path d="M52.2 16.5 L52.2 91 C52.2 96.2 46.3 98.6 42.7 94.6 L29.8 79.8 C27.5 77.2 23.6 77.4 21.6 80.2 L3.4 109.6" stroke="currentColor" stroke-width="7.6" stroke-linecap="butt" stroke-linejoin="round"/>';

  if (topChrome) {
    topChrome.innerHTML = `
      <div class="announcement-bar" role="region" aria-label="Clinic highlights">
        <div class="announcement-track">
          <span class="announcement-item">
            <span data-zh="GOOGLE 1,201+ 条真实评价 · 5.0 ★ 满分好评">5.0 ★ FROM 1,201+ VERIFIED GOOGLE REVIEWS</span>
            <span class="announcement-dot" aria-hidden="true"></span>
            <span data-zh="北马区 NO.1 隐形矫正中心">NORTHERN NO.1 ALIGNER PROVIDER</span>
            <span class="announcement-dot" aria-hidden="true"></span>
            <span data-zh="数字化植牙 &amp; ALL-ON-X 全口重建中心">DIGITAL IMPLANT &amp; ALL-ON-X CENTRE</span>
            <span class="announcement-dot" aria-hidden="true"></span>
            <span data-zh="实兆远 SITIAWAN 全周七天营业">OPEN 7 DAYS IN SITIAWAN, PERAK</span>
            <span class="announcement-dot" aria-hidden="true"></span>
            <span data-zh="院内配备 3D CBCT 锥形束断层扫描">IN-HOUSE 3D CBCT IMAGING</span>
          </span>
          <span class="announcement-item" aria-hidden="true">
            <span data-zh="GOOGLE 1,201+ 条真实评价 · 5.0 ★ 满分好评">5.0 ★ FROM 1,201+ VERIFIED GOOGLE REVIEWS</span>
            <span class="announcement-dot"></span>
            <span data-zh="北马区 NO.1 隐形矫正中心">NORTHERN NO.1 ALIGNER PROVIDER</span>
            <span class="announcement-dot"></span>
            <span data-zh="数字化植牙 &amp; ALL-ON-X 全口重建中心">DIGITAL IMPLANT &amp; ALL-ON-X CENTRE</span>
            <span class="announcement-dot"></span>
            <span data-zh="实兆远 SITIAWAN 全周七天营业">OPEN 7 DAYS IN SITIAWAN, PERAK</span>
            <span class="announcement-dot"></span>
            <span data-zh="院内配备 3D CBCT 锥形束断层扫描">IN-HOUSE 3D CBCT IMAGING</span>
          </span>
        </div>
      </div>

      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-mark" aria-label="Distinct Dental Sitiawan Home">
            <svg class="brand-monogram" viewBox="0 0 60 114" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              ${brandMarkPaths}
            </svg>
            <span class="brand-wordmark">
              <span class="brand-name">DISTINCT</span>
              <span class="brand-sub" data-zh="牙科诊所 · 实兆远">DENTAL CLINIC · SITIAWAN</span>
            </span>
          </a>

          <nav class="header-nav" aria-label="Primary navigation">
            <div class="nav-item ${aboutActive ? 'is-active' : ''}" data-dropdown-item>
              <button type="button" class="nav-trigger" aria-expanded="false">
                <span data-zh="关于诊所">About Us</span> ${chevronSvg}
              </button>
              <div class="nav-dropdown" role="menu">
                <a href="about.html" class="${page === 'about' ? 'is-current' : ''}" data-zh="诊所理念与数字化设备">Our Clinic &amp; Facility</a>
                <a href="team.html" class="${page === 'team' ? 'is-current' : ''}" data-zh="医生团队介绍">Meet Our Team</a>
              </div>
            </div>

            <div class="nav-item ${txActive ? 'is-active' : ''}" data-dropdown-item data-mega-item>
              <a href="treatments.html" class="nav-trigger" aria-expanded="false">
                <span data-zh="诊疗项目">Care &amp; Treatments</span> ${chevronSvg}
              </a>
              <div class="mega-menu" role="region" aria-label="Treatments directory">
                <div class="mega-grid">
                  <div class="mega-col">
                    <h4 data-zh="矫正与植牙专科">Implants &amp; Aligners</h4>
                    <ul class="mega-links">
                      <li><a href="aligners.html" class="${page === 'aligners' ? 'is-current' : ''}" data-zh="隐形矫正 &amp; 定制绑牙">Clear Aligners &amp; Braces</a></li>
                      <li><a href="implants.html" class="${page === 'implants' ? 'is-current' : ''}" data-zh="数字化植牙">Digital Dental Implants</a></li>
                      <li><a href="implants.html#all-on-x" data-zh="All-on-X 全口植牙重建">All-on-X Full Arch</a></li>
                    </ul>
                  </div>
                  <div class="mega-col">
                    <h4 data-zh="微笑美学牙科">Cosmetic Dentistry</h4>
                    <ul class="mega-links">
                      <li><a href="veneers.html" class="${page === 'veneers' ? 'is-current' : ''}" data-zh="全瓷与树脂贴面">Porcelain &amp; Composite Veneers</a></li>
                      <li><a href="veneers.html#whitening" data-zh="专业牙齿美白">Teeth Whitening</a></li>
                    </ul>
                  </div>
                  <div class="mega-col">
                    <h4 data-zh="全科与外科护理">General &amp; Surgery</h4>
                    <ul class="mega-links">
                      <li><a href="treatments.html" class="${page === 'treatments' ? 'is-current' : ''}" data-zh="浏览全部诊疗项目">All Treatments Directory</a></li>
                      <li><a href="general-dentistry.html" class="${page === 'general' ? 'is-current' : ''}" data-zh="洗牙、检查与补牙">Scaling, Check-up &amp; Fillings</a></li>
                      <li><a href="general-dentistry.html#wisdom-tooth" data-zh="微创智慧牙拔除">Wisdom Tooth Surgery</a></li>
                      <li><a href="general-dentistry.html#family" data-zh="家庭与儿童牙科">Kids &amp; Family Care</a></li>
                    </ul>
                  </div>
                  <a href="treatments.html" class="mega-featured">
                    <img src="img/hero-clinic.jpg" alt="Distinct Dental Sitiawan lounge">
                    <span class="mega-featured__body">
                      <span data-zh="实兆远专享看诊体验">Sitiawan Directory</span>
                      <strong data-zh="探索全部牙科项目 &rarr;">Explore All Treatments &rarr;</strong>
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <div class="nav-item ${patientActive ? 'is-active' : ''}" data-dropdown-item>
              <button type="button" class="nav-trigger" aria-expanded="false">
                <span data-zh="新诊须知">For New Patients</span> ${chevronSvg}
              </button>
              <div class="nav-dropdown" role="menu">
                <a href="new-patients.html" class="${page === 'new-patients' ? 'is-current' : ''}" data-zh="初诊体验与流程">New Patient Journey</a>
                <a href="new-patients.html#reviews" data-zh="1,201+ 患者真实好评">Verified 5.0★ Reviews</a>
                <a href="payment-options.html" class="${page === 'payment-options' ? 'is-current' : ''}" data-zh="付款方式与分期计划">Payment Options &amp; Plans</a>
              </div>
            </div>

            <a href="contact.html" class="${contactActive ? 'is-active' : ''}" data-zh="联系与位置">Contact</a>
          </nav>

          <div class="header-actions">
            <div class="lang-toggle" role="group" aria-label="Language switch">
              <button type="button" class="lang-btn is-active" data-lang="en" aria-pressed="true">EN</button>
              <button type="button" class="lang-btn" data-lang="zh" aria-pressed="false">中文</button>
            </div>
            <a href="contact.html#book-form" class="header-book-btn" data-zh="预约看诊">Book Visit</a>
            <button type="button" class="menu-trigger" id="menu-open-btn" aria-expanded="false" aria-controls="menu-overlay" aria-label="Open navigation menu">
              <span data-zh="菜单">Menu</span>
              <span class="menu-lines" aria-hidden="true">
                <span></span>
                <span></span>
              </span>
            </button>
          </div>
        </div>
      </header>

      <div class="menu-overlay" id="menu-overlay" role="dialog" aria-modal="true" aria-label="Navigation menu" hidden>
        <div class="menu-overlay__top">
          <span class="brand-mark">
            <svg class="brand-monogram" viewBox="0 0 60 114" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              ${brandMarkPaths}
            </svg>
            <span class="brand-wordmark">
              <span class="brand-name">DISTINCT</span>
              <span class="brand-sub">DENTAL CLINIC · SITIAWAN</span>
            </span>
          </span>
          <button type="button" class="menu-close" id="menu-close-btn">
            <span data-zh="关闭">Close</span> &times;
          </button>
        </div>

        <div class="drawer-stage">
          <div class="drawer-panel" data-drawer-panel="root">
            <a href="index.html" class="drawer-link-btn" data-zh="首页">Home</a>
            <button type="button" class="drawer-link-btn" data-drawer-target="about">
              <span data-zh="关于诊所">About Us</span> &rsaquo;
            </button>
            <button type="button" class="drawer-link-btn" data-drawer-target="treatments">
              <span data-zh="诊疗项目">Care &amp; Treatments</span> &rsaquo;
            </button>
            <button type="button" class="drawer-link-btn" data-drawer-target="patients">
              <span data-zh="新诊与付款须知">For New Patients</span> &rsaquo;
            </button>
            <a href="payment-options.html" class="drawer-link-btn" data-zh="付款与分期方案">Payment Options</a>
            <a href="contact.html" class="drawer-link-btn" data-zh="联系与预约">Contact &amp; Book</a>
          </div>

          <div class="drawer-panel" data-drawer-panel="about" hidden>
            <button type="button" class="drawer-back" data-drawer-target="root">&larr; <span data-zh="返回主菜单">Back to Menu</span></button>
            <h3 class="drawer-sub-title" data-zh="关于诊所">About Us</h3>
            <ul class="drawer-sub-links">
              <li><a href="about.html" data-zh="诊所理念与 3D 设备">Our Clinic &amp; Digital Facility</a></li>
              <li><a href="team.html" data-zh="医生团队介绍">Meet Our Team</a></li>
            </ul>
          </div>

          <div class="drawer-panel" data-drawer-panel="treatments" hidden>
            <button type="button" class="drawer-back" data-drawer-target="root">&larr; <span data-zh="返回主菜单">Back to Menu</span></button>
            <h3 class="drawer-sub-title" data-zh="诊疗项目">Care &amp; Treatments</h3>
            <ul class="drawer-sub-links">
              <li><a href="treatments.html" data-zh="全部诊疗项目总览">All Treatments Directory</a></li>
              <li><a href="aligners.html" data-zh="隐形矫正 &amp; 定制绑牙">Clear Aligners &amp; Braces</a></li>
              <li><a href="implants.html" data-zh="数字化植牙 &amp; All-on-X">Digital Implants &amp; All-on-X</a></li>
              <li><a href="veneers.html" data-zh="全瓷贴面 &amp; 牙齿美白">Veneers &amp; Teeth Whitening</a></li>
              <li><a href="general-dentistry.html" data-zh="洗牙、补牙与智慧牙外科">General Dentistry &amp; Wisdom Tooth</a></li>
            </ul>
          </div>

          <div class="drawer-panel" data-drawer-panel="patients" hidden>
            <button type="button" class="drawer-back" data-drawer-target="root">&larr; <span data-zh="返回主菜单">Back to Menu</span></button>
            <h3 class="drawer-sub-title" data-zh="新诊与口碑">For New Patients</h3>
            <ul class="drawer-sub-links">
              <li><a href="new-patients.html" data-zh="初诊就诊体验">New Patient Journey</a></li>
              <li><a href="new-patients.html#reviews" data-zh="1,201+ 患者真实评价">Verified 5.0★ Google Reviews</a></li>
              <li><a href="payment-options.html" data-zh="付款方式与分期方案">Payment Options &amp; Plans</a></li>
            </ul>
          </div>
        </div>

        <div class="menu-overlay__bottom">
          <span>No. 83 (Ground Floor), Jalan Sejahtera 2, Medan Sejahtera, 32000 Sitiawan</span>
          <span data-zh="周一至五 10am–7pm · 周末 9am–6pm">Mon–Fri 10am–7pm · Sat–Sun 9am–6pm</span>
          <a href="https://wa.me/60133805850" target="_blank" rel="noopener noreferrer" class="btn-text-link">
            WhatsApp +60 13-380 5850
          </a>
        </div>
      </div>
    `;
  }

  if (bottomChrome) {
    const closingMarkup = hideClosingCta ? '' : `
      <section class="closing-cta">
        <svg class="contour-backdrop" viewBox="0 0 1440 480" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M-120 380 C 320 140, 720 440, 1120 180 C 1320 60, 1460 120, 1560 80" stroke="#dcc072" stroke-width="0.9"/>
          <path d="M-120 430 C 340 200, 740 490, 1140 240 C 1340 120, 1480 170, 1560 140" stroke="#dcc072" stroke-width="0.6"/>
        </svg>
        <div class="container closing-cta__inner">
          <h2 data-zh="您的笑容，我们用心守护。">Your smile. Our craft.</h2>
          <p class="closing-meta" data-zh="周一至五 10:00 AM – 7:00 PM · 周末 9:00 AM – 6:00 PM · +60 13-380 5850">
            Mon–Fri 10:00 AM – 7:00 PM · Sat–Sun 9:00 AM – 6:00 PM · +60 13-380 5850
          </p>
          <a href="contact.html#book-form" class="btn-split">
            <span data-zh="预约您的看诊">Book Your Visit</span>
            <span class="btn-split__box" aria-hidden="true">${arrowSvg}</span>
          </a>
        </div>
      </section>
    `;

    bottomChrome.innerHTML = `
      ${closingMarkup}
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <h3 data-zh="诊疗项目">Care &amp; Treatments</h3>
              <ul class="footer-links">
                <li><a href="implants.html" data-zh="数字化植牙 &amp; All-on-X">Digital Implants &amp; All-on-X</a></li>
                <li><a href="aligners.html" data-zh="隐形矫正 &amp; 定制绑牙">Clear Aligners &amp; Braces</a></li>
                <li><a href="veneers.html" data-zh="全瓷与复合树脂贴面">Porcelain &amp; Composite Veneers</a></li>
                <li><a href="veneers.html#whitening" data-zh="专业牙齿美白">Teeth Whitening</a></li>
                <li><a href="general-dentistry.html" data-zh="洗牙、检查与微创补牙">Scaling, Check-up &amp; Fillings</a></li>
                <li><a href="general-dentistry.html#wisdom-tooth" data-zh="微创智慧牙拔除术">Wisdom Tooth Surgery</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3 data-zh="探索诊所">Explore</h3>
              <ul class="footer-links">
                <li><a href="about.html" data-zh="诊所理念与数字化设备">Our Clinic &amp; Facility</a></li>
                <li><a href="team.html" data-zh="医生团队介绍">Meet Our Team</a></li>
                <li><a href="treatments.html" data-zh="全部诊疗项目总览">All Treatments Directory</a></li>
                <li><a href="new-patients.html" data-zh="初诊就诊须知">New Patient Journey</a></li>
                <li><a href="new-patients.html#reviews" data-zh="患者真实评价 (5.0★)">Verified Reviews (5.0★)</a></li>
                <li><a href="payment-options.html" data-zh="付款与分期方案">Payment Options &amp; Plans</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3 data-zh="实兆远院址">Visit Us in Sitiawan</h3>
              <ul class="footer-links">
                <li>No. 83 (Ground Floor), Jalan Sejahtera 2</li>
                <li>Medan Sejahtera, 32000 Sitiawan, Perak</li>
                <li data-zh="紧邻 Secret Recipe Sitiawan">Beside Secret Recipe Sitiawan</li>
                <li><a href="contact.html#find-us" data-zh="查看路线与停车指引">Directions &amp; Opening Hours</a></li>
                <li><a href="https://maps.google.com/?q=4.21056,100.67981" target="_blank" rel="noopener noreferrer" data-zh="在 Google 地图中打开 &rarr;">Open in Google Maps &rarr;</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3 data-zh="联系我们">Connect</h3>
              <ul class="footer-links">
                <li><a href="contact.html#book-form" data-zh="在线预约咨询">Book Appointment Online</a></li>
                <li><a href="tel:+60133805850">+60 13-380 5850</a></li>
                <li><a href="mailto:hello@distinctdental.my">hello@distinctdental.my</a></li>
                <li><a href="https://wa.me/60133805850" target="_blank" rel="noopener noreferrer">WhatsApp Clinic Desk</a></li>
                <li><a href="https://www.instagram.com/distinctdental.my/" target="_blank" rel="noopener noreferrer">Instagram @distinctdental.my</a></li>
                <li><a href="https://www.facebook.com/103662792610501" target="_blank" rel="noopener noreferrer">Facebook · Distinct Dental</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 Klinik Pergigian Distinct Dental · Distinct Dental Sitiawan (植牙&amp;隐形矫正中心)</span>
            <span data-zh="周一至五 10:00 AM – 7:00 PM · 周末 9:00 AM – 6:00 PM · 支持银行卡及 NFC 支付">Mon–Fri 10:00 AM – 7:00 PM · Sat–Sun 9:00 AM – 6:00 PM · Cards &amp; NFC Accepted</span>
          </div>

          <div class="footer-watermark" aria-hidden="true">DISTINCT DENTAL</div>
        </div>
      </footer>

      <a href="contact.html#book-form" class="floating-pill" id="floating-pill">
        <svg width="11" height="21" viewBox="0 0 60 114" fill="none" style="color: #dcc072; flex-shrink: 0;" aria-hidden="true">
          ${brandMarkPaths}
        </svg>
        <span data-zh="联系与预约">Get in touch</span>
      </a>
    `;
  }
})();
