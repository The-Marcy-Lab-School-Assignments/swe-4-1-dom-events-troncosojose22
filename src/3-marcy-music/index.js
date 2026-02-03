const playlists = [
  {
    title: 'Chill Vibes',
    image: './img/playlist-chill.jpg',
    description: 'A playlist for chill vibes',
  },
  {
    title: 'Focus',
    image: './img/playlist-focus.jpg',
    description: 'A playlist for focus',
  },
  {
    title: 'Late Night',
    image: './img/playlist-late-night.jpg',
    description: 'A playlist for late night',
  },
  {
    title: 'Love Songs',
    image: './img/playlist-love.jpg',
    description: 'A playlist for love songs',
  },
  {
    title: 'Oldies',
    image: './img/playlist-oldies.jpg',
    description: 'A playlist for oldies',
  },
  {
    title: 'Sad',
    image: './img/playlist-sad.jpg',
    description: 'A playlist for sad songs',
  },
];

// Add your code here...

const playlistGrid = document.querySelector('#playlists-grid');
const playingNow = document.querySelector('#now-playing-title');

playlists.forEach((playlist) => {
  const playlistLi = document.createElement('li');
  const playlistImg = document.createElement('img');
  const playlistP = document.createElement('p');

  playlistLi.classList.add('playlist-card');
  playlistLi.dataset.title = playlist.title;
  playlistLi.dataset.highlighted = 'false';
  playlistImg.src = playlist.image;
  playlistImg.alt = playlist.description;
  playlistP.textContent = playlist.title;

  playlistLi.append(playlistImg, playlistP);
  playlistGrid.append(playlistLi);
})

playlistGrid.addEventListener('click', (event) => {
  const clickedLi = event.target.closest('li');
  playingNow.textContent = clickedLi.dataset.title;

  const highlightedLi = document.querySelector('[data-highlighted="true"]');

  if (highlightedLi) {
    highlightedLi.dataset.highlighted = 'false';
    highlightedLi.classList.toggle('selected');
  }
  clickedLi.dataset.highlighted = 'true';
  clickedLi.classList.toggle('selected');
})

