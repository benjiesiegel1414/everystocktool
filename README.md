# EveryStockTool.com

Every stock market tool, website and app in one directory.

- `data/tools.txt` and `data/tools-tdt.txt`: one tool per line (`Name|website|What it does|job|price|investor types`)
- `data/config.json`: Google Analytics ID and Search Console verification code
- `scripts/build.mjs`: builds the whole site into `dist/`
- A GitHub Action rebuilds and deploys the site on every push to `main`
