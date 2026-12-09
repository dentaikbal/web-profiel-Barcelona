document.querySelectorAll('.filters button').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    var f=b.dataset.f;
    document.querySelectorAll('.honor').forEach(function(h){h.hidden=f!=='all'&&h.dataset.g!==f});
  });
});

document.querySelectorAll('.photo img').forEach(function(img){
  var box = img.parentElement;
  function check(){ if(img.complete && img.naturalWidth === 0){ box.classList.add('empty'); } }
  img.addEventListener('load', function(){ box.classList.remove('empty'); });
  img.addEventListener('error', function(){ box.classList.add('empty'); });
  check();
});

function toggleMenu() {
  var nav = document.getElementById('mainNav');
  var button = document.querySelector('.menu-toggle');
  if (!nav) return;
  var open = nav.classList.toggle('is-open');
  if (button) button.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function readEntries(key) {
  try {
    var entries = JSON.parse(localStorage.getItem(key));
    return Array.isArray(entries) ? entries : [];
  } catch (error) {
    return [];
  }
}

function saveEntries(key, entries) {
  localStorage.setItem(key, JSON.stringify(entries));
}

var commentForm = document.getElementById('commentForm');
var commentList = document.getElementById('commentList');

function renderComments() {
  if (!commentList) return;
  var comments = readEntries('barcelona-comments');
  commentList.replaceChildren();
  if (comments.length === 0) {
    var empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'Belum ada komentar. Jadilah yang pertama berkomentar!';
    commentList.appendChild(empty);
    return;
  }
  comments.slice().reverse().forEach(function(comment) {
    var article = document.createElement('article');
    article.className = 'entry';
    var heading = document.createElement('h3');
    heading.textContent = comment.name;
    var paragraph = document.createElement('p');
    paragraph.textContent = comment.comment;
    var time = document.createElement('time');
    time.textContent = comment.createdAt;
    article.appendChild(heading);
    article.appendChild(paragraph);
    article.appendChild(time);
    commentList.appendChild(article);
  });
}

if (commentForm) {
  commentForm.addEventListener('submit', function(event) {
    event.preventDefault();
    var nameInput = document.getElementById('commentName');
    var commentInput = document.getElementById('commentText');
    var name = nameInput.value.trim();
    var comment = commentInput.value.trim();
    if (!name || !comment) return;

    var comments = readEntries('barcelona-comments');
    comments.push({
      name: name,
      comment: comment,
      createdAt: new Date().toLocaleString('id-ID')
    });
    saveEntries('barcelona-comments', comments);
    commentForm.reset();
    renderComments();
  });
  renderComments();
}

var clearComments = document.getElementById('clearComments');
if (clearComments) {
  clearComments.addEventListener('click', function() {
    if (!window.confirm('Hapus semua komentar?')) return;
    localStorage.removeItem('barcelona-comments');
    renderComments();
  });
}

var feedbackForm = document.getElementById('feedbackForm');
var feedbackList = document.getElementById('feedbackList');

function renderFeedback() {
  if (!feedbackList) return;
  var entries = readEntries('barcelona-feedback');
  feedbackList.replaceChildren();
  if (entries.length === 0) {
    var empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'Belum ada pesan dan kesan.';
    feedbackList.appendChild(empty);
    return;
  }

  entries.slice().reverse().forEach(function(entry) {
    var article = document.createElement('article');
    article.className = 'entry';
    var heading = document.createElement('h3');
    heading.textContent = entry.name;
    var message = document.createElement('p');
    message.textContent = 'Pesan: ' + entry.message;
    var impression = document.createElement('p');
    impression.textContent = 'Kesan: ' + entry.impression;
    var time = document.createElement('time');
    time.textContent = entry.createdAt;
    article.appendChild(heading);
    article.appendChild(message);
    article.appendChild(impression);
    article.appendChild(time);
    feedbackList.appendChild(article);
  });
}

if (feedbackForm) {
  feedbackForm.addEventListener('submit', function(event) {
    event.preventDefault();
    var name = document.getElementById('feedbackName').value.trim();
    var message = document.getElementById('feedbackMessage').value.trim();
    var impression = document.getElementById('feedbackImpression').value.trim();
    if (!name || !message || !impression) return;

    var entries = readEntries('barcelona-feedback');
    entries.push({
      name: name,
      message: message,
      impression: impression,
      createdAt: new Date().toLocaleString('id-ID')
    });
    saveEntries('barcelona-feedback', entries);
    feedbackForm.reset();
    renderFeedback();
  });
  renderFeedback();
}

var barcelonaVideo = document.getElementById('barcelonaVideo');
var barcelonaAudio = document.getElementById('barcelonaAudio');

function startBarcelonaMedia() {
  if (barcelonaVideo) {
    barcelonaVideo.play().catch(function() {});
  }
  if (barcelonaAudio) {
    barcelonaAudio.play().catch(function() {});
  }
}

function enableBarcelonaSound() {
  if (barcelonaVideo) barcelonaVideo.muted = false;
  if (barcelonaAudio) barcelonaAudio.muted = false;
  startBarcelonaMedia();
  document.removeEventListener('pointerdown', enableBarcelonaSound);
  document.removeEventListener('keydown', enableBarcelonaSound);
}

if (barcelonaVideo || barcelonaAudio) {
  startBarcelonaMedia();
  document.addEventListener('pointerdown', enableBarcelonaSound, { once: true });
  document.addEventListener('keydown', enableBarcelonaSound, { once: true });
}

var header = document.querySelector('header');
var headerWrap = header ? header.querySelector('.wrap') : null;
var nav = document.getElementById('mainNav') || (header ? header.querySelector('nav') : null);

if (headerWrap) {
  headerWrap.classList.add('header-inner');
  if (nav && !nav.id) nav.id = 'mainNav';

  var actions = document.createElement('div');
  actions.className = 'header-actions';

  if (!document.querySelector('.menu-toggle') && nav) {
    var menuButton = document.createElement('button');
    menuButton.type = 'button';
    menuButton.className = 'menu-toggle';
    menuButton.setAttribute('aria-label', 'Buka menu');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
    menuButton.addEventListener('click', toggleMenu);
    actions.appendChild(menuButton);
  } else {
    var existingMenu = document.querySelector('.menu-toggle');
    if (existingMenu) actions.appendChild(existingMenu);
  }

  var themeButton = document.createElement('button');
  themeButton.type = 'button';
  themeButton.className = 'theme-toggle';
  themeButton.setAttribute('aria-label', 'Ganti tema');
  themeButton.title = 'Ganti tema';

  var savedTheme = localStorage.getItem('barcelona-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.dataset.theme = savedTheme;
  }

  function updateThemeIcon() {
    themeButton.textContent = document.documentElement.dataset.theme === 'dark' ? '☀' : '☾';
  }

  themeButton.addEventListener('click', function() {
    var nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem('barcelona-theme', nextTheme);
    updateThemeIcon();
  });

  updateThemeIcon();
  actions.appendChild(themeButton);
  headerWrap.appendChild(actions);
}

var backToTop = document.createElement('button');
backToTop.type = 'button';
backToTop.className = 'back-to-top';
backToTop.setAttribute('aria-label', 'Kembali ke atas');
backToTop.textContent = '↑';
backToTop.addEventListener('click', function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.body.appendChild(backToTop);

window.addEventListener('scroll', function() {
  backToTop.classList.toggle('is-visible', window.scrollY > 500);
}, { passive: true });

var revealTargets = document.querySelectorAll('.card, .honor, .timeline li, .form-card, .entry, .sitemap-card');
revealTargets.forEach(function(target) {
  target.classList.add('reveal');
});

if ('IntersectionObserver' in window) {
  var revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(function(target) { revealObserver.observe(target); });
} else {
  revealTargets.forEach(function(target) { target.classList.add('is-visible'); });
}
