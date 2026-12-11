/* Ajoute la colonne "Niveau le plus dur" dans l'onglet Classement. */
(function () {
  const renderInitial = render;

  function plusDurs() {
    const m = {};
    levels.forEach(function (l) {
      const noms = [{ n: l.verifier, v: true }].concat((l.victors || []).map(function (x) { return { n: x, v: false }; }));
      noms.forEach(function (o) {
        const k = lc(o.n);
        if (!k) return;
        if (!m[k] || l.rank < m[k].rank) m[k] = { rank: l.rank, name: l.name, verif: o.v };
      });
    });
    return m;
  }

  function ajouterColonne() {
    const table = document.querySelector('#view table');
    if (!table) return;
    const best = plusDurs();
    const hr = table.querySelector('thead tr');
    if (hr) hr.append(h('th', null, 'Niveau le plus dur'));
    table.querySelectorAll('tbody tr').forEach(function (tr) {
      const nom = lc(tr.children[1].textContent);
      const b = best[nom];
      tr.append(h('td', null, b ? '#' + b.rank + ' ' + b.name + (b.verif ? ' (vérifié)' : '') : '—'));
    });
  }

  render = function () {
    renderInitial();
    if (tab === 'rank') ajouterColonne();
  };
})();
