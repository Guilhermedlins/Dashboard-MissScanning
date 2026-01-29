import Papa from "papaparse";
import { useNavigate } from "react-router-dom";

export default function ImportEsteira({ onUpload }) {
  const navigate = useNavigate();

  function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      encoding: "UTF-8",
      complete: (res) => {
        const dados = res.data
          .filter(linha => linha["Nome Ofensor"])
          .map((linha) => ({
            tipo: "ESTEIRA",
            colaborador: linha["Nome Ofensor"]?.trim(),
            ops: linha["OPS Ofensor"]?.trim(),
            quantidade: Number(linha["QTD"]) || 0,
            turno: linha["Turnos"]?.trim(),
          }));

        console.log("DADOS IMPORTADOS ESTEIRA:", dados);

        onUpload(dados);

        // 🔥 REDIRECIONAMENTO OBRIGATÓRIO
        navigate("/esteira");
      },
    });
  }

  return (
    <div className="section">
      <h2 className="section-title">📥 Importar Miss-Scanning – Esteira</h2>
      <input type="file" accept=".csv" onChange={handleFile} />
    </div>
  );
}
