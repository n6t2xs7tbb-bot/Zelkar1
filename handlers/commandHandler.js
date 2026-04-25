const fs   = require('fs');
const path = require('path');

function loadCommands(client) {
  client.commands = new Map();
  const cmdDir = path.join(__dirname, '../commands');
  const folders = fs.readdirSync(cmdDir);
  let count = 0;
  for (const folder of folders) {
    const folderPath = path.join(cmdDir, folder);
    if (!fs.statSync(folderPath).isDirectory()) continue;
    const files = fs.readdirSync(folderPath).filter(f => f.endsWith('.js'));
    for (const file of files) {
      try {
        const cmd = require(path.join(folderPath, file));
        if (cmd.name) {
          client.commands.set(cmd.name, cmd);
          if (cmd.aliases) cmd.aliases.forEach(a => client.commands.set(a, cmd));
          count++;
        }
      } catch (e) {
        console.error(`Erreur chargement commande ${file}:`, e.message);
      }
    }
  }
  console.log(`✅ ${count} commandes chargées`);
}

module.exports = { loadCommands };
