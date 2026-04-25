const { EmbedBuilder } = require('discord.js');
const { COLOR }        = require('../config');

function success(title, desc) {
  return new EmbedBuilder().setColor(COLOR.SUCCESS).setTitle(`✅ ${title}`).setDescription(desc).setTimestamp();
}
function error(title, desc) {
  return new EmbedBuilder().setColor(COLOR.ERROR).setTitle(`❌ ${title}`).setDescription(desc).setTimestamp();
}
function info(title, desc) {
  return new EmbedBuilder().setColor(COLOR.INFO).setTitle(`ℹ️ ${title}`).setDescription(desc).setTimestamp();
}
function warn(title, desc) {
  return new EmbedBuilder().setColor(COLOR.WARNING).setTitle(`⚠️ ${title}`).setDescription(desc).setTimestamp();
}
function noPerm() {
  return error('Permission refusée', 'Vous ne possédez pas le rôle requis pour utiliser cette commande.');
}

module.exports = { success, error, info, warn, noPerm };
