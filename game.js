const canvas = document.getElementById("pong");
const context = canvas.getContext("2d");

const ballRadius = 10;
let x = canvas.width / 2;
let y = canvas.height / 2;
let dx = 2;
let dy = -2;
let paddleHeight = 75;
let paddleWidth = 10;
let playerPaddleY = (canvas.height - paddleHeight) / 2;
let computerPaddleY = (canvas.height - paddleHeight) / 2;
let playerScore = 0;
let computerScore = 0;

// Control player paddle
document.addEventListener("keydown", (event) => {
    switch(event.key) {
        case "ArrowUp":
            if (playerPaddleY > 0) {
                playerPaddleY -= 10;
            }
            break;
        case "ArrowDown":
            if (playerPaddleY < canvas.height - paddleHeight) {
                playerPaddleY += 10;
            }
            break;
    }
});

// Update game elements
function draw() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw paddles and ball
    context.fillStyle = "#0095DD";
    context.fillRect(0, playerPaddleY, paddleWidth, paddleHeight); // Player paddle
    context.fillRect(canvas.width - paddleWidth, computerPaddleY, paddleWidth, paddleHeight); // Computer paddle

    context.beginPath();
    context.arc(x, y, ballRadius, 0, Math.PI * 2);
    context.fill();
    context.closePath();
    
    // Draw scores
    context.font = "16px Arial";
    context.fillText("Player: " + playerScore, 8, 20);
    context.fillText("Computer: " + computerScore, canvas.width - 100, 20);
}

function update() {
    x += dx;
    y += dy;

    // Ball collision with the top or bottom wall
    if (y + dy < ballRadius || y + dy > canvas.height - ballRadius) {
        dy = -dy;
    }

    // Ball collision with paddles
    if (x + dx < paddleWidth && y > playerPaddleY && y < playerPaddleY + paddleHeight) {
        dx = -dx; // Player paddle
    } else if (x + dx > canvas.width - paddleWidth && y > computerPaddleY && y < computerPaddleY + paddleHeight) {
        dx = -dx; // Computer paddle
    }

    // Reset ball if it goes out of bounds
    if (x + dx < 0) {
        computerScore++;
        resetBall();
    } else if (x + dx > canvas.width) {
        playerScore++;
        resetBall();
    }

    // AI for computer paddle
    if (computerPaddleY + paddleHeight / 2 < y) {
        computerPaddleY += 4; // Move down
    } else {
        computerPaddleY -= 4; // Move up
    }

    // Keep the computer paddle within bounds
    if (computerPaddleY < 0) {
        computerPaddleY = 0;
    } else if (computerPaddleY > canvas.height - paddleHeight) {
        computerPaddleY = canvas.height - paddleHeight;
    }
}

function resetBall() {
    x = canvas.width / 2;
    y = canvas.height / 2;
    dx = -dx;
}

// Main game loop
function gameLoop() {
    draw();
    update();
    requestAnimationFrame(gameLoop);
}

gameLoop(); // Start the game