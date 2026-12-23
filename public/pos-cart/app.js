/* Scenario 2 – POS cart: "Opening POS cart" loader, then the cart last sent from Clienteling. */
(function () {
  'use strict';
  var C = window.xyCart, $ = function (id) { return document.getElementById(id); };
  var keep = window.xyKeepVersion, CAPTURE = /[?&]capture=1(&|$)/.test(location.search), LOADER_MS = 1800, boot = null, tick = null;
  window.name = 'xy-pos-cart';
  if (CAPTURE) document.documentElement.classList.add('capture');

  function items(n) { return n + (n === 1 ? ' Item' : ' Items'); }
  function render() {
    var cart = (!CAPTURE && C.loadPos()) || C.start(), n = C.count(cart), dot = '<i>·</i>';
    $('client').textContent = C.client;
    $('who').textContent = C.client + ' · ' + items(n).toLowerCase();
    $('count').textContent = items(n);
    $('items').innerHTML = cart.map(function (l) {
      var p = C.catalog[l.id];
      var meta = ['Quantity: ' + l.qty, 'Assoc: Admin 120', 'Tax Rate: 22%'];
      return '<li class="item"><img src="' + p.photo + '" alt=""><div><p class="t"><b>' + p.name + '</b><span class="m">0,00 €</span></p>' +
        '<p class="meta">UPC: GWF00101F0035151027234' + dot + 'Code: GWF00101_F003515</p><p class="meta">' + meta.join(dot) + '</p></div></li>';
    }).join('');
  }
  function show(name) {
    ['loading', 'cart'].forEach(function (s) { var on = s === name; $('screen-' + s).classList.toggle('active', on); $('screen-' + s).setAttribute('aria-hidden', String(!on)); });
    clearInterval(tick);
    if (name === 'loading' && !CAPTURE) { var st = 1; tick = setInterval(function () { st = st % 4 + 1; $('gloader').setAttribute('data-state', st); }, 320); }
  }
  // Called on load, and again by the Clienteling tab on every later "Send to POS"
  window.xyOpenPosCart = function () {
    clearTimeout(boot); render(); show('loading');
    boot = setTimeout(function () { show('cart'); history.replaceState(null, '', keep('/pos-cart/#cart')); }, LOADER_MS);
  };
  // Bring the Clienteling tab forward; if it was closed, open the same bag again
  function toClienteling() {
    var w = window.open('', 'xy-clienteling-bag');
    if (!w) { location.href = keep('/bag/?from=pos'); return; }
    var there = false; try { there = w.location.pathname.indexOf('/bag/') === 0; } catch (e) {}
    if (!there) w.location.href = keep('/bag/?from=pos');
    w.focus();
  }
  $('edit').addEventListener('click', toClienteling);
  $('cancel').addEventListener('click', function () { clearTimeout(boot); toClienteling(); setTimeout(function () { window.close(); }, 50); });

  if (CAPTURE || location.hash === '#cart') { render(); show(/loading/.test(location.hash) ? 'loading' : 'cart'); }
  else window.xyOpenPosCart();
})();
