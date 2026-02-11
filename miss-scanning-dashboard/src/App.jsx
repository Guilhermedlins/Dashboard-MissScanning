import { useState, useEffect } from "react";
import { Routes, Route, Link, Navigate, useLocation } from "react-router-dom";

import DashboardEsteira from "./components/dashboardesteira";
import DashboardExpedicao from "./components/DashboardExpedicao";
import ImportEsteira from "./components/ImportEsteira";
import ImportExpedicao from "./components/ImportExpedicao";

export default function App() {
  const [registros, setRegistros] = useState([]);
  const location = useLocation();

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
      {/* 🔹 MENU SUPERIOR */}
      <header className="topo">
        <nav className="menu">
          <Link
            to="/esteira"
            className={
              location.pathname === "/esteira" ? "ativo" : ""
            }
          >
            Esteira
          </Link>

          <Link
            to="/expedicao"
            className={
              location.pathname === "/expedicao" ? "ativo" : ""
            }
          >
            Expedição
          </Link>
        </nav>

        <button className="btn-limpar" onClick={limparRegistros}>
          Limpar dados
        </button>
      </header>

      {/* 🔹 ROTAS */}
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
