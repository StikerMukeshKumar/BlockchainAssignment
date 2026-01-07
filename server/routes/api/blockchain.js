const express = require('express');
const router = express.Router();

// Import your blockchain instance
// Adjust the path according to your project structure
const blockchain = require('../../blockchain'); 

// GET /api/blockchain/stats
router.get('/stats', (req, res) => {
  try {
    const totalBlocks = blockchain.chain.length;
    const latestBlock = blockchain.chain[blockchain.chain.length - 1];

    res.json({
      totalBlocks,
      latestBlock
    });
  } catch (error) {
    console.error('Error fetching blockchain stats:', error);
    res.status(500).json({ message: 'Error fetching blockchain stats' });
  }
});

module.exports = router;
