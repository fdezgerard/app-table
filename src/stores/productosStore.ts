// src/stores/productosStore.ts
import { create } from "zustand";
import axios from "axios";
import type { Producto } from "../types/productos";

interface ProductosState {
  productos: Producto[];
  cargando: boolean;
  error: string | null;
  fetchProductos: () => Promise<void>;
}

export const useProductosStore = create<ProductosState>((set) => ({
  productos: [],
  cargando: false,
  error: null,
  fetchProductos: async () => {
    set({ cargando: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const res = await axios.get<{ products: Producto[] }>("http://localhost:3000/api/products");
      set({ productos: res.data.products, cargando: false });
    } catch (err) {
      set({ error: "No se pudieron cargar los productos", cargando: false });
    }
  },
}));
