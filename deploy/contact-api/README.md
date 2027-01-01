# Contact-form handler

The `/contact` page posts JSON to `/api/contact`. nginx on the web server (157.20.147.236) proxies that to
`contact_api.py` on 127.0.0.1:8087, which emails the enquiry through the company mail server to
`info@earthlinkbroadband.com.pk` (General and Business tabs) or `sales@earthlinkbroadband.com.pk` (Sales tab),
with the visitor as Reply-To. If the request fails, the page falls back to the old "Open Email" button.

## Files on the server

| File | Purpose |
|---|---|
| `/opt/elb-contact/contact_api.py` | this folder's `contact_api.py` |
| `/etc/systemd/system/elb-contact.service` | this folder's unit |
| `/etc/elb-contact.env` | SMTP credentials, root:root 0600, **not in git** |
| `/etc/nginx/conf.d/elb-contact.conf` | `limit_req_zone $binary_remote_addr zone=contact:1m rate=6r/m;` |
| `main.conf` | `location ^~ /api/contact { limit_req zone=contact burst=3 nodelay; ... proxy_pass http://127.0.0.1:8087; }` |

`/etc/elb-contact.env`:

```
SMTP_USER=website@earthlinkbroadband.com.pk
SMTP_PASS=<mailbox password>
FROM_ADDR=website@earthlinkbroadband.com.pk
SMTP_CONNECT=157.20.147.248
```

## Check

```bash
systemctl status elb-contact && journalctl -u elb-contact -n 20
curl -s https://earthlinkbroadband.com.pk/api/contact/health
```

Logs show the IP, tab and result of each submission, never the message.
