let score = 0;
let record = Number(localStorage.getItem("record")) || 0;
let currentTask = null;
let tasks = [];

const taskText = document.getElementById("task");
const scoreText = document.getElementById("score");
const recordText = document.getElementById("record");

recordText.textContent = record;

// DummyJSON'dan 10 ta topshiriq olish
async function getTasks() {
    try {
        taskText.textContent = "Topshiriqlar yuklanmoqda...";

        const response = await fetch("https://dummyjson.com/todos/random/10");
        const data = await response.json();

        tasks = data;

        taskText.textContent = "Topshiriq olish tugmasini bosing!";
    } catch (error) {
        taskText.textContent = "Xatolik! Internetni tekshiring.";
    }
}

// Tasodifiy topshiriq chiqarish
document.getElementById("newTask").addEventListener("click", function () {
    if (tasks.length === 0) {
        taskText.textContent = "Topshiriqlar hali yuklanmadi!";
        return;
    }

    const randomIndex = Math.floor(Math.random() * tasks.length);
    currentTask = tasks[randomIndex];

    taskText.textContent = currentTask.todo;
});

// Bajardim tugmasi
document.getElementById("done").addEventListener("click", function () {
    if (currentTask !== null) {
        score++;
        scoreText.textContent = score;

        if (score > record) {
            record = score;
            localStorage.setItem("record", record);
            recordText.textContent = record;
        }

        currentTask = null;
        taskText.textContent = "Barakalla! 🎉 Yangi topshiriq ol!";
    }
});

// Sayt ochilganda topshiriqlarni yuklash
getTasks();