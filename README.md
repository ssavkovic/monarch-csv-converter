# monarch-csv-converter
monarch-csv-converter
A lightweight, privacy‑first web tool that converts CSV transaction exports from Canadian banks into the Monarch Money import format.
All processing happens entirely in your browser — no data is uploaded, stored, or transmitted anywhere.


## How it works
1. Export your transactions as a CSV file from your bank
2. Open the web page
3. Load your CSV file
4. Review the parsed transactions
5. Download the converted Monarch‑compatible CSV
6. Import it into Monarch Money

This tool is ideal for users who want to manually import transactions without providing their bank user account login to 3rd party tools.

## Supported Banks (current)
The converter currently supports CSV exports from:
- TD Canada Trust
- Scotiabank
- CIBC

Additional banks can be added easily as long as sample CSV formats are available.

## Privacy & Data Handling
Your data never leaves your machine.
- No uploads
- No servers
- No analytics
- No network requests

Everything runs locally in your browser using client‑side JavaScript. This ensures your financial information stays fully private and under your control.

The tool uses a simple mapping layer to translate each bank’s CSV structure into Monarch’s required fields.

## Roadmap
- Add support for automatic bank format recognition
- Add support for more Canadian banks
- Add U.S. banks if sample CSVs are provided

If you want to contribute, feel free to open a PR or issue.