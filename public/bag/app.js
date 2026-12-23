/* Scenario 2 – Clienteling bag. "Send to POS" opens (or reuses) the POS cart tab. */
(function () {
  'use strict';
  var C = window.xyCart, keep = window.xyKeepVersion;
  window.name = 'xy-clienteling-bag';               // lets the POS tab find its way back to this exact tab
  var fromPos = /[?&]from=pos(&|$)/.test(location.search);
  // arriving from POS (bag tab was closed) → start from the cart last sent; otherwise keep this tab's bag
  var ui = window.xyBag((fromPos && C.loadPos()) || C.loadBag() || C.start());
  if (fromPos) history.replaceState(null, '', keep('/bag/'));

  document.getElementById('send').addEventListener('click', function () {
    C.sendToPos(ui.get());
    var w = window.open('', 'xy-pos-cart');               // same POS tab every time, never a second cart
    if (!w) { location.href = keep('/pos-cart/'); return; } // pop-ups blocked: continue in this tab
    var live = false; try { live = typeof w.xyOpenPosCart === 'function' && w.xyVersion === window.xyVersion; } catch (e) {}
    if (live) w.xyOpenPosCart(); else w.location.href = keep('/pos-cart/');
    w.focus();
  });
})();
