document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const bookCards = document.querySelectorAll('.book-card');
    const filterButtons = document.querySelectorAll('.retro-btn');
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    document.addEventListener('mousemove', (e) => {
        cursorDot.style.left = e.clientX + 'px';
        cursorDot.style.top = e.clientY + 'px';
        cursorOutline.style.left = e.clientX - 15 + 'px';
        cursorOutline.style.top = e.clientY - 15 + 'px';
    });
    
    document.addEventListener('mousedown', () => {
        cursorOutline.style.transform = 'scale(0.8)';
    });
    
    document.addEventListener('mouseup', () => {
        cursorOutline.style.transform = 'scale(1)';
    });
    
    const links = document.querySelectorAll('a, button, .book-card');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursorDot.style.transform = 'scale(2)';
            cursorOutline.style.transform = 'scale(1.5)';
            cursorOutline.style.borderColor = 'var(--retro-yellow)';
        });
        
        link.addEventListener('mouseleave', () => {
            cursorDot.style.transform = 'scale(1)';
            cursorOutline.style.transform = 'scale(1)';
            cursorOutline.style.borderColor = 'var(--retro-cyan)';
        });
    });
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            
            bookCards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8) rotateX(90deg)';
                
                setTimeout(() => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.classList.remove('hidden');
                        card.style.display = '';
                        
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1) rotateX(0)';
                        }, index * 100);
                    } else {
                        card.classList.add('hidden');
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 500);
                    }
                }, 300);
            });
            
            createExplosion(this);
        });
    });
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        let visibleCount = 0;
        
        bookCards.forEach((card, index) => {
            const title = card.querySelector('.book-title').textContent.toLowerCase();
            const author = card.querySelector('.book-author').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || author.includes(searchTerm)) {
                card.classList.remove('hidden');
                card.style.display = '';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1) rotateY(0)';
                }, visibleCount * 50);
                
                visibleCount++;
                
                if (searchTerm) {
                    highlightText(card.querySelector('.book-title'), searchTerm);
                    highlightText(card.querySelector('.book-author'), searchTerm);
                } else {
                    removeHighlight(card.querySelector('.book-title'));
                    removeHighlight(card.querySelector('.book-author'));
                }
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8) rotateY(180deg)';
                
                setTimeout(() => {
                    card.classList.add('hidden');
                    card.style.display = 'none';
                }, 500);
            }
        });
        
        if (searchTerm) {
            createTypingEffect();
        }
    });
    
    function highlightText(element, searchTerm) {
        const originalText = element.getAttribute('data-text') || element.textContent;
        if (!element.getAttribute('data-text')) {
            element.setAttribute('data-text', originalText);
        }
        
        const regex = new RegExp(`(${searchTerm})`, 'gi');
        const highlightedText = originalText.replace(regex, '<span style="background: var(--retro-yellow); color: var(--retro-dark); padding: 2px 5px; border-radius: 5px; animation: highlight-pulse 0.5s;">$1</span>');
        element.innerHTML = highlightedText;
    }
    
    function removeHighlight(element) {
        const originalText = element.getAttribute('data-text');
        if (originalText) {
            element.textContent = originalText;
        }
    }
    
    bookCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.addEventListener('click', function() {
            this.style.animation = 'cardFlip 0.8s ease-in-out';
            
            setTimeout(() => {
                this.style.animation = '';
            }, 800);
            
            createCardClickEffect(this);
            
            const title = this.querySelector('.book-title').textContent;
            createNotification(`📖 ${title} 선택!`);
        });
        
        card.addEventListener('mouseenter', function() {
            const bookCover = this.querySelector('.book-cover');
            bookCover.style.animation = 'bookFloat 2s ease-in-out infinite';
            
            createSparkles(this);
        });
        
        card.addEventListener('mouseleave', function() {
            const bookCover = this.querySelector('.book-cover');
            bookCover.style.animation = '';
        });
    });
    
    function createExplosion(element) {
        const rect = element.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.width = '10px';
            particle.style.height = '10px';
            particle.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';
            document.body.appendChild(particle);
            
            const angle = (Math.PI * 2 * i) / 20;
            const velocity = 100 + Math.random() * 100;
            
            particle.animate([
                {
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1
                },
                {
                    transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: 1000,
                easing: 'cubic-bezier(0, .9, .57, 1)'
            }).onfinish = () => particle.remove();
        }
    }
    
    function createCardClickEffect(card) {
        const rect = card.getBoundingClientRect();
        const ripple = document.createElement('div');
        
        ripple.style.position = 'fixed';
        ripple.style.left = rect.left + rect.width / 2 + 'px';
        ripple.style.top = rect.top + rect.height / 2 + 'px';
        ripple.style.width = '0';
        ripple.style.height = '0';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'radial-gradient(circle, var(--retro-yellow), transparent)';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '9999';
        document.body.appendChild(ripple);
        
        ripple.animate([
            {
                width: '0',
                height: '0',
                opacity: 1
            },
            {
                width: '500px',
                height: '500px',
                opacity: 0
            }
        ], {
            duration: 1500,
            easing: 'ease-out'
        }).onfinish = () => ripple.remove();
    }
    
    function createSparkles(element) {
        const rect = element.getBoundingClientRect();
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.innerHTML = '✨';
                sparkle.style.position = 'fixed';
                sparkle.style.left = rect.left + Math.random() * rect.width + 'px';
                sparkle.style.top = rect.top + Math.random() * rect.height + 'px';
                sparkle.style.pointerEvents = 'none';
                sparkle.style.zIndex = '9999';
                sparkle.style.fontSize = '20px';
                sparkle.style.animation = 'sparkleFloat 1s ease-out forwards';
                document.body.appendChild(sparkle);
                
                setTimeout(() => sparkle.remove(), 1000);
            }, i * 100);
        }
    }
    
    function createNotification(message) {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.padding = '15px 30px';
        notification.style.background = 'linear-gradient(45deg, var(--retro-purple), var(--retro-pink))';
        notification.style.color = '#fff';
        notification.style.borderRadius = '30px';
        notification.style.fontSize = '1.2rem';
        notification.style.fontFamily = 'Do Hyeon, sans-serif';
        notification.style.zIndex = '10000';
        notification.style.boxShadow = '0 10px 30px rgba(255, 20, 147, 0.5)';
        notification.style.animation = 'slideInRight 0.5s ease-out';
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease-out';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }
    
    function createTypingEffect() {
        const chars = '✨🌟⭐💫🔮🎭🎪🎨🎯🎲';
        const randomChar = chars[Math.floor(Math.random() * chars.length)];
        
        const effect = document.createElement('div');
        effect.textContent = randomChar;
        effect.style.position = 'fixed';
        effect.style.left = Math.random() * window.innerWidth + 'px';
        effect.style.top = Math.random() * window.innerHeight + 'px';
        effect.style.fontSize = '30px';
        effect.style.pointerEvents = 'none';
        effect.style.zIndex = '9999';
        effect.style.animation = 'fadeInOut 1s ease-out forwards';
        document.body.appendChild(effect);
        
        setTimeout(() => effect.remove(), 1000);
    }
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes cardFlip {
            0% { transform: rotateY(0); }
            50% { transform: rotateY(180deg); }
            100% { transform: rotateY(360deg); }
        }
        
        @keyframes bookFloat {
            0%, 100% { transform: translateY(0) rotateY(-10deg); }
            50% { transform: translateY(-15px) rotateY(-10deg); }
        }
        
        @keyframes sparkleFloat {
            0% { 
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% { 
                transform: translateY(-50px) rotate(360deg);
                opacity: 0;
            }
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes fadeInOut {
            0% {
                opacity: 0;
                transform: scale(0) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scale(1.5) rotate(180deg);
            }
            100% {
                opacity: 0;
                transform: scale(0) rotate(360deg);
            }
        }
        
        @keyframes highlight-pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
    `;
    document.head.appendChild(style);
    
    window.addEventListener('load', () => {
        const title = document.querySelector('.main-title');
        title.style.animation = 'titleEntrance 2s ease-out';
        
        const style2 = document.createElement('style');
        style2.textContent = `
            @keyframes titleEntrance {
                0% {
                    transform: scale(0) rotate(720deg);
                    opacity: 0;
                }
                50% {
                    transform: scale(1.2) rotate(360deg);
                    opacity: 1;
                }
                100% {
                    transform: scale(1) rotate(0deg);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style2);
    });
    
    console.log('🎮 레트로 북스토어 로드 완료! 🚀');
});