let score = 0
let name = "Player1"
let isPlaying = true
let lives = 3
let level = 1
let speed = 500

basic.forever(function () {
    if (isPlaying) {
        score = score + 1
        basic.showNumber(score)

        // Level up every 5 points and speed up (never below 50ms)
        if (score % 5 == 0) {
            level = level + 1
            basic.showString("Level " + level)
            if (speed > 50) {
                speed = speed - 50
            }
        }

        // Lose one life every 20 points (20, 40, 60, ...)
        if (score % 20 == 0) {
            lives = lives - 1
            basic.showString("Lost Life! Lives: " + lives)
        }

        if (lives <= 0) {
            isPlaying = false
            basic.showString("Game Over " + name)
        }

        basic.pause(speed)
    }
})
