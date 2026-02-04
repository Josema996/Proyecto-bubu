// Mensajes motivacionales aleatorios
const dailyMessages: string[] = [
    "Eres más fuerte de lo que crees. Tu luz brilla incluso en los días nublados.",
    "Tu sonrisa ilumina mi mundo entero. No dejes que nadie apague esa luz.",
    "Eres única y especial. No hay nadie como tú en todo el universo.",
    "Tu belleza va más allá de lo físico. Tu alma es hermosa.",
    "Cada día contigo es un regalo. Eres mi persona favorita.",
    "No importa qué diga tu mente hoy, para mí siempre serás perfecta.",
    "Eres capaz de lograr todo lo que te propongas. Creo en ti.",
    "Tu valor no depende de cómo te veas, sino de quién eres por dentro.",
    "Eres mi inspiración, mi alegría y mi amor más grande.",
    "Mereces todo lo bueno que la vida tiene para ofrecer."
];

// Mensajes para los regalitos
interface Gift {
    icon: string;
    message: string;
}

const gifts: Gift[] = [
    {
        icon: "💖",
        message: "Eres la persona más hermosa que he conocido, por dentro y por fuera."
    },
    {
        icon: "🌟",
        message: "Tu inteligencia y creatividad me asombran cada día."
    },
    {
        icon: "🌸",
        message: "Tu risa es mi sonido favorito en todo el mundo."
    },
    {
        icon: "💝",
        message: "Contigo todo es mejor. Haces que los días grises sean coloridos."
    },
    {
        icon: "🦋",
        message: "Eres fuerte, valiente y capaz de superar cualquier obstáculo."
    },
    {
        icon: "✨",
        message: "Tu presencia hace que todo sea mágico y especial."
    },
    {
        icon: "🌹",
        message: "Me encanta todo de ti: tu forma de pensar, de reír, de ser."
    },
    {
        icon: "💫",
        message: "Eres mi lugar favorito, mi hogar, mi paz."
    },
    {
        icon: "🎀",
        message: "Tu bondad y tu corazón enorme te hacen increíble."
    }
];

// Razones por las que es especial
const reasons: string[] = [
    "Sos la mujer mas hermosa del mundo",
    "Tenes el corazon muy puro",
    "aunque me haces renegart te amo mucho",
    "sos mi bubita toda hermosa",
    "sos muy divertida y a todos le agradaas",
    "sos super intelligente y capaz de muchas cosas"
];

// Emojis para el juego de memoria - Temática Valorant
const memoryEmojis: string[] = ["🔫", "💣", "⚡", "🎯", "🛡️", "⚔️", "🌟", "💥"];

// Variables globales
let moves: number = 0;
let flippedCards: HTMLElement[] = [];
let matchedPairs: number = 0;

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHome();
    initGifts();
    initMemoryGame();
    initReasons();
    createFloatingHearts();
    createSparkles();
});

// Sistema de navegación
function initNavigation(): void {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.game-section');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const gameId = button.getAttribute('data-game');

            // Actualizar botones activos
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Mostrar sección correspondiente
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === gameId) {
                    section.classList.add('active');
                }
            });
        });
    });
}

// Inicializar página de inicio
function initHome(): void {
    const dailyText = document.querySelector('.daily-text');
    if (dailyText) {
        const randomMessage = dailyMessages[Math.floor(Math.random() * dailyMessages.length)];
        dailyText.textContent = randomMessage;
    }
}

// Inicializar juego de regalitos
function initGifts(): void {
    const giftsGrid = document.querySelector('.gifts-grid');
    if (!giftsGrid) return;

    gifts.forEach((gift, index) => {
        const giftBox = document.createElement('div');
        giftBox.className = 'gift-box';
        giftBox.innerHTML = `
            <span class="gift-icon">${gift.icon}</span>
            <p class="gift-message">${gift.message}</p>
        `;

        giftBox.addEventListener('click', () => {
            giftBox.classList.toggle('opened');
        });

        // Animación escalonada
        setTimeout(() => {
            giftBox.style.animation = 'fadeIn 0.5s ease forwards';
        }, index * 100);

        giftsGrid.appendChild(giftBox);
    });
}

// Inicializar juego de memoria
function initMemoryGame(): void {
    const memoryGrid = document.querySelector('.memory-grid');
    if (!memoryGrid) return;

    resetMemoryGame();

    const resetButton = document.getElementById('reset-memory');
    if (resetButton) {
        resetButton.addEventListener('click', resetMemoryGame);
    }
}

function resetMemoryGame(): void {
    const memoryGrid = document.querySelector('.memory-grid');
    if (!memoryGrid) return;

    // Resetear variables
    moves = 0;
    matchedPairs = 0;
    flippedCards = [];
    updateMoves();

    // Limpiar grid
    memoryGrid.innerHTML = '';

    // Ocultar mensaje de victoria
    const victoryMessage = document.getElementById('victory-message');
    if (victoryMessage) {
        victoryMessage.classList.add('hidden');
    }

    // Crear pares de cartas
    const cardPairs = [...memoryEmojis, ...memoryEmojis];
    const shuffled = shuffleArray(cardPairs);

    shuffled.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.emoji = emoji;
        card.dataset.index = index.toString();

        card.innerHTML = `
            <div class="card-front">💗</div>
            <div class="card-back">${emoji}</div>
        `;

        card.addEventListener('click', () => handleCardClick(card));
        memoryGrid.appendChild(card);
    });
}

function handleCardClick(card: HTMLElement): void {
    // Evitar clicks en cartas ya volteadas o emparejadas
    if (card.classList.contains('flipped') ||
        card.classList.contains('matched') ||
        flippedCards.length >= 2) {
        return;
    }

    // Voltear carta
    card.classList.add('flipped');
    flippedCards.push(card);

    // Si hay 2 cartas volteadas, verificar coincidencia
    if (flippedCards.length === 2) {
        moves++;
        updateMoves();
        checkMatch();
    }
}

function checkMatch(): void {
    const [card1, card2] = flippedCards;
    const emoji1 = card1.dataset.emoji;
    const emoji2 = card2.dataset.emoji;

    if (emoji1 === emoji2) {
        // Es una coincidencia
        card1.classList.add('matched');
        card2.classList.add('matched');
        flippedCards = [];
        matchedPairs++;

        // Verificar si ganó
        if (matchedPairs === memoryEmojis.length) {
            setTimeout(showVictory, 500);
        }
    } else {
        // No coinciden, voltear de nuevo
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

function updateMoves(): void {
    const movesElement = document.getElementById('moves');
    if (movesElement) {
        movesElement.textContent = moves.toString();
    }
}

function showVictory(): void {
    const victoryMessage = document.getElementById('victory-message');
    if (victoryMessage) {
        victoryMessage.classList.remove('hidden');
    }
}

// Inicializar sección de razones
function initReasons(): void {
    const reasonsContainer = document.querySelector('.reasons-container');
    if (!reasonsContainer) return;

    reasons.forEach((reason, index) => {
        const reasonItem = document.createElement('div');
        reasonItem.className = 'reason-item';
        reasonItem.innerHTML = `
            <span class="reason-number">${index + 1}</span>
            <span class="reason-text">${reason}</span>
        `;

        reasonsContainer.appendChild(reasonItem);

        // Revelar todas las razones automáticamente con animación escalonada
        setTimeout(() => {
            reasonItem.classList.add('revealed');
        }, 300 + (index * 200));
    });
}

// Crear corazones flotantes adicionales
function createFloatingHearts(): void {
    const container = document.querySelector('.floating-hearts');
    if (!container) return;

    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('div');
        heart.textContent = ['💗', '💖', '💕', '🌸'][Math.floor(Math.random() * 4)];
        heart.style.position = 'absolute';
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.fontSize = `${Math.random() * 20 + 15}px`;
        heart.style.opacity = '0.1';
        heart.style.animation = `float ${15 + Math.random() * 10}s infinite`;
        heart.style.animationDelay = `${Math.random() * 10}s`;
        container.appendChild(heart);
    }
}

// Crear estrellas parpadeantes adicionales
function createSparkles(): void {
    const container = document.querySelector('.sparkles');
    if (!container) return;

    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = ['✨', '⭐', '💫'][Math.floor(Math.random() * 3)];
        sparkle.style.position = 'absolute';
        sparkle.style.top = `${Math.random() * 100}%`;
        sparkle.style.left = `${Math.random() * 100}%`;
        sparkle.style.fontSize = `${Math.random() * 15 + 10}px`;
        sparkle.style.opacity = '0';
        sparkle.style.animation = `sparkle ${2 + Math.random() * 2}s infinite`;
        sparkle.style.animationDelay = `${Math.random() * 3}s`;
        container.appendChild(sparkle);
    }
}

// Utilidades
function shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}
