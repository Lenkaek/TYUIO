const btn = document.getElementById('playBtn');
const vinyl = document.querySelector('.vinyl-container');

let playing = false;

const audio = new Audio('00.mp3'); 
audio.loop = true;

btn.addEventListener('click', () => {
    playing = !playing;
    vinyl.classList.toggle('playing');

    if (playing) {
        audio.play().catch(e => console.log('Ошибка воспроизведения:', e));
    } else {
        audio.pause();
    }
});

const observerOptions = {
    threshold: 0.15 
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const style = window.getComputedStyle(entry.target);
            const currentRotation = style.transform; 
            
            // Добавляем класс видимости
            entry.target.classList.add('visible');
            
            entry.target.style.setProperty('--rotation', '0deg'); 
            
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

document.querySelectorAll('.item').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
    
    observer.observe(el);
});