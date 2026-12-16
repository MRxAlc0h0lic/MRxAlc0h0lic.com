---
# the default layout is 'page'
icon: fas fa-id-card
order: 4
---

<style>
.profile-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-top: 1rem;
}
@media (min-width: 850px) {
  .profile-container {
    flex-direction: row;
    align-items: flex-start;
  }
}
.profile-sidebar {
  flex: 0 0 320px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(176, 38, 255, 0.2);
  padding: 2.5rem 2rem;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.profile-sidebar:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 40px rgba(176, 38, 255, 0.15);
  border-color: rgba(176, 38, 255, 0.5);
}
.profile-avatar {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1.5rem;
  border: 3px solid rgba(176, 38, 255, 0.8);
  box-shadow: 0 0 20px rgba(176, 38, 255, 0.4);
  transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.profile-sidebar:hover .profile-avatar {
  transform: scale(1.05) rotate(5deg);
}
.profile-name {
  font-size: 2rem !important;
  font-weight: 800 !important;
  margin: 0 !important;
  background: linear-gradient(135deg, #fff, #e2b3ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-family: 'Share Tech Mono', 'Consolas', monospace;
}
.profile-realname {
  font-size: 0.95rem;
  color: #ccc;
  margin: 0.4rem 0 0;
}
.profile-role {
  font-size: 0.85rem;
  color: #aaa;
  margin: 0.5rem 0 1.5rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  line-height: 1.5;
}
.profile-meta {
  font-size: 0.85rem;
  color: #999;
  margin: 0 0 1.5rem;
}
.social-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.8rem;
  width: 100%;
}
.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.7rem;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #ddd;
  border-radius: 8px;
  text-decoration: none !important;
  font-size: 0.85rem;
  transition: all 0.2s ease;
}
.social-btn:hover {
  background: rgba(176, 38, 255, 0.2);
  border-color: #b026ff;
  color: #fff;
  text-shadow: 0 0 8px rgba(176, 38, 255, 0.8);
}
.profile-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.section-card {
  background: rgba(255, 255, 255, 0.02);
  border-left: 4px solid #b026ff;
  padding: 1.5rem 2rem;
  border-radius: 0 12px 12px 0;
  transition: background 0.3s ease;
}
.section-card:hover {
  background: rgba(255, 255, 255, 0.04);
}
.section-title {
  font-size: 1.3rem !important;
  font-weight: bold !important;
  margin-top: 0 !important;
  margin-bottom: 1rem !important;
  color: #eee;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  padding-bottom: 0.5rem;
}
.section-sub {
  font-size: 1rem !important;
  color: #e2b3ff;
  margin: 1rem 0 0.4rem !important;
}
.bio-text {
  color: #ccc;
  line-height: 1.8 !important;
  font-size: 1.05rem;
  margin: 0;
}
.cv-list {
  margin: 0;
  padding-left: 1.2rem;
  color: #ccc;
  line-height: 1.8;
}
.skills-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-top: 0.5rem;
}
.skill-badge {
  background: rgba(176, 38, 255, 0.1);
  border: 1px solid rgba(176, 38, 255, 0.3);
  color: #e2b3ff;
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
}
.skill-badge:hover {
  background: #b026ff;
  color: #fff;
  box-shadow: 0 0 15px rgba(176,38,255,0.5);
  transform: translateY(-2px);
}
html:not(.dark) .profile-sidebar {
  background: rgba(0, 0, 0, 0.02);
  border-color: rgba(176, 38, 255, 0.2);
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
}
html:not(.dark) .profile-realname { color: #333; }
html:not(.dark) .profile-role { color: #666; }
html:not(.dark) .profile-meta { color: #555; }
html:not(.dark) .social-btn {
  background: rgba(0, 0, 0, 0.05);
  color: #444;
  border-color: rgba(0, 0, 0, 0.1);
}
html:not(.dark) .social-btn:hover {
  color: #b026ff;
  background: rgba(176, 38, 255, 0.1);
}
html:not(.dark) .section-card {
  background: rgba(0, 0, 0, 0.02);
  border-left-color: #b026ff;
}
html:not(.dark) .section-card:hover {
  background: rgba(0, 0, 0, 0.04);
}
html:not(.dark) .section-title { color: #222; border-bottom-color: rgba(0,0,0,0.05); }
html:not(.dark) .section-sub { color: #7a1fc7; }
html:not(.dark) .bio-text { color: #444; }
html:not(.dark) .cv-list { color: #444; }
html:not(.dark) .skill-badge { color: #b026ff; border-color: #b026ff; background: rgba(176, 38, 255, 0.05); }
</style>

<div class="profile-container">
<!-- Sidebar Profile -->
<div class="profile-sidebar">
<img src="/MRxAlc0h0lic.com/assets/images/avatar.webp" alt="MRxAlc0h0lic" class="profile-avatar" />
<h1 class="profile-name">MRxAlc0h0lic</h1>
<p class="profile-realname">Youssif Ahmed Ali Zayed · يوسف أحمد علي زايد</p>
<div class="profile-role">Business Technology Undergraduate | Cybersecurity &amp; CTF Competitor | Embedded Systems &amp; Full-Stack Developer</div>
<p class="profile-meta">Cairo / 6th of October City, Egypt</p>
<div class="social-grid">
<a href="https://github.com/MRxAlc0h0lic" target="_blank" rel="noopener" class="social-btn"><i class="fab fa-github"></i> GitHub</a>
</div>
</div>
<!-- Main Content -->
<div class="profile-content">
<div class="section-card">
<h2 class="section-title"><i class="fas fa-user-secret"></i> About Me</h2>
<p class="bio-text">
I go by <strong>MRxAlc0h0lic</strong> (Joe / جو). I'm a freshman at <strong>CIC (Canadian International College)</strong>, Cairo, studying Business Technology &amp; Business Administration. I compete in <strong>CTF</strong> events with the teams <strong>3la Allah</strong> and <strong>Crack heads</strong>, and I build embedded hardware and full-stack software on the side. My daily drivers are <strong>Arch Linux</strong> and <strong>Kali Linux</strong>.
</p>
</div>

<div class="section-card">
<h2 class="section-title"><i class="fas fa-graduation-cap"></i> Education &amp; Certifications</h2>
<ul class="cv-list">
<li><strong>Business Technology &amp; Business Administration</strong>, CIC (Canadian International College), Cairo. Freshman, Class of 2030.</li>
<li><strong>Pre Security</strong> learning path, TryHackMe (Feb 2026).</li>
<li><strong>ICDL</strong> certification, Unix Academy Scholarship.</li>
<li><strong>Python Programming</strong> completion certificate, Sahih Platform (Oct 2026).</li>
</ul>
</div>

<div class="section-card">
<h2 class="section-title"><i class="fas fa-briefcase"></i> Experience &amp; Leadership</h2>
<h3 class="section-sub">Vice Leader, Operation &amp; Control Subcommittee · EYE (Student Organization)</h3>
<ul class="cv-list">
<li>Lead event logistics and operational control, and coordinate members across the subcommittee.</li>
<li>Run workshops on Leadership &amp; Decision Making.</li>
</ul>
<h3 class="section-sub">Maintenance Supervisor (former) · Rita Fresh Food</h3>
<ul class="cv-list">
<li>Managed machinery upkeep, production line efficiency, and industrial safety.</li>
</ul>
</div>

<div class="section-card">
<h2 class="section-title"><i class="fas fa-bolt"></i> Technical Skills</h2>
<h3 class="section-sub">Cybersecurity</h3>
<div class="skills-wrapper">
<span class="skill-badge">Reverse Engineering</span>
<span class="skill-badge">Web Exploitation</span>
<span class="skill-badge">Cryptography</span>
<span class="skill-badge">Binary Analysis</span>
<span class="skill-badge">OSINT</span>
<span class="skill-badge">Metasploit</span>
<span class="skill-badge">Linux Hardening</span>
</div>
<h3 class="section-sub">Embedded Systems &amp; Hardware</h3>
<div class="skills-wrapper">
<span class="skill-badge">ESP32 / ESP32-S3</span>
<span class="skill-badge">Arduino</span>
<span class="skill-badge">RP2040</span>
<span class="skill-badge">RF / Wireless (nRF24L01, CC1101)</span>
<span class="skill-badge">PN532 NFC</span>
<span class="skill-badge">I2S Audio (MAX98357A)</span>
<span class="skill-badge">PCB Design (KiCad, EAGLE)</span>
</div>
<h3 class="section-sub">Programming &amp; Web Development</h3>
<div class="skills-wrapper">
<span class="skill-badge">C</span>
<span class="skill-badge">C++</span>
<span class="skill-badge">Assembly</span>
<span class="skill-badge">Python</span>
<span class="skill-badge">JavaScript</span>
<span class="skill-badge">Node.js</span>
<span class="skill-badge">HTML/CSS</span>
<span class="skill-badge">Astro</span>
<span class="skill-badge">Vite</span>
<span class="skill-badge">PlatformIO</span>
</div>
</div>

<div class="section-card">
<h2 class="section-title"><i class="fas fa-flag"></i> CTF Competitions</h2>
<ul class="cv-list">
<li>Competed with <strong>3la Allah</strong> and <strong>Crack heads</strong> in NileCTF, gaslightCTF, 0xV01D CTF, ThryveCTF, and HackFury.</li>
</ul>
</div>

<div class="section-card">
<h2 class="section-title"><i class="fas fa-folder-open"></i> Featured Projects</h2>
<ul class="cv-list">
<li><a href="https://mrxalc0h0lic.github.io/Abs0lut_T00ls/" target="_blank" rel="noopener"><strong>Abs0lut T00ls</strong></a>: cybersecurity hardware brand and full-stack storefront (Vite + Node.js) with custom RF/wireless multi-tool hardware concepts and bilingual B2B/B2C architecture.</li>
<li><strong>ESP32 Bluetooth A2DP Audio Receiver</strong>: embedded audio prototype with ESP32, a MAX98357A I2S DAC/amplifier, and hardware GPIO controls, built in PlatformIO.</li>
<li><strong>Financial Accounting ERP System</strong>: bilingual (Arabic/English) web ERP with multi-company setup, customizable Chart of Accounts, double-entry ledger validation, and automated financial statements.</li>
<li><a href="https://mrxalc0h0lic.github.io/EYE-Appreciation/" target="_blank" rel="noopener"><strong>EYE Appreciation Portal</strong></a>: automated static site generator (Python build pipeline) for leadership and member appreciation pages.</li>
</ul>
</div>
</div>
</div>
