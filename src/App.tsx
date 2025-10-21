import "./App.css";
import { useEffect } from "react";
import ExportarPDF from "./components/ExportarPDF";
import ExportarExcel from "./components/ExportarExcel";
import TablaProductos from "./components/TablaProductos";
import MyNavbar from "./components/layout/Navbar";
import { useProductosStore } from "./stores/productosStore";
import {Toaster} from "sonner";
import Lottie from "lottie-react";
import loadingAnimation from "./assets/loading-animation.json";
import {Button} from "@heroui/button";

function App() {
  // Obtenemos estado y función del store
  const { productos, cargando, error, fetchProductos } = useProductosStore();

  // Cargamos productos al montar el componente
  useEffect(() => {
    fetchProductos();
  }, [fetchProductos]);

  return (
    <div>
      {/* Navbar */}
      <MyNavbar />
      
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000
        }}
      />

      {error ? (
        <p style={{ color: "red", textAlign: "center" }}>{error}</p>
      ) : cargando ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100vh",
          }}
        >
          <Lottie
            animationData={loadingAnimation}
            loop
            style={{ width: 200, height: 200 }}
          />
          <p style={{ fontSize: "18px", marginTop: "10px" }}>Cargando productos...</p>
        </div>
      ) : (
        <>
          <div
            style={{
              marginBottom: "10px",
              display: "flex",
              gap: "10px",
              justifyContent: "center",
            }}
          >
            <ExportarPDF productos={productos} />
            <ExportarExcel productos={productos} />
            <Button color="secondary">Secondary</Button>
          </div>
          <TablaProductos productos={productos} />
        </>
      )}
    </div>
  );
}

export default App;