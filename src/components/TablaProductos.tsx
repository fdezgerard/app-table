import type { Producto } from "../types/productos";

interface Props {
  productos: Producto[];
}

const TablaProductos = ({ productos }: Props) => {
  const total = productos.reduce((acc, p) => acc + Number(p.price), 0);

  return (
    <div style={{ 
      width: "100%", 
      overflowX: "auto",
      marginTop: "20px"
    }}>
      <table style={{ 
        width: "100%", 
        border: "1px solid #ddd", 
        borderCollapse: "collapse",
        backgroundColor: "white",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
      }}>
        <thead>
          <tr style={{ backgroundColor: "#f8f9fa" }}>
            <th style={{ 
              border: "1px solid #ddd", 
              padding: "12px", 
              textAlign: "left",
              fontWeight: "bold"
            }}>ID</th>
            <th style={{ 
              border: "1px solid #ddd", 
              padding: "12px", 
              textAlign: "left",
              fontWeight: "bold"
            }}>Nombre</th>
            <th style={{ 
              border: "1px solid #ddd", 
              padding: "12px", 
              textAlign: "left",
              fontWeight: "bold"
            }}>Proveedor</th>
            <th style={{ 
              border: "1px solid #ddd", 
              padding: "12px", 
              textAlign: "left",
              fontWeight: "bold"
            }}>Precio</th>
            <th style={{ 
              border: "1px solid #ddd", 
              padding: "12px", 
              textAlign: "left",
              fontWeight: "bold"
            }}>Cantidad</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p.id} style={{ backgroundColor: "#fff" }}>
              <td style={{ 
                border: "1px solid #ddd", 
                padding: "10px 12px" 
              }}>{p.id}</td>
              <td style={{ 
                border: "1px solid #ddd", 
                padding: "10px 12px" 
              }}>{p.name}</td>
              <td style={{ 
                border: "1px solid #ddd", 
                padding: "10px 12px" 
              }}>{p.supplier}</td>
              <td style={{ 
                border: "1px solid #ddd", 
                padding: "10px 12px",
                textAlign: "right"
              }}>{Number(p.price).toFixed(2)}</td>
              <td style={{ 
                border: "1px solid #ddd", 
                padding: "10px 12px",
                textAlign: "right"
              }}>{p.quantity}</td>
            </tr>
          ))}
          <tr style={{ backgroundColor: "#f0f9ff", fontWeight: "bold" }}>
            <td style={{ 
              border: "1px solid #ddd", 
              padding: "12px",
              textAlign: "center"
            }} colSpan={3}>Total Precios</td>
            <td style={{ 
              border: "1px solid #ddd", 
              padding: "12px",
              textAlign: "right",
              color: "#059669"
            }} colSpan={2}>{total.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default TablaProductos;