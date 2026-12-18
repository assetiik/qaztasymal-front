#!/usr/bin/env python3
"""Receives site requests at POST /api/request (behind Nginx) and emails them via Gmail SMTP.

Env: GMAIL_USER, GMAIL_APP_PASSWORD, optional MAIL_TO (defaults to GMAIL_USER), PORT (default 8787).
"""
import html, json, os, re, smtplib, time
from email.message import EmailMessage
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

FIELDS = {'name': 'Имя', 'phone': 'Телефон', 'product': 'Интересует', 'message': 'Комментарий'}
LIMITS = {'name': 100, 'phone': 30, 'product': 200, 'message': 2000}
PRODUCTS = {'Qaz Taxi', 'Qaz Tasymal', 'Qaz Moto', 'Qaz POS', 'Другое'}
PHONE = re.compile(r'\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}')  # exactly what the site's phone mask produces
RATE = 5, 600  # at most 5 requests per IP per 10 minutes
hits = {}  # shortcut: in-memory per-IP limiter, resets on restart; fine for one small site


def clean(data):
    """Return trimmed fields or raise ValueError; newlines only survive in the comment."""
    out = {}
    for key, limit in LIMITS.items():
        value = str(data.get(key) or '').strip()[:limit]
        out[key] = value if key == 'message' else ' '.join(value.split())
    # Real visitors always send the mask format and known products; scanners send raw payloads.
    if not out['name'] or re.search(r'[{}<>$%\'"`;]', out['name']) or not PHONE.fullmatch(out['phone']):
        raise ValueError('bad name or phone')
    if not out['product'] or not set(out['product'].split(', ')) <= PRODUCTS:
        raise ValueError('bad product')
    return out


def limited(ip, now):
    recent = [t for t in hits.get(ip, []) if now - t < RATE[1]]
    hits[ip] = recent + [now]
    return len(recent) >= RATE[0]


def render_html(rows):
    cells = ''.join(
        f'<tr><td style="padding:10px 0;color:#6b7c7b;font-size:15px;vertical-align:top;width:140px">{label}</td>'
        f'<td style="padding:10px 0;font-size:20px;font-weight:700;color:#12302f">{html.escape(value).replace(chr(10), "<br>")}</td></tr>'
        for label, value in rows)
    return f'<table style="font-family:Arial,sans-serif;border-collapse:collapse">{cells}</table>'


def send(req):
    user = os.environ['GMAIL_USER']
    msg = EmailMessage()
    msg['Subject'] = f"Заявка с сайта: {req['product'] or 'без продукта'}"
    msg['From'] = f'Qaz Group сайт <{user}>'
    msg['To'] = os.environ.get('MAIL_TO') or user
    rows = [(label, req[key]) for key, label in FIELDS.items() if req[key]]
    msg.set_content('\n'.join(f'{label}: {value}' for label, value in rows))
    msg.add_alternative(render_html(rows), subtype='html')
    with smtplib.SMTP_SSL('smtp.gmail.com', 465, timeout=20) as smtp:
        smtp.login(user, os.environ['GMAIL_APP_PASSWORD'])
        smtp.send_message(msg)


class Handler(BaseHTTPRequestHandler):
    def reply(self, code, body):
        data = json.dumps(body).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        if self.path != '/api/request':
            return self.reply(404, {'success': False, 'message': 'not found'})
        length = int(self.headers.get('Content-Length') or 0)
        if not 0 < length <= 10_000:
            return self.reply(413, {'success': False, 'message': 'bad size'})
        try:
            req = clean(json.loads(self.rfile.read(length)))
        except (ValueError, AttributeError):
            return self.reply(400, {'success': False, 'message': 'invalid request'})
        if limited(self.headers.get('X-Real-IP') or self.client_address[0], time.time()):
            return self.reply(429, {'success': False, 'message': 'too many requests'})
        try:
            send(req)
        except Exception as error:  # SMTP/config failure: log it, tell the site to fall back to WhatsApp
            self.log_error('send failed: %r', error)
            return self.reply(502, {'success': False, 'message': 'mail failed'})
        self.reply(200, {'success': True})


if __name__ == '__main__':
    import sys
    if sys.argv[1:] == ['--self-test']:
        ok = {'name': ' Асет\r\nBcc: x ', 'phone': '+7 (777) 699-04-37', 'product': 'Qaz Tasymal, Другое'}
        assert clean(ok)['name'] == 'Асет Bcc: x'
        for bad in ({'name': 'A', 'phone': '123'}, {**ok, 'phone': '+77001234567'}, {**ok, 'product': 'other'},
                    {**ok, 'name': '{{7*7}}'}, {**ok, 'name': "a' AND SLEEP(4)--"}, {**ok, 'product': ''}):
            try: clean(bad); raise AssertionError(bad)
            except ValueError: pass
        assert not any(limited('t', 0) for _ in range(5)) and limited('t', 1) and not limited('t', 700)
        page = render_html([('Имя', '<b>x</b>'), ('Комментарий', 'a\nb')])
        assert '&lt;b&gt;x' in page and 'a<br>b' in page and 'Страница' not in page
        print('ok')
    else:
        ThreadingHTTPServer(('127.0.0.1', int(os.environ.get('PORT', 8787))), Handler).serve_forever()
