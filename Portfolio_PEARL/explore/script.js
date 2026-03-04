const hour = document.querySelector('.hour');
const minute = document.querySelector('.minute');
const second = document.querySelector('.second');
const dateEl = document.getElementById('date');
const modeToggle = document.getElementById('modeToggle');

function setClock() {
    const now = new Date();

    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const hourDeg = (hours * 30) + (minutes * 0.5);
    const minuteDeg = minutes * 6;
    const secondDeg = seconds * 6;

    hour.style.transform = `translate(-50%, -100%) rotate(${hourDeg}deg)`;
    minute.style.transform = `translate(-50%, -100%) rotate(${minuteDeg}deg)`;
    second.style.transform = `translate(-50%, -100%) rotate(${secondDeg}deg)`;

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    dateEl.innerHTML = now.toLocaleDateString('en-US', options);
}

setInterval(setClock, 1000);
setClock();

/* DARK MODE */
modeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        modeToggle.innerText = "Light Mode";
    } else {
        modeToggle.innerText = "Dark Mode";
    }
});