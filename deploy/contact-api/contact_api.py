#!/usr/bin/python3 -I
"""Contact-form handler for earthlinkbroadband.com.pk.

Receives the JSON the /contact page posts to /api/contact (nginx proxies it here) and emails it through the
company mail server to info@ or sales@. Standard library only; runs under systemd (elb-contact.service).

Abuse controls: recipients are fixed here (the visitor never chooses one), so this cannot send mail to
outsiders; honeypot field; length caps; CR/LF stripped from anything that lands in a header; per-IP and daily
limits in memory, on top of nginx limit_req. Message content is never logged.
"""
import json
import os
import re
import smtplib
import ssl
import sys
import threading
import time
from collections import defaultdict, deque
from email.message import EmailMessage
from email.utils import formataddr, make_msgid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

LISTEN = ("127.0.0.1", int(os.environ.get("LISTEN_PORT", "8087")))
SMTP_HOST = os.environ.get("SMTP_HOST", "mail.earthlinkbroadband.com.pk")   # name checked on the TLS cert
SMTP_CONNECT = os.environ.get("SMTP_CONNECT", SMTP_HOST)                      # address actually dialled
SMTP_PORT = int(os.environ.get("SMTP_PORT", "587"))
SMTP_USER = os.environ.get("SMTP_USER", "")
SMTP_PASS = os.environ.get("SMTP_PASS", "")
FROM_ADDR = os.environ.get("FROM_ADDR", SMTP_USER)
TO_SALES = "sales@earthlinkbroadband.com.pk"
TO_INFO = "info@earthlinkbroadband.com.pk"
COMPANY = "EARTHLINK BROADBAND (PVT.) LTD."

PER_IP = (5, 3600)        # 5 messages per IP per hour
GLOBAL = (200, 86400)     # 200 messages per day in total
MAX_BODY = 16 * 1024

LIMITS = {"fullName": 120, "companyName": 160, "email": 200, "phone": 40, "city": 80,
          "service": 160, "bandwidth": 120, "message": 5000}
EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
TAB_LABEL = {"sales": "Sales Inquiry", "business": "Enterprise Connectivity Inquiry", "general": "General Inquiry"}

_lock = threading.Lock()
_by_ip = defaultdict(deque)
_all = deque()


def log(*a):
    print(*a, file=sys.stderr, flush=True)


def _allow(ip):
    now = time.time()
    with _lock:
        for q, (n, win) in ((_by_ip[ip], PER_IP), (_all, GLOBAL)):
            while q and q[0] < now - win:
                q.popleft()
            if len(q) >= n:
                return False
        _by_ip[ip].append(now)
        _all.append(now)
        return True


def one_line(s):
    return re.sub(r"[\r\n\t]+", " ", s).strip()


def clean(data):
    out = {}
    for k, cap in LIMITS.items():
        v = data.get(k, "")
        if not isinstance(v, str):
            v = ""
        v = v.strip()
        if k != "message":
            v = one_line(v)
        if len(v) > cap:
            raise ValueError("%s is too long" % k)
        out[k] = v
    tab = data.get("tab")
    out["tab"] = tab if tab in TAB_LABEL else "general"
    return out


def validate(f):
    missing = [k for k in ("fullName", "email", "phone", "city", "message") if not f[k]]
    if f["tab"] in ("business", "sales") and not f["companyName"]:
        missing.append("companyName")
    if missing:
        raise ValueError("missing: " + ", ".join(missing))
    if not EMAIL_RE.match(f["email"]):
        raise ValueError("invalid email")


def build(f, ip):
    label = TAB_LABEL[f["tab"]]
    enterprise = f["tab"] in ("business", "sales")
    lines = [
        "%s - %s (sent from the website contact form)" % (COMPANY, label),
        "",
        "Name:          %s" % f["fullName"],
        "Organization:  %s" % (f["companyName"] or "N/A"),
        "Email:         %s" % f["email"],
        "Phone:         %s" % f["phone"],
        "City:          %s" % f["city"],
    ]
    if enterprise:
        lines += ["Solution:      %s" % (f["service"] or "N/A"),
                  "Capacity:      %s" % (f["bandwidth"] or "N/A")]
    lines += ["", "Details:", f["message"], "",
              "-- ", "Reply to this email to answer the customer directly.",
              "Sender IP: %s  |  https://earthlinkbroadband.com.pk/contact/" % ip]
    m = EmailMessage()
    m["From"] = formataddr(("EARTHLINK Website", FROM_ADDR))
    m["To"] = TO_SALES if f["tab"] == "sales" else TO_INFO
    m["Reply-To"] = formataddr((f["fullName"], f["email"]))
    m["Subject"] = "[Website - %s] %s (%s)" % (label, f["companyName"] or f["fullName"], f["city"])
    m["Message-ID"] = make_msgid(domain="earthlinkbroadband.com.pk")
    m.set_content("\n".join(lines))
    return m


def send(msg):
    ctx = ssl.create_default_context()
    with smtplib.SMTP(SMTP_CONNECT, SMTP_PORT, timeout=20) as s:
        s._host = SMTP_HOST            # verify the certificate against the mail name, not the dialled address
        s.ehlo()
        s.starttls(context=ctx)
        s.ehlo()
        s.login(SMTP_USER, SMTP_PASS)
        s.send_message(msg)


class Handler(BaseHTTPRequestHandler):
    server_version = "elb-contact"
    sys_version = ""

    def log_message(self, *a):
        pass

    def _reply(self, code, obj):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        ip = self.headers.get("X-Real-IP", self.client_address[0])
        if self.path.split("?")[0] != "/api/contact":
            return self._reply(404, {"ok": False, "error": "not found"})
        try:
            n = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            n = 0
        if n <= 0 or n > MAX_BODY:
            return self._reply(413, {"ok": False, "error": "bad size"})
        try:
            data = json.loads(self.rfile.read(n))
            if not isinstance(data, dict):
                raise ValueError("bad json")
        except ValueError:
            return self._reply(400, {"ok": False, "error": "bad request"})
        if data.get("website"):                      # honeypot: humans never see this field
            log("contact: honeypot ip=%s" % ip)
            return self._reply(200, {"ok": True})
        try:
            f = clean(data)
            validate(f)
        except ValueError as e:
            return self._reply(400, {"ok": False, "error": str(e)})
        if not _allow(ip):
            log("contact: rate-limited ip=%s" % ip)
            return self._reply(429, {"ok": False, "error": "too many requests"})
        try:
            send(build(f, ip))
        except Exception as e:                       # noqa: BLE001 - report any SMTP failure to the page
            log("contact: SEND FAILED ip=%s tab=%s: %s" % (ip, f["tab"], e))
            return self._reply(502, {"ok": False, "error": "send failed"})
        log("contact: sent ip=%s tab=%s" % (ip, f["tab"]))
        return self._reply(200, {"ok": True})

    def do_GET(self):
        if self.path == "/api/contact/health":
            return self._reply(200, {"ok": True})
        return self._reply(405, {"ok": False, "error": "POST only"})


if __name__ == "__main__":
    if not (SMTP_USER and SMTP_PASS):
        sys.exit("SMTP_USER / SMTP_PASS not set (EnvironmentFile /etc/elb-contact.env)")
    log("elb-contact listening on %s:%d, smtp %s:%d" % (LISTEN + (SMTP_CONNECT, SMTP_PORT)))
    ThreadingHTTPServer(LISTEN, Handler).serve_forever()
