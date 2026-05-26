// Track cells
const trackNums = [2,3,7,1,4,2,8,1,1,4,2,7,5,3,4];
const cells = document.getElementById('trackCells');
trackNums.forEach((n, i) => {
  const c = document.createElement('div');
  c.className = 'cell';
  c.textContent = n;
  cells.appendChild(c);
  setTimeout(() => c.classList.add('highlight'), 600 + i * 80);
  setTimeout(() => c.classList.remove('highlight'), 600 + i * 80 + 400);
});

// Animate train
let animationSpeed = 60;
const speedSlider = document.getElementById('speedSlider');

if (speedSlider) {
  speedSlider.addEventListener('input', (e) => {
    // Megfordítjuk az értéket: a kisebb szám a gyorsabb (kisebb delay)
    animationSpeed = 170 - e.target.value; 
  });
}

function triggerTrainAnimation() {
    trackNums.forEach((n, i) => {
      const c = cells.children[i];
      setTimeout(() => c.classList.add('highlight'), i * animationSpeed);
      setTimeout(() => c.classList.remove('highlight'), i * animationSpeed + 350);
    });
}

setInterval(triggerTrainAnimation, 4000);

// Questions demo
const questions = [
  { cat: "🌌 Csillagászat", pts: 2, q: "Mi a neve annak a határvonalnak a fekete lyukak körül, ahonnan még a fény sem képes megszökni?", a: "Az eseményhorizont (event horizon). Ez az a határ, amelyen belül a gravitáció ereje olyan erős, hogy még a fény sebességével sem lehet megszökni belőle." },
  { cat: "⚔️ Történelem", pts: 3, q: "Mi a neve annak a 1215-ben kiadott angol dokumentumnak, amely először korlátozta a király abszolút hatalmát?", a: "A Magna Carta (Nagy Charta Libertatum). Ez az okirat vált az alkotmányosság és a jogállamiság alapjává Angliában és a nyugati világban." },
  { cat: "🧬 Mikrobiológia", pts: 3, q: "Ki volt az a brit tudós, aki 1928-ban véletlenül felfedezte az első valódi antibiotikumot, a penicillint?", a: "Alexander Fleming fedezte fel a penicillint, amikor észrevette, hogy egy penészgomba (Penicillium notatum) elpusztítja a baktériumokat a Petri-csészéjén." },
  { cat: "⚛️ Kvantumfizika", pts: 1, q: "Mi a neve annak az elvnek, amely kimondja, hogy egy részecske helyét és impulzusát nem lehet egyszerre tetszőleges pontossággal meghatározni?", a: "A Heisenberg-féle határozatlansági elv (Unschärferelation). Werner Heisenberg fogalmazta meg 1927-ben, és a kvantummechanika egyik alaptétele." },
  { cat: "🎼 Zene & Művészet", pts: 2, q: "Melyik híres német zeneszerző komponálta a IX. szimfóniát (és benne az Örömódát) úgy, hogy a bemutató idejére már szinte teljesen megsüketült?", a: "Ludwig van Beethoven (1770–1827) komponálta a IX. szimfóniát, amelyet 1824-ben mutattak be Bécsben. Beethoven a bemutató idejére szinte teljesen süket volt." },
  { cat: "🔐 Informatika", pts: 4, q: "Ki volt Ada Lovelace, és miért tekintik őt a történelem legelső számítógépes programozójának?", a: "Ada Lovelace (1815–1852) brit matematikus volt, aki Charles Babbage Analytical Engine-jéhez írt algoritmusokat – ezeket tekintik az első számítógépes programoknak. Felismerte, hogy a gép nemcsak számokkal, hanem szimbólumokkal is dolgozhat." },
];

// Game Engine
let gameState = {
    active: false,
    teams: [],
    currentTurn: 0,
    currentQuestion: null
};

const teamColors = ['#ff5252', '#4caf50', '#ffeb3b', '#2196f3'];

function startGame(playerCount) {
    gameState.active = true;
    gameState.teams = Array.from({length: playerCount}, (_, i) => ({
        id: i,
        name: `${i+1}. Csapat`,
        pos: -1, 
        color: teamColors[i]
    }));
    gameState.currentTurn = 0;
    
    document.getElementById('gameSetup').classList.add('hidden');
    document.getElementById('gameActive').classList.remove('hidden');
    
    renderDiffButtons();
    updateUI();
}

function renderDiffButtons() {
    const container = document.getElementById('diffBtns');
    container.innerHTML = '';
    [1, 2, 3, 4, 5, 6].forEach(d => {
        const btn = document.createElement('button');
        btn.className = 'reveal-btn';
        btn.textContent = `${d} Pont`;
        btn.onclick = () => pickQuestion(d);
        container.appendChild(btn);
    });
}

function pickQuestion(difficulty) {
    // Filter questions by points (simulated)
    const available = questions.filter(q => q.pts === difficulty || (difficulty > 4 && q.pts >= 3));
    gameState.currentQuestion = available[Math.floor(Math.random() * available.length)];
    
    document.getElementById('difficultySelector').classList.add('hidden');
    document.getElementById('questionContent').classList.remove('hidden');
    
    document.getElementById('qCat').textContent = gameState.currentQuestion.cat;
    document.getElementById('qPoints').textContent = gameState.currentQuestion.pts + ' pont';
    document.getElementById('qText').textContent = gameState.currentQuestion.q;
    document.getElementById('qAnswer').textContent = '✅ ' + gameState.currentQuestion.a;
    document.getElementById('qAnswer').classList.remove('visible');
    document.getElementById('revealBtn').classList.remove('hidden');
    document.getElementById('scoringBtns').classList.add('hidden');
}

function revealAnswer() {
    document.getElementById('qAnswer').classList.add('visible');
    document.getElementById('revealBtn').classList.add('hidden');
    document.getElementById('scoringBtns').classList.remove('hidden');
}

function handleScoring(isCorrect) {
    if (isCorrect) {
        const team = gameState.teams[gameState.currentTurn];
        team.pos += gameState.currentQuestion.pts;
        if (team.pos >= trackNums.length) team.pos = trackNums.length - 1;
    }
    
    gameState.currentTurn = (gameState.currentTurn + 1) % gameState.teams.length;
    
    document.getElementById('difficultySelector').classList.remove('hidden');
    document.getElementById('questionContent').classList.add('hidden');
    updateUI();
    renderPawns();
}

function updateUI() {
    const indicators = document.getElementById('teamIndicators');
    indicators.innerHTML = '';
    gameState.teams.forEach((t, i) => {
        const ind = document.createElement('div');
        ind.style.padding = '5px 15px';
        ind.style.borderRadius = '20px';
        ind.style.fontSize = '12px';
        ind.style.fontWeight = 'bold';
        ind.style.border = `2px solid ${t.color}`;
        ind.style.background = i === gameState.currentTurn ? t.color : 'transparent';
        ind.style.color = i === gameState.currentTurn ? 'white' : t.color;
        ind.textContent = t.name;
        indicators.appendChild(ind);
    });
}

function renderPawns() {
    // Clear previous pawns
    document.querySelectorAll('.pawn-container').forEach(el => el.remove());
    
    gameState.teams.forEach(t => {
        if (t.pos >= 0) {
            const cell = cells.children[t.pos];
            let container = cell.querySelector('.pawn-container');
            if (!container) {
                container = document.createElement('div');
                container.className = 'pawn-container';
                cell.appendChild(container);
            }
            const pawn = document.createElement('div');
            pawn.className = `pawn pawn-t${t.id + 1}`;
            container.appendChild(pawn);
        }
    });
}

// Scroll reveal
document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const delay = e.target.getAttribute('data-delay') || 0;
                e.target.style.transitionDelay = `${delay}s`;
                e.target.classList.add('visible');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.15 });
    reveals.forEach(r => obs.observe(r));

    // Game Event Listeners
    document.querySelectorAll('.btn-start').forEach(btn => {
        btn.addEventListener('click', () => startGame(parseInt(btn.dataset.players)));
    });

    document.getElementById('revealBtn')?.addEventListener('click', revealAnswer);
    document.getElementById('btnCorrect')?.addEventListener('click', () => handleScoring(true));
    document.getElementById('btnWrong')?.addEventListener('click', () => handleScoring(false));
});

// Mobile Menu Logic
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('nav ul li a');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Back to Top Logic
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    backToTopBtn.style.display = 'flex';
  } else {
    backToTopBtn.style.display = 'none';
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});