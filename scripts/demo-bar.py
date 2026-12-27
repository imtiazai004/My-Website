"""Adds the "Want this for your business?" bar, WhatsApp texts and a canonical to the agency's own demos.

Run after adding a demo to public/demos/:  python3 scripts/demo-bar.py
Safe to run again: it replaces the bar it added before. Client sites are never touched,
because only the slugs in SERVICE below are read.
"""
import re
import urllib.parse
from pathlib import Path

DEMOS = Path(__file__).resolve().parent.parent / 'public' / 'demos'
SITE = 'https://aisofttechsolution.com'

# Demo slug -> the /services page it is an example of, or the full path of an industry page.
SERVICE = {
    **dict.fromkeys(['bizbot', 'foodbot', 'supportai', 'voicefront', 'profilebot', 'memocare', 'reviewdesk', 'textpilot',
                     'callagent', 'fallbackdesk'], 'ai-assistants'),
    **dict.fromkeys(['salonbook', 'clinictoken', 'feechaser', 'rentguard', 'invoicechaser', 'scriptrefill', 'hallbook',
                     'leasemind', 'carcare', 'winback', 'aftercall'], 'automation'),
    **dict.fromkeys(['codconfirm', 'tikfulfill', 'shopconsole', 'profitlens', 'shopsense'], 'ecommerce'),
    **dict.fromkeys(['khatabook', 'leadcrm', 'classflow', 'jobtrack', 'expiryguard', 'hirepipe', 'proposalgen'], 'custom-apps'),
    'viewbook': 'websites',
    'hvacdesk': '/industries/hvac',
}

BAR = re.compile(r'<!-- demo bar -->.*?<!-- /demo bar -->\n', re.S)


def bar(slug: str, wa: str) -> str:
    target = SERVICE[slug]
    href = target if target.startswith('/') else f'/services/{target}'
    return (
        '<!-- demo bar -->\n'
        f'<aside class="sts-bar" id="sts-bar"><b>Want this for your business?</b>'
        f'<a href="{href}">See the service</a><a href="{wa}" target="_blank" rel="noopener">WhatsApp us</a></aside>\n'
        '<script src="/demos/bar.js"></script>\n'
        '<!-- /demo bar -->\n'
    )


for slug in SERVICE:
    path = DEMOS / slug / 'index.html'
    html = BAR.sub('', path.read_text(encoding='utf8'))
    text = '?text=' + urllib.parse.quote(f'Hi, I tried this demo: aisofttechsolution.com/demos/{slug}')
    html = re.sub(r'(href="https://wa\.me/\d+)(?:\?text=[^"]*)?"', lambda m: f'{m.group(1)}{text}"', html)
    if 'rel="canonical"' not in html:
        html, n = re.subn(r'(</title>)', rf'\1\n<link rel="canonical" href="{SITE}/demos/{slug}">', html, count=1)
        assert n == 1, slug
    if '/demos/bar.css' not in html:
        html = html.replace('</head>', '<link rel="stylesheet" href="/demos/bar.css">\n</head>', 1)
    html, n = re.subn(r'(<body[^>]*>\n?)', lambda m: m.group(1) + bar(slug, f'https://wa.me/447462086661{text}'), html, count=1)
    assert n == 1, slug
    path.write_text(html, encoding='utf8')

print(f'{len(SERVICE)} demos done')
