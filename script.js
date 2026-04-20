const audio = document.getElementById("audio");

// Play
function playAudio() {
    audio.play();
}

// Pause
function pauseAudio() {
    audio.pause();
}

// Volume Control
const volumeSlider = document.getElementById("volume");

volumeSlider.addEventListener("input", function () {
    audio.volume = volumeSlider.value;
});

// Mute / Unmute
function muteAudio() {
    audio.muted = !audio.muted;
}

// Skip Forward
function skipForward() {
    audio.currentTime += 10;
}

// Skip Backward
function skipBackward() {
    audio.currentTime -= 10;
}

// Loop Toggle
function toggleLoop() {
    audio.loop = !audio.loop;
    alert(audio.loop ? "Loop ON" : "Loop OFF");
}

// Update Current Time + Progress Bar
audio.addEventListener("timeupdate", function () {
    document.getElementById("currentTime").textContent =
        Math.floor(audio.currentTime);

    document.getElementById("progress").value = audio.currentTime;
});

// Set Duration + Progress Max
audio.addEventListener("loadedmetadata", function () {
    document.getElementById("duration").textContent =
        Math.floor(audio.duration);

    document.getElementById("progress").max = audio.duration;
});

// Seek using progress bar
const progressBar = document.getElementById("progress");

progressBar.addEventListener("input", function () {
    audio.currentTime = progressBar.value;
});

// Keyboard Control (SPACE = Play/Pause)
document.addEventListener("keydown", function (e) {
    if (e.code === "Space") {
        e.preventDefault();

        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
    }
});