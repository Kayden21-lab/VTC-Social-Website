const whatsApp = "https://wa.me/6589950821?text=Hi%2C%20I%20would%20like%20to%20discuss%20website%20management.";
const instagram = "https://www.instagram.com/k4.yden/";
const websiteClients = [
  { name: "JW Badminton", domain: "jwbadminton.sg", href: "https://jwbadminton.sg/", mark: "JW", image: null },
  { name: "AltivonSG Official", domain: "altivonsg.netlify.app", href: "https://altivonsg.netlify.app/", mark: "AV", image: "/media/altivon-profile.jpeg" },
];

export default function WebsiteManagementPage() {
  return (
    <main className="website-page">
      <header className="subpage-header">
        <nav className="subpage-nav" aria-label="Website management navigation">
          <a className="wordmark" href="../" aria-label="Back to VTCSocial home">VTC<span>®</span></a>
          <a className="back-link" href="../">Back home</a>
          <a className="nav-contact" href={whatsApp} target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </header>

      <section className="website-hero">
        <p className="section-label">Website Management</p>
        <h1>Websites kept<br /><em>ready.</em></h1>
        <p>Focused support for a clear, dependable digital presence.</p>
      </section>

      <section className="website-client-section" aria-labelledby="website-clients-title">
        <h2 id="website-clients-title">Website clients.</h2>
        <div className="website-client-grid">
          {websiteClients.map((client) => (
            <a className={`website-client${client.image ? " website-client-with-image" : ""}`} href={client.href} target="_blank" rel="noreferrer" key={client.href}>
              {client.image ? (
                // Native images preserve the supplied artwork without remote processing.
                // eslint-disable-next-line @next/next/no-img-element
                <img className="website-client-image" src={client.image} alt="Altivon brand artwork" loading="lazy" />
              ) : null}
              <span className="website-client-mark" aria-hidden="true">{client.mark}</span>
              <div>
                <h3>{client.name}</h3>
                <p>{client.domain}</p>
              </div>
              <b>Visit website ↗</b>
            </a>
          ))}
        </div>
      </section>

      <section className="social-contact">
        <p>Need support for your website?</p>
        <a href={whatsApp} target="_blank" rel="noreferrer">Talk on WhatsApp ↗</a>
      </section>

      <footer className="subpage-footer">
        <a className="wordmark" href="../">VTC<span>®</span></a>
        <div><a href={whatsApp} target="_blank" rel="noreferrer">WhatsApp</a><a href={instagram} target="_blank" rel="noreferrer">Instagram</a></div>
        <span>© 2026 VTCSocial</span>
      </footer>
    </main>
  );
}
