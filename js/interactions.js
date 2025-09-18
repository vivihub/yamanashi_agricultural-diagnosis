// 就農スタイル診断アプリ - インタラクティブ要素とアニメーション

// スクロール時のフェードイン効果
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }

    init() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, this.observerOptions);

        // 監視対象の要素を設定
        document.querySelectorAll('.scroll-fade-in').forEach(el => {
            this.observer.observe(el);
        });
    }
}

// パーティクル効果
class ParticleEffect {
    constructor(container) {
        this.container = container;
        this.particles = [];
        this.maxParticles = 20;
        this.init();
    }

    init() {
        this.container.classList.add('particle-container');
        this.createParticles();
    }

    createParticles() {
        for (let i = 0; i < this.maxParticles; i++) {
            setTimeout(() => {
                this.createParticle();
            }, i * 100);
        }
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // ランダムな位置と色
        const colors = ['#4ade80', '#3b82f6', '#8b5cf6', '#f59e0b'];
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        this.container.appendChild(particle);
        
        // パーティクルを自動削除
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 5000);
    }
}

// タイピング効果
class TypingEffect {
    constructor(element, text, speed = 50) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.currentIndex = 0;
        this.init();
    }

    init() {
        this.element.textContent = '';
        this.element.classList.add('typing-effect');
        this.type();
    }

    type() {
        if (this.currentIndex < this.text.length) {
            this.element.textContent += this.text.charAt(this.currentIndex);
            this.currentIndex++;
            setTimeout(() => this.type(), this.speed);
        } else {
            this.element.classList.remove('typing-effect');
        }
    }
}

// 結果表示のアニメーション
class ResultAnimations {
    constructor() {
        this.recommendationItems = [];
    }

    animateResult(resultElement) {
        resultElement.classList.add('result-reveal');
        
        // 推奨項目のアニメーション
        const recommendations = resultElement.querySelectorAll('.bg-gray-50');
        recommendations.forEach((item, index) => {
            item.classList.add('recommendation-item');
            setTimeout(() => {
                item.classList.add('show');
            }, (index + 1) * 200);
        });
    }

    celebrateCompletion() {
        // 診断完了時のセレブレーション
        const resultIcon = document.getElementById('result-icon');
        if (resultIcon) {
            resultIcon.classList.add('celebration');
            
            // confetti効果（簡易版）
            this.createConfetti();
        }
    }

    createConfetti() {
        const colors = ['#4ade80', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.zIndex = '9999';
            confetti.style.borderRadius = '50%';
            
            document.body.appendChild(confetti);
            
            // 落下アニメーション
            confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 2000 + 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => confetti.remove();
        }
    }
}

// バイブレーション効果（モバイル対応）
class HapticFeedback {
    static vibrate(pattern = [100]) {
        if ('vibrate' in navigator) {
            navigator.vibrate(pattern);
        }
    }

    static success() {
        this.vibrate([100, 30, 100]);
    }

    static error() {
        this.vibrate([300]);
    }

    static tap() {
        this.vibrate([50]);
    }
}

// 音響効果（Web Audio API）
class SoundEffects {
    constructor() {
        this.audioContext = null;
        this.init();
    }

    init() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Web Audio API not supported');
        }
    }

    playTone(frequency = 440, duration = 200, type = 'sine') {
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration / 1000);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration / 1000);
    }

    success() {
        this.playTone(523.25, 150); // C5
        setTimeout(() => this.playTone(659.25, 150), 100); // E5
        setTimeout(() => this.playTone(783.99, 300), 200); // G5
    }

    click() {
        this.playTone(800, 50, 'square');
    }

    error() {
        this.playTone(200, 200, 'sawtooth');
    }
}

// インタラクティブボタンの強化
class InteractiveButtons {
    constructor() {
        this.soundEffects = new SoundEffects();
        this.init();
    }

    init() {
        // すべてのボタンにインタラクティブ効果を追加
        document.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
                this.handleButtonClick(e.target.closest('button') || e.target);
            }
        });
    }

    handleButtonClick(button) {
        // 音響効果
        this.soundEffects.click();
        
        // バイブレーション
        HapticFeedback.tap();
        
        // 視覚効果
        this.createRippleEffect(button);
    }

    createRippleEffect(button) {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.pointerEvents = 'none';
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
}

// 3Dチルト効果
class TiltEffect {
    constructor(elements) {
        this.elements = elements;
        this.init();
    }

    init() {
        this.elements.forEach(element => {
            element.addEventListener('mousemove', (e) => this.handleMouseMove(e, element));
            element.addEventListener('mouseleave', () => this.resetTilt(element));
        });
    }

    handleMouseMove(e, element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const rotateX = (e.clientY - centerY) / 10;
        const rotateY = (centerX - e.clientX) / 10;
        
        element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    }

    resetTilt(element) {
        element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }
}

// パフォーマンス監視
class PerformanceMonitor {
    constructor() {
        this.startTime = performance.now();
        this.init();
    }

    init() {
        window.addEventListener('load', () => {
            const loadTime = performance.now() - this.startTime;
            console.log(`🚀 アプリ読み込み時間: ${loadTime.toFixed(2)}ms`);
            
            // 3秒以上かかった場合は警告
            if (loadTime > 3000) {
                console.warn('⚠️ 読み込み時間が長すぎます。パフォーマンスの最適化を検討してください。');
            }
        });
    }
}

// 初期化とエクスポート
document.addEventListener('DOMContentLoaded', function() {
    // インタラクティブ要素の初期化
    const scrollAnimations = new ScrollAnimations();
    const interactiveButtons = new InteractiveButtons();
    const performanceMonitor = new PerformanceMonitor();
    
    // 結果アニメーションのグローバル関数
    window.resultAnimations = new ResultAnimations();
    window.hapticFeedback = HapticFeedback;
    
    // カードの3Dチルト効果
    const cards = document.querySelectorAll('.card-interactive');
    if (cards.length > 0) {
        new TiltEffect(cards);
    }
    
    // ヘッダーにパーティクル効果を追加
    const header = document.querySelector('header');
    if (header) {
        new ParticleEffect(header);
    }
    
    console.log('✨ インタラクティブ要素が正常に初期化されました');
});

// CSSアニメーション用のスタイルを動的に追加
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);