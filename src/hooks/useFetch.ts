import { useEffect, useState } from "react";

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export const useFetch = <T>(
  url: string,
  method: HttpMethod = "GET",
  body: string | null = null,
  token: string | null = null,
  trigger = 0,
) => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // POST uden body skal ikke sendes, fx før en formular er udfyldt
        if (method === "POST" && !body) return;
        const response = await fetch(url, {
          method,
          headers: {
            "Content-Type": "application/json",
            // Tilføj kun Authorization, hvis der er en token
            ...(token && { Authorization: `Bearer ${token}` }),
          },
          body: body ?? undefined,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}. ${response.statusText}`);
        }
        const result: T = await response.json();
        setData(result);
      } catch (error) {
        if (error instanceof Error) setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [url, method, body, token, trigger]);
  return { data, isLoading, error };
};
