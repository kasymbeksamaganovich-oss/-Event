    // 1. click, dblclick жана dispatchEvent
    const clickBtn = document.getElementById('clickBtn');
    const autoClickBtn = document.getElementById('autoClickBtn');
    const mouseStatus = document.getElementById('mouseStatus');

    clickBtn.addEventListener('click', () => {
        mouseStatus.textContent = "Абал: Баскыч БИР жолу басылды (click)!";
        mouseStatus.style.borderColor = "#1a73e8";
    });

    clickBtn.addEventListener('dblclick', () => {
        mouseStatus.textContent = "Абал: Баскыч ЭКИ жолу басылды (dblclick)!";
        mouseStatus.style.borderColor = "#e37400";
    });

    // dispatchEvent аркылуу биринчи баскычты программалык жол менен басуу
    autoClickBtn.addEventListener('click', () => {
        const fakeClick = new Event('click');
        clickBtn.dispatchEvent(fakeClick);
        mouseStatus.textContent += " (dispatchEvent аркылуу иштеди)";
    });

    // 2. input, change жана keydown
    const textInput = document.getElementById('textInput');
    const inputText = document.getElementById('inputText');
    const changeText = document.getElementById('changeText');
    const keyText = document.getElementById('keyText');

    textInput.addEventListener('input', (e) => {
        inputText.textContent = e.target.value;
    });

    textInput.addEventListener('change', (e) => {
        changeText.textContent = e.target.value + " (сакталды)";
    });

    textInput.addEventListener('keydown', (e) => {
        keyText.textContent = e.key;
    });

    // 3. setInterval жана clearInterval
    let seconds = 0;
    let intervalId = null;
    const timerDisplay = document.getElementById('timerDisplay');
    const startTimer = document.getElementById('startTimer');
    const stopTimer = document.getElementById('stopTimer');

    startTimer.addEventListener('click', () => {
        if (intervalId !== null) return; // Экинчи жолу иштеп кетпеши үчүн
        intervalId = setInterval(() => {
            seconds++;
            timerDisplay.textContent = seconds + " сек.";
        }, 1000);
    });

    stopTimer.addEventListener('click', () => {
        clearInterval(intervalId);
        intervalId = null;
    });

    // 4. setTimeout
    const timeoutBtn = document.getElementById('timeoutBtn');
    const timeoutStatus = document.getElementById('timeoutStatus');

    timeoutBtn.addEventListener('click', () => {
        timeoutStatus.textContent = "Күтө туруңуз (3 секунд)...";
        setTimeout(() => {
            timeoutStatus.textContent = "Убакыт бүттү! Бул билдирүү setTimeout аркылуу чыкты.";
            timeoutStatus.style.borderColor = "#188038";
        }, 3000);
    });