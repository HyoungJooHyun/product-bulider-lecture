function generateOneSet() {
    let numbers = [];
    while (numbers.length < 6) {
        let num = Math.floor(Math.random() * 45) + 1;
        if (!numbers.includes(num)) {
            numbers.push(num);
        }
    }
    return numbers.sort((a, b) => a - b);
}

function generateLottoSets() {
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "";

    for (let i = 0; i < 5; i++) {
        const set = generateOneSet();
        const setDiv = document.createElement("div");
        setDiv.className = "set";

        set.forEach(num => {
            const span = document.createElement("span");
            span.className = "ball";
            span.innerText = num;
            setDiv.appendChild(span);
        });

        resultDiv.appendChild(setDiv);
    }
}

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            body.removeAttribute('data-theme');
            themeToggle.innerText = '다크 모드';
            localStorage.setItem('theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            themeToggle.innerText = '라이트 모드';
            localStorage.setItem('theme', 'dark');
        }
    });

    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.setAttribute('data-theme', 'dark');
        themeToggle.innerText = '라이트 모드';
    }
}
