/**
 * Routes pour la gestion NFC
 */
const express = require('express');
const router = express.Router();
const nfcListener = require('../listeners/nfc-listener');
const logger = require('../utils/logger');
const { asyncHandler } = require('../middlewares/error-handler');

// Endpoint pour recevoir les callbacks du serveur NFC
router.post('/nfc-callback', asyncHandler(async (req, res) => {
  logger.debug('📡 Callback NFC reçu');
  
  // Traiter les données du webhook
  nfcListener.processWebhookData(req.body);
  
  // Répondre avec succès
  res.status(200).json({ success: true });
}));

// Récupérer la liste des lecteurs NFC
router.get('/nfc/readers', asyncHandler(async (req, res) => {
  const readers = await nfcListener.getReaders();
  res.json(readers);
}));

// Récupérer la dernière carte détectée
router.get('/nfc/last-card', asyncHandler(async (req, res) => {
  const card = await nfcListener.getLastCard();
  res.json(card);
}));

// Écrire des données sur une carte
router.post('/nfc/write', asyncHandler(async (req, res) => {
  const { readerName, data, blockNumber, customKey } = req.body;
  
  if (!readerName || !data) {
    return res.status(400).json({ error: 'Le nom du lecteur et les données sont requis' });
  }
  
  const result = await nfcListener.writeCardData(readerName, data, blockNumber, customKey);
  res.json(result);
}));

// Écrire des données sur plusieurs blocs
router.post('/nfc/write-multi', asyncHandler(async (req, res) => {
  const { readerName, data, startBlock, customKey } = req.body;
  
  if (!readerName || !data) {
    return res.status(400).json({ error: 'Le nom du lecteur et les données sont requis' });
  }
  
  const result = await nfcListener.writeMultiBlockData(readerName, data, startBlock, customKey);
  res.json(result);
}));

// Lire des données sur plusieurs blocs
router.get('/nfc/read-multi', asyncHandler(async (req, res) => {
  const { readerName, startBlock, numBlocks, customKey } = req.query;
  
  if (!readerName) {
    return res.status(400).json({ error: 'Le nom du lecteur est requis' });
  }
  
  const result = await nfcListener.readMultiBlockData(
    readerName, 
    parseInt(startBlock) || 4, 
    parseInt(numBlocks) || 10, 
    customKey
  );
  res.json(result);
}));

module.exports = router;