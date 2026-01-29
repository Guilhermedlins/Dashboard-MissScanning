import { useState, useEffect } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";

import DashboardEsteira from "./components/dashboardesteira";

import DashboardExpedicao from "./components/DashboardExpedicao";
import ImportEsteira from "./components/ImportEsteira";
import ImportExpedicao from "./components/ImportExpedicao";

export default function App() {
  const [registros, setRegistros] = useState([]);

  /* 🔥 CARREGA HISTÓRICO AO INICIAR */
  useEffect(() => {
    const salvo = localStorage.getItem("missScanningHistorico");
    if (salvo) {
      setRegistros(JSON.parse(salvo));
    }
  }, []);

  /* 🔥 SALVA HISTÓRICO SEMPRE QUE ALTERAR */
  useEffect(() => {
    localStorage.setItem(
      "missScanningHistorico",
      JSON.stringify(registros)
    );
  }, [registros]);

  function adicionarRegistros(lote) {
    console.log("REGISTROS RECEBIDOS NO APP:", lote);
    setRegistros((prev) => [...prev, ...lote]);
  }

  function limparRegistros() {
    setRegistros([]);
    localStorage.removeItem("missScanningHistorico");
  }

  const dadosEsteira = registros.filter((r) => r.tipo === "ESTEIRA");
  const dadosExpedicao = registros.filter((r) => r.tipo === "EXPEDICAO");

  return (
    <>
      <nav style={{ marginBottom: 20 }}>
        <Link to="/esteira">Esteira</Link> |{" "}
        <Link to="/expedicao">Expedição</Link>
      </nav>

      <button
        onClick={limparRegistros}
        style={{
          marginBottom: 20,
          padding: "6px 12px",
          cursor: "pointer",
        }}
      >
        Limpar dados Hello
      </button>

      <Routes>
        <Route path="/" element={<Navigate to="/esteira" />} />

        <Route
          path="/esteira"
          element={
            <>
              <ImportEsteira onUpload={adicionarRegistros} />
              <DashboardEsteira dados={dadosEsteira} />
            </>
          }
        />

        <Route
          path="/expedicao"
          element={
            <>
              <ImportExpedicao onUpload={adicionarRegistros} />
              <DashboardExpedicao dados={dadosExpedicao} />
            </>
          }
        />
      </Routes>
    </>
  );
}
