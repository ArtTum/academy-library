import { useCallback, useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api.js";

export function useApi(url, initialValue = null) {
  const [data, setData] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get(url);
      setData(response.data);
      return response.data;
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      return null;
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, loading, error, reload, setData };
}
