import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { Producto } from "../types/productos";
import { toast } from "sonner";
import { FileText } from "lucide-react";

interface Props {
  productos: Producto[];
}

const ExportarPDF = ({ productos }: Props) => {
  const handleClick = () => {
    const doc = new jsPDF();
    const columnas = ["ID", "Nombre", "Proveedor", "Precio", "Cantidad"];
    const total = productos.reduce((acc, p) => acc + Number(p.price), 0);

    const filas = productos.map((p) => [
      p.id,
      p.name,
      p.supplier,
      p.price,
      p.quantity,
    ]);
    filas.push(["", "", "Total Precios", total.toFixed(2), ""]);

    autoTable(doc, {
      head: [columnas],
      body: filas,
    });

    doc.save("productos.pdf");
    toast.success("PDF exportado correctamente!", {
      icon: <FileText size={20} color="#fff" />,
      style: { background: "#16a34a", color: "#fff" },
    });
  };

  return (
    <button 
      onClick={handleClick}
      style={{
        padding: "10px 20px",
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "bold"
      }}
    >
      <FileText size={18} style={{ marginRight: "8px", display: "inline" }} />
      Exportar PDF
    </button>
  );
}

export default ExportarPDF;