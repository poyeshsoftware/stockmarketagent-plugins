# StockMarketAgent Research

A share price changes every day. The filing behind a valuation may be months old. These three workflows keep the dates and sources visible while you investigate a US company.

| Workflow | Example question |
| --- | --- |
| Filing check | Where did Apple report its latest full-year operating cash flow? Show the fiscal year, currency and filing date. |
| Company comparison | Compare Apple's and Microsoft's full-year operating margins. How far apart are the reporting dates? |
| Valuation review | What could invalidate Apple's latest published valuation? Which assumptions matter most? |

## Connect your account

Connect the StockMarketAgent server and sign in through the browser. Review the requested permissions before granting access. The research workflows use stock, report, screener and calculator data. They do not need private holdings or account changes.

The remote server also offers account management tools with separate permissions. Leave those permissions off for research. If you already connected the same URL, check which connection is active to avoid duplicate tools. Never paste passwords or access tokens into a conversation.

See [Claude setup](https://stockmarketagent.ai/en/mcp/claude), [Codex setup](https://stockmarketagent.ai/en/mcp/openai-codex) and the [research tool guide](https://stockmarketagent.ai/en/mcp) for supported clients, access and quotas.

## Data sent when you use a tool

The client sends the selected tool and its arguments to the [research server](https://api.stockmarketagent.ai/api/mcp) after sign-in. These can include tickers, dates, search terms, screening criteria and calculation inputs. The server returns the requested data to the client. A source link can lead to the SEC or an issuer website. The package contains instructions and configuration and runs no local scripts or hooks. See the [privacy policy](https://stockmarketagent.ai/en/legal/privacy) for how the service handles data.

## What to check in an answer

Look for a fiscal period, a source link and the date of the estimate or quote. A disclosed result, a management forecast and a modeled value have different meanings. Availability depends on coverage, access and reporting dates. If a number cannot be reconciled, open the filing before relying on it.

## Ratings and conflicts of interest

Each published report gives every reader the same buy, hold or sell rating. These ratings do not constitute personal investment advice. They do not reflect your finances, goals or tolerance for risk. StockMarketAgent does not execute trades.

We receive no payment to promote securities or assign ratings. We do not accept sponsored coverage. Our automated research system holds no positions. People who work on StockMarketAgent may hold positions in securities we cover. We do not publish a verified register of their personal holdings.

See our [editorial policy](https://stockmarketagent.ai/en/editorial-guidelines) and [investment disclaimer](https://stockmarketagent.ai/en/legal/disclaimer). The plugin cannot place orders or transfer money.

[Website](https://stockmarketagent.ai/) · [Support](https://stockmarketagent.ai/en/support) · [Privacy](https://stockmarketagent.ai/en/legal/privacy) · [Terms](https://stockmarketagent.ai/en/legal/terms)
