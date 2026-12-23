import { sourceList } from "../../content/sources";

// "Sources" under a guide or the calculator (ids from content/sources.js).
const SourceList = ({ ids, className = "" }) =>
  ids?.length ? (
    <section className={className}>
      <h2 className="font-display text-sm text-brand-blue mb-2">Sources</h2>
      <ul className="list-disc list-inside space-y-1 text-sm">
        {sourceList(ids).map(([label, url]) => (
          <li key={url} className="text-brand-blue/75">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-blue-light underline underline-offset-2 hover:text-brand-orange rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  ) : null;

export default SourceList;
