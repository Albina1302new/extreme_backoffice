/* Opgave:
   - Lav custom hooks, hvis I plejer det, fx en hook der henter blogs
     (med data, loading og error) eller en hook til opret/ret/slet.
   - Omdøb eller tilføj filer, som det passer jer. */

import { useState, useEffect } from "react";
import { serverPath } from "../settings";

export const useFetch = (endpoint) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setError("");

    try {
      const response = await fetch(`${serverPath}/${endpoint}`);

      if (!response.ok) {
        throw new Error(`Fejl: ${response.status}`);
      }

      const result = await response.json();

      setData(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, error, loading };
};