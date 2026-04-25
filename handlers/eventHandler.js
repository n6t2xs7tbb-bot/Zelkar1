const fs   = require('fs');
const path = require('path');

function loadEvents(client) {
  const eventsDir = path.join(__dirname, '../events');
  if (!fs.existsSync(eventsDir)) return;
  const files = fs.readdirSync(eventsDir).filter(f => f.endsWith('.js'));
  for (const file of files) {
    try {
      const event = require(path.join(eventsDir, file));
      if (event.once) {
        client.once(event.name, (...args) => event.execute(...args, client));
      } else {
        client.on(event.name, (...args) => event.execute(...args, client));
      }
    } catch (e) {
      console.error(`Erreur event ${file}:`, e.message);
    }
  }
}

module.exports = { loadEvents };
