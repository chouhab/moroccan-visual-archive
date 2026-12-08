import { useMemo, useState } from "react";
import { Archive, ArrowDown, Compass, ShieldCheck } from "lucide-react";
import { ArchiveCard } from "./components/ArchiveCard";
import { CategoryFilter } from "./components/CategoryFilter";
import { SearchBar } from "./components/SearchBar";
import { archiveItems } from "./data/archive";
import type { ArchiveCategory } from "./types";
import "./index.css";

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ArchiveCategory | "All">("All");

  const visibleItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();

    return archiveItems.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const searchableText = [
        item.title,
        item.category,
        item.region,
        item.period ?? "",
        item.description,
        item.creator ?? "",
      ].join(" ").toLocaleLowerCase();

      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [category, query]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Moroccan Visual Archive home">
          <span className="wordmark__mark">م</span>
          <span>Moroccan <strong>Visual Archive</strong></span>
        </a>
        <span className="header-note">A living record of visual heritage</span>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__content">
            <p className="eyebrow"><Compass size={15} /> CULTURE · CRAFT · MEMORY</p>
            <h1>Morocco, seen<br /><em>through its details.</em></h1>
            <p className="hero__intro">
              A curated visual archive exploring Moroccan architecture, patterns,
              dress, craftsmanship and the people who preserve them.
            </p>
            <a className="text-link" href="#collection">Explore the collection <ArrowDown size={16} /></a>
          </div>
          <div className="hero__ornament" aria-hidden="true">
            <div className="ornament-ring ornament-ring--outer" />
            <div className="ornament-ring ornament-ring--inner" />
            <div className="ornament-star">✳</div>
            <span className="ornament-caption">المغرب · MOROCCO</span>
          </div>
        </section>

        <section className="collection" id="collection">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE COLLECTION</p>
              <h2>Explore the archive</h2>
            </div>
            <span className="item-count">{archiveItems.length.toString().padStart(2, "0")} ITEMS</span>
          </div>

          <SearchBar value={query} onChange={setQuery} />
          <CategoryFilter selected={category} onSelect={setCategory} />

          {visibleItems.length > 0 ? (
            <div className="archive-grid">
              {visibleItems.map((item) => <ArchiveCard key={item.id} item={item} />)}
            </div>
          ) : (
            <div className="empty-state">
              <Archive size={28} strokeWidth={1.4} />
              <h3>{query || category !== "All" ? "No matching records" : "The archive is being curated"}</h3>
              <p>
                {query || category !== "All"
                  ? "Try another search term or choose a different category."
                  : "Verified entries will appear here with their source, creator attribution and usage rights. No unverified images or descriptions are published."}
              </p>
              {!query && category === "All" && (
                <span className="curation-note"><ShieldCheck size={16} /> Source and rights verification first</span>
              )}
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Moroccan Visual Archive</span>
        <span>Made with respect for Moroccan heritage.</span>
      </footer>
    </div>
  );
}

export default App;
