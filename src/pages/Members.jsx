import { useState, useEffect } from "react";
import MemberCard from "../components/MemberCard";
import Modal from "../components/Modal";
import { Link } from "react-router-dom";
import axios from "axios";

const POLES = [
  { key: "all", label: "Tous" },
  { key: "marketing", label: "Marketing" },
  { key: "commercial", label: "Commercial" },
  { key: "projet", label: "Projet" },
];

function Members() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentMember, setCurrentMember] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", pole: "projet", category: "junior" });

  useEffect(() => { fetchMembers(); }, []);

  const fetchMembers = () => {
    setLoading(true);
    setError(null);
    axios.get("http://127.0.0.1:8000/api/members/")
      .then((res) => {
        const data = res.data.results ? res.data.results : res.data;
        setMembers(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        let msg = "Erreur lors du chargement des membres.";
        if (err.code === "ECONNREFUSED" || err.message.includes("Network Error")) {
          msg = "Impossible de se connecter au serveur. Vérifiez que Django est démarré sur http://127.0.0.1:8000";
        } else if (err.response) {
          msg = `Erreur ${err.response.status}: ${err.response.statusText}`;
        }
        setError(msg);
        setMembers([]);
        setLoading(false);
      });
  };

  const filteredMembers = members.filter((m) => {
    const matchesPole = filter === "all" || m.pole === filter;
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase());
    return matchesPole && matchesSearch;
  });

  const openAddModal = () => {
    setIsEdit(false);
    setFormData({ name: "", email: "", phone: "", pole: "projet", category: "junior" });
    setModalOpen(true);
  };

  const openEditModal = (member) => {
    setIsEdit(true);
    setCurrentMember(member);
    setFormData({
      name: member.name, email: member.email,
      phone: member.phone || "", pole: member.pole || "projet", category: member.category || "junior",
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    const req = isEdit
      ? axios.put(`http://127.0.0.1:8000/api/members/${currentMember.id}/`, formData)
      : axios.post("http://127.0.0.1:8000/api/members/", formData);
    req.then(() => { fetchMembers(); setModalOpen(false); }).catch(console.error);
  };

  if (loading) return (
    <div style={S.center}>
      <div style={S.spinner} />
      <p style={{ color: "#64748b", marginTop: "16px" }}>Chargement des membres…</p>
    </div>
  );

  return (
    <div style={S.page}>
      {/* Page header */}
      <div style={S.pageHeader}>
        <div>
          <h1 style={S.title}>Gestion des Membres</h1>
          <p style={S.subtitle}>
            <span style={S.countBadge}>{members.length}</span>
            membre{members.length !== 1 ? "s" : ""} enregistré{members.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button onClick={openAddModal} style={S.addBtn}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "8px" }}>
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Ajouter un membre
        </button>
      </div>

      {/* Error banner */}
      {error && (
        <div style={S.errorBanner}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          <div>
            <strong>Erreur de connexion</strong>
            <p style={{ margin: "4px 0 0", fontSize: "13px" }}>{error}</p>
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div style={S.toolbar}>
        <div style={S.searchBox}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Rechercher un membre…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={S.searchInput}
          />
        </div>
        <div style={S.filterGroup}>
          {POLES.map(p => (
            <button
              key={p.key}
              onClick={() => setFilter(p.key)}
              style={{ ...S.filterBtn, ...(filter === p.key ? S.filterBtnActive : {}) }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      {!error && (
        <p style={S.resultsText}>
          {filteredMembers.length} résultat{filteredMembers.length !== 1 ? "s" : ""}
          {filter !== "all" && ` · Pôle ${POLES.find(p => p.key === filter)?.label}`}
          {search && ` · "${search}"`}
        </p>
      )}

      {/* Cards */}
      {filteredMembers.length > 0 ? (
        <div style={S.grid}>
          {filteredMembers.map((member) => (
            <Link key={member.id} to={`/members/${member.id}`} style={{ textDecoration: "none" }}>
              <div
                onMouseEnter={e => { e.currentTarget.firstChild.style.transform = "translateY(-6px)"; e.currentTarget.firstChild.style.boxShadow = "0 12px 30px rgba(0,0,0,0.12)"; }}
                onMouseLeave={e => { e.currentTarget.firstChild.style.transform = "translateY(0)"; e.currentTarget.firstChild.style.boxShadow = "0 2px 12px rgba(0,0,0,0.07)"; }}
              >
                <MemberCard member={member} />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        !error && (
          <div style={S.empty}>
            <div style={S.emptyIcon}>👥</div>
            <p style={S.emptyTitle}>Aucun membre trouvé</p>
            <p style={S.emptyText}>Essayez de modifier vos filtres ou ajoutez un nouveau membre.</p>
            <button onClick={openAddModal} style={S.emptyBtn}>+ Ajouter un membre</button>
          </div>
        )
      )}

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={isEdit ? "Modifier le membre" : "Ajouter un membre"}>
        <div style={S.form}>
          <FormGroup label="Nom complet">
            <input type="text" placeholder="ex: Ahmed Ben Ali" value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })} style={S.input} />
          </FormGroup>
          <FormGroup label="Adresse email">
            <input type="email" placeholder="email@exemple.com" value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })} style={S.input} />
          </FormGroup>
          <FormGroup label="Téléphone">
            <input type="text" placeholder="+216 XX XXX XXX" value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })} style={S.input} />
          </FormGroup>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <FormGroup label="Pôle">
              <select value={formData.pole} onChange={e => setFormData({ ...formData, pole: e.target.value })} style={S.input}>
                <option value="marketing">Marketing</option>
                <option value="commercial">Commercial</option>
                <option value="projet">Projet</option>
              </select>
            </FormGroup>
            <FormGroup label="Catégorie">
              <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} style={S.input}>
                <option value="junior">Junior</option>
                <option value="senior">Senior</option>
                <option value="bureau">Bureau</option>
              </select>
            </FormGroup>
          </div>
          <button onClick={handleSave} style={S.saveBtn}>
            {isEdit ? "Enregistrer les modifications" : "Ajouter le membre"}
          </button>
        </div>
      </Modal>
    </div>
  );
}

const FormGroup = ({ label, children }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
    <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>{label}</label>
    {children}
  </div>
);

const S = {
  page: { padding: "40px 48px" },
  center: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100vh" },
  spinner: {
    width: "44px", height: "44px", borderRadius: "50%",
    border: "3px solid #e2e8f0", borderTop: "3px solid #6366f1",
    animation: "spin 0.8s linear infinite",
  },
  pageHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "32px" },
  title: { fontSize: "28px", fontWeight: "800", color: "#1e293b", margin: 0 },
  subtitle: { color: "#64748b", marginTop: "8px", fontSize: "14px", display: "flex", alignItems: "center", gap: "8px" },
  countBadge: {
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "white",
    borderRadius: "20px", padding: "2px 10px", fontSize: "13px", fontWeight: "700",
  },
  addBtn: {
    display: "flex", alignItems: "center",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "white",
    border: "none", borderRadius: "12px", padding: "12px 22px",
    fontWeight: "600", fontSize: "14px", cursor: "pointer",
    boxShadow: "0 4px 14px rgba(99,102,241,0.35)",
    transition: "opacity 0.15s",
  },
  errorBanner: {
    display: "flex", alignItems: "flex-start", gap: "12px",
    background: "#fee2e2", border: "1px solid #fecaca", borderRadius: "14px",
    padding: "16px 20px", marginBottom: "24px", color: "#991b1b",
  },
  toolbar: { display: "flex", gap: "14px", alignItems: "center", marginBottom: "16px", flexWrap: "wrap" },
  searchBox: {
    display: "flex", alignItems: "center", gap: "10px",
    background: "white", border: "1px solid #e2e8f0", borderRadius: "12px",
    padding: "11px 16px", flex: 1, minWidth: "240px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
  },
  searchInput: {
    border: "none", outline: "none", fontSize: "14px",
    flex: 1, color: "#1e293b", background: "transparent",
  },
  filterGroup: { display: "flex", gap: "8px", flexWrap: "wrap" },
  filterBtn: {
    padding: "10px 18px", border: "1px solid #e2e8f0", borderRadius: "10px",
    background: "white", color: "#64748b", fontWeight: "500", fontSize: "13px",
    cursor: "pointer", transition: "all 0.15s",
  },
  filterBtnActive: {
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    color: "white", border: "1px solid transparent",
    boxShadow: "0 4px 12px rgba(99,102,241,0.3)",
  },
  resultsText: { color: "#94a3b8", fontSize: "13px", marginBottom: "20px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(305px, 1fr))", gap: "22px" },
  empty: {
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", padding: "80px 20px", gap: "12px", textAlign: "center",
  },
  emptyIcon: { fontSize: "56px", marginBottom: "8px" },
  emptyTitle: { fontWeight: "700", fontSize: "18px", color: "#1e293b" },
  emptyText: { color: "#64748b", fontSize: "14px" },
  emptyBtn: {
    marginTop: "12px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    color: "white", border: "none", borderRadius: "12px",
    padding: "12px 24px", fontWeight: "600", fontSize: "14px", cursor: "pointer",
  },
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  input: {
    padding: "11px 14px", borderRadius: "10px", border: "1px solid #e2e8f0",
    fontSize: "14px", color: "#1e293b", outline: "none",
    width: "100%", boxSizing: "border-box", background: "#f8fafc",
    transition: "border-color 0.15s",
  },
  saveBtn: {
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "white",
    border: "none", borderRadius: "12px", padding: "14px",
    fontWeight: "600", fontSize: "15px", cursor: "pointer", marginTop: "4px",
    boxShadow: "0 4px 14px rgba(99,102,241,0.35)",
  },
};

export default Members;
