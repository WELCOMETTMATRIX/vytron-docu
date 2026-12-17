import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Box, Check, ChevronDown, ChevronRight, Code2, Command, Copy, Globe2, Layers3, Menu, Network, Search, ShieldCheck, Sparkles, Terminal, Wallet, X, Zap } from "lucide-react";
import { documentation, docGroups } from "../lib/documentation";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { doc?: string } => ({ ...(typeof search['doc'] === 'string' ? { doc: search['doc'] } : {}) }),
  head: ({ match }) => {
    const article = documentation.find(d => d.id === match.search.doc) ?? documentation[0]!;
    return { meta: [
      { title: `${article.title} — Vytron Documentation` },
      { name: 'description', content: article.description },
      { property: 'og:title', content: `${article.title} — Vytron Documentation` },
      { property: 'og:description', content: article.description },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
    ] };
  },
  component: Index,
});

const moduleCards = [
  { id: 'universe', title: '3D Universe', text: 'Explore the market in a new dimension.', icon: Box, tag: 'SPATIAL INTELLIGENCE' },
  { id: 'swarm', title: 'Swarm Intelligence', text: 'Specialized agents. Connected insights.', icon: Network, tag: 'MULTI-AGENT ANALYSIS' },
  { id: 'tokens', title: 'Token Swarm', text: 'Discover the assets behind the activity.', icon: Layers3, tag: 'TOKEN DISCOVERY' },
  { id: 'markets', title: 'Token Markets', text: 'Market data with a deeper perspective.', icon: Globe2, tag: 'MARKET ANALYTICS' },
  { id: 'defense', title: 'Scam Defense', text: 'Investigate risk. Understand the signals.', icon: ShieldCheck, tag: 'RISK INTELLIGENCE' },
  { id: 'wallets', title: 'Wallets & Alerts', text: 'Follow the activity that matters to you.', icon: Wallet, tag: 'WALLET MONITORING' },
];

function Index() {
  const { doc } = Route.useSearch();
  const article = documentation.find(d => d.id === doc) ?? documentation[0]!;
  const index = documentation.indexOf(article);
  const previous = documentation[index - 1];
  const next = documentation[index + 1];
  const isIntro = article.id === 'introduction';
  const hydrated = useHydrated();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const results = documentation.filter(d => `${d.title} ${d.description} ${d.sections.map(s => s.text).join(' ')}`.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearchOpen(true); }
    };
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);
  useEffect(() => {
    if (searchOpen) dialog.current?.showModal();
    else if (dialog.current?.open) { dialog.current.close(); searchButton.current?.focus(); }
  }, [searchOpen]);
  useEffect(() => { setMenuOpen(false); setCopied(false); }, [doc]);

  const copyLink = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); }
    catch { setCopied(false); }
  };

  return (
    <div className="docs-app">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="docs-header">
        <Link to="/" search={{}} className="brand" aria-label="Vytron documentation home"><span className="brand-symbol">V</span><span>VYTRON</span><span className="brand-divider" /><span className="brand-docs">docs</span></Link>
        <nav className="header-nav" aria-label="Main navigation"><Link to="/" search={{}} className="header-active">Documentation</Link><Link to="/" search={{ doc: 'architecture' }}>Developers</Link><a href="https://github.com/WELCOMETTMATRIX/VYTRON-PUBLIC-REPO" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a></nav>
        <div className="header-actions"><button ref={searchButton} className="search-trigger" aria-label="Search documentation" onClick={() => { setQuery(''); setSearchOpen(true); }}><Search size={15}/><span>Search documentation...</span><kbd>⌘ K</kbd></button><a className="launch-link" href="https://vytronv2.lovable.app/" target="_blank" rel="noreferrer">Launch app <ArrowUpRight size={15}/></a><button className="mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button></div>
      </header>
      <div className="docs-layout">
        <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
          <div className="version-label"><span className="version-dot"/> VYTRON V2 <span className="version-pill">Documentation</span></div>
          <nav aria-label="Documentation topics">{docGroups.map(group => <div className="nav-group" key={group}><h2>{group}</h2>{documentation.filter(d => d.category === group).map(d => <Link key={d.id} to="/" search={d.id === 'introduction' ? {} : { doc: d.id }} aria-current={article.id === d.id ? 'page' : undefined} className={`sidebar-link ${article.id === d.id ? 'sidebar-active' : ''}`}><span>{d.id === 'introduction' ? <BookOpen size={15}/> : d.id === 'quickstart' ? <Zap size={15}/> : d.id === 'concepts' ? <Layers3 size={15}/> : null}{d.title}</span>{article.id === d.id && <ChevronRight size={13}/>}</Link>)}</div>)}</nav>
          <a className="sidebar-bottom" href="https://github.com/WELCOMETTMATRIX/VYTRON-PUBLIC-REPO" target="_blank" rel="noreferrer"><Code2 size={16}/><span>Built for the curious.<small>Explore the source code</small></span><ArrowUpRight size={14}/></a>
        </aside>
        <main id="main-content" className="main-content">
          <div className="breadcrumb"><BookOpen size={14}/><ChevronRight size={12}/><span>{article.category === 'GETTING STARTED' ? 'Getting started' : article.category === 'PLATFORM MODULES' ? 'Platform modules' : article.category === 'DEVELOPERS' ? 'Developers' : 'Resources'}</span><ChevronRight size={12}/><strong>{article.title}</strong></div>
          <div className="article-topline"><span className="eyebrow">{isIntro ? 'WELCOME TO THE ECOSYSTEM' : article.category}</span><button className="copy-button" onClick={copyLink} aria-label="Copy page link">{copied ? <Check size={13}/> : <Copy size={13}/>}<span>{copied ? 'Link copied' : 'Copy link'}</span></button></div>
          <h1>{isIntro ? <>Intelligence.<br/><span>Without limits.</span></> : article.title}</h1>
          <p className="article-description">{article.description}</p>
          {isIntro && <>
            <div className="intro-actions"><Link className="primary-button" to="/" search={{ doc: 'quickstart' }}>Start exploring <ArrowRight size={16}/></Link><a className="secondary-button" href="#platform-modules">Explore the platform <ArrowDown size={15}/></a></div>
            <div className="ecosystem-visual" aria-label="Vytron connects market data, on-chain activity and intelligence"><div className="visual-topline"><span><span className="version-dot"/> THE VYTRON ECOSYSTEM</span><span>ONE CONNECTED PERSPECTIVE</span></div><div className="ecosystem-orbit"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="orbit-ring ring-three"/><div className="orbit-core"><span className="core-mark">V</span><span>VYTRON</span><small>INTELLIGENCE ENGINE</small></div><div className="orbit-node node-market"><Globe2 size={17}/><span>Market data<small>Discover & analyze</small></span></div><div className="orbit-node node-chain"><Box size={17}/><span>On-chain activity<small>Explore & connect</small></span></div><div className="orbit-node node-intel"><Network size={17}/><span>Swarm intelligence<small>Detect & understand</small></span></div><div className="orbit-node node-risk"><ShieldCheck size={17}/><span>Risk signals<small>Investigate & verify</small></span></div><span className="orbit-point point-one"/><span className="orbit-point point-two"/><span className="orbit-point point-three"/></div><div className="visual-bottomline"><span>SEE THE PATTERN. PREDICT THE MOVE.</span><span>V.02 <span className="tiny-square"/></span></div></div>
          </>}
          <div className="article-body">{article.sections.map((section, i) => <section key={section.title} id={`section-${i}`} className="text-section"><h2>{section.title}</h2><p>{section.text}</p>{section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}</section>)}</div>
          {isIntro && <>
            <section id="platform-modules" className="modules-section"><div className="section-heading"><div><span className="eyebrow">BUILT TO WORK TOGETHER</span><h2>One platform. Multiple perspectives.</h2></div><span className="section-number">01 — 06</span></div><p>Every module brings a different lens to the same ecosystem.<br/>Find your starting point.</p><div className="module-grid">{moduleCards.map(card => <Link key={card.id} to="/" search={{ doc: card.id }} className="module-card"><div className="card-top"><span className={`module-icon icon-${card.id}`}><card.icon size={21}/></span><ArrowUpRight size={16}/></div><h3>{card.title}</h3><p>{card.text}</p><span className="card-tag">{card.tag}</span></Link>)}</div></section>
            <div className="developer-callout"><span className="terminal-icon"><Terminal size={23}/></span><div><h3>Go beneath the interface.</h3><p>Explore the architecture, set up your environment,<br/>and understand how Vytron is connected.</p></div><Link to="/" search={{ doc: 'architecture' }}>Developer guides <ArrowRight size={15}/></Link></div>
          </>}
          <div className="information-note"><ShieldCheck size={17}/><p><strong>Intelligence, not financial advice.</strong> Always verify signals against source data. Feature availability depends on the configured environment.</p></div>
          <div className="page-pagination">{previous ? <Link to="/" search={previous.id === 'introduction' ? {} : { doc: previous.id }}><ArrowLeft size={16}/><span><small>PREVIOUS</small>{previous.title}</span></Link> : <span/>}{next && <Link className="next-page" to="/" search={{ doc: next.id }}><span><small>NEXT UP</small>{next.title}</span><ArrowRight size={18}/></Link>}</div>
          <footer className="docs-footer"><span>VYTRON <span> / </span> Documentation</span><nav className="official-links" aria-label="Official Vytron links"><a href="https://github.com/WELCOMETTMATRIX/VYTRON-PUBLIC-REPO" target="_blank" rel="noopener noreferrer">Public GitHub <ArrowUpRight size={11}/></a><a href="https://x.com/AIVYTRON" target="_blank" rel="noopener noreferrer">X · @AIVYTRON <ArrowUpRight size={11}/></a><a href="https://x.com/WELCOMETTMATRIX" target="_blank" rel="noopener noreferrer">CEO on X <ArrowUpRight size={11}/></a></nav></footer>
        </main>
        <aside className="page-toc"><h2>ON THIS PAGE</h2>{isIntro && <a className="toc-active" href="#main-content">Introduction</a>}{article.sections.map((s, i) => <a key={s.title} href={`#section-${i}`}>{s.title}</a>)}{isIntro && <a href="#platform-modules">Platform modules</a>}<div className="toc-help"><span className="help-icon"><Sparkles size={18}/></span><h3>See the bigger picture.</h3><p>Explore Vytron’s connected intelligence environment.</p><a href="https://vytronv2.lovable.app/" target="_blank" rel="noreferrer">Open Vytron <ArrowUpRight size={13}/></a></div><div className="source-note"><Check size={12}/> Based on the V2 source</div></aside>
      </div>
      <dialog ref={dialog} className="search-dialog" aria-label="Search documentation" onCancel={() => setSearchOpen(false)} onClick={e => { if(e.target === e.currentTarget) setSearchOpen(false); }}><div className="dialog-search-row"><Search size={19}/><input aria-label="Search topics" placeholder="Search documentation..." value={query} onChange={e => setQuery(e.target.value)} autoFocus/><button aria-label="Close search" onClick={() => setSearchOpen(false)}><X size={18}/></button></div><div className="search-results">{results.length ? results.map(d => <Link key={d.id} to="/" search={d.id === 'introduction' ? {} : { doc: d.id }} onClick={() => setSearchOpen(false)}><BookOpen size={17}/><span><strong>{d.title}</strong><small>{d.description}</small></span><ChevronRight size={15}/></Link>) : <p className="no-results">No topics found. Try “wallet”, “market”, or “swarm”.</p>}</div><div className="dialog-footer"><Command size={13}/><span>Search the Vytron documentation</span><kbd>ESC to close</kbd></div></dialog>
      {hydrated && <span hidden data-testid="docs-ready"/>}
    </div>
  );
}
