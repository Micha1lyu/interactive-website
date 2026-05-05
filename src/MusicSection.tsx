import { useState } from 'react';

type TabKey = 'livesets' | 'mashups' | 'albums';

interface Tab {
  key: TabKey;
  icon: string;
  label: string;
}

const TABS: Tab[] = [
  { key: 'livesets', icon: '🎧', label: 'Live Sets' },
  { key: 'mashups', icon: '🔥', label: 'Mashups' },
  { key: 'albums', icon: '💿', label: '最愛專輯' },
];

const MASHUPS = [
  {
    id: 'COx8HzGsCgM',
    title: 'Mashup #1',
  },
  {
    id: 'Rg57nmiA_ZA',
    title: 'Mashup #2',
  },
];

const SPOTIFY_ALBUMS = [
  '6ooBxhsOVedpX4zPTCyL86',
  '5epFPEGNPEK9eaDSSZ9qjX',
  '2noRn2Aes5aoNVsU6iWThc',
  '784znju28Nz5zSuRuthPcO',
  '11hKL1GmHT30riBDSoNLoE',
  '5FsCLKDT9gEj9wZtO3ytXB',
  '0tL8CzbfmF5poGm9puqALR',
  '69HD49w55iopcQVFsjSrBX',
  '3Z7mPCcnwAzU7GtsRYf0HA',
  '0m7RPdwNo1gte0nUSwh2yv',
  '5q2iMctlDvEMYVIawF6Vop',
  '0SzoksypeognxYJJOJEYip',
  '3Fda4vhPP0Clk3EQNVipUP',
  '4W4gNYa4tt3t8V6FmONWEK',
  '6hBQkPnq5u1BwZncSEDEgs',
  '2HaqChIDc5go3qxVunBDK0',
  '49DV9eFp2xTdtO7veew5xS',
  '17LSsxYGDZZaJytHHzc7nL',
  '2pHm3ZP2R3phzCYi7ilGN2',
  '2Dbe9L757CSQbhnbW5PVSH',
  '1k7OXnGQPV4zF3seDwRroD',
];

export default function MusicSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('livesets');

  return (
    <section id="music" className="section music-section">
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">🎵 Music Sharing</span>
          <h2 className="section-title">音樂分享</h2>
          <p className="section-desc">
            我最近喜歡的 Live Sets、Mashups 和專輯，一起來聽！
          </p>
        </div>

        {/* Tabs */}
        <div className="music-tabs fade-in">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`music-tab ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              <span className="music-tab-icon">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="music-content fade-in">
          {activeTab === 'livesets' && (
            <div className="music-panel">
              <div className="music-featured">
                <div className="yt-embed-wrapper">
                  <iframe
                    src="https://www.youtube.com/embed/26G1Zm6Gz-k?list=PLmtkYP4ddBO4hf9PQKuDdunchMrfQjiEC"
                    title="DJ Live Sets Playlist"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="music-featured-info">
                  <div className="music-featured-badge">📋 播放清單</div>
                  <h3>我的 Live Set 精選</h3>
                  <p>
                    收錄了一些我最喜歡的 DJ Live Set，這些都是我平常自己聽的 live set，會不定時持續更新。
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'mashups' && (
            <div className="music-panel">
              <div className="mashup-grid">
                {MASHUPS.map((m) => (
                  <div key={m.id} className="mashup-card">
                    <div className="yt-embed-wrapper">
                      <iframe
                        src={`https://www.youtube.com/embed/${m.id}`}
                        title={m.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'albums' && (
            <div className="music-panel">
              <div className="album-grid">
                {SPOTIFY_ALBUMS.map((id) => (
                  <div key={id} className="album-card">
                    <iframe
                      src={`https://open.spotify.com/embed/album/${id}?utm_source=generator&theme=0`}
                      width="100%"
                      height="352"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      style={{
                        borderRadius: '12px',
                        border: 'none',
                      }}
                      title={`Spotify Album ${id}`}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
