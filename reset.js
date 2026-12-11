document.addEventListener('DOMContentLoaded', function() {
    const resetBtn = document.getElementById('resetBtn');

    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            
            sessionStorage.removeItem('targetNumber');
            sessionStorage.removeItem('remainingLives');
            
            
            window.location.href = 'index.html';
        });
    }
});
