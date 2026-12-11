set -euo pipefail
cd "$(dirname "$0")"
mkdir -p source
curl -fsSL --retry 3 https://codeload.github.com/orcoszx/api-pgsoft-node/tar.gz/11b95e29efaf6120d434ffbef5d0965c7a4e343d | tar xz -C source --strip-components=1 --wildcards '*/dist/public/*' '*/src/controllers/*' '*/src/jsons/*' '*/src/routes.ts' '*/seed2.sql' '*/seed3.sql'
mkdir -p public
cp -r source/dist/public/{[0-9]*,shared,tools,favicon,g} public/
cp index.html classic.html demo.js public/
cp -r theme public/
python3 prepare.py
python3 repair-texture.py
python3 compress.py
