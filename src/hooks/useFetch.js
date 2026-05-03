import { useState, useEffect } from 'react';

export default function useFetch(url) {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("Lanzando fetch a la API...");
    setLoading(true);
    setError(null);

    const controller = new AbortController();
    const fetchData = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setData(data);
      } catch(err) {
        
        if(err.name === "AbortError") {
          console.log("Fetch abortado, el componente se desmontó antes de recibir la respuesta.");
          return;
        }
        console.error("Error al obtener los datos:", err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    
    return () => {
      console.log("Limpiando fetch...");
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
}