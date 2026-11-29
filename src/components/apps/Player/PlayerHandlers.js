import { playlists } from "../../../stores/playlists.js";

let playlist = null;

let minutes = 0;
let seconds = 0;

const RECENT_TRACKS_SIZE = 9;
const recentTracks = [];

const getPlaylist = async (component) => {
  let data = null;
  data = await import(playlists[component.playlistIndex].url);
  component.name = playlists[component.playlistIndex].name;
  playlist = (data.playlist);
};

const checkInnerLength = (element, length) => {
  const elementLength = element.innerHTML.length;
  
  if (elementLength > length) {
    element.style.whiteSpace = "nowrap";
    element.style.overflow = "hidden";
    element.classList.add("left-to-right");
  }
};

const changeSongArtist = (component, music) => {
  const song = component.shadowRoot
    .querySelector("#song")
  const artist = component.shadowRoot
    .querySelector("#artist")

  song.innerText = music.title;
  artist.innerText = music.artist;
  checkInnerLength(song, 23);
  checkInnerLength(artist, 23);
};

const playPauseMusic = (component, isPlaying, music = null) => {
  const player = component
    .shadowRoot
    .querySelector("#player");

  if (isPlaying && music) {
    player.src = music.src; 
    player.play(); 
  } else if (isPlaying) {
    player.play();
  } else if (!isPlaying) {
    player.pause();
  }
};

const stopPlayback = (component) => {
  const player = component
    .shadowRoot
    .querySelector("#player");
  const circle1 = component.shadowRoot
    .querySelector("#circle1");
  const circle2 = component.shadowRoot
    .querySelector("#circle2");
  const playBtn = component.shadowRoot
    .querySelector(".play-button");
  const pauseBtn = component.shadowRoot
    .querySelector(".pause-button");
  const song = component.shadowRoot
    .querySelector("#song")
  const artist = component.shadowRoot
    .querySelector("#artist")
  const songTime = component.shadowRoot
    .querySelector("#song-time");
  const songDuration = component.shadowRoot
    .querySelector("#song-duration");

  circle1.style.animationPlayState = "paused";
  circle2.style.animationPlayState = "paused";
  playBtn.classList.remove("active");
  pauseBtn.classList.remove("active");
  song.innerText = "PAUSED";
  artist.innerText = "PAUSED";
  songTime.innerText = "00:00";
  songDuration.innerText = "00:00";

  component.isPlaying = false;
  component.isPaused = false;
  player.src = "";
};

const adjustReels = (component, seconds, backwards = false) => {
  const circle1 = component.shadowRoot
    .querySelector("#circle1");
  const circle2 = component.shadowRoot
    .querySelector("#circle2");

  circle1.style.animationDuration = `${seconds}s`;
  circle2.style.animationDuration = `${seconds}s`;

  const reelBackward = () => {
    circle1.style.animationDirection = "reverse";
    circle2.style.animationDirection = "reverse";
  };

  const returnToNormal = () => {
    circle1.style.animationDuration = "3s";
    circle2.style.animationDuration = "3s";
    circle1.style.animationDirection = "normal";
    circle2.style.animationDirection = "normal";
  };

  if (backwards) reelBackward();

  const normalizeReelSpeed = () => setTimeout(returnToNormal, 500);
  const clearNormalizeReelSpeed = () => clearTimeout(normalizeReelSpeed);

  normalizeReelSpeed();
  clearNormalizeReelSpeed();
};

const seekForwardsBackwards = (component, backwards, length = 5) => {
  const player = component.shadowRoot
    .querySelector("#player");

  if (backwards) {
    player.currentTime -= length;
    adjustReels(component, 1, true);
  } else {
    player.currentTime += length;
    adjustReels(component, 1);
  }
};

const changePlayerState = (component, isPlaying, music = null) => {
  const circle1 = component.shadowRoot
    .querySelector("#circle1");
  const circle2 = component.shadowRoot
    .querySelector("#circle2");

  const playBtn = component.shadowRoot
    .querySelector(".play-button");
  const pauseBtn = component.shadowRoot
    .querySelector(".pause-button");

  if (isPlaying && music) {
    changeSongArtist(component, music);

    circle1.style.animationPlayState = "running";
    circle2.style.animationPlayState = "running";
    playBtn.classList.add("active");
    pauseBtn.classList.remove("active");

    playPauseMusic(component, isPlaying, music);
  } else if (isPlaying) {
    circle1.style.animationPlayState = "running";
    circle2.style.animationPlayState = "running";
    playBtn.classList.add("active");
    pauseBtn.classList.remove("active");

    playPauseMusic(component, isPlaying);
  } else if (!isPlaying) {
    circle1.style.animationPlayState = "paused";
    circle2.style.animationPlayState = "paused";
    playBtn.classList.remove("active");
    pauseBtn.classList.add("active");
    playPauseMusic(component, isPlaying);
  }
};

const addToRecentTracks = (index) => {
  recentTracks.push(index);
  if (recentTracks.length > RECENT_TRACKS_SIZE) recentTracks.shift();
};

const getRandomTrack = () => {
  const available = 
    [...playlist]
    .filter((track) => !recentTracks.includes(track));

  const pool = available.length ? available : [...playlist];
  const index = Math.floor(Math.random() * pool.length);
  const music = pool[index];

  return music;
};

const getVolume = (component) => {
  component.isVolumeSet = component.hasAttribute("volume");
  const player = component.shadowRoot.querySelector("#player");

  if (component.isVolumeSet) 
    component.volume = Number(component.getAttribute("volume"));

  player.volume = (component.volume / 100) * 14.28;
};

const formatTime = (time) => {
  if (!isNaN(time)) {
    minutes = Math.floor(time / 60);
    seconds = Math.floor(time % 60);

    if (minutes < 10) minutes = "0" + minutes;
    if (seconds < 10) seconds = "0" + seconds;

    return { minutes, seconds };
  }
};

const handleAdjustVolume = (component, e) => {
  const player = component.shadowRoot.querySelector("#player");
  player.volume = (e.currentTarget.value / 100) * 14.28;
};

const handleTimeUpdate = (component) => {
  const player = component.shadowRoot
    .querySelector("#player");
  const songTime = component.shadowRoot
    .querySelector("#song-time");
  const songDuration = component.shadowRoot
    .querySelector("#song-duration");

  try {
    let time = { 
      minutes, 
      seconds 
    } = formatTime(player.currentTime);

    let duration = { 
      minutes, 
      seconds 
    } = formatTime(player.duration);

    songTime.textContent = `${time.minutes}:${time.seconds}`;
    songDuration.textContent = `${duration.minutes}:${duration.seconds}`;
  } catch { /* 
    For some reason, duration.minutes get's reported as undefined
    when it is, this try/catch block is for silencing that faulty
    error :^)
  */ }
};

const handleTogglePlay = (component, switchedPlaylist = false) => {
  if (component.isPlaying && !switchedPlaylist) return;
  component.isPlaying = true;

  if (!component.isPaused) {
    const music = getRandomTrack();
    addToRecentTracks(music);
    changePlayerState(component, component.isPlaying, music);
  } else {
    changePlayerState(component, component.isPlaying);
  }
  
  component.isPaused = false;
}

const handleTogglePause = (component) => {
  if (!component.isPlaying) return;
  component.isPlaying = false;
  component.isPaused = true;
  changePlayerState(component, component.isPlaying);
};

const handleToggleRewind = (component) => {
  if (!component.isPlaying) return;
  const previousTrack = recentTracks.at(-2);
  const music = playlist[playlist.indexOf(previousTrack)];

  adjustReels(component, 0.5, true);
  changePlayerState(component, component.isPlaying, music);
};

const handleToggleSeekBack = (component) => {
  if (!component.isPlaying) return;
  seekForwardsBackwards(component, true, 10);
};

const handleToggleSeekForward = (component) => {
  if (!component.isPlaying) return;
  seekForwardsBackwards(component, false, 10);
};

const handleToggleSkip = (component) => {
  if (!component.isPlaying) return;
  component.isPlaying = false;
  adjustReels(component, 0.5);
  handleTogglePlay(component);
};

const handleEndOfPlay = (component) => {
  component.isPlaying = false;
  handleTogglePlay(component);
};

const handlePlaylistChange = async (component) => {
  await getPlaylist(component);
  component.isPaused = false;
  handleTogglePlay(component, true);

  component
    .shadowRoot
    .querySelector("#playlist-name")
    .innerText = component.name;
};

const handleNavigateToRadio = (component) => {
  stopPlayback(component);
  window.open("/#/radio", "_blank").focus();
};

export { 
  getVolume,
  getPlaylist,
  handleAdjustVolume,
  handleTimeUpdate,
  handleTogglePlay, 
  handleEndOfPlay, 
  handleTogglePause,
  handleToggleRewind,
  handleToggleSeekBack,
  handleToggleSeekForward,
  handleToggleSkip,
  handlePlaylistChange,
  handleNavigateToRadio,
};
