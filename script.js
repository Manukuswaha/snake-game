let board = document.querySelector(".board")

for(let i = 0; i<400;i++){
    let cell = document.createElement("div")
    board.appendChild(cell)
}

let cells = document.querySelectorAll(".board div")

let scoreText = document.querySelector("#score");
let score = 0;
let snake = [{x:10,
    y:10
}]



function drawSnake(){
    
    cells.forEach((cell)=>{
        cell.style.backgroundColor = "black";
    });

    snake.forEach((part)=>{
        let index = part.y * 20 + part.x;
        if(cells[index]){
            cells[index].style.backgroundColor = "green"
        }
    });
}

drawSnake()

let direction = "Right"

document.addEventListener("keydown",(e)=>{
    if(e.key==="ArrowRight"){
        direction = "Right"
    }
    if(e.key==="ArrowLeft"){
        direction = "Left"
    }
    if(e.key==="ArrowUp"){
        direction = "up"
    }
    if(e.key==="ArrowDown"){
        direction = "Down"
    }
})

function moveSnake(){
    for(let i = snake.length - 1; i > 0; i--){

    snake[i].x = snake[i-1].x;
    snake[i].y = snake[i-1].y;

    }
    if(direction==="Right"){
        snake[0].x++;
    }
    if(direction==="Left"){
        snake[0].x--;
    }
    if(direction==="up"){
        snake[0].y--;
    }
    if(direction==="Down"){
        snake[0].y++;
    }
}

let food = {
    x:15,
    y:15
}

function DrawFood(){
    let index = food.y*20 + food.x
        cells[index].style.backgroundColor = "red";  
}

function checkFood(){

    if(
        snake[0].x === food.x &&
        snake[0].y === food.y
    ){
        score++;
        scoreText.innerText = score;
        snake.push({
            x: snake[snake.length - 1].x,
            y: snake[snake.length - 1].y
        });

        food.x = Math.floor(Math.random() * 20);
        food.y = Math.floor(Math.random() * 20);
    }

}
function checkGameOver(){

    if(
        snake[0].x < 0 ||
        snake[0].x >= 20 ||
        snake[0].y < 0 ||
        snake[0].y >= 20
    ){
        clearInterval(interval)
        alert("game over")
    }

}
function checkSelfCollision(){

    let head = snake[0];

    for(let i = 1; i < snake.length; i++){

        if(
            head.x === snake[i].x &&
            head.y === snake[i].y
        ){
            clearInterval(interval);
            alert("game over")
        }

    }

}
function restartGame(){

    snake = [
        {
            x:10,
            y:10
        }
    ];

    direction = "Right";

    food = {
        x:15,
        y:15
    };

    score = 0;
    scoreText.innerText = score;

    clearInterval(interval);

    interval = setInterval(()=>{

        moveSnake();

        checkGameOver();

        checkSelfCollision();

        checkFood();

        drawSnake();

        DrawFood();

    },300);
}
document
.querySelector("#restart")
.addEventListener("click",restartGame);
var interval = setInterval(()=>{

    moveSnake();

    checkGameOver(); // pehle

    checkSelfCollision();

    checkFood();

    drawSnake();

    DrawFood();

},300)


document.querySelector("#up").addEventListener("click",()=>{
    direction = "up";
});

document.querySelector("#down").addEventListener("click",()=>{
    direction = "Down";
});

document.querySelector("#left").addEventListener("click",()=>{
    direction = "Left";
});

document.querySelector("#right").addEventListener("click",()=>{
    direction = "Right";
});