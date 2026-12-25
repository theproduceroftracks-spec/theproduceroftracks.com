// Keep native audio in the music session. Never restart after a user pause or interruption.
(() => {
  const audio = document.querySelector('audio');
  if (!audio) return;
  function musicSession() {
    try {
      if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
        navigator.audioSession.type = 'playback';
      }
    } catch { /* Native audio remains available on other browsers. */ }
  }
  audio.addEventListener('play', musicSession);
  if (!audio.paused) musicSession();
  if (audio.id !== 'come-back-to-the-root' || !navigator.mediaSession) return;
  const session = navigator.mediaSession;
  audio.addEventListener('playing', () => {
    if (typeof MediaMetadata === 'function') {
      session.metadata = new MediaMetadata({
        title: 'Come Back to the Root', artist: 'The Producer of Tracks',
        artwork: [{src: '/come-back-to-the-root/cover.jpg', type: 'image/jpeg'}]
      });
    }
  });
})();
