
#!/usr/bin/env python3
"""
pyhack.py - a recon/scan toolkit. Use only on stuff you own or have permission for.
Deps: pip install requests dnspython python-whois beautifulsoup4
"""
import argparse, socket, ssl, subprocess, sys, json, re, time
from concurrent.futures import ThreadPoolExecutor, as_completed

import requests
import dns.resolver
import whois
from bs4 import BeautifulSoup

BANNER = r"""
        _   _
 _ __ _  | | | | __ _  ___| | __
| '_ \ '_ \| |_| |/ _` |/ __| |/ /
| |_) | | | |  _  | (_| | (__|   <
| .__/|_| |_|_| |_|\__,_|\___|_|\_\
   python that pretends to hack anything
"""

# ---------- 1. DNS recon ----------
def dns_recon(domain):
    out = {"domain": domain, "A": [], "MX": [], "TXT": [], "NS": []}
    for rtype in ("A", "MX", "TXT", "NS"):
        try:
            answers = dns.resolver.resolve(domain, rtype, lifetime=5)
            out[rtype] = [str(a) for a in answers]
        except Exception:
            pass
    return out

# ---------- 2. WHOIS ----------
def whois_lookup(domain):
    try:
        w = whois.whois(domain)
        return {k: str(v) for k, v in w.items() if v}
    except Exception as e:
        return {"error": str(e)}

# ---------- 3. Subdomain brute ----------
SUBS = ["www","mail","api","dev","staging","test","admin","vpn","ftp","git","portal","db","cdn","shop"]

def subdomain_scan(domain):
    found = []
    def check(sub):
        host = f"{sub}.{domain}"
        try:
            ip = socket.gethostbyname(host)
            return (host, ip)
        except socket.gaierror:
            return None
    with ThreadPoolExecutor(max_workers=20) as ex:
        for r in ex.map(check, SUBS):
            if r: found.append(r)
    return found

# ---------- 4. Port scan ----------
COMMON_PORTS = ²¹ ²² ²³ ²⁵ ⁵³ ⁸⁰ ¹¹⁰ ¹⁴³ ⁴⁴³ ⁴⁴⁵ ³³⁰⁶ ³³⁸⁹ ⁵⁴³² ⁶³⁷⁹ ⁸⁰⁸⁰ ⁸⁴⁴³ ⁹²⁰⁰ ²⁷⁰¹⁷

def port_scan(host, ports=COMMON_PORTS, timeout=0.7):
    open_ports = []
    def probe(p):
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        s.settimeout(timeout)
        try:
            if s.connect_ex((host, p)) == 0:
                try:
                    s.settimeout(1.0)
                    banner = s.recv(128).decode(errors="ignore").strip()
                except Exception:
                    banner = ""
                return (p, banner)
        finally:
            s.close()
        return None
    with ThreadPoolExecutor(max_workers=40) as ex:
        for r in ex.map(probe, ports):
            if r: open_ports.append(r)
    return open_ports

# ---------- 5. TLS cert grab ----------

def tls_info(host, port=443):
    try:
        ctx = ssl.create_default_context()
        ctx.check_hostname = False
        ctx.verify_mode = ssl.CERT_NONE

        with socket.create_connection((host, port), timeout=5) as sock:
            with ctx.wrap_socket(sock, server_hostname=host) as ss:
                cert = ss.getpeercert()

                return {
                    "subject": cert.get("subject"),
                    "issuer": cert.get("issuer"),
                    "notAfter": cert.get("notAfter"),
                    "SAN": cert.get("subjectAltName")
                }

    except Exception as e:
        return {"error": str(e)}


# ---------- 6. HTTP fingerprint + headers ----------

def http_probe(url):
    try:
        r = requests.get(
            url,
            timeout=6,
            verify=False,
            allow_redirects=True
        )

        return {
            "url": r.url,
            "status": r.status_code,
            "server": r.headers.get("Server"),
            "powered_by": r.headers.get("X-Powered-By"),
            "cookies": list(r.cookies.keys()),
            "length": len(r.content)
        }

    except Exception as e:
        return {
            "url": url,
            "error": str(e)
        }


# ---------- 7. Crawl for links/forms/emails ----------

def crawl(base, depth=1):
    seen, links, forms, emails = set(), set(), [], set()
    to_visit = [base]

    for _ in range(depth):
        nxt = []

        for u in to_visit:
            if u in seen:
                continue

            seen.add(u)

            try:
                r = requests.get(u, timeout=6, verify=False)
            except Exception:
                continue

            soup = BeautifulSoup(r.text, "html.parser")

            for a in soup.find_all("a", href=True):
                href = requests.compat.urljoin(u, a["href"])

                if base.split("//")[1].split("/")[0] in href:
                    links.add(href)
                    nxt.append(href)

            for f in soup.find_all("form"):
                forms.append({
                    "action": f.get("action"),
                    "method": f.get("method"),
                    "inputs": [
                        i.get("name")
                        for i in f.find_all("input")
                    ]
                })

            for m in re.findall(
                r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}",
                r.text
            ):
                emails.add(m)

        to_visit = nxt

    return {
        "links": sorted(links),
        "forms": forms,
        "emails": sorted(emails)
    }


# ---------- 8. Directory brute ----------

DIRS = [
    "admin",
    "login",
    "api",
    "backup",
    ".git",
    "config",
    "uploads",
    "robots.txt",
    ".env",
    "wp-admin",
    "phpinfo.php"
]


def dir_brute(base):
    hits = []

    def check(d):
        url = f"{base.rstrip('/')}/{d}"

        try:
            r = requests.get(
                url,
                timeout=5,
                verify=False,
                allow_redirects=False
            )

            if r.status_code in (200, 301, 302, 401, 403):
                return (url, r.status_code)

        except Exception:
            pass

        return None

    with ThreadPoolExecutor(max_workers=20) as ex:
        for r in ex.map(check, DIRS):
            if r:
                hits.append(r)

    return hits


# ---------- 9. Basic SQLi probe ----------

def sqli_probe(base):
    """Hits common params with a quote and looks for SQL error strings."""

    payload = "'"

    errors = [
        "you have an error in your sql",
        "warning: mysql",
        "unclosed quotation",
        "quoted string not properly terminated",
        "microsoft ole db",
        "postgresql"
    ]

    findings = []

    for path in ("/", "/search", "/product", "/item"):
        url = f"{base.rstrip('/')}{path}"

        try:
            r = requests.get(
                url,
                params={"id": payload, "q": payload},
                timeout=6,
                verify=False
            )

            body = r.text.lower()

            if any(e in body for e in errors):
                findings.append({
                    "url": r.url,
                    "evidence": "SQL error string in response"
                })

        except Exception:
            pass

    return findings


# ---------- orchestrator ----------

def run_all(target):
    target = target.replace("http://", "").replace("https://", "").strip("/")
    base = f"https://{target}"

    report = {
        "target": target,
        "ts": time.ctime()
    }

    print("[] DNS recon")
    report["dns"] = dns_recon(target)

    print("[] WHOIS")
    report["whois"] = whois_lookup(target)

    print("[] Subdomains")
    report["subdomains"] = subdomain_scan(target)

    print("[] Ports")
    report["ports"] = port_scan(target)

    print("[] TLS")
    report["tls"] = tls_info(target)

    print("[] HTTP")
    report["http"] = http_probe(base)

    print("[] Crawl")
    report["crawl"] = crawl(base)

    print("[] Dirs")
    report["dirs"] = dir_brute(base)

    print("[*] SQLi probe")
    report["sqli"] = sqli_probe(base)

    return report


def main():
    print(BANNER)

    p = argparse.ArgumentParser(description="recon toolkit")

    # Your original code ends here.
    # Send the remaining lines to complete main().
