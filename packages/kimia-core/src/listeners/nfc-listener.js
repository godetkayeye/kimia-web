/**
 * Listener pour les événements NFC
 * Ce module gère les webhooks provenant du serveur NFC
 */
const { EventEmitter } = require('events');
const axios = require('axios');
const config = require('../config');
const logger = require('../utils/logger');

class NFCListener extends EventEmitter {
  constructor() {
    super();
    this.nfcServerUrl = config.nfc?.serverUrl || 'http://localhost:3002';
    this.webhookUrl = config.nfc?.webhookUrl || `${config.server.baseUrl}/api/nfc-callback`;
    this.isRegistered = false;
    this.webhookId = null;
  }

  /**
   * Initialise le listener NFC
   */
  async init() {
    try {
      logger.info('🔄 Initialisation du listener NFC...');
      
      // Vérifier si le serveur NFC est accessible
      const healthCheck = await this.checkNFCServer();
      if (!healthCheck) {
        logger.warn('⚠️ Serveur NFC non accessible, le listener ne sera pas activé');
        return false;
      }
      
      // Enregistrer le webhook
      await this.registerWebhook();
      
      logger.info('✅ Listener NFC initialisé avec succès');
      return true;
    } catch (error) {
      logger.error(`❌ Erreur lors de l'initialisation du listener NFC: ${error.message}`);
      return false;
    }
  }

  /**
   * Vérifie si le serveur NFC est accessible
   */
  async checkNFCServer() {
    try {
      const response = await axios.get(`${this.nfcServerUrl}/api/health`, { timeout: 3000 });
      return response.status === 200;
    } catch (error) {
      logger.error(`❌ Serveur NFC non accessible: ${error.message}`);
      return false;
    }
  }

  /**
   * Enregistre le webhook auprès du serveur NFC
   */
  async registerWebhook() {
    try {
      if (this.isRegistered) {
        logger.info('ℹ️ Webhook NFC déjà enregistré');
        return;
      }
      
      const response = await axios.post(`${this.nfcServerUrl}/api/webhooks`, {
        url: this.webhookUrl,
        events: ['card.detected']
      });
      
      if (response.status === 201 && response.data) {
        this.webhookId = response.data.id;
        this.isRegistered = true;
        logger.info(`✅ Webhook NFC enregistré avec l'ID: ${this.webhookId}`);
      }
    } catch (error) {
      logger.error(`❌ Erreur lors de l'enregistrement du webhook NFC: ${error.message}`);
      throw error;
    }
  }

  /**
   * Désenregistre le webhook auprès du serveur NFC
   */
  async unregisterWebhook() {
    try {
      if (!this.isRegistered || !this.webhookId) {
        return;
      }
      
      await axios.delete(`${this.nfcServerUrl}/api/webhooks/${this.webhookId}`);
      this.isRegistered = false;
      this.webhookId = null;
      logger.info('✅ Webhook NFC désenregistré');
    } catch (error) {
      logger.error(`❌ Erreur lors du désenregistrement du webhook NFC: ${error.message}`);
    }
  }

  /**
   * Traite les données reçues du webhook
   * @param {Object} data - Données reçues du webhook
   */
  processWebhookData(data) {
    try {
      if (!data || !data.card) {
        logger.warn('⚠️ Données de webhook NFC invalides');
        return;
      }
      
      const { card, event, timestamp } = data;
      
      logger.info(`📡 Événement NFC reçu: ${event}`);
      logger.info(`🔖 Carte détectée: ${card.uid} (${card.type || 'type inconnu'})`);
      
      // Émettre l'événement pour les autres modules
      this.emit('cardDetected', {
        uid: card.uid,
        type: card.type,
        reader: card.reader,
        timestamp: timestamp || new Date().toISOString(),
        data: card.data || {}
      });
      
      // Si la carte contient des données, les traiter
      if (card.data) {
        this.processCardData(card);
      }
    } catch (error) {
      logger.error(`❌ Erreur lors du traitement des données du webhook NFC: ${error.message}`);
    }
  }

  /**
   * Traite les données de la carte
   * @param {Object} card - Données de la carte
   */
  processCardData(card) {
    try {
      // Récupérer le texte si disponible
      let cardText = '';
      
      if (card.data.text) {
        // Si le serveur a déjà reconstruit le texte
        cardText = card.data.text;
      } else if (card.data.blocks) {
        // Sinon, essayer de reconstruire à partir des blocs
        const blocks = Object.values(card.data.blocks);
        cardText = blocks
          .map(block => block.text || '')
          .join('')
          .trim();
      }
      
      if (cardText) {
        logger.info(`📝 Texte de la carte: ${cardText}`);
        this.emit('cardText', {
          uid: card.uid,
          text: cardText,
          timestamp: card.timestamp || new Date().toISOString()
        });
      }
    } catch (error) {
      logger.error(`❌ Erreur lors du traitement des données de la carte: ${error.message}`);
    }
  }

  /**
   * Écrit des données sur une carte
   * @param {string} readerName - Nom du lecteur
   * @param {string} data - Données à écrire
   * @param {number} blockNumber - Numéro du bloc (défaut: 4)
   * @param {string} customKey - Clé personnalisée (optionnel)
   * @returns {Promise<Object>} - Résultat de l'opération
   */
  async writeCardData(readerName, data, blockNumber = 4, customKey = null) {
    try {
      const response = await axios.post(`${this.nfcServerUrl}/api/card/write`, {
        readerName,
        blockNumber,
        data,
        customKey
      });
      
      return response.data;
    } catch (error) {
      logger.error(`❌ Erreur lors de l'écriture sur la carte: ${error.message}`);
      throw error;
    }
  }

  /**
   * Écrit des données sur plusieurs blocs
   * @param {string} readerName - Nom du lecteur
   * @param {string} data - Données à écrire
   * @param {number} startBlock - Bloc de départ (défaut: 4)
   * @param {string} customKey - Clé personnalisée (optionnel)
   * @returns {Promise<Object>} - Résultat de l'opération
   */
  async writeMultiBlockData(readerName, data, startBlock = 4, customKey = null) {
    try {
      const response = await axios.post(`${this.nfcServerUrl}/api/card/write-multi`, {
        readerName,
        startBlock,
        data,
        customKey
      });
      
      return response.data;
    } catch (error) {
      logger.error(`❌ Erreur lors de l'écriture multi-blocs sur la carte: ${error.message}`);
      throw error;
    }
  }

  /**
   * Lit des données sur plusieurs blocs
   * @param {string} readerName - Nom du lecteur
   * @param {number} startBlock - Bloc de départ (défaut: 4)
   * @param {number} numBlocks - Nombre de blocs à lire (défaut: 10)
   * @param {string} customKey - Clé personnalisée (optionnel)
   * @returns {Promise<Object>} - Données lues
   */
  async readMultiBlockData(readerName, startBlock = 4, numBlocks = 10, customKey = null) {
    try {
      const response = await axios.get(`${this.nfcServerUrl}/api/card/read-multi`, {
        params: {
          reader_name: readerName,
          start_block: startBlock,
          num_blocks: numBlocks,
          custom_key: customKey
        }
      });
      
      return response.data;
    } catch (error) {
      logger.error(`❌ Erreur lors de la lecture multi-blocs sur la carte: ${error.message}`);
      throw error;
    }
  }

  /**
   * Récupère la liste des lecteurs NFC
   * @returns {Promise<Array>} - Liste des lecteurs
   */
  async getReaders() {
    try {
      const response = await axios.get(`${this.nfcServerUrl}/api/readers`);
      return response.data;
    } catch (error) {
      logger.error(`❌ Erreur lors de la récupération des lecteurs NFC: ${error.message}`);
      return [];
    }
  }

  /**
   * Récupère la dernière carte détectée
   * @returns {Promise<Object>} - Dernière carte détectée
   */
  async getLastCard() {
    try {
      const response = await axios.get(`${this.nfcServerUrl}/api/card`);
      return response.data;
    } catch (error) {
      logger.error(`❌ Erreur lors de la récupération de la dernière carte: ${error.message}`);
      return null;
    }
  }
}

// Créer une instance singleton
const nfcListener = new NFCListener();

module.exports = nfcListener;