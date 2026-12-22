#!/usr/bin/env python3
"""Sends new releases of the extensions to Firefox Add-ons.

    python3 tools/firefox-addons.py            send what is missing there
    python3 tools/firefox-addons.py --check    sign in and validate the archives, submit nothing

Needs AMO_KEY and AMO_SECRET (addons.mozilla.org, "Manage API keys").
For each extension the latest GitHub release is compared with the versions Firefox
Add-ons already has; rejected and disabled ones count too and are not sent again.
"""
import base64, hashlib, hmac, io, json, os, re, sys, time, urllib.error, urllib.request, uuid, zipfile

AMO = "https://addons.mozilla.org/api/v5/addons/"
GITHUB = "https://api.github.com/repos/vkardin/"
ADDONS = [
    # repository, tag prefix, id on Firefox Add-ons
    ("video-glow", "v", "{d1eb6dd3-3db2-47b2-8461-7f409fc75cf8}"),
    ("leveler", "v", "{8170d0d4-d145-4045-9cbf-59637e087d27}"),
    ("snapt", "extension-v", "snapt@vkardin.github.io"),
    ("video-drift", "v", "video-drift@vkardin.github.io"),
]
# Snapt has a compiled part, so reviewers need its source and how to build it.
SOURCE = {"snapt": "snapt.wasm is compiled from Rust; everything else in the package is plain, unminified source. "
                   "The source archive is attached. To build: install Python 3 and stable Rust, run "
                   "`rustup target add wasm32-unknown-unknown`, then `python3 extension/build.py` in the root folder "
                   "of the archive. The result is in extension/dist. The package was built on Ubuntu."}


def b64(data):
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def token():
    now = int(time.time())
    parts = [{"alg": "HS256", "typ": "JWT"},
             {"iss": os.environ["AMO_KEY"].strip(), "jti": uuid.uuid4().hex, "iat": now, "exp": now + 120}]
    text = ".".join(b64(json.dumps(p).encode()) for p in parts)
    sign = hmac.new(os.environ["AMO_SECRET"].strip().encode(), text.encode(), hashlib.sha256).digest()
    return f"{text}.{b64(sign)}"


def fetch(url, headers=None):
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers or {}), timeout=120) as r:
        return r.read()


def amo(method, path, body=None, files=None):
    headers = {"Authorization": "JWT " + token(), "User-Agent": "vkardin-releases"}
    data = None
    if files:
        mark = uuid.uuid4().hex
        out = io.BytesIO()
        for name, value in (body or {}).items():
            out.write(f'--{mark}\r\nContent-Disposition: form-data; name="{name}"\r\n\r\n{value}\r\n'.encode())
        for name, (filename, content) in files.items():
            out.write(f'--{mark}\r\nContent-Disposition: form-data; name="{name}"; filename="{filename}"\r\n'
                      f"Content-Type: application/zip\r\n\r\n".encode() + content + b"\r\n")
        out.write(f"--{mark}--\r\n".encode())
        data, headers["Content-Type"] = out.getvalue(), f"multipart/form-data; boundary={mark}"
    elif body is not None:
        data, headers["Content-Type"] = json.dumps(body).encode(), "application/json"
    request = urllib.request.Request(path if path.startswith("http") else AMO + path, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(request, timeout=180) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"{method} {path}: {e.code} {e.read().decode(errors='replace')[:600]}") from None


def latest(repo, prefix):
    headers = {"Accept": "application/vnd.github+json"}
    if os.environ.get("GITHUB_TOKEN"):
        headers["Authorization"] = "Bearer " + os.environ["GITHUB_TOKEN"]
    found = []
    for r in json.loads(fetch(GITHUB + repo + "/releases?per_page=50", headers)):
        m = re.fullmatch(re.escape(prefix) + r"(\d+(?:\.\d+)+)", r["tag_name"])
        packs = [a for a in r["assets"] if "firefox" in a["name"] and a["name"].endswith(".zip")]
        if m and packs and not r["draft"] and not r["prerelease"]:
            found.append((tuple(map(int, m[1].split("."))), m[1], r, packs[0]))
    if not found:
        raise RuntimeError("no release with a Firefox archive")
    return max(found, key=lambda x: x[0])[1:]


def known(guid):
    url, versions = f"addon/{guid}/versions/?filter=all_with_unlisted&page_size=50", set()
    while url:
        page = amo("GET", url)
        versions |= {v["version"] for v in page["results"]}
        url = page["next"]
    return versions


def send(repo, prefix, guid, check):
    version, release, pack = latest(repo, prefix)
    if version in known(guid) and not check:
        return f"{version} is already there"
    archive = fetch(pack["browser_download_url"])
    manifest = json.loads(zipfile.ZipFile(io.BytesIO(archive)).read("manifest.json"))
    if (manifest["version"], manifest["browser_specific_settings"]["gecko"]["id"]) != (version, guid):
        raise RuntimeError("the archive does not match the release")
    up = amo("POST", "upload/", {"channel": "listed"}, {"upload": (pack["name"], archive)})
    for _ in range(60):
        if up["processed"]:
            break
        time.sleep(5)
        up = amo("GET", f"upload/{up['uuid']}/")
    if not up["processed"] or not up["valid"]:
        raise RuntimeError("validation: " + json.dumps(up.get("validation"))[:1500])
    if check:
        return f"{version} passes validation, nothing submitted"
    if repo in SOURCE:
        source = fetch(f"https://github.com/vkardin/{repo}/archive/refs/tags/{release['tag_name']}.zip")
        made = amo("POST", f"addon/{guid}/versions/", {"upload": up["uuid"], "approval_notes": SOURCE[repo]},
                   {"source": (f"{repo}-source-{version}.zip", source)})
    else:
        made = amo("POST", f"addon/{guid}/versions/", {"upload": up["uuid"]})
    notes = (release["body"] or "").split("**Full Changelog**")[0].strip()
    if notes:
        amo("PATCH", f"addon/{guid}/versions/{made['id']}/", {"release_notes": {"en-US": notes[:3000]}})
    return f"{version} sent for review"


def main():
    if not (os.environ.get("AMO_KEY") and os.environ.get("AMO_SECRET")):
        print("::warning::AMO_KEY and AMO_SECRET are not set, nothing to do")
        return
    check, failed = "--check" in sys.argv, False
    for repo, prefix, guid in ADDONS:
        try:
            print(f"{repo}: {send(repo, prefix, guid, check)}", flush=True)
        except Exception as e:
            failed = True
            print(f"::error::{repo}: {e}", flush=True)
    sys.exit(failed)


if __name__ == "__main__":
    main()
