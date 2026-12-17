export type DocSection = { title: string; text: string; items?: string[] };
export type DocArticle = { id: string; title: string; category: string; description: string; sections: DocSection[] };

export const documentation: DocArticle[] = [
  { id: 'introduction', title: 'Introduction', category: 'GETTING STARTED', description: 'Your guide to the Vytron intelligence ecosystem. Explore the markets, uncover connections, and turn complex data into a clearer picture.', sections: [
    { title: 'What is Vytron?', text: 'Vytron is a proprietary cryptocurrency intelligence platform, not open-source software. It unifies market analytics, token discovery, blockchain exploration, risk investigation, and interactive 3D visualization. Instead of switching between disconnected tools, you can explore these capabilities in a shared environment.' },
    { title: 'A connected intelligence ecosystem', text: 'Move from a broad market view to an individual token, follow on-chain relationships, and investigate the signals behind a move. The source includes market dashboards, spatial exploration, analytical detectors, and wallet-focused tools.' },
    { title: 'How to use this documentation', text: 'Start with the quickstart, then explore the platform modules. Developer guides explain the source architecture and configuration. This documentation describes the supplied V2 source snapshot; connected services and deployment readiness have not been independently verified.' },
  ] },
  { id: 'quickstart', title: 'Quickstart', category: 'GETTING STARTED', description: 'Get oriented in the platform, then follow the workflow that matches your research.', sections: [
    { title: '01 · Explore the market', text: 'Open Markets in the Vytron application. Search for an asset and review its price, market capitalization, volume, and available historical information. Check the source and freshness of data before interpreting a change.' },
    { title: '02 · Investigate a token', text: 'Use Tokens or Token Swarm to narrow your search. Open a token detail view and compare its market activity with available classification and risk signals.' },
    { title: '03 · Add intelligence layers', text: 'Explore the 3D Universe for spatial relationships, the swarm tools for analytical context, and Scam Defense for contract and liquidity indicators. No single signal should determine a financial decision.' },
    { title: '04 · Follow what matters', text: 'Use wallet lookup and alert-oriented tools to follow addresses and price conditions. Availability and delivery depend on the services configured in your deployment.' },
  ] },
  { id: 'concepts', title: 'Core concepts', category: 'GETTING STARTED', description: 'Understand the language of markets, entities, signals, and spatial intelligence.', sections: [
    { title: 'Assets and entities', text: 'Assets are the digital tokens you research. On-chain entities represent addresses, wallets, contracts, tokens, or collections. Relationships connect those entities through indexed blockchain activity.' },
    { title: 'Signals, not predictions', text: 'Detectors interpret conditions such as momentum, volatility, divergence, and risk. A signal is context for investigation, not a guarantee of a future market outcome.' },
    { title: 'Data provenance', text: 'Market providers, RPC endpoints, and indexed records serve different purposes. Coverage, freshness, and availability can vary. Cached, sample, and simulated values must not be confused with live market data.' },
  ] },
  { id: 'universe', title: '3D Universe', category: 'PLATFORM MODULES', description: 'Explore market and blockchain relationships in an interactive spatial environment.', sections: [
    { title: 'Spatial exploration', text: 'The source uses Three.js and React Three Fiber to render browser-based 3D scenes, including a universe, trading atlas, and token-focused views. These views provide another way to investigate the ecosystem alongside conventional charts.' },
    { title: 'Flight controls', text: 'The shared flight-control implementation supports the following keyboard inputs. Controls may differ between individual scenes.', items: ['W / Up arrow — move forward', 'S / Down arrow — move backward', 'A / Left arrow — move left', 'D / Right arrow — move right', 'E / Space — ascend', 'Q — descend'] },
    { title: 'Browser considerations', text: 'Rendering performance depends on the device and graphics support. Experimental hand tracking requires camera permission and a compatible browser; it is separate from standard keyboard navigation.' },
  ] },
  { id: 'swarm', title: 'Swarm Intelligence', category: 'PLATFORM MODULES', description: 'Specialized analytical tools and on-chain workers, each with a focused role.', sections: [
    { title: 'Market detectors', text: 'The project overview names seven analytical detectors. They examine market conditions rather than guaranteeing outcomes.', items: ['Trend Scout — trend and momentum', 'Reversal Hunter — potential reversals', 'Breakout Sentinel — breakout and range behavior', 'Correlation Mapper — asset relationships', 'Volatility Watch — volatility conditions', 'Divergence Desk — divergence signals', 'Risk Oracle — risk-oriented signals'] },
    { title: 'On-chain worker roles', text: 'The on-chain role catalogue is a distinct system: Scouts ingest new activity; Archivists backfill history; Prospectors discover tokens and collections; Classifiers resolve addresses; Cartographers map holders; Sentinels monitor node health; Analysts surface anomalies; Fallback workers take over failing roles.' },
    { title: 'Reading activity', text: 'Worker status, completed jobs, failures, backlog, and latency describe operational activity. Logical roster size is not a count of simultaneous network requests or independent AI models.' },
  ] },
  { id: 'tokens', title: 'Token Swarm', category: 'PLATFORM MODULES', description: 'Discover assets and build a token-focused research workflow.', sections: [
    { title: 'Discovery and classification', text: 'Token Swarm brings token discovery, classification, and monitoring into a focused intelligence area. Use it alongside the token catalogue and market views to investigate an asset in context.' },
    { title: 'Cross-check identity', text: 'Symbols are not unique. Check a token’s network and contract address before treating two records as the same asset. Review liquidity, trading activity, and source coverage together.' },
  ] },
  { id: 'markets', title: 'Token Markets', category: 'PLATFORM MODULES', description: 'Price discovery, historical charts, and technical-analysis tools.', sections: [
    { title: 'Market information', text: 'Market views cover available prices, capitalization, trading volume, price changes, and historical trends. The source references CoinGecko and CoinPaprika catalogues and Binance streaming feeds; availability is provider-dependent.' },
    { title: 'Professional chart tools', text: 'The chart-analysis source includes SMA, EMA, Bollinger Bands, RSI, MACD, VWAP, Heikin-Ashi conversion, candlestick-pattern detection, support and resistance, and Fibonacci levels. Indicators depend on sufficient candle history.' },
    { title: 'Order workflows', text: 'The order schema includes market, limit, stop-loss, and take-profit types. The source also contains a device-local paper desk. An order interface does not establish live exchange execution or custody; confirm the active mode before using it.' },
  ] },
  { id: 'blockchain', title: 'Blockchain Engine', category: 'PLATFORM MODULES', description: 'Network connectivity and indexed blockchain activity behind the intelligence views.', sections: [
    { title: 'RPC connectivity', text: 'The engine source communicates with blockchain RPC endpoints to obtain network information. Endpoint pools and health tracking support connectivity and failover. Network coverage depends on configured endpoints.' },
    { title: 'Indexing pipeline', text: 'Live ingestion follows the chain tip while backfill workers walk historical blocks. Classification and holder mapping enrich discovered addresses and relationships for exploration.' },
    { title: 'Operational limits', text: 'Block lag, provider errors, indexing progress, and endpoint health affect what the interface can show. Missing data should be treated as unavailable, not as evidence that no activity occurred.' },
  ] },
  { id: 'briefing', title: 'AI Market Briefing', category: 'PLATFORM MODULES', description: 'Readable summaries that help organize market information and analytical context.', sections: [
    { title: 'Analytical synthesis', text: 'The project describes AI-assisted market briefings and summaries. These tools are intended to organize information and provide context, not personalized investment advice.' },
    { title: 'Verify the underlying evidence', text: 'Check conclusions against source data and timestamps. Generated analysis can be incomplete, delayed, or incorrect. Provider configuration and deployed behavior require separate verification.' },
  ] },
  { id: 'defense', title: 'Scam Defense', category: 'PLATFORM MODULES', description: 'Investigate suspicious tokens using market behavior and contract-risk indicators.', sections: [
    { title: 'Investigation sources', text: 'The supplied scam-engine implementation uses DexScreener for discovery and market information and GoPlus Security for supported contract scans. When a contract scan is unavailable, the report explicitly falls back to market heuristics.' },
    { title: 'Risk indicators', text: 'Signals include honeypot behavior, high sell taxes, owner-controlled balances, mintable supply, freeze authority, unverified contracts, holder concentration, liquidity loss, and extreme price changes.' },
    { title: 'Interpret verdicts carefully', text: 'The engine maps its score to OK, SUSPICIOUS, HIGH_RISK, or SCAM labels. These are automated investigative classifications, not legal findings or proof of safety. Always examine the evidence and missing coverage.' },
  ] },
  { id: 'wallets', title: 'Wallets & Alerts', category: 'PLATFORM MODULES', description: 'Follow addresses, portfolio information, and conditions relevant to your research.', sections: [
    { title: 'Wallet intelligence', text: 'Wallet lookup and portfolio tools surface available address and asset information. Verify the network and address before comparing records. Never provide a seed phrase or private key for research.' },
    { title: 'Alert conditions', text: 'The source contains user-defined price conditions and alert handling tied to market feeds. Alert availability and delivery depend on configuration, browser permissions, and provider connectivity.' },
    { title: 'Monitoring is not execution', text: 'Watching an address or creating a price condition is distinct from authorizing a transaction. Do not assume that monitoring tools manage funds or execute orders.' },
  ] },
  { id: 'architecture', title: 'Architecture', category: 'DEVELOPERS', description: 'A guide to the structure of the supplied Vytron V2 source.', sections: [
    { title: 'Application foundation', text: 'The source uses React 19, TypeScript, TanStack Start, TanStack Router, and Vite. Routes live in src/routes, with __root.tsx as the application shell. The route tree is generated.' },
    { title: 'Domain modules', text: 'Interface modules live in src/components. Domain logic in src/lib covers markets, charts, intelligence, the swarm, exchange workflows, wallet lookup, and universe relationships. Hooks provide shared access to these systems.' },
    { title: 'Visualization and data', text: 'Three.js, React Three Fiber, and Drei power 3D scenes. Lightweight Charts and Recharts support charting. TanStack Query manages data fetching; Radix UI and Tailwind support interface primitives.' },
    { title: 'Source versus runtime', text: 'The archive includes backend client integrations and database tooling, but package presence alone does not prove an integration is configured. This documentation site does not import or activate the source application’s services.' },
  ] },
  { id: 'installation', title: 'Platform Access', category: 'DEVELOPERS', description: 'Access Vytron through its official application. Vytron is proprietary, not open source.', sections: [
    { title: 'Use the official application', text: 'Select Launch app to open the official Vytron application. This documentation explains the platform; it does not distribute an installable source package.' },
    { title: 'Public reference, not open source', text: 'The official public GitHub link is provided as a reference. Public repository visibility does not mean Vytron is open source or grant permission to copy, modify, redistribute, or self-host the platform.' },
    { title: 'Development access', text: 'Development or deployment of Vytron requires authorization from Vytron. This documentation does not provide a public self-hosting workflow or confer source-code rights.' },
  ] },
  { id: 'configuration', title: 'Configuration', category: 'DEVELOPERS', description: 'Configuration reference for authorized Vytron development only; not a public self-hosting guide.', sections: [
    { title: 'Authorized use only', text: 'Vytron is proprietary and not open source. The technical reference below describes the supplied implementation for authorized development; it does not grant access to the source or permission to deploy a copy.' },
    { title: 'Environment variables', text: 'The source overview identifies SUPABASE_PROJECT_ID, SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL, and their VITE_ equivalents. Use values belonging to your own environment; this page never copies values from the uploaded .env file.' },
    { title: 'Keep secrets server-side', text: 'Never commit .env files, service-role keys, database passwords, wallet private keys, or seed phrases. Never put privileged credentials in VITE_ variables, which are intended for browser-visible configuration.' },
    { title: 'Validate each integration', text: 'Confirm variable names at their call sites and test provider connections individually. Database policies, migrations, external feeds, alert delivery, and production readiness require independent checks.' },
  ] },
  { id: 'security', title: 'Security & Disclaimer', category: 'RESOURCES', description: 'Use the platform responsibly and understand the limits of automated analysis.', sections: [
    { title: 'Proprietary platform', text: 'Vytron is not open-source software. This documentation and the official public GitHub link do not grant permission to copy, modify, redistribute, or self-host Vytron. Any such use requires authorization from Vytron.' },
    { title: 'Protect access and funds', text: 'Apply least-privilege access, validate external responses and addresses, and protect user records with appropriate access policies. Never request or store wallet seed phrases or private keys. Wallet transactions require explicit user approval.' },
    { title: 'Financial disclaimer', text: 'Vytron provides informational software tools. Cryptocurrency markets are volatile. Automated indicators and AI summaries may be incomplete, delayed, or incorrect. Nothing here is personalized financial advice, a promise of profit, or a guarantee of performance.' },
    { title: 'Documentation scope', text: 'This page is grounded in the supplied V2 README and selected source implementations. The uploaded application was not executed, and live integrations, data coverage, and production readiness are not verified by this documentation.' },
  ] },
];

export const docGroups = ['GETTING STARTED', 'PLATFORM MODULES', 'DEVELOPERS', 'RESOURCES'];