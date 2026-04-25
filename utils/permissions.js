const { load } = require('../data/db');
const { CREATOR_ID } = require('../config');

function isCreator(userId) {
  return userId === CREATOR_ID;
}

function isAdmin(member) {
  if (isCreator(member.id)) return true;
  if (member.permissions.has('Administrator')) return true;
  const admins = load('admins');
  const guildAdmins = admins[member.guild.id] || [];
  return guildAdmins.includes(member.id) ||
    member.roles.cache.some(r => guildAdmins.includes(r.id));
}

function isMod(member) {
  if (isAdmin(member)) return true;
  const mods = load('mods');
  const guildMods = mods[member.guild.id] || [];
  return guildMods.includes(member.id) ||
    member.roles.cache.some(r => guildMods.includes(r.id));
}

function isGS(member) {
  if (isAdmin(member)) return true;
  const gs = load('gspanel');
  const guildGS = gs[member.guild.id]?.roles || [];
  return guildGS.includes(member.id) ||
    member.roles.cache.some(r => guildGS.includes(r.id));
}

module.exports = { isCreator, isAdmin, isMod, isGS };
