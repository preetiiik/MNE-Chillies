import "../styles/Legalpagelayout.css";

export default function LegalPageLayout({ title, lastUpdated, children }) {
  return (
    <main className="legal-page">
      <div className="legal-inner">
        <div className="legal-brand-logo" aria-label="MNE Group">
          <img src={`${import.meta.env.BASE_URL}images/mne-logo-f.png`} alt="" />
          <span className="legal-brand-text">
            <span className="legal-brand-title">MNE GROUP</span>
            <span className="legal-brand-companies">M.N. ENTERPRISES | M.N. EXPORTERS | MNE SPICES</span>
          </span>
        </div>
        <h1 className="legal-title">{title}</h1>
        <div className="legal-divider" />
        {lastUpdated && (
          <p className="legal-updated">Last updated: {lastUpdated}</p>
        )}
        <div className="legal-content">{children}</div>
      </div>
    </main>
  );
}
