const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');
const spinBtn = document.getElementById('spin');

const prizes = [
    { label: "iPhone", color: "#ff4757" },
    { label: "Macbook", color: "#2f3542" },
    { label: "100$", color: "#ffa502" },
    { label: "House", color: "#747d8c" },
    { label: "Car", color: "#2ed573" },
    { label: "Coffee", color: "#1e90ff" },
    { label: "Key", color: "#3742fa" },
    { label: "Smile", color: "#57606f" },
];

const numSectors = prizes.length;
const arc = (2 * Math.PI) / numSectors;
let currentRotation = 0;

function drawWheel() {
    const radius = canvas.width / 2;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    prizes.forEach((prize, i) => {
        const angle = i * arc;

        // Сектор
        ctx.beginPath();
        ctx.fillStyle = prize.color;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, angle, angle + arc);
        ctx.lineTo(centerX, centerY);
        ctx.fill();
        ctx.stroke();

        // Текст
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

spinBtn.addEventListener('click', () => {
    if (gsap.isTweening(canvas)) return;

    const extraSpins = Math.floor(Math.random() * 5) + 5; // количество вращений от 5 до 10
    const randomAngle = Math.random() * 360;
    const targetRotation = currentRotation + (extraSpins * 360) + randomAngle;

    gsap.to(canvas, {
        rotation: targetRotation,
        duration: 5,
        ease: "power4.out",
        onComplete: () => {
            currentRotation = targetRotation;
            
            // Расчет победителя: 
            const actualRotation = currentRotation % 360;
            const winningIndex = Math.floor(
                ((360 - actualRotation + 270) % 360) / (360 / numSectors)
            );

            const prize = prizes[winningIndex];
            alert(`Результат: ${prize.label}`);
        }
    });
});

// Запуск
drawWheel();