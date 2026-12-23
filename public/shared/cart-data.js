/* Scenario 2 data: one bag shared by Clienteling (/bag/) and the POS cart (/pos-cart/).
   - The Clienteling bag lives in sessionStorage (per tab), so a new tab always starts from the Figma bag.
   - "Send to POS" stores a snapshot in localStorage; the POS cart only ever shows the last snapshot sent. */
(function () {
  'use strict';
  var P = '/bag/assets/';
  var CATALOG = {
    blazer:  { id: 'blazer',  name: 'Blazer',     photo: P + 'blazer.jpg',  attrs: [['Size', '48']] },
    polo:    { id: 'polo',    name: 'Polo',       photo: P + 'polo.jpg',    attrs: [['Color', 'Bianco Ottico'], ['Size', '48']] },
    jeans:   { id: 'jeans',   name: '5 Tasche',   photo: P + 'jeans.jpg',   attrs: [], price: '8 UBN' },
    jeans1:  { id: 'jeans1',  name: '5 Tasche(1', photo: P + 'nophoto.jpg', attrs: [] },
    giacca:  { id: 'giacca',  name: 'Giacca',     photo: P + 'jacket.jpg',  attrs: [] },
    tshirt:  { id: 'tshirt',  name: 'T-Shirt',    photo: P + 'nophoto.jpg', attrs: [] }
  };
  var START = [{ id: 'blazer', qty: 1 }, { id: 'polo', qty: 1 }];
  function read(store, key) { try { var v = JSON.parse(store.getItem(key)); return Array.isArray(v) ? v.filter(function (l) { return CATALOG[l.id] && l.qty > 0; }) : null; } catch (e) { return null; } }
  function write(store, key, v) { try { store.setItem(key, JSON.stringify(v)); } catch (e) {} }
  window.xyCart = {
    client: 'Mr test test',
    catalog: CATALOG,
    similar: ['jeans', 'jeans1', 'giacca', 'tshirt'],
    start: function () { return JSON.parse(JSON.stringify(START)); },
    loadBag: function () { return read(sessionStorage, 'xyBag'); },
    saveBag: function (v) { write(sessionStorage, 'xyBag', v); },
    loadPos: function () { return read(localStorage, 'xyPosCart'); },
    sendToPos: function (v) { write(localStorage, 'xyPosCart', v); },
    count: function (v) { return v.reduce(function (n, l) { return n + l.qty; }, 0); }
  };
})();
