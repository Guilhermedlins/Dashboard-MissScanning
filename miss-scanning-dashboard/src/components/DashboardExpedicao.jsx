import { useState } from "react";

export default function DashboardExpedicao({ dados }) {
  const [filtro, setFiltro] = useState({
    data: "",
    to: "",
    turno: "",
    lt: "",
  });

  const [popupAberto, setPopupAberto] = useState(null);

  function aplicarFiltro(campo, valor) {
    setFiltro(prev => ({ ...prev, [campo]: valor }));
  }

  /* 🔁 FUNÇÕES DE LEITURA SEGURA (CSV) */
  const getData = (item) => item.data ?? item.Data ?? "";
  const getColaborador = (item) => item.colaborador ?? item.Colaborador ?? "";
  const getTO = (item) => item.to ?? item.TO ?? "";
  const getTurno = (item) => item.turno ?? item.Turno ?? "";
  const getLT = (item) => item.lt ?? item.LT ?? "";

  /* ✅ QUANTIDADE SIMPLIFICADA - JÁ VEM MAPEADA DO IMPORT */
  function getQuantidade(item) {
    return item.quantidade ?? 0;
  }

  /* 🔎 FILTRO */
  const dadosFiltrados = dados.filter(item =>
    String(getData(item)).toLowerCase().includes(filtro.data.toLowerCase()) &&
    String(getTO(item)).toLowerCase().includes(filtro.to.toLowerCase()) &&
    String(getTurno(item)).toLowerCase().includes(filtro.turno.toLowerCase()) &&
    String(getLT(item)).toLowerCase().includes(filtro.lt.toLowerCase())
  );

  /* 🔥 SOMA CORRETA */
  const totalQuantidade = dadosFiltrados.reduce(
    (acc, item) => acc + getQuantidade(item),
    0
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📦 Dashboard Miss-Scanning – Expedição</h1>

      {/* RESUMO */}
      <div style={styles.summaryCards}>
        <div style={styles.card}>
          <div style={styles.cardLabel}>Total de Pacotes</div>
          <strong style={styles.cardValue}>{totalQuantidade.toLocaleString('pt-BR')}</strong>
        </div>

        <div style={styles.card}>
          <div style={styles.cardLabel}>Registros</div>
          <strong style={styles.cardValue}>{dadosFiltrados.length}</strong>
        </div>
      </div>

      {/* TABELA */}
      <div style={styles.section}>
        <table style={styles.table}>
          <thead>
            <tr>
              {renderTh("Data", "data")}
              {renderTh("TO", "to")}
              <th style={styles.th}>Quantidade</th>
              {renderTh("Turno", "turno")}
              {renderTh("LT", "lt")}
            </tr>
          </thead>

          <tbody>
            {dadosFiltrados.map((item, index) => (
              <tr key={index} style={styles.tr}>
                <td style={styles.td}>{getData(item)}</td>
                <td style={styles.td}>{getTO(item)}</td>
                <td style={styles.td}>{getQuantidade(item)}</td>
                <td style={styles.td}>{getTurno(item)}</td>
                <td style={styles.td}>{getLT(item)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {dadosFiltrados.length === 0 && (
          <p style={styles.noData}>
            Nenhum dado encontrado.
          </p>
        )}
      </div>
    </div>
  );

  /* HEADER COM FILTRO POPUP */
  function renderTh(label, campo) {
    return (
      <th style={styles.th}>
        {label}
        <span onClick={() => setPopupAberto(campo)} style={styles.icon}>
          🔍
        </span>

        {popupAberto === campo && (
          <FiltroPopup
            value={filtro[campo]}
            onChange={(v) => aplicarFiltro(campo, v)}
            onClose={() => setPopupAberto(null)}
          />
        )}
      </th>
    );
  }
}

/* COMPONENTE DE FILTRO */
function FiltroPopup({ value, onChange, onClose }) {
  function handleKeyPress(e) {
    if (e.key === 'Enter') {
      onClose();
    }
  }

  return (
    <div style={styles.popup}>
      <input
        style={styles.input}
        placeholder="Filtrar..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={handleKeyPress}
        autoFocus
      />
      <button onClick={onClose} style={styles.btn}>OK</button>
    </div>
  );
}

/* STYLES - TEMA PRETO E LARANJA */
const styles = {
  container: {
    background: '#0a0a0a',
    minHeight: '100vh',
    padding: '15px',
    maxWidth: '1200px',
    margin: '0 auto',
    color: '#fff',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  title: {
    color: '#FF6600',
    fontSize: '24px',
    marginBottom: '15px',
    fontWeight: '700',
  },
  summaryCards: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '12px',
    marginBottom: '20px',
  },
  card: {
    background: '#1a1a1a',
    border: '2px solid #FF6600',
    borderRadius: '6px',
    padding: '15px',
    textAlign: 'center',
  },
  cardLabel: {
    fontSize: '13px',
    color: '#aaa',
    marginBottom: '6px',
  },
  cardValue: {
    fontSize: '28px',
    color: '#FF6600',
    fontWeight: '700',
  },
  section: {
    background: '#1a1a1a',
    borderRadius: '6px',
    padding: '15px',
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    background: '#FF6600',
    color: '#fff',
    padding: '10px 12px',
    textAlign: 'left',
    fontWeight: '700',
    position: 'relative',
    fontSize: '14px',
  },
  tr: {
    borderBottom: '1px solid #333',
  },
  td: {
    padding: '8px 12px',
    color: '#fff',
    fontSize: '14px',
  },
  icon: {
    cursor: 'pointer',
    marginLeft: '6px',
    fontSize: '14px',
  },
  popup: {
    position: 'absolute',
    background: '#0a0a0a',
    border: '2px solid #FF6600',
    padding: '10px',
    borderRadius: '6px',
    marginTop: '5px',
    zIndex: 10,
    display: 'flex',
    gap: '5px',
  },
  input: {
    background: '#1a1a1a',
    border: '1px solid #FF6600',
    color: '#fff',
    padding: '6px 10px',
    borderRadius: '4px',
    outline: 'none',
  },
  btn: {
    background: '#FF6600',
    color: '#fff',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '700',
  },
  noData: {
    marginTop: '10px',
    opacity: '0.6',
    textAlign: 'center',
    color: '#aaa',
  },
};