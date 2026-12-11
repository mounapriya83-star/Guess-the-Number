document.addEventListener('DOMContentLoaded', function() {
    const guessInput = document.getElementById('guessInput');
    const submitBtn = document.getElementById('submitBtn');
    const feedback = document.getElementById('feedback');
    const livesCount = document.getElementById('livesCount');

    // Sync baseline UI with session memory
    livesCount.textContent = GameState.getRemainingLives();

    function processGuess() {
        const userValue = guessInput.value.trim();
        
        if (userValue === '') {
            feedback.textContent = 'Please type a valid value.';
            feedback.style.color = '#cc0000';
            return;
        }

        const currentGuess = parseInt(userValue);
        const secretNum = GameState.getTargetNumber();

        if (currentGuess < 1 || currentGuess > 100) {
            feedback.textContent = 'Keep your options between 1 and 100.';
            feedback.style.color = '#cc0000';
            return;
        }

        if (currentGuess === secretNum) {
            window.location.href = 'win.html';
            return;
        }

        // Logic check if deduction is required
        const operationalLives = GameState.decrementLives();
        livesCount.textContent = operationalLives;

        if (operationalLives <= 0) {
            window.location.href = 'lose.html';
            return;
        }

        if (currentGuess > secretNum) {
            feedback.textContent = 'Too high! Try a lower number.';
            feedback.style.color = '#d97706';
        } else {
            feedback.textContent = 'Too low! Try a higher number.';
            feedback.style.color = '#d97706';
        }

        guessInput.value = '';
        guessInput.focus();
    }

    submitBtn.addEventListener('click', processGuess);
    
    guessInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            processGuess();
        }
    });
});
