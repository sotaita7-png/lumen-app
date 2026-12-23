(() => {
  const hide = /^(music|chats?|friends|messages|rooms)$/i, name = /\bRefract\b/g;
  const swap = v => v.replace(name, 'Lumen');
  const run = () => {
    document.querySelectorAll('button,a,[role=tab],[role=menuitem]').forEach(e => {
      if (hide.test((e.getAttribute('aria-label') || e.textContent).trim())) e.style.setProperty('display', 'none', 'important');
    });
    const walk = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) {
      if (/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) continue;
      const v = swap(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v;
    }
    document.querySelectorAll('[aria-label],[placeholder],[alt]').forEach(e => ['aria-label','placeholder','alt'].forEach(a => {
      const v = e.getAttribute(a); if (v && swap(v) !== v) e.setAttribute(a, swap(v));
    }));
  };
  new MutationObserver(run).observe(document, { subtree: true, childList: true, characterData: true });
})();
