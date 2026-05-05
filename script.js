document.addEventListener('DOMContentLoaded', () => {
    const wheel = document.getElementById('main-wheel');
    const cabins = document.querySelectorAll('.cabin');
    const speedInput = document.getElementById('speed');
    const playBtn = document.getElementById('toggle-play');
    const directionBtn = document.getElementById('toggle-direction');
    const themeBtn = document.getElementById('toggle-theme');
    const soundBtn = document.getElementById('toggle-sound');
    const minimizeBtn = document.getElementById('minimize-controls');
    const controlsPanel = document.querySelector('.controls-panel');
    const ambientSound = document.getElementById('ambient-sound');
    const weatherButtons = document.querySelectorAll('.weather-selector button');
    
    let isPlaying = true;
    let isForward = true;
    let isNight = true;
    let isMuted = true;
    let currentWeather = 'clear';

    // --- Core Animation Controls ---

    // Speed Control
    speedInput.addEventListener('input', (e) => {
        const speed = e.target.value;
        const duration = `${32 - speed}s`;
        document.documentElement.style.setProperty('--rotation-duration', duration);
    });

    // Play/Pause
    playBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        const state = isPlaying ? 'running' : 'paused';
        wheel.style.animationPlayState = state;
        cabins.forEach(c => c.style.animationPlayState = state);
        playBtn.textContent = isPlaying ? 'Pause' : 'Resume';
        playBtn.classList.toggle('primary', isPlaying);
    });

    // Reverse Direction
    directionBtn.addEventListener('click', () => {
        isForward = !isForward;
        document.documentElement.style.setProperty('--rotation-direction', isForward ? 'normal' : 'reverse');
        directionBtn.textContent = isForward ? 'Reverse' : 'Forward';
    });

    // --- Environment & Theme ---

    // Theme Toggle
    themeBtn.addEventListener('click', () => {
        isNight = !isNight;
        document.body.classList.toggle('night-mode', isNight);
        themeBtn.textContent = isNight ? 'Day Mode' : 'Night Mode';
        
        // Dynamic transitions for buildings
        const buildings = document.querySelectorAll('.building');
        buildings.forEach(b => {
            b.style.height = `${100 + Math.random() * 200}px`;
        });

        if (isNight) {
            createStars();
            createFireflies();
        } else {
            removeStars();
            createClouds();
        }
    });

    // Weather Control
    weatherButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            weatherButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            setWeather(btn.dataset.weather);
        });
    });

    function setWeather(type) {
        const existingWeather = document.querySelector('.weather-overlay');
        if (existingWeather) existingWeather.remove();
        
        currentWeather = type;
        if (type === 'clear') return;

        const overlay = document.createElement('div');
        overlay.className = `weather-overlay ${type}`;
        document.querySelector('.scene').appendChild(overlay);

        const count = type === 'rain' ? 100 : 50;
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = type === 'rain' ? 'drop' : 'flake';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDuration = `${0.5 + Math.random() * 1.5}s`;
            particle.style.animationDelay = `${Math.random() * 2}s`;
            if (type === 'snow') {
                const size = 5 + Math.random() * 5;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.opacity = Math.random();
            }
            overlay.appendChild(particle);
        }
    }

    // --- Audio Control ---
    soundBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        if (isMuted) {
            ambientSound.pause();
            soundBtn.textContent = 'Sound On';
        } else {
            ambientSound.play().catch(() => {
                console.log("Audio requires user interaction first");
                isMuted = true;
            });
            soundBtn.textContent = 'Mute';
        }
    });

    // --- UI Controls ---
    minimizeBtn.addEventListener('click', () => {
        controlsPanel.classList.toggle('minimized');
        minimizeBtn.innerHTML = controlsPanel.classList.contains('minimized') ? '+' : '×';
    });

    // --- Scene Generation ---

    function generateSkyline() {
        const skyline = document.querySelector('.skyline');
        skyline.innerHTML = '';
        const buildingCount = Math.floor(window.innerWidth / 80);
        for (let i = 0; i < buildingCount; i++) {
            const b = document.createElement('div');
            b.className = 'building';
            b.style.height = `${80 + Math.random() * 200}px`;
            b.style.width = `${40 + Math.random() * 40}px`;
            skyline.appendChild(b);
        }
    }

    function createStars() {
        const starsContainer = document.querySelector('.stars');
        starsContainer.innerHTML = '';
        for (let i = 0; i < 200; i++) {
            const star = document.createElement('div');
            star.className = 'particle star';
            const size = Math.random() * 2;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 70}%`;
            star.style.background = 'white';
            star.style.boxShadow = '0 0 5px white';
            star.style.opacity = Math.random();
            star.style.animation = `twinkle ${2 + Math.random() * 3}s infinite alternate`;
            starsContainer.appendChild(star);
        }
    }

    function removeStars() {
        document.querySelector('.stars').innerHTML = '';
    }

    function createClouds() {
        const cloudsContainer = document.querySelector('.clouds');
        cloudsContainer.innerHTML = '';
        for (let i = 0; i < 8; i++) {
            const cloud = document.createElement('div');
            cloud.className = 'cloud';
            cloud.style.top = `${10 + Math.random() * 40}%`;
            cloud.style.left = `${-20 + Math.random() * 120}%`;
            cloud.style.transform = `scale(${0.8 + Math.random()})`;
            cloud.style.animation = `float ${30 + Math.random() * 30}s linear infinite`;
            cloudsContainer.appendChild(cloud);
        }
    }

    function createFireflies() {
        const container = document.querySelector('.stars');
        for (let i = 0; i < 20; i++) {
            const fly = document.createElement('div');
            fly.className = 'particle firefly';
            fly.style.width = '4px';
            fly.style.height = '4px';
            fly.style.background = '#e1ff00';
            fly.style.boxShadow = '0 0 10px #e1ff00';
            fly.style.left = `${Math.random() * 100}%`;
            fly.style.top = `${70 + Math.random() * 30}%`;
            fly.style.animation = `float ${5 + Math.random() * 10}s linear infinite alternate`;
            container.appendChild(fly);
        }
    }

    // Cabin Interactivity
    cabins.forEach((cabin) => {
        cabin.addEventListener('click', (e) => {
            e.stopPropagation();
            const colors = ['#ff4757', '#ffa502', '#2ed573', '#1e90ff', '#e84393'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            cabin.style.backgroundColor = randomColor;
            
            // Sparkle effect on click
            createSparkles(e.clientX, e.clientY);
        });
    });

    function createSparkles(x, y) {
        for (let i = 0; i < 8; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'particle';
            sparkle.style.width = '6px';
            sparkle.style.height = '6px';
            sparkle.style.background = '#fff';
            sparkle.style.left = `${x}px`;
            sparkle.style.top = `${y}px`;
            sparkle.style.zIndex = '1000';
            document.body.appendChild(sparkle);

            const angle = (Math.PI * 2 * i) / 8;
            const velocity = 50 + Math.random() * 50;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;

            sparkle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
            ], {
                duration: 600,
                easing: 'ease-out'
            }).onfinish = () => sparkle.remove();
        }
    }

    // Initialize
    generateSkyline();
    createStars();
    createFireflies();

    window.addEventListener('resize', generateSkyline);
});

