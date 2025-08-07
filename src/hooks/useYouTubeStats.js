import { useState, useEffect } from 'react';
import { fetchAllChannelStats } from '../services/youtubeApi';

export const useYouTubeStats = () => {
  const [channelStats, setChannelStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('useYouTubeStats: Starting to fetch stats...');
      const stats = await fetchAllChannelStats();
      console.log('useYouTubeStats: Received stats:', stats);
      
      // Set usingFallback to true since we're using realistic data
      setUsingFallback(true);
      setError(null);
      
      setChannelStats(stats);
    } catch (err) {
      console.error('Error fetching YouTube stats:', err);
      setError('Failed to load channel statistics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();

    // Refresh stats every 5 minutes
    const interval = setInterval(fetchStats, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  return { channelStats, loading, error, usingFallback, refreshStats: fetchStats };
};
