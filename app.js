const songs=[
    {title: "Ajab Si", artist:"KK" , src:"ajab_si.mp3", img:"album.jpg"},
    {title:"Paro", artist:"Aditya Rikhari" , src:"paro.mp3", img:"album.jpg"},
    {title:"Jeena Jeena", artist:"Atif Aslam" , src:"jeena_jeena.mp3", img:"album.jpg"},
    {title:"Tum Hi Ho Bandhu", artist:"Kavita Seth" , src:"tum_hi_ho_bandhu.mp3", img:"album.jpg"},
    {title:"Kabhi Kabhi Aditi", artist:"Rashid Ali" , src:"kabhi_kabhi_aditi.mp3", img:"album.jpg"},
];
let currentSong = 0;
const audio=
document.getElementById("audio");
const title=
document.getElementById("title");
const artist=
document.getElementById("artist");
const cover =
document.getElementById("cover");
const playBtn=
document.getElementById("play");
const playIcon=
playBtn.querySelector("i");
const prevBtn=
document.getElementById("prev");
const nextBtn=
document.getElementById("next");
const progress=
document.getElementById("progress");
const currentTimeEl=
document.getElementById("current-time");
const durationEl=
document.getElementById("duration");
const volume=
document.getElementById("volume");
const playlistEl=
document.getElementById("playlist");

function loadSong(index){
    const song= songs[index];
    title.textContent=song.title;
    artist.textContent=song.artist;
    audio.src=song.src;
    cover.src=song.img; 
    highlightPlaylist();
}
loadSong(currentSong);

//play/pause
playBtn.addEventListener("click",()=>{
    if(audio.paused){
        audio.play();
        playIcon.classList.remove("fa-play");
        playIcon.classList.add("fa-pause");
    }else{
        audio.pause();
        playIcon.classList.remove("fa-pause");
        playIcon.classList.add("fa-play");
    }
});

//Next /previous
nextBtn.addEventListener("click",()=>{
    currentSong=(currentSong + 1)%songs.length;
    loadSong(currentSong);
    audio.play();
    playIcon.classList.remove("fa-play");
    playIcon.classList.add("fa-pause");
});
prevBtn.addEventListener("click",()=>{
    currentSong = (currentSong - 1 + songs.length) % songs.length; // wrap correctly when at 0
    loadSong(currentSong);
    audio.play();
    playIcon.classList.remove("fa-play");
    playIcon.classList.add("fa-pause");
});


// --- helper function ---
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60) || 0;
  const secs = Math.floor(seconds % 60) || 0;
  return `${mins}:${secs < 10 ? "0" + secs : secs}`;
}

// --- duration display (runs when info is ready) ---
audio.addEventListener("loadedmetadata", () => {
  if (audio.duration && !isNaN(audio.duration)) {
    durationEl.textContent = formatTime(audio.duration);
  } else {
    durationEl.textContent = "--:--"; // fallback
  }
});

// --- time + progress updates ---
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
  }
});
//seek song
progress.addEventListener("input" ,()=>{
    audio.currentTime = (progress.value / 100) * audio.duration;
});

//volume control
volume.addEventListener("input" , () =>{
    audio.volume =volume.value;
});

//playlist
function loadPlaylist(){
    songs.forEach((song, index)=>{
        const li =document.createElement("li");
        li.classList.add("playlist-item");
        li.innerHTML=`
        <img src="${song.img}" alt="cover" class="playlist-cover"></img>&nbsp;&nbsp;
        <span class="playlist-title">    ${song.title} - ${song.artist}</span>`;
        li.addEventListener("click",()=>{
            currentSong = index;
            loadSong(currentSong);
            audio.play();
            playIcon.classList.remove("fa-play");
            playIcon.classList.add("fa-pause");
        });
        playlistEl.appendChild(li);
    });
}
function highlightPlaylist(){
    const lis =
    playlistEl.querySelectorAll("li");
    lis.forEach((li, i)=>{
        li.classList.remove("active");
        if(i===currentSong)
            li.classList.remove("active");
        if(i=== currentSong)
            li.classList.add("active");
    });
}
loadPlaylist();

//Autoplay next
audio.addEventListener("ended", () =>{
    currentSong=(currentSong + 1)%songs.length;
    loadSong(currentSong);
    audio.play();
    playIcon.classList.remove("fa-play");
    playIcon.classList.add("fa-pause");
});