document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('score');
    const finalScoreEl = document.getElementById('finalScore');
    
    // Screens
    const startScreen = document.getElementById('startScreen');
    const gameOverScreen = document.getElementById('gameOverScreen');
    const creditsScreen = document.getElementById('creditsScreen');
    
    // Buttons
    const startBtn = document.getElementById('startBtn');
    const restartBtn = document.getElementById('restartBtn');
    const creditsBtn = document.getElementById('creditsBtn');
    const backBtn = document.getElementById('backBtn');

    // D-Pad Buttons
    document.getElementById('btnUp').onclick = () => handleInput('ArrowUp');
    document.getElementById('btnDown').onclick = () => handleInput('ArrowDown');
    document.getElementById('btnLeft').onclick = () => handleInput('ArrowLeft');
    document.getElementById('btnRight').onclick = () => handleInput('ArrowRight');

    // Config
    const GRID = 20;
    const COLS = canvas.width / GRID;
    const ROWS = canvas.height / GRID;

    // State
    let snake = [];
    let food = {};
    let dx = 0;
    let dy = 0;
    let score = 0;
    let gameInterval;
    let isGameRunning = false;

    // --- Core Functions ---

    function startGame() {
        // ซ่อนทุกหน้าจอ
        startScreen.classList.add('hidden');
        gameOverScreen.classList.add('hidden');
        creditsScreen.classList.add('hidden');

        // รีเซ็ตค่าเกม
        snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
        createFood();
        score = 0;
        scoreEl.innerText = score;
        dx = 1; dy = 0; 
        isGameRunning = true;

        if (gameInterval) clearInterval(gameInterval);
        gameInterval = setInterval(gameLoop, 100);
    }

    function showCredits() {
        startScreen.classList.add('hidden');
        creditsScreen.classList.remove('hidden');
    }

    function backToMenu() {
        creditsScreen.classList.add('hidden');
        startScreen.classList.remove('hidden');
    }

    function gameLoop() {
        if (!isGameRunning) return;
        update();
        draw();
    }

    function update() {
        const head = { x: snake[0].x + dx, y: snake[0].y + dy };

        // ชนขอบ
        if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS) {
            endGame(); return;
        }

        // ชนตัวเอง
        for (let part of snake) {
            if (head.x === part.x && head.y === part.y) {
                endGame(); return;
            }
        }

        snake.unshift(head);

        // กินอาหาร
        if (head.x === food.x && head.y === food.y) {
            score += 1; // นับทีละ 1 แต้ม
            scoreEl.innerText = score;
            createFood();
        } else {
            snake.pop();
        }
    }

    function draw() {
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // อาหาร
        ctx.fillStyle = '#ff0055';
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#ff0055';
        ctx.fillRect(food.x * GRID, food.y * GRID, GRID - 2, GRID - 2);
        ctx.shadowBlur = 0;

        // งู
        snake.forEach((part, index) => {
            ctx.fillStyle = index === 0 ? '#ffffff' : '#00ff88';
            if (index === 0) {
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#ffffff';
            }
            ctx.fillRect(part.x * GRID, part.y * GRID, GRID - 2, GRID - 2);
            ctx.shadowBlur = 0;
        });
    }

    function createFood() {
        food = {
            x: Math.floor(Math.random() * COLS),
            y: Math.floor(Math.random() * ROWS)
        };
        for (let part of snake) {
            if (part.x === food.x && part.y === food.y) createFood();
        }
    }

    function endGame() {
        isGameRunning = false;
        clearInterval(gameInterval);
        finalScoreEl.innerText = score;
        gameOverScreen.classList.remove('hidden');
    }

    function drawPreview() {
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#00ff88';
        ctx.fillRect(10 * GRID, 10 * GRID, GRID - 2, GRID - 2);
        ctx.fillRect(9 * GRID, 10 * GRID, GRID - 2, GRID - 2);
        ctx.fillRect(8 * GRID, 10 * GRID, GRID - 2, GRID - 2);
    }

    // --- Inputs ---
    document.addEventListener('keydown', (e) => {
        handleInput(e.code);
    });

    function handleInput(code) {
        if (!isGameRunning) return;

        if ((code === 'ArrowUp' || code === 'KeyW') && dy !== 1) {
            dx = 0; dy = -1;
        } 
        else if ((code === 'ArrowDown' || code === 'KeyS') && dy !== -1) {
            dx = 0; dy = 1;
        } 
        else if ((code === 'ArrowLeft' || code === 'KeyA') && dx !== 1) {
            dx = -1; dy = 0;
        } 
        else if ((code === 'ArrowRight' || code === 'KeyD') && dx !== -1) {
            dx = 1; dy = 0;
        }
    }

    // --- Event Listeners ---
    startBtn.addEventListener('click', startGame);
    restartBtn.addEventListener('click', startGame);
    creditsBtn.addEventListener('click', showCredits);
    backBtn.addEventListener('click', backToMenu);

    drawPreview();
});