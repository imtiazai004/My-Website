// Runs right after the bar in each of the agency's own demos (scripts/demo-bar.py).
(function () {
  var bar = document.getElementById('sts-bar');
  // Demos shown inside an article already have the article around them.
  if (/[?&]embed=/.test(location.search)) { bar.remove(); return; }

  var root = document.documentElement;
  var fit = function () { root.style.setProperty('--sts-bar', bar.offsetHeight + 'px'); };
  root.classList.add('sts-has-bar');
  fit();
  addEventListener('resize', fit);

  // Counts WhatsApp clicks for the admin panel, like src/lib/whatsapp.ts does on the website.
  // Same public web config as firebase-applet-config.json, without loading Firebase here.
  var DB = 'projects/gen-lang-client-0045585293/databases/ai-studio-b76c3de3-e8dd-4066-a257-77e5660bc99b/documents';
  var KEY = 'AIzaSyAOIkyhFjsa99A93xf_2_EW4y1X3iVxsIE';
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (!link) return;
    var id = (Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).slice(0, 20);
    var text = function (value) { return { stringValue: value }; };
    fetch('https://firestore.googleapis.com/v1/' + DB + ':commit?key=' + KEY, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ writes: [{
        update: {
          name: DB + '/activity/' + id,
          fields: {
            type: text('WHATSAPP_CLICK'),
            path: text(location.pathname),
            metadata: { mapValue: { fields: {
              number: text(link.href.indexOf('923005863032') > 0 ? 'pk' : 'uk'),
              userAgent: text(navigator.userAgent),
              screen: text(innerWidth + 'x' + innerHeight)
            } } }
          }
        },
        currentDocument: { exists: false },
        updateTransforms: [{ fieldPath: 'timestamp', setToServerValue: 'REQUEST_TIME' }]
      }] })
    }).catch(function () {});
  });
})();
