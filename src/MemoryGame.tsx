import { useState, useEffect, useCallback } from 'react';

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const EMOJIS = ['🎵', '🎧', '🧗', '🎮', '🎹', '🎸', '💻', '🏔️'];

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createCards(): Card[] {
  const pairs = [...EMOJIS, ...EMOJIS];
  return shuffleArray(pairs).map((emoji, index) => ({
    id: index,
    emoji,
    isFlipped: false,
    isMatched: false,
  }));
}

export default function MemoryGame() {
  const [cards, setCards] = useState<Card[]>(createCards);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [message, setMessage] = useState('翻開牌卡，找出配對！');
  const [bestScore, setBestScore] = useState<number | null>(() => {
    const saved = localStorage.getItem('memory-best');
    return saved ? parseInt(saved) : null;
  });

  const totalPairs = EMOJIS.length;

  const resetGame = useCallback(() => {
    setCards(createCards());
    setFlippedIds([]);
    setMoves(0);
    setMatchedPairs(0);
    setIsLocked(false);
    setMessage('翻開牌卡，找出配對！');
  }, []);

  useEffect(() => {
    if (matchedPairs === totalPairs) {
      const finalMoves = moves;
      setMessage(`🎉 恭喜！你用了 ${finalMoves} 步完成！`);
      if (!bestScore || finalMoves < bestScore) {
        setBestScore(finalMoves);
        localStorage.setItem('memory-best', finalMoves.toString());
      }
    }
  }, [matchedPairs, totalPairs, moves, bestScore]);

  useEffect(() => {
    if (flippedIds.length === 2) {
      setIsLocked(true);
      const [first, second] = flippedIds;
      const firstCard = cards.find((c) => c.id === first)!;
      const secondCard = cards.find((c) => c.id === second)!;

      if (firstCard.emoji === secondCard.emoji) {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === first || c.id === second ? { ...c, isMatched: true } : c
            )
          );
          setMatchedPairs((prev) => prev + 1);
          setFlippedIds([]);
          setIsLocked(false);
        }, 500);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === first || c.id === second
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setFlippedIds([]);
          setIsLocked(false);
        }, 1000);
      }
    }
  }, [flippedIds, cards]);

  const handleCardClick = (id: number) => {
    if (isLocked) return;
    const card = cards.find((c) => c.id === id)!;
    if (card.isFlipped || card.isMatched) return;
    if (flippedIds.length >= 2) return;

    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isFlipped: true } : c))
    );
    setFlippedIds((prev) => [...prev, id]);
    if (flippedIds.length === 0) {
      setMoves((prev) => prev + 1);
    }
  };

  return (
    <section id="game" className="section">
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">🎮 Mini Game</span>
          <h2 className="section-title">記憶翻牌遊戲</h2>
          <p className="section-desc">
            翻開牌卡找出相同的配對，試試你的記憶力！
          </p>
        </div>

        <div className="game-stats fade-in">
          <div className="stat-item">
            <span className="stat-value">{moves}</span>
            <span className="stat-label">步數</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">
              {matchedPairs}/{totalPairs}
            </span>
            <span className="stat-label">配對</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{bestScore ?? '—'}</span>
            <span className="stat-label">最佳</span>
          </div>
        </div>

        <div className="game-message fade-in">{message}</div>

        <div className="game-board fade-in">
          {cards.map((card) => (
            <div
              key={card.id}
              className={`game-card ${card.isFlipped ? 'flipped' : ''} ${card.isMatched ? 'matched' : ''}`}
              onClick={() => handleCardClick(card.id)}
            >
              <div className="game-card-inner">
                <div className="game-card-face game-card-back">?</div>
                <div className="game-card-face game-card-front">
                  {card.emoji}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="game-controls fade-in">
          <button className="btn btn-primary" onClick={resetGame}>
            🔄 重新開始
          </button>
        </div>
      </div>
    </section>
  );
}
