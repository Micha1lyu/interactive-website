import { useState, useEffect, useRef, useCallback } from 'react';
import MemoryGame from './MemoryGame';
import MusicSection from './MusicSection';

/* ============================================
   Particle Background
   ============================================ */
function Particles() {
  const count = 30;
  return (
    <div className="particles-bg">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${8 + Math.random() * 12}s`,
            animationDelay: `${Math.random() * 10}s`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
          }}
        />
      ))}
    </div>
  );
}

/* ============================================
   Navbar
   ============================================ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['hero', 'intro', 'about', 'music', 'game'];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        Micha1l
      </div>
      <button
        className="navbar-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? '✕' : '☰'}
      </button>
      <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        <li>
          <a
            href="#intro"
            className={activeSection === 'intro' ? 'active' : ''}
            onClick={handleClick}
          >
            網站介紹
          </a>
        </li>
        <li>
          <a
            href="#about"
            className={activeSection === 'about' ? 'active' : ''}
            onClick={handleClick}
          >
            個人簡介
          </a>
        </li>
        <li>
          <a
            href="#music"
            className={activeSection === 'music' ? 'active' : ''}
            onClick={handleClick}
          >
            音樂分享
          </a>
        </li>
        <li>
          <a
            href="#game"
            className={activeSection === 'game' ? 'active' : ''}
            onClick={handleClick}
          >
            小遊戲
          </a>
        </li>
      </ul>
    </nav>
  );
}

/* ============================================
   Scroll Animation Hook
   ============================================ */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const el = ref.current;
    if (el) {
      el.querySelectorAll('.fade-in').forEach((child) => observer.observe(child));
    }

    return () => observer.disconnect();
  }, []);

  return ref;
}

/* ============================================
   Hero Section
   ============================================ */
function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          金門大學 · 資訊工程學系
        </div>
        <h1>
          Hi, 我是
          <br />
          <span className="gradient-text">余宸安</span>
        </h1>
        <p>
          喜歡音樂、攀岩的金門大學大三學生
        </p>
        <div className="hero-buttons">
          <a href="#about" className="btn btn-primary">
            認識我 →
          </a>
          <a href="#game" className="btn btn-outline">
            🎮 玩遊戲
          </a>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   Intro Section (網站介紹)
   ============================================ */
function IntroSection() {
  const features = [
    {
      icon: '🌐',
      title: '互動式體驗',
      desc: '使用 React + TypeScript 打造流暢的單頁式互動網站，帶來沉浸式的瀏覽體驗。',
    },
    {
      icon: '🎨',
      title: '現代設計語言',
      desc: '採用深色主題搭配漸層光暈效果，融合 Glassmorphism 設計風格，打造視覺衝擊力。',
    },
    {
      icon: '🎮',
      title: '記憶翻牌遊戲',
      desc: '內建記憶力翻牌小遊戲，牌面以我的興趣為主題，邊玩邊認識我！',
    },
    {
      icon: '🎵',
      title: '音樂分享',
      desc: '精選我最愛的 DJ Live Set、Mashup 與 Spotify 專輯。',
    },
  ];

  return (
    <section id="intro" className="section">
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">✦ About This Site</span>
          <h2 className="section-title">網站介紹</h2>
          <p className="section-desc">
            這是一個使用 React + TypeScript 打造的個人互動式網站，展示我的個人資訊以及一個趣味小遊戲。
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
          }}
        >
          {features.map((f, i) => (
            <div
              key={i}
              className="detail-item fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                style={{
                  fontSize: '2rem',
                  marginBottom: '16px',
                }}
              >
                {f.icon}
              </div>
              <div className="value" style={{ marginBottom: '8px' }}>
                {f.title}
              </div>
              <div className="bio" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   About Section (個人簡介)
   ============================================ */
function AboutSection() {
  const interests = [
    { emoji: '🎵', label: '音樂' },
    { emoji: '🎧', label: 'DJ' },
    { emoji: '🧗', label: '攀岩' },
    { emoji: '🎮', label: '電動' },
  ];

  return (
    <section id="about" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">✦ About Me</span>
          <h2 className="section-title">個人簡介</h2>
          <p className="section-desc">一起來認識我吧！</p>
        </div>

        <div className="intro-grid fade-in">
          <div className="intro-visual">
            <div className="intro-card">
              <div className="intro-avatar">
                <img src="./avatar.jpg" alt="余宸安" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
              </div>
              <h3>余宸安</h3>
              <div className="subtitle">金門大學 · 資訊工程學系 三年級</div>
              <p className="bio">
                我是一名就讀金門大學資工系的大三學生。課餘時間喜歡玩音樂、當 DJ，享受攀岩帶來的挑戰感，也是個資深的遊戲玩家。我相信跨領域的興趣能激發更多創意，無論是在音樂節拍中找到節奏，還是在程式碼中找到邏輯之美。
              </p>
              <div className="intro-social">
                <a
                  href="https://www.instagram.com/michaelyu0728"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  📸 Instagram
                </a>
              </div>
            </div>
          </div>

          <div className="intro-details">
            <div className="detail-item">
              <div className="label">🏫 學校</div>
              <div className="value">國立金門大學</div>
            </div>
            <div className="detail-item">
              <div className="label">📚 科系</div>
              <div className="value">資訊工程學系 · 三年級</div>
            </div>
            <div className="detail-item">
              <div className="label">⚡ 興趣 & 專長</div>
              <div className="skill-tags">
                {interests.map((item) => (
                  <span key={item.label} className="skill-tag">
                    {item.emoji} {item.label}
                  </span>
                ))}
              </div>
            </div>
            <div className="detail-item">
              <div className="label">🔗 社群</div>
              <div className="value">
                <a
                  href="https://www.instagram.com/michaelyu0728"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--accent-secondary)', textDecoration: 'none' }}
                >
                  @michaelyu0728
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   Footer
   ============================================ */
function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} 余宸安 ·{' '}
        Built with React + TypeScript ·{' '}
        <a
          href="https://www.instagram.com/michaelyu0728"
          target="_blank"
          rel="noopener noreferrer"
        >
          @michaelyu0728
        </a>
      </p>
    </footer>
  );
}

/* ============================================
   App
   ============================================ */
export default function App() {
  const scrollRef = useScrollReveal();

  // suppress unused warning
  const _noop = useCallback(() => {}, []);
  void _noop;

  return (
    <div ref={scrollRef}>
      <Particles />
      <Navbar />
      <Hero />
      <IntroSection />
      <AboutSection />
      <MusicSection />
      <MemoryGame />
      <Footer />
    </div>
  );
}
