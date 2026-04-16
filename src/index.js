document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('wheel');
    const ctx = canvas.getContext('2d');
    const spinBtn = document.getElementById('spin');
    const nameInput = document.getElementById('username');
    const winListUI = document.getElementById('win-list');
    const clearBtn = document.getElementById('clear-history');

    let winHistory = JSON.parse(localStorage.getItem('wheelHistory')) || [];

    const prizes = [
        { label: "1$", color: "#ff4757" }, { label: "2$", color: "#2f3542" },
        { label: "3$", color: "#ffa502" }, { label: "5$", color: "#747d8c" },
        { label: "10$", color: "#2ed573" }, { label: "15$", color: "#1e90ff" },
        { label: "3Р", color: "#3742fa" }, { label: "1Р", color: "#57606f" }
    ];

    const numSectors = prizes.length;
    const arc = (2 * Math.PI) / numSectors;
    let currentRotation = 0;

    // Рендеринг колеса
    function drawWheel() {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = canvas.width / 2;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        prizes.forEach((prize, i) => {
            const angle = i * arc;
            ctx.beginPath();
            ctx.fillStyle = prize.color;
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, angle, angle + arc);
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.rotate(angle + arc / 2);
            ctx.textAlign = "right";
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 20px Arial";
            ctx.fillText(prize.label, radius - 30, 10);
            ctx.restore();
        });
    }

    // Обновление списка участников и призов
    function updateHistoryUI() {
        if (!winListUI) return;
        winListUI.innerHTML = "";
        winHistory.slice(-10).reverse().forEach(entry => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${entry.user}</strong> — ${entry.prize} <span>(${entry.time})</span>`;
            winListUI.appendChild(li);
        });
    }

    function saveWin(user, prize) {
        const entry = { user, prize, time: new Date().toLocaleTimeString() };
        winHistory.push(entry);
        localStorage.setItem('wheelHistory', JSON.stringify(winHistory));
        updateHistoryUI();
    }

    spinBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        if (!name) {
            alert("Пожалуйста, введите имя участника перед вращением!");
            return;
        }

        if (gsap.isTweening(canvas)) return;

        const extraSpins = Math.floor(Math.random() * 5) + 5;
        const randomAngle = Math.random() * 360;
        const targetRotation = currentRotation + (extraSpins * 360) + randomAngle;

        gsap.to(canvas, {
            rotation: targetRotation,
            duration: 5,
            ease: "power4.out",
            onComplete: () => {
                currentRotation = targetRotation;
                const actualRotation = currentRotation % 360;
                const winningIndex = Math.floor(((360 - actualRotation + 270) % 360) / (360 / numSectors));
                const prize = prizes[winningIndex].label;

                saveWin(name, prize);
                alert(`${name}, вы выиграли: ${prize}!`);
                nameInput.value = ""; // Очистка поля для следующего игрока
            }
        });
    });

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            winHistory = [];
            localStorage.removeItem('wheelHistory');
            updateHistoryUI();
        });
    }

    drawWheel();
    updateHistoryUI();
});