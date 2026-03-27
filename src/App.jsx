import { useState } from 'react'
import './App.css'
import './App-modern.css'
import './splash.css'

// Unsplash için resim URL'leri
const unsplashImages = {
  blackpink1: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&h=600&fit=crop',
  blackpink2: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f5?w=800&h=600&fit=crop',
  party: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  music: 'https://plus.unsplash.com/premium_photo-1681335986095-5a9585e77246?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  art: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop',
  friends: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop',
  fruits: 'https://images.unsplash.com/photo-1594489663281-df0a2889a046?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  dessert: 'https://plus.unsplash.com/premium_photo-1707494418432-75f47969643d?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  sweetFeast: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  movies: 'https://images.unsplash.com/photo-1766240571707-0bbf75288e2f?q=80&w=559&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
}

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [testStarted, setTestStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Merhaba! Ben Yazel bot. Seni tanımak istiyorum! Bana hayatımla ilgili sorular sorabilirsin! ✨💜' }
  ])
  const [chatInput, setChatInput] = useState('')
  const [koreaFund, setKoreaFund] = useState(1250) // Current saved amount
  const [fundAmount, setFundAmount] = useState('')
  
  // Memory Game State
  const [memoryCards, setMemoryCards] = useState([])
  const [flippedCards, setFlippedCards] = useState([])
  const [matchedPairs, setMatchedPairs] = useState([])
  const [memoryMoves, setMemoryMoves] = useState(0)
  const [showMemoryWin, setShowMemoryWin] = useState(false)
  
  // Achievement & Leaderboard State
  const [achievements, setAchievements] = useState([])
  const [leaderboard, setLeaderboard] = useState([
    { name: 'Sevim', score: 100 },
    { name: 'Betül', score: 95 },
    { name: 'Yüsra', score: 88 },
    { name: 'Efe', score: 76 }
  ])
  
  // Poll State
  const [polls, setPolls] = useState({
    favoriteSubject: { option1: 'Resim', votes1: 45, option2: 'Müzik', votes2: 32, option3: 'Beden Eğitimi', votes3: 23 },
    favoriteDessert: { option1: 'Dondurma', votes1: 38, option2: 'Çilekli Pasta', votes2: 42, option3: 'Lolipop', votes3: 20 }
  })
  
  // Guestbook State
  const [guestbookMessages, setGuestbookMessages] = useState([
    { name: 'Zeynep', message: 'Yazel harika bir arkadaş! ✨', date: '2026-03-25' },
    { name: 'Can', message: 'Doğum günün için bol şans! 🎂', date: '2026-03-26' }
  ])
  const [guestbookName, setGuestbookName] = useState('')
  const [guestbookMessage, setGuestbookMessage] = useState('')
  
  // Splash Screen State
  const [showSplash, setShowSplash] = useState(true)
  const [splashStep, setSplashStep] = useState(0)
  
  // Splash Screen Effect
  useState(() => {
    const splashTimer = setTimeout(() => {
      setSplashStep(1)
      setTimeout(() => {
        setSplashStep(2)
        setTimeout(() => {
          setSplashStep(3)
          setTimeout(() => {
            setSplashStep(4)
            setTimeout(() => {
              setShowSplash(false)
            }, 2000)
          }, 1000)
        }, 800)
      }, 800)
    }, 1000)
    
    return () => clearTimeout(splashTimer)
  }, [])
  const [countdown, setCountdown] = useState({
    days: 45,
    hours: 12,
    minutes: 30,
    seconds: 0
  })
  
  // Realtime countdown effect
  useState(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        const totalSeconds = prev.days * 24 * 60 * 60 + prev.hours * 60 * 60 + prev.minutes * 60 + prev.seconds;
        
        if (totalSeconds > 0) {
          const newTotal = totalSeconds - 1;
          const days = Math.floor(newTotal / (24 * 60 * 60));
          const hours = Math.floor((newTotal % (24 * 60 * 60)) / (60 * 60));
          const minutes = Math.floor((newTotal % (60 * 60)) / 60);
          const seconds = newTotal % 60;
          
          return { days, hours, minutes, seconds };
        } else {
          return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  const [showConfetti, setShowConfetti] = useState(false)

  const questions = [
    {
      question: "Yazel'in en sevdiği ders hangisi?",
      options: ['Matematik', 'Türkçe', 'Resim', 'Beden Eğitimi'],
      correct: 2
    },
    {
      question: "Yazel'in en sevdiği tatlı ne?",
      options: ['Çikolata', 'Dondurma', 'Lolipop', 'Kurabiye'],
      correct: 1
    },
    {
      question: "Yazel'in en sevdiği meyve hangisi?",
      options: ['Elma', 'Muz', 'Çilek', 'Portakal'],
      correct: 2
    },
    {
      question: "Yazel hangi tür filmleri sever?",
      options: ['Bilim Kurgu', 'Romantik Komedi', 'Korku', 'Animasyon'],
      correct: 1
    },
    {
      question: "Yazel'in hayali ne?",
      options: ['Doktor olmak', 'Şarkıcı olmak', 'Ressam olmak', 'Sporcu olmak'],
      correct: 2
    },
    {
      question: "Yazel'in sevdiği hayvanlar hangileridir?",
      options: ['Köpek-Kuş', 'Kedi-Panda-At', 'Aslan-Kaplan', 'Tavşan-Geyik'],
      correct: 1
    },
    {
      question: "Yazel'in hobileri nelerdir?",
      options: ['Sadece Okumak', 'Resim-Müzik-Spor', 'Sadece Oyun Oynamak', 'Hiçbiri'],
      correct: 1
    }
  ]

  const handleFundSubmit = (e) => {
    e.preventDefault()
    if (!fundAmount.trim()) return
    
    const amount = parseFloat(fundAmount)
    if (isNaN(amount) || amount <= 0) return
    
    setKoreaFund(koreaFund + amount)
    setFundAmount('')
    alert(`Çok teşekkürler! ${amount}₺ ekledin. Toplam: ${koreaFund + amount}₺ 🎤💜`)
  }

  const handlePresetAmount = (amount) => {
    setFundAmount(amount.toString())
  }

  // Memory Game Functions
  const initializeMemoryGame = () => {
    const emojis = ['🎤', '💜', '🍓', '🎬', '🎉', '🐱', '🦄', '✨']
    const cards = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji, isFlipped: false }))
    setMemoryCards(cards)
    setFlippedCards([])
    setMatchedPairs([])
    setMemoryMoves(0)
    setShowMemoryWin(false)
  }

  const handleCardClick = (index) => {
    if (flippedCards.length >= 2 || memoryCards[index].isFlipped || matchedPairs.includes(memoryCards[index].emoji)) return

    const newCards = [...memoryCards]
    newCards[index].isFlipped = true
    setMemoryCards(newCards)
    
    const newFlipped = [...flippedCards, index]
    setFlippedCards(newFlipped)

    if (newFlipped.length === 2) {
      setMemoryMoves(memoryMoves + 1)
      const [first, second] = newFlipped
      if (memoryCards[first].emoji === memoryCards[second].emoji) {
        setMatchedPairs([...matchedPairs, memoryCards[first].emoji])
        setFlippedCards([])
        if (matchedPairs.length + 1 === 8) {
          setShowMemoryWin(true)
          setShowConfetti(true)
          setTimeout(() => setShowConfetti(false), 3000)
          // Add achievement
          if (!achievements.includes('memory_master')) {
            setAchievements([...achievements, 'memory_master'])
          }
        }
      } else {
        setTimeout(() => {
          const resetCards = [...newCards]
          resetCards[first].isFlipped = false
          resetCards[second].isFlipped = false
          setMemoryCards(resetCards)
          setFlippedCards([])
        }, 1000)
      }
    }
  }

  // Guestbook Functions
  const handleGuestbookSubmit = (e) => {
    e.preventDefault()
    if (!guestbookName.trim() || !guestbookMessage.trim()) return
    
    const newMessage = {
      name: guestbookName,
      message: guestbookMessage,
      date: new Date().toISOString().split('T')[0]
    }
    setGuestbookMessages([newMessage, ...guestbookMessages])
    setGuestbookName('')
    setGuestbookMessage('')
    
    // Add achievement for first message
    if (!achievements.includes('ilk_mesaj')) {
      setAchievements([...achievements, 'ilk_mesaj'])
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
    }
  }

  // Poll Functions
  const handlePollVote = (pollName, option) => {
    const newPolls = { ...polls }
    newPolls[pollName][`votes${option}`] += 1
    setPolls(newPolls)
    
    if (!achievements.includes('oy_kullanan')) {
      setAchievements([...achievements, 'oy_kullanan'])
    }
  }

  const getTotalVotes = (poll) => {
    return poll.votes1 + poll.votes2 + poll.votes3
  }

  const getPercentage = (votes, poll) => {
    const total = getTotalVotes(poll)
    return total === 0 ? 0 : Math.round((votes / total) * 100)
  }

  const handleAnswer = (optionIndex) => {
    if (optionIndex === questions[currentQuestion].correct) {
      setScore(score + 1)
    }
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResult(true)
    }
  }

  const resetTest = () => {
    setTestStarted(false)
    setCurrentQuestion(0)
    setScore(0)
    setShowResult(false)
  }

  const handleChatSubmit = (e) => {
    e.preventDefault()
    if (!chatInput.trim()) return

    const userMessage = chatInput.trim()
    setChatMessages([...chatMessages, { sender: 'user', text: userMessage }])
    
    // Simple chatbot logic
    setTimeout(() => {
      let botResponse = 'Bu konuda daha fazla bilgim yok ama Yazel harika bir arkadaş! ✨'
      
      const lowerInput = userMessage.toLowerCase()
      if (lowerInput.includes('ders') || lowerInput.includes('okul')) {
        botResponse = 'Yazel en çok resim dersini seviyor! � Ayrıca müzik ve beden eğitimi de favorileri!'
      } else if (lowerInput.includes('şeker') || lowerInput.includes('tatlı')) {
        botResponse = 'Yazel dondurma ve lolipop bayılıyor! �� Çilekli pasta da favorisi!'
      } else if (lowerInput.includes('meyve')) {
        botResponse = 'Yazel\'ın en sevdiği meyve çilek! 🍓'
      } else if (lowerInput.includes('film') || lowerInput.includes('dizi')) {
        botResponse = 'Yazel romantik komedi filmlerini çok seviyor! 🎬💕'
      } else if (lowerInput.includes('hayal') || lowerInput.includes('gelecek')) {
        botResponse = 'Yazel büyük bir ressam olmak istiyor! �✨'
      } else if (lowerInput.includes('hayvan') || lowerInput.includes('kedi') || lowerInput.includes('at')) {
        botResponse = 'Yazel kedileri, atları ve unicornları çok seviyor! 🐱🦄'
      } else if (lowerInput.includes('renk')) {
        botResponse = 'Yazel mor ve pembe rengi seviyor! 💜🩷'
      } else if (lowerInput.includes('yaş') || lowerInput.includes('doğum')) {
        botResponse = 'Doğum gününü çok heyecanla bekliyor! 🎂'
      }
      
      setChatMessages(prev => [...prev, { sender: 'bot', text: botResponse }])
    }, 500)
    
    setChatInput('')
  }

  const renderSplash = () => (
    <div className="splash-screen">
      <div className="splash-content">
        {splashStep === 0 && (
          <div className="splash-text fade-in">
            <h1>Şeyma</h1>
          </div>
        )}
        {splashStep === 1 && (
          <div className="splash-text fade-in">
            <h1>Nur</h1>
          </div>
        )}
        {splashStep === 2 && (
          <div className="splash-text fade-in">
            <h1>Yazel</h1>
          </div>
        )}
        {splashStep === 3 && (
          <div className="splash-text fade-in">
            <h1 className="combined-text">
              <span className="name-1">Şeyma</span>
              <span className="name-2">Nur</span>
              <span className="name-3">Yazel</span>
            </h1>
            <div className="glow-effect"></div>
          </div>
        )}
        {splashStep === 4 && (
          <div className="splash-text fade-in">
            <h1 className="blackpink-text">BLACKPINK</h1>
            <div className="explosion-effect">
              <div className="sparkle sparkle-1">✨</div>
              <div className="sparkle sparkle-2">💜</div>
              <div className="sparkle sparkle-3">🎤</div>
              <div className="sparkle sparkle-4">🎉</div>
              <div className="sparkle sparkle-5">⭐</div>
              <div className="sparkle sparkle-6">💫</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )

  const renderHome = () => (
    <div className="hero-section">
      <div className="hero-background">
        <img src={unsplashImages.blackpink1} alt="Blackpink Concert" className="hero-bg-image" />
        <div className="hero-overlay">
          <h1>✨ Şeyma Nur Fan Page ✨</h1>
          <p>Yazel'i tanımaya hazır mısın?</p>
          <div style={{ fontSize: '80px', marginBottom: '30px' }}>👧🏻✨</div>
          <button className="primary-btn" onClick={() => setActiveSection('about')}>
            Şeyma ve Nur'u Tanıyın
          </button>
          <button className="fund-btn" onClick={() => setActiveSection('fund')}>
            🎉 Blackpink Partisi Fonu
          </button>
          {showConfetti && <div className="confetti-overlay">🎉✨💜✨🎉</div>}
        </div>
      </div>
    </div>
  )

  const renderFund = () => {
    const targetAmount = 50000
    const percentage = Math.min((koreaFund / targetAmount) * 100, 100)
    
    return (
      <div className="section">
        <div className="fund-header">
          <img src={unsplashImages.blackpink2} alt="Blackpink Party" className="fund-header-image" />
          <div className="fund-header-overlay">
            <h2>🎉 Blackpink Partisi Fonu 🎉</h2>
          </div>
        </div>
        
        <div className="fund-info">
          <div className="fund-goal">
            <h3>🎯 Hedef: {targetAmount.toLocaleString()}₺</h3>
            <div className="progress-bar-container">
              <div 
                className="progress-bar" 
                style={{ width: `${percentage}%` }}
              />
            </div>
            <div className="fund-stats">
              <div className="stat">
                <span className="stat-label">Biriken:</span>
                <span className="stat-amount">{koreaFund.toLocaleString()}₺</span>
              </div>
              <div className="stat">
                <span className="stat-label">Kalan:</span>
                <span className="stat-amount">{(targetAmount - koreaFund).toLocaleString()}₺</span>
              </div>
              <div className="stat">
                <span className="stat-label">Tamamlanan:</span>
                <span className="stat-percentage">{percentage.toFixed(1)}%</span>
              </div>
            </div>
          </div>
          
          <div className="fund-purpose">
            <h3>💝 Bu Fon Neyi Destekliyor?</h3>
            <p>🎉 <strong>Okulda Sınıfta Blackpink Partisi!</strong></p>
            <ul>
              <li>� Blackpink Müzik Sistemi</li>
              <li>💜 Blackpink Temalı Dekorasyon</li>
              <li>🍰 Muhteşem Partisi Pastası</li>
              <li>🎁 Arkadaşlara Blackpink Hediyeleri</li>
              <li>📸 Parti Fotoğraf Çekimi</li>
              <li>🎉 Parti Işık ve Ses Sistemi</li>
            </ul>
          </div>
          
          <div className="fund-form">
            <h3>💜 Yazel'in Blackpink Partisi İçin Destek</h3>
            <p>Okulda unutulmaz bir Blackpink partisi düzenleyelim! Her katkı partiyi daha da özel kılar! 🎤💜</p>
            
            <div className="preset-amounts">
              <button type="button" className="amount-btn" onClick={() => handlePresetAmount(5)}>5₺</button>
              <button type="button" className="amount-btn" onClick={() => handlePresetAmount(10)}>10₺</button>
              <button type="button" className="amount-btn" onClick={() => handlePresetAmount(20)}>20₺</button>
              <button type="button" className="amount-btn" onClick={() => handlePresetAmount(50)}>50₺</button>
              <button type="button" className="amount-btn" onClick={() => handlePresetAmount(100)}>100₺</button>
              <button type="button" className="amount-btn" onClick={() => handlePresetAmount(200)}>200₺</button>
              <button type="button" className="amount-btn" onClick={() => handlePresetAmount(500)}>500₺</button>
            </div>
            
            <form onSubmit={handleFundSubmit}>
              <input
                type="number"
                value={fundAmount}
                onChange={(e) => setFundAmount(e.target.value)}
                placeholder="Veya başka bir miktar (₺)"
                min="1"
                step="0.01"
              />
              <button type="submit" className="donate-btn">Destek Ol �</button>
            </form>
            
            <div className="fund-note">
              <p>💡 Her katkı, okuldaki Blackpink partisini daha da unutulmaz kılar!</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const renderGames = () => (
    <div className="section">
      <h2>🎮 Oyunlar & Eğlence 🎮</h2>
      
      {/* Memory Game */}
      <div className="game-container">
        <h3>🃏 Memory Game - Yazel Eşleştirme</h3>
        <p>Hareket: {memoryMoves} | Eşleşen: {matchedPairs.length}/8</p>
        
        {!memoryCards.length ? (
          <button className="primary-btn" onClick={initializeMemoryGame}>Oyunu Başlat</button>
        ) : (
          <>
            <div className="memory-grid">
              {memoryCards.map((card, index) => (
                <div
                  key={card.id}
                  className={`memory-card ${card.isFlipped || matchedPairs.includes(card.emoji) ? 'flipped' : ''}`}
                  onClick={() => handleCardClick(index)}
                >
                  <div className="card-inner">
                    <div className="card-front">💜</div>
                    <div className="card-back">{card.emoji}</div>
                  </div>
                </div>
              ))}
            </div>
            
            {showMemoryWin && (
              <div className="win-message">
                <h4>🎉 Tebrikler! Kazandın! 🎉</h4>
                <p>{memoryMoves} harekette tamamladın!</p>
                <button className="primary-btn" onClick={initializeMemoryGame}>Tekrar Oyna</button>
              </div>
            )}
          </>
        )}
      </div>
      
      {/* Achievements */}
      <div className="achievements-section">
        <h3>🏆 Başarıların</h3>
        <div className="achievement-grid">
          <div className={`achievement ${achievements.includes('memory_master') ? 'unlocked' : 'locked'}`}>
            <span className="achievement-icon">🎯</span>
            <span className="achievement-name">Memory Ustası</span>
          </div>
          <div className={`achievement ${achievements.includes('ilk_mesaj') ? 'unlocked' : 'locked'}`}>
            <span className="achievement-icon">✍️</span>
            <span className="achievement-name">İlk Mesaj</span>
          </div>
          <div className={`achievement ${achievements.includes('oy_kullanan') ? 'unlocked' : 'locked'}`}>
            <span className="achievement-icon">📊</span>
            <span className="achievement-name">Oy Kullanan</span>
          </div>
          <div className={`achievement ${achievements.includes('super_fan') ? 'unlocked' : 'locked'}`}>
            <span className="achievement-icon">⭐</span>
            <span className="achievement-name">Süper Fan</span>
          </div>
        </div>
      </div>
      
      {/* Leaderboard */}
      <div className="leaderboard-section">
        <h3>🏅 Liderlik Tablosu</h3>
        <div className="leaderboard-list">
          {leaderboard.map((player, index) => (
            <div key={index} className={`leaderboard-item rank-${index + 1}`}>
              <span className="rank">#{index + 1}</span>
              <span className="player-name">{player.name}</span>
              <span className="player-score">{player.score} puan</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderGallery = () => (
    <div className="section">
      <h2>📸 Fotoğraf Galerisi 📸</h2>
      
      <div className="gallery-grid">
        <div className="polaroid">
          <img src={unsplashImages.art} alt="Art Class" className="polaroid-photo" />
          <div className="polaroid-caption">Resim Dersi</div>
        </div>
        <div className="polaroid">
          <img src={unsplashImages.dessert} alt="Strawberry Party" className="polaroid-photo" />
          <div className="polaroid-caption">Çilek Partisi</div>
        </div>
        <div className="polaroid">
          <img src={unsplashImages.friends} alt="Best Friends" className="polaroid-photo" />
          <div className="polaroid-caption">En İyi Arkadaşlar</div>
        </div>
        <div className="polaroid">
          <img src={unsplashImages.party} alt="Blackpink Party" className="polaroid-photo" />
          <div className="polaroid-caption">Blackpink Partisi</div>
        </div>
        <div className="polaroid">
          <img src={unsplashImages.movies} alt="Movie Night" className="polaroid-photo" />
          <div className="polaroid-caption">Film Gecesi</div>
        </div>
        <div className="polaroid">
          <img src={unsplashImages.sweetFeast} alt="Sweet Feast" className="polaroid-photo" />
          <div className="polaroid-caption">Tatlı Ziyafeti</div>
        </div>
      </div>
      
      {/* Countdown to Party */}
      <div className="countdown-container">
        <h3>🎉 Blackpink Partisine Kalan Süre 🎉</h3>
        <div className="countdown-timer">
          <div className="countdown-item">
            <span className="countdown-number">{countdown.days}</span>
            <span className="countdown-label">Gün</span>
          </div>
          <div className="countdown-item">
            <span className="countdown-number">{countdown.hours}</span>
            <span className="countdown-label">Saat</span>
          </div>
          <div className="countdown-item">
            <span className="countdown-number">{countdown.minutes}</span>
            <span className="countdown-label">Dakika</span>
          </div>
          <div className="countdown-item">
            <span className="countdown-number">{countdown.seconds}</span>
            <span className="countdown-label">Saniye</span>
          </div>
        </div>
      </div>
    </div>
  )

  const renderPolls = () => (
    <div className="section">
      <h2>📊 Oylamalar & Ziyaretçi Defteri 📊</h2>
      
      {/* Polls */}
      <div className="polls-container">
        <div className="poll-card">
          <h3>� En Sevdiği Ders?</h3>
          <div className="poll-options">
            {['Resim', 'Müzik', 'Beden Eğitimi'].map((option, idx) => (
              <button
                key={idx}
                className="poll-option"
                onClick={() => handlePollVote('favoriteSubject', idx + 1)}
              >
                {option}
                <div className="poll-bar">
                  <div 
                    className="poll-fill" 
                    style={{ width: `${getPercentage(polls.favoriteSubject[`votes${idx + 1}`], polls.favoriteSubject)}%` }}
                  />
                </div>
                <span className="poll-percent">{getPercentage(polls.favoriteSubject[`votes${idx + 1}`], polls.favoriteSubject)}%</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="poll-card">
          <h3>� En Sevdiği Tatlı?</h3>
          <div className="poll-options">
            {['Dondurma', 'Çilekli Pasta', 'Lolipop'].map((option, idx) => (
              <button
                key={idx}
                className="poll-option"
                onClick={() => handlePollVote('favoriteDessert', idx + 1)}
              >
                {option}
                <div className="poll-bar">
                  <div 
                    className="poll-fill" 
                    style={{ width: `${getPercentage(polls.favoriteDessert[`votes${idx + 1}`], polls.favoriteDessert)}%` }}
                  />
                </div>
                <span className="poll-percent">{getPercentage(polls.favoriteDessert[`votes${idx + 1}`], polls.favoriteDessert)}%</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Guestbook */}
      <div className="guestbook-section">
        <h3>✍️ Ziyaretçi Defteri</h3>
        <form className="guestbook-form" onSubmit={handleGuestbookSubmit}>
          <input
            type="text"
            value={guestbookName}
            onChange={(e) => setGuestbookName(e.target.value)}
            placeholder="Adınız"
            className="guestbook-input"
          />
          <textarea
            value={guestbookMessage}
            onChange={(e) => setGuestbookMessage(e.target.value)}
            placeholder="Mesajınızı yazın..."
            className="guestbook-textarea"
            rows="3"
          />
          <button type="submit" className="primary-btn">Gönder ✨</button>
        </form>
        
        <div className="guestbook-messages">
          {guestbookMessages.map((entry, index) => (
            <div key={index} className="guestbook-entry">
              <div className="guestbook-header">
                <strong>{entry.name}</strong>
                <span className="guestbook-date">{entry.date}</span>
              </div>
              <p className="guestbook-text">{entry.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderAbout = () => (
    <div className="section">
      <h2>🎨 Şeyma ve Nur'u Tanıyalım 🎨</h2>
      
      <div className="grid-container">
        <div className="card">
          <div className="card-image">
            <img src={unsplashImages.music} alt="Music" className="card-img" />
          </div>
          <div className="card-icon">🎤</div>
          <h3>Müzik</h3>
          <p>Yazel Blackpink dinler ve sever. Okuldaki Blackpink partisi için çok heyecanlı! 🎤💜</p>
        </div>
        <div className="card">
          <div className="card-image">
            <img src={unsplashImages.dessert} alt="Desserts" className="card-img" />
          </div>
          <div className="card-icon">🍦</div>
          <h3>Tatlılar</h3>
          <p>En sevdiği tatlılar dondurma ve lolipop. Çilekli pasta da favorisi! 🍦🍭</p>
        </div>
        <div className="card">
          <div className="card-image">
            <img src={unsplashImages.fruits} alt="Fruits" className="card-img" />
          </div>
          <div className="card-icon">🍓</div>
          <h3>Meyveler</h3>
          <p>En sevdiği meyve çilek! Taze ve tatlı çilekler favorisi. 🍓</p>
        </div>
        <div className="card">
          <div className="card-image">
            <img src={unsplashImages.movies} alt="Movies" className="card-img" />
          </div>
          <div className="card-icon">🎬</div>
          <h3>Filmler</h3>
          <p>Romantik komedi filmlerini sever. Film gecelerini çok seviyor! 🎬💕</p>
        </div>
        <div className="card">
          <div className="card-image">
            <img src={unsplashImages.party} alt="Party" className="card-img" />
          </div>
          <div className="card-icon">�</div>
          <h3>Parti</h3>
          <p>Okulda Blackpink partisi düzenlemeyi hayal ediyor! �💜</p>
        </div>
        <div className="card">
          <div className="card-image">
            <img src={unsplashImages.friends} alt="Animals" className="card-img" />
          </div>
          <div className="card-icon">🐾</div>
          <h3>Arkadaşlar</h3>
          <p>En iyi arkadaşlarıyla partiyi kutlamayı sabırsızlıkla bekliyor! 🐱🦄</p>
        </div>
      </div>
    </div>
  )

  const renderTest = () => (
    <div className="section">
      <h2>🧠 Şeyma ve Nur'u Ne Kadar Tanıyorsun? 🧠</h2>
      
      {!testStarted ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ fontSize: '24px', marginBottom: '20px' }}>
            Şeyma ve Nur hakkında ne kadar biliyorsun? Testi çöz ve gör!
          </p>
          <p style={{ fontSize: '18px', color: '#666', marginBottom: '30px' }}>
            {questions.length} soru seni bekliyor
          </p>
          <button className="primary-btn" onClick={() => setTestStarted(true)}>
            Testi Başlat
          </button>
        </div>
      ) : showResult ? (
        <div className="result">
          <h3>🎉 Test Tamamlandı! 🎉</h3>
          <p>Skorun: {score} / {questions.length}</p>
          <p style={{ marginTop: '20px', fontSize: '24px' }}>
            {score === questions.length ? 'Mükemmel! Şeyma ve Nur\'u çok iyi tanıyorsun! ✨' :
             score >= questions.length / 2 ? 'Gayet iyi! Şeyma ve Nur\'u tanıyor gibisin! 👍' :
             'Daha fazla öğrenmen gerek! Tekrar dene! 📚'}
          </p>
          <button className="secondary-btn" onClick={resetTest}>
            Tekrar Dene
          </button>
        </div>
      ) : (
        <div className="test-container">
          <div className="question">
            <h3>Soru {currentQuestion + 1}/{questions.length}</h3>
            <p style={{ fontSize: '20px', marginBottom: '20px' }}>
              {questions[currentQuestion].question}
            </p>
            <div className="options">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  className="option-btn"
                  onClick={() => handleAnswer(index)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )

  const renderChatbot = () => (
    <div className="section">
      <h2>💬 Şeyma ve Nur Chatbot 💬</h2>
      
      <div className="chatbot-container">
        <div className="chat-window">
          {chatMessages.map((message, index) => (
            <div
              key={index}
              className={`message ${message.sender === 'bot' ? 'bot-message' : 'user-message'}`}
            >
              {message.text}
            </div>
          ))}
        </div>
        
        <form className="chat-input" onSubmit={handleChatSubmit}>
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Şeyma ve Nur hakkında soru sor..."
          />
          <button type="submit">Gönder</button>
        </form>
        
        <div style={{ marginTop: '20px', textAlign: 'center', color: '#666' }}>
          <p>Örnek sorular:</p>
          <p>• Şeyma ve Nur'un sevdiği ders nedir?</p>
          <p>• Hangi tatlıları severler?</p>
          <p>• Hangi hayvanları severler?</p>
        </div>
      </div>
    </div>
  )

  return (
    <div className="app">
      {showSplash && renderSplash()}
      <nav className="nav">
        <ul>
          <li><a href="#" onClick={() => setActiveSection('home')}>🏠 Ana Sayfa</a></li>
          <li><a href="#" onClick={() => setActiveSection('about')}>👤 Şeyma ve Nur'u Tanıyın</a></li>
          <li><a href="#" onClick={() => setActiveSection('games')}>🎮 Oyunlar</a></li>
          <li><a href="#" onClick={() => setActiveSection('gallery')}>📸 Galeri</a></li>
          <li><a href="#" onClick={() => setActiveSection('test')}>🧠 Test</a></li>
          <li><a href="#" onClick={() => setActiveSection('chatbot')}>💬 Chatbot</a></li>
          <li><a href="#" onClick={() => setActiveSection('fund')}>🎉 Blackpink Partisi</a></li>
        </ul>
      </nav>

      {!showSplash && (
        <>
          {activeSection === 'home' && renderHome()}
          {activeSection === 'about' && renderAbout()}
          {activeSection === 'games' && renderGames()}
          {activeSection === 'gallery' && renderGallery()}
          {activeSection === 'test' && renderTest()}
          {activeSection === 'chatbot' && renderChatbot()}
          {activeSection === 'fund' && renderFund()}
          {activeSection === 'polls' && renderPolls()}

          <footer className="footer">
            <p>💜 Şeyma Nur Fan Page | 2026 💜</p>
            <p style={{ marginTop: '10px' }}>Tüm hakları saklıdır.</p>
          </footer>
        </>
      )}
    </div>
  )
}

export default App
