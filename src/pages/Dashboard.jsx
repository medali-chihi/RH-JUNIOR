import { useEffect, useState } from 'react';
import axios from 'axios';

const StatCard = ({ icon, label, value, gradient, badge, badgeBg, badgeColor }) => (
  <div style={S.statCard}>
    <div style={{ ...S.statIconWrap, background: gradient }}>{icon}</div>
    <div style={S.statBody}>
      <p style={S.statLabel}>{label}</p>
      <h2 style={S.statValue}>{value}</h2>
      {badge && (
        <span style={{ ...S.badge, background: badgeBg, color: badgeColor }}>{badge}</span>
      )}
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/dashboard/')
      .then(res => { setStats(res.data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  if (loading) return (
    <div style={S.center}>
      <div style={S.spinnerWrap}>
        <div style={S.spinner} />
      </div>
      <p style={{ color: "#64748b", marginTop: "16px" }}>Chargement du tableau de bord…</p>
    </div>
  );

  if (!stats) return (
    <div style={S.center}>
      <span style={{ fontSize: "48px" }}>⚠️</span>
      <p style={{ color: "#ef4444", marginTop: "12px" }}>Erreur de chargement des données</p>
    </div>
  );

  const activePercent = stats.total_members > 0
    ? Math.round((stats.active_members / stats.total_members) * 100)
    : 0;
  const excludedPercent = stats.total_members > 0
    ? Math.round((stats.excluded_members / stats.total_members) * 100)
    : 0;

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div style={S.page}>
      {/* Header */}
      <div style={S.pageHeader}>
        <div>
          <p style={S.greeting}>Bonjour 👋</p>
          <h1 style={S.title}>Tableau de bord</h1>
          <p style={S.subtitle}>Vue d'ensemble de la gestion des membres</p>
        </div>
        <div style={S.dateBadge}>{today}</div>
      </div>

      {/* Stat cards */}
      <div style={S.statsGrid}>
        <StatCard
          icon={<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
          label="Total membres"
          value={stats.total_members}
          gradient="linear-gradient(135deg, #6366f1, #8b5cf6)"
        />
        <StatCard
          icon={<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>}
          label="Membres actifs"
          value={stats.active_members}
          gradient="linear-gradient(135deg, #10b981, #059669)"
          badge={`${activePercent}% du total`}
          badgeBg="#d1fae5"
          badgeColor="#065f46"
        />
        <StatCard
          icon={<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>}
          label="Membres exclus"
          value={stats.excluded_members}
          gradient="linear-gradient(135deg, #ef4444, #dc2626)"
          badge={`${excludedPercent}% du total`}
          badgeBg="#fee2e2"
          badgeColor="#991b1b"
        />
        <StatCard
          icon={<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>}
          label="Total blâmes"
          value={stats.total_blames}
          gradient="linear-gradient(135deg, #f59e0b, #d97706)"
        />
      </div>

      {/* Progress bar */}
      <div style={S.progressCard}>
        <div style={S.progressHeader}>
          <span style={S.progressTitle}>Taux d'activité</span>
          <span style={S.progressValue}>{activePercent}%</span>
        </div>
        <div style={S.progressTrack}>
          <div style={{ ...S.progressBar, width: `${activePercent}%` }} />
        </div>
        <div style={S.progressLegend}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ ...S.dot, background: "#6366f1" }} /> Actifs ({stats.active_members})
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ ...S.dot, background: "#ef4444" }} /> Exclus ({stats.excluded_members})
          </span>
        </div>
      </div>

      {/* At-risk section */}
      <div style={S.riskCard}>
        <div style={S.riskTop}>
          <div style={S.riskIconWrap}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={S.riskTitle}>Membres à risque d'exclusion</h2>
            <p style={S.riskSub}>
              {stats.at_risk_members.length} membre{stats.at_risk_members.length !== 1 ? 's' : ''} ayant reçu 1 blâme
            </p>
          </div>
          <span style={S.riskCount}>{stats.at_risk_members.length}</span>
        </div>

        {stats.at_risk_members.length > 0 ? (
          <div style={S.riskList}>
            {stats.at_risk_members.map((m, i) => (
              <div key={i} style={S.riskItem}>
                <div style={S.riskAvatar}>{m.initials}</div>
                <div style={{ flex: 1 }}>
                  <p style={S.riskName}>{m.name}</p>
                  <p style={S.riskBlame}>{m.blames} blâme enregistré</p>
                </div>
                <span style={S.riskTag}>⚠ À risque</span>
              </div>
            ))}
          </div>
        ) : (
          <div style={S.emptyRisk}>
            <span style={{ fontSize: "44px" }}>✅</span>
            <p style={S.emptyText}>Aucun membre à risque pour le moment</p>
          </div>
        )}
      </div>
    </div>
  );
};

const S = {
  page: { padding: "40px 48px", maxWidth: "1100px" },
  pageHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "36px" },
  greeting: { color: "#64748b", fontSize: "14px", margin: "0 0 4px" },
  title: { fontSize: "30px", fontWeight: "800", color: "#1e293b", margin: 0 },
  subtitle: { color: "#64748b", marginTop: "6px", fontSize: "14px" },
  dateBadge: {
    background: "white", border: "1px solid #e2e8f0", borderRadius: "12px",
    padding: "10px 18px", fontSize: "13px", color: "#64748b", fontWeight: "500",
    boxShadow: "0 1px 4px rgba(0,0,0,0.05)", textTransform: "capitalize", whiteSpace: "nowrap",
  },
  statsGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px", marginBottom: "24px",
  },
  statCard: {
    background: "white", borderRadius: "18px", padding: "24px",
    display: "flex", alignItems: "center", gap: "18px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9",
  },
  statIconWrap: {
    width: "62px", height: "62px", borderRadius: "16px",
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
    boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
  },
  statBody: { flex: 1 },
  statLabel: { color: "#64748b", fontSize: "13px", fontWeight: "500", margin: "0 0 4px" },
  statValue: { fontSize: "34px", fontWeight: "800", color: "#1e293b", margin: 0 },
  badge: {
    display: "inline-block", marginTop: "8px", padding: "3px 10px",
    borderRadius: "20px", fontSize: "11px", fontWeight: "600",
  },
  progressCard: {
    background: "white", borderRadius: "18px", padding: "24px 28px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9",
    marginBottom: "24px",
  },
  progressHeader: { display: "flex", justifyContent: "space-between", marginBottom: "12px" },
  progressTitle: { fontWeight: "600", color: "#1e293b", fontSize: "15px" },
  progressValue: { fontWeight: "700", color: "#6366f1", fontSize: "15px" },
  progressTrack: { height: "10px", background: "#f1f5f9", borderRadius: "99px", overflow: "hidden" },
  progressBar: {
    height: "100%", background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
    borderRadius: "99px", transition: "width 0.6s ease",
  },
  progressLegend: {
    display: "flex", gap: "24px", marginTop: "12px",
    fontSize: "13px", color: "#64748b",
  },
  dot: { width: "10px", height: "10px", borderRadius: "50%", display: "inline-block" },
  riskCard: {
    background: "white", borderRadius: "20px", padding: "32px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
    border: "1px solid #fef3c7",
  },
  riskTop: { display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" },
  riskIconWrap: {
    width: "48px", height: "48px", borderRadius: "14px",
    background: "linear-gradient(135deg, #f59e0b, #d97706)",
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
    boxShadow: "0 4px 12px rgba(245,158,11,0.35)",
  },
  riskTitle: { fontSize: "18px", fontWeight: "700", color: "#92400e", margin: 0 },
  riskSub: { color: "#b45309", fontSize: "13px", margin: "4px 0 0" },
  riskCount: {
    background: "#fef3c7", color: "#92400e", border: "1px solid #fde68a",
    borderRadius: "20px", padding: "5px 16px", fontWeight: "700", fontSize: "15px",
  },
  riskList: { display: "flex", flexDirection: "column", gap: "12px" },
  riskItem: {
    background: "#fffbeb", border: "1px solid #fef3c7", borderRadius: "14px",
    padding: "16px 20px", display: "flex", alignItems: "center", gap: "16px",
  },
  riskAvatar: {
    width: "44px", height: "44px", borderRadius: "12px",
    background: "linear-gradient(135deg, #fde68a, #fbbf24)",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#92400e", fontWeight: "800", fontSize: "14px", flexShrink: 0,
  },
  riskName: { margin: 0, fontWeight: "600", color: "#1e293b", fontSize: "15px" },
  riskBlame: { margin: "3px 0 0", color: "#b45309", fontSize: "13px" },
  riskTag: {
    background: "#fee2e2", color: "#991b1b", border: "1px solid #fecaca",
    borderRadius: "8px", padding: "5px 12px", fontSize: "12px", fontWeight: "600",
  },
  emptyRisk: {
    display: "flex", flexDirection: "column", alignItems: "center",
    padding: "40px 20px", gap: "12px", textAlign: "center",
  },
  emptyText: { color: "#64748b", fontSize: "15px", fontWeight: "500" },
  center: {
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", height: "100vh", textAlign: "center",
  },
  spinnerWrap: {
    width: "48px", height: "48px", borderRadius: "50%",
    border: "3px solid #e2e8f0", borderTop: "3px solid #6366f1",
    animation: "spin 0.8s linear infinite",
  },
};

export default Dashboard;
