import { useCallback, useState } from 'react';
import * as jobsApi from '../api/jobsApi';

export function useAnalyse() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const analyse = useCallback(async (jobId, jobDescription) => {
    setLoading(true);
    setError(null);
    try {
      const data = await jobsApi.analyseJob(jobId, jobDescription);
      return data;
    } catch (e) {
      const msg = e.response?.data?.message || e.message || 'Analysis failed';
      setError(msg);
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  return { analyse, loading, error, setError };
}
