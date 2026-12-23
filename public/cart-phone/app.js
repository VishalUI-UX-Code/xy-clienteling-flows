/* Scenario 2 on the phone: two native apps in one iPhone. No web loader or tabs –
   the button shows "Opening…" and the other app zooms open, like Scenario 1's phone flow. */
(function () {
  'use strict';
  var C = window.xyCart, $ = function (id) { return document.getElementById(id); };
  var CAPTURE = document.documentElement.classList.contains('capture'), OPEN_MS = 900, SWITCH_MS = 300;
  var TITLES = { bag: '<b>Clienteling</b> · Shopping bag', pos: '<b>XY POS</b> · Cart' };
  var busy = null, endSwitch = null, now = null;

  // coming from the desktop POS cart there may be no bag in this tab yet → use the cart last sent
  var ui = window.xyBag(C.loadBag() || C.loadPos() || C.start());

  function renderPos() {
    var cart = C.loadPos() || C.start(), n = C.count(cart);
    $('posClient').textContent = C.client;
    $('posCount').textContent = n + (n === 1 ? ' Item' : ' Items');
    $('posItems').innerHTML = cart.map(function (l) {
      var p = C.catalog[l.id];
      return '<div class="prod"><img src="' + p.photo + '" alt=""><div class="prod-info"><div class="prod-top"><span>' + p.name + '</span><span>0,00 €</span></div><div class="prod-meta">' +
        '<div class="grp"><span>UPC: GWF00101F003515</span><i>·</i><span class="w">Code: GWF00101_F003515 </span></div>' +
        '<div class="grp"><span>Quantity: ' + l.qty + '</span><i>·</i><span>Assoc: Admin 120</span><i>·</i><span>Tax Rate: 22%</span></div></div></div></div>';
    }).join('');
  }
  function show(name) {
    if (name === now) return;
    var next = $('s-' + name), prev = now && $('s-' + now);
    if (endSwitch) endSwitch();
    if (name === 'pos') renderPos();
    next.classList.add('active');
    if (prev) {
      prev.classList.remove('active');
      if (!CAPTURE) {
        prev.classList.add('under'); next.classList.add('app-in');
        var t = setTimeout(function () { endSwitch(); }, SWITCH_MS);
        endSwitch = function () { clearTimeout(t); prev.classList.remove('under'); next.classList.remove('app-in'); endSwitch = null; };
      }
    }
    now = name; $('caption').innerHTML = TITLES[name];
  }
  // deep link to the other app: the tapped button shows "Opening…" for a moment
  function openApp(btn, label, to) {
    if (busy) return;
    var html = btn.innerHTML; btn.innerHTML = '<i class="spin" aria-hidden="true"></i><span>' + label + '</span>'; btn.setAttribute('aria-busy', 'true');
    busy = setTimeout(function () { location.hash = to; setTimeout(function () { btn.innerHTML = html; btn.removeAttribute('aria-busy'); busy = null; }, SWITCH_MS); }, OPEN_MS);
  }
  $('send').addEventListener('click', function () { C.sendToPos(ui.get()); openApp(this, 'Opening POS…', 'pos'); });
  $('edit').addEventListener('click', function () { openApp(this, 'Opening…', 'bag'); });

  function route() { show(location.hash === '#pos' ? 'pos' : 'bag'); }
  window.addEventListener('hashchange', route);
  route();
})();
