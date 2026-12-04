"""Read-only source/PDF snapshot review; does not infer legal validity."""
import argparse
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
HOSTS = {'vanban.chinhphu.vn', 'datafiles.chinhphu.vn', 'congbao.chinhphu.vn'}


def check(url, expected, pdf=False):
    result = {'url': url, 'expectedSHA256': expected}
    try:
        if urlsplit(url).scheme != 'https' or urlsplit(url).hostname not in HOSTS:
            raise ValueError('URL outside approved source hosts')
        with urlopen(Request(url, headers={'User-Agent': 'LUPVEX-source-review/1.2'}), timeout=45) as response:
            if urlsplit(response.url).hostname not in HOSTS:
                raise ValueError('Redirect outside approved source hosts')
            content = response.read(80 * 1024 * 1024 + 1)
            if len(content) > 80 * 1024 * 1024:
                raise ValueError('Response exceeds 80 MiB review limit')
        digest = hashlib.sha256(content).hexdigest()
        result.update(sizeBytes=len(content), sha256=digest, matchesSnapshot=digest == expected)
        if pdf:
            result['pdfHeaderValid'] = content.startswith(b'%PDF')
        result['status'] = 'checked'
    except Exception as exc:
        result.update(status='error', error=str(exc))
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    output = args.output.resolve()
    if ROOT == output or ROOT in output.parents:
        parser.error('Write the review report outside the source tree to preserve its snapshot')
    catalog = json.loads((ROOT / 'public/data/planning.json').read_text())
    rows = []
    for record in catalog['records']:
        checks = [check(record['sourceUrl'], record['sourceHtmlSHA256'])]
        for attachment in record['attachments']:
            checks.append(check(attachment['url'], attachment['sha256'], pdf=True))
        if record['effectiveEvidence']:
            evidence = record['effectiveEvidence']
            checks.append(check(evidence['url'], evidence['sourceHtmlSHA256']))
        rows.append({'id': record['id'], 'checks': checks})
        print(record['number'], ':', len(checks), 'checks completed', flush=True)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps({
        'reviewedAt': datetime.now(timezone.utc).isoformat(),
        'note': 'Hash differences require manual review; this report does not establish legal validity.',
        'records': rows,
    }, ensure_ascii=False, indent=2))
    print('Review saved:', output)


if __name__ == '__main__':
    main()
