import { Link, useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Modal from "../components/Modal";
import axios from "axios";

const gradients = [
  "linear-gradient(135deg, #818cf8, #6366f1)",
  "linear-gradient(135deg, #34d399, #10b981)",
  "linear-gradient(135deg, #fb923c, #f97316)",
  "linear-gradient(135deg, #f472b6, #ec4899)",
  "linear-gradient(135deg, #60a5fa, #3b82f6)",
  "linear-gradient(135deg, #a78bfa, #8b5cf6)",
];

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

const MemberDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", pole: "projet", category: "junior" });
  const [newAttendance, setNewAttendance] = useState({ date: "", type: "absent", source: "reunion" });

  useEffect(() => { fetchMember(); }, [id]);

  const fetchMember = () => {
    axios.get(`http://127.0.0.1:8000/api/members/${id}/`)
      .then((res) => {
        setMember(res.data);
        setFormData({
          name: res.data.name, email: res.data.email,
          phone: res.data.phone || "", pole: res.data.pole || "projet", category: res.data.category || "junior",
        });
        setLoading(false);
      })
      .catch((err) => { console.error(err); setLoading(false); });
  };

  const handleSave = () => {
    axios.put(`http://127.0.0.1:8000/api/members/${id}/`, formData)
      .then((res) => { setMember(res.data); setModalOpen(false); })
      .catch(console.error);
  };

  const deleteMember = () => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce membre ?")) {
      axios.delete(`http://127.0.0.1:8000/api/members/${id}/`)
        .then(() => navigate("/members"))
        .catch(console.error);
    }
  };

  const addAttendance = () => {
    if (!newAttendance.date) { alert("Veuillez sélectionner une date"); return; }
    axios.post("http://127.0.0.1:8000/api/attendances/", { member: id, ...newAttendance })
      .then(() => { fetchMember(); setNewAttendance({ date: "", type: "absent", source: "reunion" }); })
      .catch(console.error);
  };

  const deleteAttendance = (attId) => {
    if (window.confirm("Supprimer cette entrée ?")) {
      axios.delete(`http://127.0.0.1:8000/api/attendances/${attId}/`)
        .then(() => fetchMember())
        .catch(console.error);
    }
  };

  if (loading) return (
    <div style={S.center}>
      <div style={S.spinner} />
      <p style={{ color: "#64748b", marginTop: "16px" }}>Chargement du profil…</p>
    </div>
  );

  if (!member) return (
    <div style={S.center}>
      <span style={{ fontSize: "48px" }}>🔍</span>
      <p style={{ color: "#64748b", marginTop: "12px" }}>Membre introuvable</p>
      <Link to="/members" style={{ marginTop: "16px", color: "#6366f1", fontWeight: "600" }}>← Retour à la liste</Link>
    </div>
  );

  const getInitials = (name) => name?.split(" ").filter(n => n).map(n => n[0]).join("").substring(0, 2).toUpperCase() || "?";
  const initials = getInitials(member.name);
  const avatarGrad = gradients[(member.id || 0) % gradients.length];
  const isActive = member.status === "active";
  const pole = poleConfig[member.pole] || { label: member.pole, bg: "#f1f5f9", color: "#475569" };
  const category = categoryConfig[member.category] || { label: member.category, bg: "#f1f5f9", color: "#475569" };
  const totalEvents = member.attendances?.length ?? 0;
  const presences = member.presences_count ?? 0;
  const absences = member.absences_count ?? 0;
  const presenceRate = totalEvents > 0 ? Math.round((presences / totalEvents) * 100) : 0;
  const showAlert = member.blames_count === 1;

  return (
    <div style={S.page}>
      {/* Back */}
      <Link to="/members" style={S.backLink}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
        </svg>
        Retour à la liste
      </Link>

      {/* Profile header */}
      <div style={S.profileCard}>
        <div style={{ ...S.bigAvatar, background: avatarGrad }}>{initials}</div>
        <div style={S.profileInfo}>
          <div style={S.profileTop}>
            <h1 style={S.profileName}>{member.name}</h1>
            <span style={{ ...S.statusPill, background: isActive ? "#d1fae5" : "#fee2e2", color: isActive ? "#065f46" : "#991b1b" }}>
              <span style={{ ...S.statusDot, background: isActive ? "#10b981" : "#ef4444" }} />
              {isActive ? "Actif" : "Exclu"}
            </span>
          </div>
          <div style={S.profileTags}>
            <span style={{ ...S.tag, background: pole.bg, color: pole.color }}>{pole.label}</span>
            <span style={{ ...S.tag, background: category.bg, color: category.color }}>{category.label}</span>
          </div>
          <div style={S.contactRow}>
            <span style={S.contactItem}>✉ {member.email}</span>
            {member.phone && <span style={S.contactItem}>📞 {member.phone}</span>}
            <span style={S.contactItem}>📅 Depuis {member.join_date || "N/A"}</span>
          </div>
        </div>
        <div style={S.profileActions}>
          <button onClick={() => setModalOpen(true)} style={S.editBtn}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "7px" }}>
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Modifier
          </button>
          <button onClick={deleteMember} style={S.deleteBtn}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "7px" }}>
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
            Supprimer
          </button>
        </div>
      </div>

      {/* Alert */}
      {showAlert && (
        <div style={S.alertBanner}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          <div>
            <strong>Attention — Membre à risque d'exclusion</strong>
            <p style={{ margin: "3px 0 0", fontSize: "13px" }}>Ce membre a déjà reçu 1 blâme. Un deuxième entraîne l'exclusion.</p>
          </div>
        </div>
      )}

      {/* Stats */}
      <div style={S.statsRow}>
        <StatBox label="Présences" value={presences} color="#10b981" bg="#d1fae5" />
        <StatBox label="Absences" value={absences} color="#ef4444" bg="#fee2e2" />
        <StatBox label="Blâmes" value={member.blames_count ?? 0} color="#f59e0b" bg="#fef3c7" />
        <div style={{ ...S.statBox, flex: 2 }}>
          <div style={S.rateHeader}>
            <span style={S.statLabel}>Taux de présence</span>
            <span style={{ fontWeight: "700", color: "#6366f1", fontSize: "15px" }}>{presenceRate}%</span>
          </div>
          <div style={S.track}>
            <div style={{ ...S.bar, width: `${presenceRate}%` }} />
          </div>
          <p style={{ fontSize: "12px", color: "#94a3b8", margin: "8px 0 0" }}>{presences} / {totalEvents} événements</p>
        </div>
      </div>

      {/* Add attendance */}
      <div style={S.section}>
        <h3 style={S.sectionTitle}>Ajouter une présence / absence</h3>
        <div style={S.attendanceForm}>
          <div style={S.formField}>
            <label style={S.fieldLabel}>Date</label>
            <input type="date" value={newAttendance.date}
              onChange={e => setNewAttendance({ ...newAttendance, date: e.target.value })}
              style={S.fieldInput} />
          </div>
          <div style={S.formField}>
            <label style={S.fieldLabel}>Type</label>
            <select value={newAttendance.type}
              onChange={e => setNewAttendance({ ...newAttendance, type: e.target.value })}
              style={S.fieldInput}>
              <option value="present">Présent</option>
              <option value="absent">Absent</option>
            </select>
          </div>
          <div style={S.formField}>
            <label style={S.fieldLabel}>Source</label>
            <select value={newAttendance.source}
              onChange={e => setNewAttendance({ ...newAttendance, source: e.target.value })}
              style={S.fieldInput}>
              <option value="reunion">Réunion</option>
              <option value="formation">Formation</option>
            </select>
          </div>
          <button onClick={addAttendance} style={S.addBtn}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "7px" }}>
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Ajouter
          </button>
        </div>
      </div>

      {/* Attendance history */}
      <div style={S.section}>
        <h3 style={S.sectionTitle}>Historique de présence</h3>
        {member.attendances && member.attendances.length > 0 ? (
          <div style={S.historyList}>
            {member.attendances.map((att, i) => {
              const isPresent = att.type === "present";
              return (
                <div key={i} style={S.historyItem}>
                  <div style={{ ...S.attIcon, background: isPresent ? "#d1fae5" : "#fee2e2" }}>
                    {isPresent
                      ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#065f46" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#991b1b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    }
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontWeight: "600", color: isPresent ? "#065f46" : "#991b1b" }}>
                      {isPresent ? "Présent" : "Absent"}
                    </p>
                    <p style={{ margin: "2px 0 0", color: "#94a3b8", fontSize: "13px" }}>{att.date}</p>
                  </div>
                  <span style={S.sourcePill}>{att.source === "reunion" ? "Réunion" : "Formation"}</span>
                  <button onClick={() => deleteAttendance(att.id)} style={S.delAttBtn}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                    </svg>
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={S.emptyHistory}>
            <span style={{ fontSize: "40px" }}>📋</span>
            <p style={{ color: "#94a3b8", fontStyle: "italic" }}>Aucun historique de présence</p>
          </div>
        )}
      </div>

      {/* Edit modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Modifier le membre">
        <div style={S.form}>
          <FormField label="Nom complet">
            <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={S.modalInput} />
          </FormField>
          <FormField label="Email">
            <input type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} style={S.modalInput} />
          </FormField>
          <FormField label="Téléphone">
            <input type="text" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} style={S.modalInput} />
          </FormField>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <FormField label="Pôle">
              <select value={formData.pole} onChange={e => setFormData({ ...formData, pole: e.target.value })} style={S.modalInput}>
                <option value="marketing">Marketing</option>
                <option value="commercial">Commercial</option>
                <option value="projet">Projet</option>
              </select>
            </FormField>
            <FormField label="Catégorie">
              <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} style={S.modalInput}>
                <option value="junior">Junior</option>
                <option value="senior">Senior</option>
                <option value="bureau">Bureau</option>
              </select>
            </FormField>
          </div>
          <button onClick={handleSave} style={S.saveBtn}>Enregistrer les modifications</button>
        </div>
      </Modal>
    </div>
  );
};

const StatBox = ({ label, value, color, bg }) => (
  <div style={S.statBox}>
    <span style={{ ...S.statValue, color }}>{value}</span>
    <span style={S.statLabel}>{label}</span>
    <div style={{ ...S.statBar, background: bg }}>
      <div style={{ width: "40%", height: "4px", borderRadius: "2px", background: color }} />
    </div>
  </div>
);

const FormField = ({ label, children }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
    <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>{label}</label>
    {children}
  </div>
);

const S = {
  page: { padding: "36px 48px", maxWidth: "960px" },
  center: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100vh" },
  spinner: { width: "44px", height: "44px", borderRadius: "50%", border: "3px solid #e2e8f0", borderTop: "3px solid #6366f1", animation: "spin 0.8s linear infinite" },
  backLink: {
    display: "inline-flex", alignItems: "center", gap: "8px",
    color: "#64748b", fontWeight: "500", fontSize: "14px", marginBottom: "28px",
    padding: "8px 14px", borderRadius: "10px", background: "white",
    border: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  },
  profileCard: {
    background: "white", borderRadius: "20px", padding: "28px 32px",
    display: "flex", alignItems: "center", gap: "24px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1px solid #f1f5f9",
    marginBottom: "20px", flexWrap: "wrap",
  },
  bigAvatar: {
    width: "80px", height: "80px", borderRadius: "20px",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "28px", fontWeight: "800", color: "white", flexShrink: 0,
    boxShadow: "0 6px 20px rgba(0,0,0,0.18)",
  },
  profileInfo: { flex: 1, minWidth: 0 },
  profileTop: { display: "flex", alignItems: "center", gap: "14px", marginBottom: "10px", flexWrap: "wrap" },
  profileName: { margin: 0, fontSize: "24px", fontWeight: "800", color: "#1e293b" },
  statusPill: { display: "flex", alignItems: "center", gap: "6px", padding: "5px 14px", borderRadius: "20px", fontSize: "13px", fontWeight: "600" },
  statusDot: { width: "8px", height: "8px", borderRadius: "50%" },
  profileTags: { display: "flex", gap: "8px", marginBottom: "12px", flexWrap: "wrap" },
  tag: { padding: "3px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "600" },
  contactRow: { display: "flex", gap: "16px", flexWrap: "wrap" },
  contactItem: { color: "#64748b", fontSize: "13px" },
  profileActions: { display: "flex", gap: "10px", flexShrink: 0 },
  editBtn: {
    display: "flex", alignItems: "center",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "white",
    border: "none", borderRadius: "10px", padding: "10px 18px",
    fontWeight: "600", fontSize: "13px", cursor: "pointer",
    boxShadow: "0 4px 12px rgba(99,102,241,0.3)",
  },
  deleteBtn: {
    display: "flex", alignItems: "center",
    background: "#fee2e2", color: "#dc2626",
    border: "1px solid #fecaca", borderRadius: "10px",
    padding: "10px 18px", fontWeight: "600", fontSize: "13px", cursor: "pointer",
  },
  alertBanner: {
    display: "flex", alignItems: "flex-start", gap: "14px",
    background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "14px",
    padding: "18px 22px", marginBottom: "20px", color: "#92400e",
  },
  statsRow: { display: "flex", gap: "16px", marginBottom: "24px", flexWrap: "wrap" },
  statBox: {
    background: "white", borderRadius: "16px", padding: "20px 22px",
    flex: 1, minWidth: "120px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
    border: "1px solid #f1f5f9",
  },
  statValue: { display: "block", fontSize: "32px", fontWeight: "800", margin: "0 0 2px" },
  statLabel: { display: "block", fontSize: "12px", color: "#94a3b8", fontWeight: "500", marginBottom: "10px" },
  statBar: { height: "6px", borderRadius: "3px" },
  rateHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" },
  track: { height: "8px", background: "#f1f5f9", borderRadius: "99px", overflow: "hidden" },
  bar: { height: "100%", background: "linear-gradient(90deg, #6366f1, #8b5cf6)", borderRadius: "99px", transition: "width 0.5s" },
  section: {
    background: "white", borderRadius: "18px", padding: "24px 28px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9",
    marginBottom: "20px",
  },
  sectionTitle: { fontSize: "16px", fontWeight: "700", color: "#1e293b", marginBottom: "20px" },
  attendanceForm: { display: "flex", gap: "14px", alignItems: "flex-end", flexWrap: "wrap" },
  formField: { display: "flex", flexDirection: "column", gap: "6px" },
  fieldLabel: { fontSize: "12px", fontWeight: "600", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" },
  fieldInput: {
    padding: "10px 14px", borderRadius: "10px", border: "1px solid #e2e8f0",
    fontSize: "14px", color: "#1e293b", outline: "none", background: "#f8fafc",
    minWidth: "140px",
  },
  addBtn: {
    display: "flex", alignItems: "center",
    background: "linear-gradient(135deg, #10b981, #059669)", color: "white",
    border: "none", borderRadius: "10px", padding: "11px 20px",
    fontWeight: "600", fontSize: "14px", cursor: "pointer",
    boxShadow: "0 4px 12px rgba(16,185,129,0.3)",
  },
  historyList: { display: "flex", flexDirection: "column", gap: "10px" },
  historyItem: {
    display: "flex", alignItems: "center", gap: "14px",
    padding: "14px 18px", borderRadius: "12px",
    background: "#f8fafc", border: "1px solid #f1f5f9",
  },
  attIcon: {
    width: "36px", height: "36px", borderRadius: "10px", flexShrink: 0,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  sourcePill: {
    background: "#f1f5f9", color: "#64748b", borderRadius: "8px",
    padding: "4px 12px", fontSize: "12px", fontWeight: "500",
  },
  delAttBtn: {
    width: "32px", height: "32px", borderRadius: "8px",
    background: "#fee2e2", color: "#dc2626", border: "none",
    display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", flexShrink: 0, padding: 0,
  },
  emptyHistory: {
    display: "flex", flexDirection: "column", alignItems: "center",
    padding: "32px", gap: "10px",
  },
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  modalInput: {
    padding: "11px 14px", borderRadius: "10px", border: "1px solid #e2e8f0",
    fontSize: "14px", color: "#1e293b", outline: "none",
    width: "100%", boxSizing: "border-box", background: "#f8fafc",
  },
  saveBtn: {
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "white",
    border: "none", borderRadius: "12px", padding: "14px",
    fontWeight: "600", fontSize: "15px", cursor: "pointer", marginTop: "4px",
    boxShadow: "0 4px 14px rgba(99,102,241,0.35)",
  },
};

export default MemberDetail;
