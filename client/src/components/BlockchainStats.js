import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BlockchainStats = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('/api/blockchain/stats'); // frontend proxy or same origin
        setStats(res.data);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch blockchain stats');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <p>Loading blockchain stats...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Blockchain Statistics</h2>
      <p><strong>Total Blocks:</strong> {stats.totalBlocks}</p>
      <h3>Latest Block</h3>
      <pre style={{ background: '#f9f9f9', padding: '10px' }}>
        {JSON.stringify(stats.latestBlock, null, 2)}
      </pre>
    </div>
  );
};

export default BlockchainStats;
