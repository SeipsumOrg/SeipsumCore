/* Sticky audio button: tap = play/pause/resume, hold = stop.
   Master control over the seipsum TTS engine. */
(function () {
  'use strict';

  var btn = document.getElementById('sticky-audio-btn');
  if (!btn) return;

  var HOLD_MS = 600;
  var holdTimer = null;
  var held = false;

  function sync(playing, paused) {
    btn.textContent = playing ? '\u23F8' : '\u25B6';
    btn.classList.toggle('playing', !!playing);
    btn.setAttribute('aria-label',
      playing ? 'Pause audio (hold to stop)' : 'Play audio');
  }

  if (window.seipsumTTS) {
    window.seipsumTTS.onChange = sync;
  }

  btn.addEventListener('pointerdown', function () {
    held = false;
    holdTimer = setTimeout(function () {
      held = true;
      if (window.seipsumTTS && window.seipsumTTS.stop) {
        window.seipsumTTS.stop();   // full stop: section or page
      }
    }, HOLD_MS);
  });

  btn.addEventListener('pointerup', function () {
    clearTimeout(holdTimer);
  });

  btn.addEventListener('pointerleave', function () {
    clearTimeout(holdTimer);
  });

  btn.addEventListener('click', function () {
    if (held) return;   // the hold already stopped playback; ignore the click
    if (window.seipsumTTS && window.seipsumTTS.toggle) {
      window.seipsumTTS.toggle();
    }
  });

     btn.addEventListener('pointerdown', function () {
    held = false;
    btn.classList.add('holding');
    holdTimer = setTimeout(function () {
      held = true;
      btn.classList.remove('holding');
      if (window.seipsumTTS && window.seipsumTTS.stop) {
        window.seipsumTTS.stop();
      }
    }, HOLD_MS);
  });

  btn.addEventListener('pointerup', function () {
    btn.classList.remove('holding');
    clearTimeout(holdTimer);
  });

  btn.addEventListener('pointerleave', function () {
    btn.classList.remove('holding');
    clearTimeout(holdTimer);
  });

  sync(false);
})();
