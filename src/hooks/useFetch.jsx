/* Opgave:
   - Lav custom hooks, hvis I plejer det, fx en hook der henter blogs
     (med data, loading og error) eller en hook til opret/ret/slet.
   - Omdøb eller tilføj filer, som det passer jer. */

import { useState, useEffect } from "react";
import { serverPath } from "../settings";

export const useFetch = () => {
  const [blogs, setBlogs] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchBlogs = async () => {
    setLoading(true)
    try {
      const response = await fetch(`${serverPath}/blogs`);
      
      const result = await response.json();
      

      if (!response.ok){
        throw new Error;
     }

      setBlogs(result.data);///
    } catch (err) {
      setError(error.message);
    }finally{
      setLoading(false)

    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return { blogs };
};
