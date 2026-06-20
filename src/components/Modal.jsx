const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div style={S.overlay} onClick={onClose}>
      <div style={S.modal} onClick={e => e.stopPropagation()}>
        <div style={S.header}>
          <h2 style={S.title}>{title}</h2>
          <button onClick={onClose} style={S.closeBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div style={S.body}>{children}</div>
      </div>
    </div>
  );
};

const S = {
  overlay: {
    position: "fixed", inset: 0,
    background: "rgba(15, 23, 42, 0.55)",
    backdropFilter: "blur(4px)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 1000, padding: "20px",
  },
  modal: {
    background: "white",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "460px",
    boxShadow: "0 24px 60px rgba(0,0,0,0.22)",
    overflow: "hidden",
  },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "24px 28px",
    borderBottom: "1px solid #f1f5f9",
  },
  title: { margin: 0, fontSize: "18px", fontWeight: "700", color: "#1e293b" },
  closeBtn: {
    width: "34px", height: "34px", borderRadius: "10px",
    border: "1px solid #e2e8f0", background: "#f8fafc",
    display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", color: "#64748b", transition: "all 0.15s",
    padding: 0,
  },
  body: { padding: "24px 28px 28px" },
};

export default Modal;
