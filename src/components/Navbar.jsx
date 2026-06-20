import { NavLink } from "react-router-dom";

const navItems = [
  {
    to: "/",
    label: "Tableau de bord",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/>
        <rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>
      </svg>
    ),
  },
  {
    to: "/members",
    label: "Membres",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
        <circle cx="19" cy="7" r="2"/><path d="M23 21v-1a3 3 0 0 0-2-2.83"/>
      </svg>
    ),
  },
];

function Navbar() {
  return (
    <aside style={S.sidebar}>
      {/* Logo */}
      <div style={S.logoArea}>
        <div style={S.logoIcon}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
        </div>
        <div>
          <div style={S.logoTitle}>Plateforme RH</div>
          <div style={S.logoSub}>Gestion des membres</div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={S.nav}>
        <p style={S.navSection}>NAVIGATION</p>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            style={({ isActive }) => ({
              ...S.navLink,
              ...(isActive ? S.navLinkActive : {}),
            })}
          >
            <span style={S.navIcon}>{item.icon}</span>
            {item.label}
            <span style={S.navArrow}>›</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div style={S.footer}>
        <div style={S.footerCard}>
          <div style={S.statusDot} />
          <div>
            <p style={S.statusText}>Système actif</p>
            <p style={S.statusSub}>Tous les services OK</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

const S = {
  sidebar: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "260px",
    height: "100vh",
    background: "linear-gradient(180deg, #1e1b4b 0%, #312e81 55%, #3b0764 100%)",
    display: "flex",
    flexDirection: "column",
    boxShadow: "4px 0 24px rgba(0,0,0,0.18)",
    zIndex: 100,
    overflow: "hidden",
  },
  logoArea: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "28px 22px 24px",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  },
  logoIcon: {
    width: "46px",
    height: "46px",
    background: "linear-gradient(135deg, #818cf8, #a78bfa)",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    boxShadow: "0 4px 12px rgba(129,140,248,0.4)",
  },
  logoTitle: {
    color: "white",
    fontWeight: "700",
    fontSize: "15px",
    letterSpacing: "-0.3px",
  },
  logoSub: {
    color: "rgba(255,255,255,0.4)",
    fontSize: "11px",
    marginTop: "3px",
  },
  nav: {
    flex: 1,
    padding: "24px 14px",
  },
  navSection: {
    color: "rgba(255,255,255,0.3)",
    fontSize: "10px",
    fontWeight: "700",
    letterSpacing: "1.8px",
    marginBottom: "10px",
    paddingLeft: "10px",
  },
  navLink: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 14px",
    borderRadius: "12px",
    color: "rgba(255,255,255,0.55)",
    fontSize: "14px",
    fontWeight: "500",
    marginBottom: "4px",
    transition: "all 0.2s",
    position: "relative",
  },
  navLinkActive: {
    background: "rgba(255,255,255,0.12)",
    color: "white",
    backdropFilter: "blur(10px)",
    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.1)",
  },
  navIcon: {
    flexShrink: 0,
    display: "flex",
  },
  navArrow: {
    marginLeft: "auto",
    fontSize: "18px",
    opacity: 0.4,
  },
  footer: {
    padding: "16px 14px 24px",
    borderTop: "1px solid rgba(255,255,255,0.08)",
  },
  footerCard: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 14px",
    background: "rgba(255,255,255,0.06)",
    borderRadius: "12px",
  },
  statusDot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    background: "#10b981",
    boxShadow: "0 0 0 3px rgba(16,185,129,0.25)",
    flexShrink: 0,
  },
  statusText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: "13px",
    fontWeight: "600",
    margin: 0,
  },
  statusSub: {
    color: "rgba(255,255,255,0.35)",
    fontSize: "11px",
    marginTop: "2px",
  },
};

export default Navbar;
