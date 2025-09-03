// normal functions only
export function wrapByParent(svg, label, nodes) {
  var parents = Array.from(new Set(nodes.map(function (n) { return n.parentNode; })));

  return parents.map(function (p, i) {
    var g = p.querySelector('g[data-blink="' + label + '"]');
    if (!g) {
      g = document.createElementNS(svg.namespaceURI, 'g');
      g.id = label + 'Group_' + i;
      g.dataset.blink = label;

      var first = nodes.find(function (n) { return n.parentNode === p; });
      if (first) p.insertBefore(g, first); else p.appendChild(g);

      nodes
        .filter(function (n) { return n.parentNode === p; })
        .forEach(function (n) { g.appendChild(n); });
    }
    // firefox-safe
    g.style.setProperty('transform-box', 'fill-box');
    g.style.setProperty('transform-origin', '50% 50%');
    return g;
  });
}
