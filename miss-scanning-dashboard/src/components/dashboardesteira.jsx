import { useState } from "react";

export default function DashboardEsteira({ dados }) {
  const [filtro, setFiltro] = useState({
    colaborador: "",
    ops: "",
    turno: "",
  });

  const [popupAberto, setPopupAberto] = useState(null);

  function aplicarFiltro(campo, valor) {
    setFiltro((prev) => ({ ...prev, [campo]: valor }));
  }

  const dadosFiltrados = dados.filter((item) => {
    return (
      item.colaborador?.toLowerCase().includes(filtro.colaborador.toLowerCase()) &&
      item.ops?.toLowerCase().includes(filtro.ops.toLowerCase()) &&
      item.turno?.toLowerCase().includes(filtro.turno.toLowerCase())
    );
  });

  const totalMiss = dadosFiltrados.reduce(
    (acc, r) => acc + Number(r.quantidade || 0),
    0
  );

  // TOP 2 TURNOS COM MAIOR QUANTIDADE DE MISS-SCANS
  const quantidadePorTurno = {};
  dadosFiltrados.forEach(item => {
    const turno = item.turno;
    if (turno) {
      if (!quantidadePorTurno[turno]) {
        quantidadePorTurno[turno] = 0;
      }
      quantidadePorTurno[turno] += Number(item.quantidade || 0);
    }
  });

  const turnosOrdenados = Object.entries(quantidadePorTurno)
    .map(([turno, total]) => ({ turno, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 2);

  const turnosOfensores = turnosOrdenados.map(t => t.turno).join('/') || 'N/A';

  // TOP 3 OFENSORES
  const ofensoresPorQuantidade = {};
  dadosFiltrados.forEach(item => {
    const nome = item.colaborador;
    if (nome) {
      if (!ofensoresPorQuantidade[nome]) {
        ofensoresPorQuantidade[nome] = 0;
      }
      ofensoresPorQuantidade[nome] += Number(item.quantidade || 0);
    }
  });

  const top3 = Object.entries(ofensoresPorQuantidade)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📊 Dashboard Miss-Scanning – Esteira</h1>

      {/* RESUMO */}
      <div style={styles.summaryCards}>
        <div style={styles.card}>
          <div style={styles.cardLabel}>Total Miss-Scanning</div>
          <strong style={styles.cardValue}>{totalMiss.toLocaleString('pt-BR')}</strong>
        </div>

        <div style={styles.card}>
          <div style={styles.cardLabel}>Ofensores</div>
          <strong style={styles.cardValue}>
            {new Set(dadosFiltrados.map(d => d.colaborador)).size}
          </strong>
        </div>

        <div style={styles.card}>
          <div style={styles.cardLabel}>Turno Ofensor</div>
          <strong style={styles.cardValue}>{turnosOfensores}</strong>
        </div>
      </div>

      {/* TOP 10 OFENSORES */}
      <div style={styles.top3Section}>
        <h2 style={styles.top3Title}>TOP 10 Ofensores</h2>
        <table style={styles.top3Table}>
          <thead>
            <tr>
              <th style={styles.top3Th}>Nome Ofensor</th>
              <th style={styles.top3Th}>OPS Ofensor</th>
              <th style={styles.top3Th}>QTD</th>
              <th style={styles.top3Th}>Turnos</th>
            </tr>
          </thead>
          <tbody>
            {top3.map(([nome, qtd], index) => {
              const itemOfensor = dadosFiltrados.find(item => item.colaborador === nome);
              return (
                <tr key={nome} style={styles.top3Tr}>
                  <td style={styles.top3Td}>{nome}</td>
                  <td style={styles.top3Td}>{itemOfensor?.ops || 'N/A'}</td>
                  <td style={styles.top3Td}>{qtd}</td>
                  <td style={styles.top3Td}>{itemOfensor?.turno || 'N/A'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* TABELA */}
      <div style={styles.section}>
        <table style={styles.table}>
          <thead>
            <tr>
              {/* Nome Ofensor */}
              <th style={styles.th}>
                Nome Ofensor{" "}
                <span onClick={() => setPopupAberto("colaborador")} style={styles.icon}>
                  🔍
                </span>
                {popupAberto === "colaborador" && (
                  <FiltroPopup
                    value={filtro.colaborador}
                    onChange={(v) => aplicarFiltro("colaborador", v)}
                    onClose={() => setPopupAberto(null)}
                  />
                )}
              </th>

              {/* OPS */}
              <th style={styles.th}>
                OPS Ofensor{" "}
                <span onClick={() => setPopupAberto("ops")} style={styles.icon}>
                  🔍
                </span>
                {popupAberto === "ops" && (
                  <FiltroPopup
                    value={filtro.ops}
                    onChange={(v) => aplicarFiltro("ops", v)}
                    onClose={() => setPopupAberto(null)}
                  />
                )}
              </th>

              <th style={styles.th}>QTD</th>

              {/* Turno */}
              <th style={styles.th}>
                Turnos{" "}
                <span onClick={() => setPopupAberto("turno")} style={styles.icon}>
                  🔍
                </span>
                {popupAberto === "turno" && (
                  <FiltroPopup
                    value={filtro.turno}
                    onChange={(v) => aplicarFiltro("turno", v)}
                    onClose={() => setPopupAberto(null)}
                  />
                )}
              </th>
            </tr>
          </thead>

          <tbody>
            {dadosFiltrados.map((item, index) => (
              <tr key={index} style={styles.tr}>
                <td style={styles.td}>{item.colaborador}</td>
                <td style={styles.td}>{item.ops}</td>
                <td style={styles.td}>{item.quantidade}</td>
                <td style={styles.td}>{item.turno}</td>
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
}

/* COMPONENTE POPUP */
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
    gridTemplateColumns: 'repeat(3, 1fr)',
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
  top3Section: {
    marginBottom: '20px',
  },
  top3Title: {
    color: '#FF6600',
    fontSize: '18px',
    marginBottom: '12px',
    fontWeight: '700',
  },
  top3Table: {
    width: '100%',
    borderCollapse: 'collapse',
    background: '#1a1a1a',
    borderRadius: '6px',
    overflow: 'hidden',
  },
  top3Th: {
    background: '#FF6600',
    color: '#fff',
    padding: '10px 12px',
    textAlign: 'left',
    fontWeight: '700',
    fontSize: '14px',
  },
  top3Tr: {
    borderBottom: '1px solid #333',
  },
  top3Td: {
    padding: '10px 12px',
    color: '#fff',
    fontSize: '14px',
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