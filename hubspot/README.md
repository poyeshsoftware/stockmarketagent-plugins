# StockMarketAgent Research for Breeze

This user-level HubSpot app is in publisher testing. A Marketplace listing is pending eligibility. Each user connects a StockMarketAgent account. Coverage and usage limits depend on the [plan](https://stockmarketagent.ai/en/pricing).

## Before a customer meeting

Choose **StockMarketAgent Research** as the source in Breeze. Try this request.

> Use only StockMarketAgent Research. Resolve MSFT with `resolve_ticker`. Use `resolve_report_sources` with MSFT to find the Form 10-K cited in the latest published report. Give me the company name, filing date from the source title and direct SEC link. Say if you cannot verify it. Use only public company information.

A report cites the evidence available when it was published. Check [EDGAR](https://www.sec.gov/edgar/search/) for later filings. The separate `get_sec_filings` index can omit filings. An empty result means the index has no matching entries.

Check the company, fiscal period and filing link before using an answer. Reports are dated and can change. If a filing or report is unavailable, ask Breeze to identify what it could verify. StockMarketAgent provides general research and does not place trades or give personalized investment advice.

## Connect and disconnect

1. If your business has a pilot invitation, [start the installation](https://api.stockmarketagent.ai/api/v1/hubspot/install). Choose an account where you can install apps and use Breeze. Review and approve access. HubSpot's base OAuth permission includes the primary domain and account user emails. The app requests no CRM object scopes.
2. In HubSpot, open **Connected Apps** and find the StockMarketAgent Research MCP server. If it is missing, [contact support](https://stockmarketagent.ai/en/support) to confirm your portal is enabled for testing. Choose **Connect and add**. Sign in to StockMarketAgent. Verify that only stock and report reads are checked before authorizing.
3. In Breeze, choose StockMarketAgent Research and try the example above. Supply a public company name or ticker. Keep personal contact and deal details out of company searches.
4. To stop future lookups, revoke the grant in StockMarketAgent’s connected applications and [remove the app in HubSpot](https://knowledge.hubspot.com/integrations/connect-apps-to-hubspot). Removing access leaves existing Breeze conversations in HubSpot. If a grant expires, reconnect before running another lookup.

## What the connector can do

| Task | Example tools | Access |
|---|---|---|
| Verify a prospect's identity and recent disclosures | `resolve_ticker`, `get_sec_filings` | Read only |
| Prepare questions about revenue, margins and guidance | `get_financial_statements`, `get_business_segments_and_kpis`, `get_earnings_call_guidance` | Read only |
| Check the evidence behind a company briefing | `get_latest_research_report`, `get_report_section`, `resolve_report_sources` | Read only |

The server receives the tool arguments and returns research to HubSpot. The connector does not read contact records, change deals, access private portfolios or edit saved research. [MCP guide](https://stockmarketagent.ai/en/mcp) · [Privacy](https://stockmarketagent.ai/en/legal/privacy) · [Support](https://stockmarketagent.ai/en/support)

## Publisher checks

HubSpot installation and the MCP connection use separate OAuth clients.

* The installer starts at `https://api.stockmarketagent.ai/api/v1/hubspot/install`. The app callback is `https://api.stockmarketagent.ai/api/v1/hubspot/callback`. The Go service checks browser state, exchanges the authorization code and discards the unused HubSpot tokens. Store HubSpot credentials only in the private service environment.
* The MCP component uses a public client ID bound to HubSpot's exact callback, `https://oauth-redirect.hubspot.com/callback/mcp_server`. The remote server implements S256 PKCE, refresh and revocation. The two requested scopes are `stocks:read` and `reports:read`.

From this directory, run `node --test project.test.mjs` and `hs project validate --account <publisher>`. Set `CHECK_LIVE=1` for the public discovery and access checks. These tests never create accounts or grants. Confirm the publisher account before uploading with `hs project upload --account <publisher>`.

For review, enable the MCP feature for a permitted installation in the developer portal. Run **Test connection**, then record the configuration, connection and a successful filing lookup in Breeze. Confirm the citation opens the expected filing. Complete the [security review and listing requirements](https://developers.hubspot.com/docs/apps/developer-platform/list-apps/mcp-server-listing-requirements) before advertising Marketplace availability.
