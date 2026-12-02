/* use of AI to play music on music player */
function togglePlay() {
    const song = document.getElementById("audio");
    
    if (song.paused) {
        song.play();
    }
    else {
        song.pause();
    }
}