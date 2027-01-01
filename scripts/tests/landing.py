from pathlib import Path
import re
locales = ["", "vi", "de", "es", "fil", "fr", "id", "ja", "ko", "pt-br", "ru", "th", "tr", "zh"]
for locale in locales:
    page = Path("dist", locale, "index.html")
    html = page.read_text()
    assert 'id="lp-resource"' in html, page
    assert ('256 MiB' in html or '256 МиБ' in html or '256 Mio' in html), page
    assert ('512 MiB' in html or '512 МиБ' in html or '512 Mio' in html), page
    assert 'SQLite' in html and 'ionCube' in html and 'TOTP' in html, page
    assert 'Apache' in html and 'Alpine Linux 3.25' in html, page
    assert 'local-dns/' in html and 'account-settings/' in html, page
    assert 'CSV' in html and 'INSERT' in html and 'SQL' in html, page
    assert not re.search(r'<strong>1\s*(GB|GiB|ГБ|ГиБ|Go|Gio)</strong>', html), page
print("All 14 rendered landing pages contain the updated resource profiles and features")
