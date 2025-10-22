document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('startButton');
    const loader = document.getElementById('loader');
    const countdownDiv = document.getElementById('countdown');

    if (startButton) {
        startButton.addEventListener('click', () => {
            startButton.classList.add('hidden');
            loader.classList.remove('hidden');
            countdownDiv.classList.remove('hidden');

            let countdown = 5;
            countdownDiv.textContent = countdown;

            const interval = setInterval(() => {
                countdown--;
                countdownDiv.textContent = countdown;
                if (countdown === 0) {
                    clearInterval(interval);
                    window.location.href = '/main';
                }
            }, 1000);
        });
    }
});
