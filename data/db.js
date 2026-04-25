const fs   = require('fs');
const path = require('path');

const FILES = {
  admins:     path.join(__dirname, 'admins.json'),
  mods:       path.join(__dirname, 'mods.json'),
  whitelist:  path.join(__dirname, 'whitelist.json'),
  blacklist:  path.join(__dirname, 'blacklist.json'),
  giveaways:  path.join(__dirname, 'giveaways.json'),
  tickets:    path.join(__dirname, 'tickets.json'),
  warns:      path.join(__dirname, 'warns.json'),
  notes:      path.join(__dirname, 'notes.json'),
  vcstats:    path.join(__dirname, 'vcstats.json'),
  chatstats:  path.join(__dirname, 'chatstats.json'),
  logs:       path.join(__dirname, 'logs.json'),
  mutes:      path.join(__dirname, 'mutes.json'),
  slowmode:   path.join(__dirname, 'slowmode.json'),
  ticketconf: path.join(__dirname, 'ticketconf.json'),
  gspanel:    path.join(__dirname, 'gspanel.json'),
};

function load(key) {
  try {
    if (!fs.existsSync(FILES[key])) return {};
    return JSON.parse(fs.readFileSync(FILES[key], 'utf8'));
  } catch { return {}; }
}

function save(key, data) {
  fs.writeFileSync(FILES[key], JSON.stringify(data, null, 2));
}

function loadArr(key) {
  try {
    if (!fs.existsSync(FILES[key])) return [];
    return JSON.parse(fs.readFileSync(FILES[key], 'utf8'));
  } catch { return []; }
}

function saveArr(key, data) {
  fs.writeFileSync(FILES[key], JSON.stringify(data, null, 2));
}

module.exports = { load, save, loadArr, saveArr, FILES };
