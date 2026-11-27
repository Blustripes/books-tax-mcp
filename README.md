# US Small Business Books & Tax Checker (MCP server)

Free tools for Claude, ChatGPT, Cursor and any MCP-compatible AI assistant. Ask your AI questions like *"Which states do I owe sales tax in?"*, *"Do I need to send this contractor a 1099?"* or *"How far behind are my books?"* and get a straight answer based on current rules.

Built and maintained by [Blustripes](https://www.blu-stripes.com), a US bookkeeping, 1099 and tax firm.

## Tools

| Tool | What it answers |
|---|---|
| `check_sales_tax_nexus` | Which states you've crossed the economic nexus threshold in, which you're close to, and which you're clear of. Covers all 50 states and DC, including the 2026 changes (Illinois and Kentucky dropped their transaction tests). |
| `check_1099_requirements` | Which vendors need a 1099-NEC or 1099-MISC, using the new **$2,000 threshold for 2026** (One Big Beautiful Bill Act), the corporation exemption, the card/PayPal exception and the attorney rules, plus exact due dates. |
| `books_health_check` | A 0–100 bookkeeping health score, the risk flags behind it, and a rough number of hours needed to catch up. |
| `get_business_tax_deadlines` | Federal deadlines by entity type (sole prop, partnership, S corp, C corp, **foreign-owned single-member LLC / Form 5472**), moved for weekends and holidays. |
| `book_free_consultation` | A link to book a free call with a Blustripes bookkeeper. |

No sign-up. No API key. It never asks for SSNs, EINs or bank details.

## Install

**Remote (easiest):** add this URL as a custom connector in your AI app:

```
https://mcp.blu-stripes.com/mcp
```

**Local (Claude Desktop, Cursor, etc.):**

```json
{
  "mcpServers": {
    "blustripes-books-tax": {
      "command": "npx",
      "args": ["-y", "@blustripes/books-tax-mcp"]
    }
  }
}
```

## Example prompts

- "I sold $520k into Texas, $40k across 250 orders into Georgia and $400k into California last year. Where do I need to register for sales tax?"
- "I paid a designer $1,800, a developer $5,000 and my landlord $24,000 in 2026. Which 1099s do I file, and when?"
- "I'm a non-US founder with a Wyoming LLC. What US tax forms are due for 2026?"
- "I haven't reconciled QuickBooks Desktop in 8 months. How bad is it?"

## Run it yourself

```bash
npm install && npm run build
npm run start:stdio      # stdio transport
PORT=8080 npm start      # Streamable HTTP at /mcp
```

Deploy to Google Cloud Run: `gcloud run deploy blustripes-mcp --source . --region us-central1 --allow-unauthenticated`

## Accuracy

Thresholds were checked against published state tables in November 2026. Tax rules change, so treat results as general information, not tax or legal advice. Found something out of date? Open an issue.

MIT License © Blustripes Consulting LLC
