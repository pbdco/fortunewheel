let items = ['Opción 1', 'Opción 2', 'Opción 3', 'Opción 4'];
let currentRotation = 0;
let isSpinning = false;

const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');
const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'];

function drawWheel() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 180;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (items.length === 0) {
        ctx.fillStyle = '#ddd';
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = '#666';
        ctx.font = '20px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Agrega elementos', centerX, centerY);
        return;
    }
    
    const anglePerItem = (2 * Math.PI) / items.length;
    
    items.forEach((item, index) => {
        const startAngle = index * anglePerItem - Math.PI / 2;
        const endAngle = startAngle + anglePerItem;
        
        ctx.fillStyle = colors[index % colors.length];
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fill();
        
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + anglePerItem / 2);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(item, radius * 0.7, 5);
        ctx.restore();
    });
}

function addItem() {
    const input = document.getElementById('itemInput');
    const value = input.value.trim();
    
    if (value && !items.includes(value)) {
        items.push(value);
        input.value = '';
        drawWheel();
    }
}

function clearItems() {
    items = [];
    drawWheel();
    document.getElementById('result').textContent = '';
}

function spin() {
    if (isSpinning || items.length === 0) return;
    
    isSpinning = true;
    document.getElementById('spinBtn').disabled = true;
    document.getElementById('result').textContent = '';
    
    const spins = Math.random() * 10 + 15;
    const finalRotation = currentRotation + (spins * 360);
    
    canvas.style.transform = `rotate(${finalRotation}deg)`;
    currentRotation = finalRotation % 360;
    
    setTimeout(() => {
        const anglePerItem = 360 / items.length;
        const normalizedRotation = (360 - (currentRotation % 360)) % 360;
        const winningIndex = Math.floor(normalizedRotation / anglePerItem);
        
        document.getElementById('result').textContent = `🎉 ${items[winningIndex]} 🎉`;
        isSpinning = false;
        document.getElementById('spinBtn').disabled = false;
    }, 3000);
}

document.getElementById('itemInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addItem();
    }
});

drawWheel();