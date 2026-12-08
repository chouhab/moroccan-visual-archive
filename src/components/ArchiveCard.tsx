import { ExternalLink, MapPin } from "lucide-react";
import type { ArchiveItem } from "../types";

interface ArchiveCardProps {
  item: ArchiveItem;
}

export function ArchiveCard({ item }: ArchiveCardProps) {
  return (
    <article className="archive-card">
      {item.imageUrl ? (
        <img className="archive-card__image" src={item.imageUrl} alt={item.imageAlt} loading="lazy" />
      ) : (
        <div className="archive-card__placeholder" role="img" aria-label={item.imageAlt}>
          <span>{item.category}</span>
        </div>
      )}
      <div className="archive-card__body">
        <p className="eyebrow">{item.category}</p>
        <h2>{item.title}</h2>
        <p className="archive-card__description">{item.description}</p>
        <div className="archive-card__meta">
          <span><MapPin size={15} aria-hidden="true" />{item.region}</span>
          {item.period && <span>{item.period}</span>}
        </div>
        <p className="rights-note">{item.creator ? `Creator: ${item.creator}. ` : ""}Rights: {item.rights}</p>
        <a href={item.sourceUrl} target="_blank" rel="noreferrer">
          View source <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
