window.onresize = function () {
    location.reload();
}
let isPlaying = false;
let index = 0;
let track = document.createElement('audio');
let artist = document.querySelectorAll(".Artists img");
let j = 0;
let k = undefined;
let pritam = document.querySelector(".Pritam");
let sj = document.querySelector(".S-J");
let rahman = document.querySelector(".Rahman");
let arijit = document.querySelector(".Arijit");
let aslam = document.querySelector(".Aslam");
let back = document.querySelector(".back");
let next = document.querySelector(".next");
for (let i = 0; i < artist.length; i++) {
    artist[i].style.height = artist[i].offsetWidth + "px";
}
async function getSongs(playlist) {
    let a = await fetch(`http://127.0.0.1:5500/${playlist}/`);
    let response = await a.text();
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    return as;
}
async function setSongs(playlist) {
    let as = await getSongs(playlist);
    let songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
           
            songs.push(element.href);
        }
    }
    return songs;
}
pritam.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let pl = document.querySelector(".prt");
    let s = await setSongs(pl.innerText);
    index = 0;
    k = s;
    j = s.length;
    
    addSongs(pl.innerText, pl.innerText);
    loadTrack(index, s);
})
sj.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let pl = document.querySelector(".sj");
    let s = await setSongs(pl.innerText);
    index = 0;
    k = s;
    j = s.length;
    addSongs(pl.innerText, pl.innerText);
    loadTrack(index, s);
})
rahman.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let pl = document.querySelector(".arr");
    let name = pl.innerText;
    name = name.replace("A. R ", "");
    let s = await setSongs(name);
    index = 0;
    k = s;
    j = s.length;
    addSongs(pl.innerText, name);
    loadTrack(index, s);
})
arijit.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let pl = document.querySelector(".as");
    let name = pl.innerText;
    name = name.replace(" ", "");
    let s = await setSongs(name);
    index = 0;
    k = s;
    j = s.length;
    addSongs(pl.innerText, name);
    loadTrack(index, s);
})
aslam.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let pl = document.querySelector(".aa");
    let name = pl.innerText;
    name = name.replace(" ", "-");
    let s = await setSongs(name);
    index = 0;
    k = s;
    j = s.length;
    addSongs(pl.innerText, name);
    loadTrack(index, s);
})
function main(audio) {


    audio.play();

    audio.addEventListener("loadeddata", () => {
        let duration = audio.duration;
        console.log(duration, audio.currentSrc, audio.currentTime, audio.src);
        // The duration variable now holds the duration (in seconds) of the audio clip
    });

}
function pause(audio) {
    audio.pause();
}
let play = document.querySelector(".pause");

function loadTrack(index, x) {
    let songs = [];
    songs = x;
    track.src = '';

    track.src = songs[index];
    
    playTrack();
    track.removeEventListener("ended", nextTrack);
    track.addEventListener("ended", nextTrack);
}
function nextTrack() {
    if (index < j - 1)
        index += 1;
    else index = 0;
    loadTrack(index, k);
}
function prevTrack() {
    if (index == 0)
        index = j - 1;
    else
        index -= 1;
    loadTrack(index, k);
}
function playTrack() {
    track.play();
    isPlaying = true;
    play.innerHTML = '<i class="fa-solid fa-pause"></i>';
}
function pauseTrack() {
    track.pause();
    isPlaying = false;
    play.innerHTML = '<i class="fa-solid fa-play"></i>';
}
function playpauseTrack() {
    if (!isPlaying) playTrack();
    else pauseTrack();
}
play.addEventListener("click", (evt) => {
    evt.preventDefault();
    playpauseTrack();
}
)
let pauseplay = document.querySelector("#login");
back.addEventListener("click", prevTrack);
next.addEventListener("click", nextTrack);
async function addSongs(playlistName, songList) {

    let as = await getSongs(songList);
    let artists = document.querySelector(".artist");
    artists.innerHTML = `<h3>Now Playing</h3>
    ${playlistName}`;
    let ul = document.querySelector(".songList ul");
    ul.innerHTML = "";
    let list = document.querySelector(".songList ul").getElementsByTagName("li");

    let j = -1;
    for (let a of as) {
        if (a.href.endsWith(".mp3")) {
            document.querySelector(".songList ul").append(document.createElement("li"));

            j++;
            list[j].innerText = a.title.replace(".mp3", "");
        }
    }
}
