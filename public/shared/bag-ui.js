/* Clienteling bag behaviour shared by /bag/ and /cart-phone/: xyBag(startBag) → { get, set } */
window.xyBag = function (bag) {
  'use strict';
  var C = window.xyCart, $ = function (id) { return document.getElementById(id); };
  function line(id) { return bag.filter(function (l) { return l.id === id; })[0]; }
  function icon(d) { return '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  function render() {
    $('bagItems').innerHTML = bag.length ? bag.map(function (l) {
      var p = C.catalog[l.id];
      return '<li class="item" data-id="' + p.id + '"><div class="ph"><img src="' + p.photo + '" alt="' + p.name + '"></div><div class="d">' +
        '<p class="brand">Giorgio Armani</p><p class="name">' + p.name + '</p><p class="price">0 €</p>' +
        p.attrs.map(function (a) { return '<p class="attr"><b>' + a[0] + ' :</b> ' + a[1] + '</p>'; }).join('') +
        '<div class="qty"><button type="button" data-d="-1" aria-label="' + (l.qty > 1 ? 'Remove one ' : 'Remove ') + p.name + '">' + icon('<path d="M5 12h14"/>') + '</button><span>' + l.qty + '</span>' +
        '<button type="button" data-d="1" aria-label="Add one ' + p.name + '">' + icon('<path d="M5 12h14"/><path d="M12 5v14"/>') + '</button></div></div></li>';
    }).join('') : '<li class="empty">The bag is empty. Add a product below to continue.</li>';
    $('similar').innerHTML = C.similar.map(function (id) {
      var p = C.catalog[id], l = line(id);
      return '<li><img src="' + p.photo + '" alt=""><div class="i"><p class="brand">GIORGIO ARMANI</p><p class="name">' + p.name + '</p><p class="p">' + (p.price || '') + '</p>' +
        '<button class="add" type="button" data-add="' + id + '">Add to bag' + (l ? ' (' + l.qty + ')' : '') + '</button></div></li>';
    }).join('');
    $('send').disabled = !bag.length;
  }
  function change(id, d) {
    var l = line(id);
    if (l) l.qty += d; else bag.push({ id: id, qty: 1 });
    bag = bag.filter(function (x) { return x.qty > 0; });
    C.saveBag(bag); render();
  }

  $('bagClient').textContent = C.client;
  $('bagItems').addEventListener('click', function (e) {
    var b = e.target.closest('[data-d]'); if (!b) return;
    var id = b.closest('.item').getAttribute('data-id'), d = b.getAttribute('data-d');
    change(id, Number(d));
    var again = document.querySelector('.item[data-id="' + id + '"] [data-d="' + d + '"]'); if (again) again.focus({ preventScroll: true });
  });
  $('similar').addEventListener('click', function (e) { var b = e.target.closest('[data-add]'); if (b) change(b.getAttribute('data-add'), 1); });
  $('simToggle').addEventListener('click', function () { var open = this.getAttribute('aria-expanded') === 'true'; this.setAttribute('aria-expanded', String(!open)); $('similar').hidden = open; });

  C.saveBag(bag); render();
  return { get: function () { return bag; }, set: function (v) { bag = v; C.saveBag(bag); render(); } };
};
