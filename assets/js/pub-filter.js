// Selected Publications: first-author papers by default, one topic at a time on demand.
(function () {
  var root = document.querySelector('.pub-section');
  if (!root) return;

  var cards = Array.prototype.slice.call(root.querySelectorAll('.pub-nav a'));
  var groups = Array.prototype.slice.call(root.querySelectorAll('.pub-group'));
  var bar = root.querySelector('.pub-view');
  var label = root.querySelector('.pub-view__label');
  var reset = root.querySelector('.pub-view__reset');
  if (!cards.length || !groups.length || !bar) return;

  var leadCount = root.querySelectorAll('.pub-item.pub-lead').length;
  var total = root.querySelectorAll('.pub-item').length;

  groups.forEach(function (group) {
    if (!group.querySelector('.pub-item.pub-lead')) group.classList.add('pub-group--no-lead');
  });

  function show(view) {
    var topic = view !== 'lead';
    root.setAttribute('data-view', topic ? 'topic' : 'lead');
    groups.forEach(function (group) {
      group.classList.toggle('is-active', topic && group.id === view);
    });
    cards.forEach(function (card) {
      var on = topic && card.getAttribute('href') === '#' + view;
      card.classList.toggle('is-active', on);
      card.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    reset.hidden = !topic;
    label.textContent = topic
      ? ''
      : 'First-author and co-first-author papers · ' + leadCount + ' of ' + total;
    label.hidden = topic;
  }

  cards.forEach(function (card) {
    card.setAttribute('role', 'button');
    card.addEventListener('click', function (event) {
      event.preventDefault();
      var id = card.getAttribute('href').slice(1);
      show(card.classList.contains('is-active') ? 'lead' : id);
    });
    card.addEventListener('keydown', function (event) {
      if (event.key === ' ') { event.preventDefault(); card.click(); }
    });
  });
  reset.addEventListener('click', function () { show('lead'); });

  var initial = location.hash.slice(1);
  var known = groups.some(function (group) { return group.id === initial; });
  bar.hidden = false;
  root.classList.add('pub-section--filtered');
  show(known ? initial : 'lead');
})();
