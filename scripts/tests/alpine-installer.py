"""Exercise the public install dispatch using an ephemeral test-only minisign key.
No network, real root access, or installation commands are used."""
import base64
import hashlib
import os
import pathlib
import subprocess
import tempfile

repo = pathlib.Path(__file__).resolve().parents[2]
source = (repo / "public/install.sh") if (repo / "public/install.sh").exists() else repo / "release-installer-test-input.sh"
original = source.read_text()

def run(*args, **kwargs):
    return subprocess.run(args, check=True, **kwargs)

def executable(path, text):
    path.write_text(text)
    path.chmod(0o755)

def fixture(version, tamper=False, port="2610"):
    with tempfile.TemporaryDirectory() as d:
        root = pathlib.Path(d)
        assets, bin = root / "assets", root / "bin"
        assets.mkdir(); bin.mkdir()
        key, pub = root / "key.pem", root / "pub.der"
        run("openssl", "genpkey", "-algorithm", "ED25519", "-out", str(key), stdout=subprocess.DEVNULL)
        run("openssl", "pkey", "-in", str(key), "-pubout", "-outform", "DER", "-out", str(pub))
        key_id = b"testkey!"
        public = base64.b64encode(b"Ed" + key_id + pub.read_bytes()[-32:]).decode()
        asset = assets / "mpn_linux_amd64"
        executable(asset, f"#!/bin/sh\nif [ \"$1\" = version ]; then echo {version}; exit; fi\nprintf '%s\\n' \"$*\" >> \"$FIXTURE_CALLS\"\n")
        cloud = assets / "mpn-cloud_linux_amd64"
        executable(cloud, f"#!/bin/sh\necho {version}\n")
        sums = assets / "SHA256SUMS"
        sums.write_text("".join(f"{hashlib.sha256(x.read_bytes()).hexdigest()}  {x.name}\n" for x in (asset,cloud)))
        def sign(data):
            inp, out = root / "sign.in", root / "sign.out"
            inp.write_bytes(data)
            run("openssl","pkeyutl","-sign","-rawin","-inkey",str(key),"-in",str(inp),"-out",str(out))
            return out.read_bytes()
        signature = sign(hashlib.blake2b(sums.read_bytes()).digest())
        comment = f"mpn {version}".encode()
        (assets/"SHA256SUMS.minisig").write_text("untrusted comment: fixture\n"+base64.b64encode(b"ED"+key_id+signature).decode()+"\ntrusted comment: "+comment.decode()+"\n"+base64.b64encode(sign(signature+comment)).decode()+"\n")
        if tamper:
            asset.write_text("#!/bin/sh\nexit 0\n")
        executable(bin/"id", "#!/bin/sh\necho 0\n")
        executable(bin/"uname", "#!/bin/sh\ncase \"$1\" in -s) echo Linux;; -m) echo x86_64;; esac\n")
        executable(bin/"rc-service", "#!/bin/sh\nexit 0\n")
        executable(bin/"curl", """#!/bin/sh
set -eu
out=
while [ "$#" -gt 0 ]; do
 case "$1" in -o) out=$2; shift 2;; --proto|--retry) shift 2;; https://*) url=$1; shift;; *) shift;; esac
done
cp "$FIXTURE_ASSETS/${url##*/}" "$out"
""")
        executable(bin/"ip", "#!/bin/sh\necho '1.1.1.1 via 192.0.2.1 src 192.0.2.2'\n")
        executable(bin/"systemctl", "#!/bin/sh\necho 'unexpected systemctl' >&2; exit 78\n")
        osr=root/"os-release"
        osr.write_text("ID=alpine\nVERSION_ID=3.25.1\n")
        # Substitute ONLY fixture paths and test trust anchor. Never modify the production key.
        script=original.replace("/etc/os-release",str(osr)).replace("RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07",public).replace("/etc/mpn-alpine-preview",str(root/"marker")).replace("/usr/local/bin/mpn",str(root/"installed-mpn")).replace('mpn_stats_report / "$SIGNED_VERSION" "$MPN_STATS_EXISTING" >/dev/null 2>&1 || true',":")
        file=root/"install.sh";file.write_text(script)
        call=root/"calls"
        env={**os.environ,"PATH":str(bin)+":"+os.environ["PATH"],"FIXTURE_ASSETS":str(assets),"FIXTURE_CALLS":str(call),"MPN_PANEL_PORT":port,"MPN_VERSION":version}
        r=subprocess.run(["sh",str(file)],env=env,text=True,capture_output=True)
        if version=="1.5.0" and not tamper and port=="2610":
            assert r.returncode==0,(r.stdout,r.stderr)
            assert call.exists() and call.read_text().startswith("alpine-install -cloud-binary "), (r.stdout,r.stderr)
            assert call.read_text().rstrip().endswith(" -apply")
        else:
            assert r.returncode!=0,(r.stdout,r.stderr)
            assert not call.exists(), (r.stdout,r.stderr)
fixture("1.5.0")
fixture("1.4.1")
fixture("1.5.0",tamper=True)
fixture("1.5.0",port="9999")
print("PASS: signed Alpine dispatch, older version refusal, tamper rejection, fixed port")
