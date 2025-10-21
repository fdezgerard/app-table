import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import type { Producto } from "../types/productos";
import { toast } from "sonner";
import { FileSpreadsheet } from "lucide-react";

interface Props {
  productos: Producto[];
}

const ExportarExcel = ({ productos }: Props) => {
  const handleClick = async () => {
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet("Productos");

    ws.columns = [
      { header: "ID", key: "id", width: 10 },
      { header: "Nombre", key: "name", width: 25 },
      { header: "Proveedor", key: "supplier", width: 25 },
      { header: "Precio", key: "price", width: 15 },
      { header: "Cantidad", key: "quantity", width: 15 },
    ];

    productos.forEach((p) => {
      ws.addRow(p);
    });

    const total = productos.reduce((acc, p) => acc + Number(p.price), 0);

    ws.addRow({
      id: "",
      name: "",
      supplier: "Total Precios",
      price: total.toFixed(2),
      quantity: "",
    });

    ws.eachRow((row, rowNumber) => {
      row.eachCell((cell) => {
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      });

      if (rowNumber === 1) {
        row.font = { bold: true };
      }
    });

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(blob, "productos.xlsx");
    toast.success("Excel exportado correctamente!", {
      icon: <FileSpreadsheet size={20} color="#fff" />,
      style: { background: "#16a34a", color: "#fff" },
    });
  };

  return (
    <button 
      onClick={handleClick}
      style={{
        padding: "10px 20px",
        backgroundColor: "#10b981", // Color verde
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "bold",
        display: "flex",
        alignItems: "center",
        gap: "8px"
      }}
    >
      <FileSpreadsheet size={18} />
      Exportar Excel
    </button>
  );
};

export default ExportarExcel;