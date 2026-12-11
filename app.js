const GameState = {
    getTargetNumber: function() {
        return parseInt(sessionStorage.getItem('targetNumber'));
    },
    getRemainingLives: function() {
        return parseInt(sessionStorage.getItem('remainingLives'));
    },
    initializeNewGame: function() {
        const target = Math.round(Math.random() * 100) + 1;
        sessionStorage.setItem('targetNumber', target);
        sessionStorage.setItem('remainingLives', 10);
    },
    decrementLives: function() {
        let lives = this.getRemainingLives() - 1;
        sessionStorage.setItem('remainingLives', lives);
        return lives;
    }
};


if (!sessionStorage.getItem('targetNumber')) {
    GameState.initializeNewGame();
}
