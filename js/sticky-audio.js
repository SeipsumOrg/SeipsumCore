/* Sticky audio button: play / pause / resume, one control.
   Delegates entirely to the seipsum TTS engine. */
(function () {
  'use strict';

  var btn = document.getElementById('sticky-audio-btn');
  if (!btn) return;

  function sync(playing) {
    btn.textContent = playing ? '\u23F8' : '\u25B6';
    btn.classList.toggle('playing', !!playing);
    btn.setAttribute('aria-label', playing ? 'Pause audio' : 'Play audio');
  }

  if (window.seipsumTTS) {
    window.seipsumTTS.onChange = sync;   // icon follows ALL state changes
  }

  btn.addEventListener('click', function () {
    if (window.seipsumTTS && window.seipsumTTS.toggle) {
      window.seipsumTTS.toggle();
    }
  });

  sync(false);
})();
