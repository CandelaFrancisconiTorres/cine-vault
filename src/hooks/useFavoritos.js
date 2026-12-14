import { useState, useEffect } from 'react';

const CLAVE_STORAGE = 'cine_vault_favoritos_v1';

export function useFavoritos() {
  const [favoritos, setFavoritos] = useState(() => {
    try {
      const guardados = localStorage.getItem(CLAVE_STORAGE);
      return guardados ? JSON.parse(guardados) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(favoritos));
    } catch (e) {
      console.error('Error al guardar favoritos', e);
    }
  }, [favoritos]);

  const toggleFavorito = (titulo) => {
    setFavoritos((prev) => {
      const existe = prev.some((item) => item.id === titulo.id);
      if (existe) {
        return prev.filter((item) => item.id !== titulo.id);
      }
      return [...prev, titulo];
    });
  };

  const esFavorito = (id) => favoritos.some((item) => item.id === id);

  return { favoritos, toggleFavorito, esFavorito };
}