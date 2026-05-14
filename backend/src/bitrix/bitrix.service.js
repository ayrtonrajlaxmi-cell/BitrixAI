const axios = require("axios");

const bitrixClient = axios.create({
  baseURL: process.env.BITRIX_WEBHOOK,
  timeout: 30000,
});

module.exports = bitrixClient;