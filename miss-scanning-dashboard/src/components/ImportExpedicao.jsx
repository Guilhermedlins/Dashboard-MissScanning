import Papa from "papaparse";

export default function ImportExpedicao({ onUpload }) {
  function handleFile(e) {
    const file = e.target.files[0];

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => {
        const dados = res.data.map((linha) => ({
          tipo: "EXPEDICAO",
          data: linha["Data"] ?? "",
          colaborador: linha["Colaborador"] ?? "",
          to: linha["TO"] ?? "",
          quantidade: Number(linha["Quantidade"] || linha["QTD"] || linha["Qtd"] || 0),
          turno: linha["Turno"] ?? "",
          lt: linha["LT"] ?? "",
        }));

        console.log("EXPEDIÇÃO IMPORTADA:", dados);
        onUpload(dados);
      },
    });
  }

  return (
    <div className="section">
      <h2 className="section-title">📥 Importar Miss-Scanning – Expedição</h2>
      <input type="file" accept=".csv" onChange={handleFile} />
    </div>
  );
}