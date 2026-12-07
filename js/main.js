/* QNXK / PICK0UT — gallery switch + inline video */

/* ---------- gallery: Digital / Traditional switch and carousel ---------- */
(function () {
  var buttons = document.querySelectorAll('.switch button');
  var tracks  = document.querySelectorAll('.track');
  var counter = document.getElementById('count');
  var current = document.querySelector('.track:not([hidden])');

  function updateCounter() {
    var total = current.children.length;
    var index = Math.round(current.scrollLeft / current.clientWidth) + 1;
    counter.textContent = pad(index) + ' / ' + pad(total);
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  // move one slide left (-1) or right (+1), wrapping around at the ends
  function step(direction) {
    var width = current.clientWidth;
    var max   = current.scrollWidth - width;

    if (direction > 0 && current.scrollLeft >= max - 2) {
      current.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction < 0 && current.scrollLeft <= 2) {
      current.scrollTo({ left: max, behavior: 'smooth' });
    } else {
      current.scrollBy({ left: direction * width, behavior: 'smooth' });
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('on'); });
      button.classList.add('on');

      tracks.forEach(function (track) {
        track.hidden = track.dataset.set !== button.dataset.set;
        if (!track.hidden) {
          current = track;
          track.scrollLeft = 0;
        }
      });
      updateCounter();
    });
  });

  tracks.forEach(function (track) {
    track.addEventListener('scroll', function () {
      if (track === current) updateCounter();
    }, { passive: true });
  });

  document.getElementById('prev').onclick = function () { step(-1); };
  document.getElementById('next').onclick = function () { step(1); };

  document.addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('video')) return;
    if (e.key === 'ArrowLeft')  step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  window.addEventListener('resize', updateCounter);
  updateCounter();
})();


/* ---------- video: the file is only loaded when the card is clicked ---------- */
document.querySelectorAll('.video[data-src]').forEach(function (card) {

  function play() {
    var frame = card.querySelector('.frame');
    if (frame.querySelector('video')) return;

    var poster = frame.querySelector('img');
    var video  = document.createElement('video');

    video.src         = card.dataset.src;
    video.controls    = true;
    video.autoplay    = true;
    video.playsInline = true;
    video.preload     = 'metadata';
    if (poster) video.poster = poster.src;
    video.style.cssText = 'width:100%;height:100%;display:block;background:#000';

    frame.innerHTML = '';
    frame.appendChild(video);
  }

  card.addEventListener('click', play);
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      play();
    }
  });
});


/* ---------- contact: click "discord" to show the nick (and copy it) ---------- */
(function () {
  var button = document.getElementById('discord');
  if (!button) return;
  var label = button.querySelector('span');

  button.addEventListener('click', function (e) {
    e.preventDefault();
    label.textContent = button.dataset.nick;
    button.classList.add('shown');
    if (navigator.clipboard) navigator.clipboard.writeText(button.dataset.nick).catch(function () {});
  });
})();
