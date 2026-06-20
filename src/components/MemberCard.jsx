const poleConfig = {
  marketing: { label: "Marketing", bg: "#d1fae5", color: "#065f46" },
  commercial: { label: "Commercial", bg: "#dbeafe", color: "#1d4ed8" },
  projet: { label: "Projet", bg: "#ede9fe", color: "#5b21b6" },
};

const categoryConfig = {
  junior: { label: "Junior", bg: "#fef3c7", color: "#92400e" },
  senior: { label: "Senior", bg: "#e0e7ff", color: "#3730a3" },
  bureau: { label: "Bureau", bg: "#fce7f3", color: "#9d174d" },
};

const gradients = [
  "linear-gradient(135deg, #818cf8, #6366f1)",
  "linear-gradient(135deg, #34d399, #10b981)",
  "linear-gradient(135deg, #fb923c, #f97316)",
  "linear-gradient(135deg, #f472b6, #ec4899)",
  "linear-gradient(135deg, #60a5fa, #3b82f6)",
  "linear-gradient(135deg, #a78bfa, #8b5cf6)",
];

const MemberCard = ({ member }) => {
  if (!member) return null;

  const getInitials = (name) => {
    if (!name) return "?";
    return name.split(" ").filter(n => n.length > 0).map(n => n[0]).join("").substring(0, 2).toUpperCase();
  };

  const initials = getInitials(member.name);
  const avatarGrad = gradients[(member.id || 0) % gradients.length];
  const isActive = member.status === "active";
  const pole = poleConfig[member.pole] || { label: member.pole || "—", bg: "#f1f5f9", color: "#475569" };
  const category = categoryConfig[member.category] || { label: member.category || "—", bg: "#f1f5f9", color: "#475569" };
  const hasBlames = (member.blames_count ?? 0) > 0;

  return (
    <div style={S.card}>
      {/* Top: avatar + name + status */}
      <div style={S.cardTop}>
        <div style={{ ...S.avatar, background: avatarGrad }}>
          {initials}
        </div>
        <div style={S.nameCol}>
          <h3 style={S.name}>{member.name || "Nom inconnu"}</h3>
          <div style={S.tagRow}>
            <span style={{ ...S.tag, background: pole.bg, color: pole.color }}>{pole.label}</span>
            <span style={{ ...S.tag, background: category.bg, color: category.color }}>{category.label}</span>
          </div>
        </div>
        <div style={{ ...S.statusPill, background: isActive ? "#d1fae5" : "#fee2e2", color: isActive ? "#065f46" : "#991b1b" }}>
          <span style={{ ...S.statusDot, background: isActive ? "#10b981" : "#ef4444" }} />
          {isActive ? "Actif" : "Exclu"}
        </div>
      </div>

      {/* Separator */}
      <div style={S.sep} />

      {/* Contact */}
      <div style={S.contacts}>
        <InfoRow icon="✉" text={member.email || "Non renseigné"} />
        <InfoRow icon="📞" text={member.phone || "Non renseigné"} />
        <InfoRow icon="📅" text={`Depuis ${member.join_date || "N/A"}`} />
      </div>

      {/* Footer stats */}
      <div style={S.footer}>
        <Stat label="Absences" value={member.absences_count ?? 0} color="#64748b" />
        <div style={S.footerDivider} />
        <Stat label="Blâmes" value={member.blames_count ?? 0} color={hasBlames ? "#ef4444" : "#10b981"} />
      </div>
    </div>
  );
};

const InfoRow = ({ icon, text }) => (
  <div style={S.infoRow}>
    <span style={S.infoIcon}>{icon}</span>
    <span style={S.infoText}>{text}</span>
  </div>
);

const Stat = ({ label, value, color }) => (
  <div style={S.stat}>
    <span style={{ ...S.statNum, color }}>{value}</span>
    <span style={S.statLabel}>{label}</span>
  </div>
);

const S = {
  card: {
    background: "white",
    borderRadius: "20px",
    padding: "22px",
    width: "310px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
    border: "1px solid #f1f5f9",
    transition: "box-shadow 0.25s, transform 0.25s",
    cursor: "pointer",
  },
  cardTop: { display: "flex", alignItems: "flex-start", gap: "14px", marginBottom: "16px" },
  avatar: {
    width: "50px", height: "50px", borderRadius: "14px",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "17px", fontWeight: "800", color: "white", flexShrink: 0,
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  },
  nameCol: { flex: 1, minWidth: 0 },
  name: {
    margin: 0, fontSize: "15px", fontWeight: "700", color: "#1e293b",
    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
  },
  tagRow: { display: "flex", gap: "6px", marginTop: "6px", flexWrap: "wrap" },
  tag: { padding: "2px 9px", borderRadius: "20px", fontSize: "11px", fontWeight: "600" },
  statusPill: {
    display: "flex", alignItems: "center", gap: "5px",
    padding: "5px 11px", borderRadius: "20px", fontSize: "12px",
    fontWeight: "600", flexShrink: 0, whiteSpace: "nowrap",
  },
  statusDot: { width: "7px", height: "7px", borderRadius: "50%", display: "inline-block" },
  sep: { height: "1px", background: "#f1f5f9", margin: "0 0 14px" },
  contacts: { display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" },
  infoRow: { display: "flex", alignItems: "center", gap: "10px" },
  infoIcon: { fontSize: "13px", width: "16px", flexShrink: 0, textAlign: "center" },
  infoText: { fontSize: "13px", color: "#64748b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  footer: {
    background: "#f8fafc", borderRadius: "12px", padding: "12px 20px",
    display: "flex", alignItems: "center", justifyContent: "space-around",
  },
  footerDivider: { width: "1px", height: "28px", background: "#e2e8f0" },
  stat: { display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" },
  statNum: { fontSize: "22px", fontWeight: "800" },
  statLabel: { fontSize: "11px", color: "#94a3b8", fontWeight: "500" },
};

export default MemberCard;
