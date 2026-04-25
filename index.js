require('dotenv').config();

const { Client, GatewayIntentBits, Partials } = require('discord.js');
const { loadCommands } = require('./handlers/commandHandler');
const BOT_TOKEN = process.env.BOT_TOKEN;
const fs               = require('fs');
const path             = require('path');

// ── Client ──────────────────────────────────────────────────────────────────
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildPresences,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.GuildInvites,
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.DirectMessages,
  ],
  partials: [
    Partials.Message,
    Partials.Channel,
    Partials.Reaction,
    Partials.GuildMember,
    Partials.User,
  ],
});

// ── Chargement des commandes ─────────────────────────────────────────────────
loadCommands(client);

// ── Chargement automatique des events ───────────────────────────────────────
const eventsDir = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsDir).filter(f => f.endsWith('.js'));

for (const file of eventFiles) {
  try {
    const event = require(path.join(eventsDir, file));
    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args, client));
    } else {
      client.on(event.name, (...args) => event.execute(...args, client));
    }
    console.log(`📡 Event chargé : ${event.name}`);
  } catch (e) {
    console.error(`❌ Erreur event ${file} :`, e.message);
  }
}

// ── Gestion des erreurs globales ─────────────────────────────────────────────
client.on('error',   e => console.error('❌ Client error:', e));
client.on('warn',    w => console.warn('⚠️  Warn:', w));

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection:', reason);
});
process.on('uncaughtException', err => {
  console.error('❌ Uncaught Exception:', err);
});

// ── Connexion ────────────────────────────────────────────────────────────────
client.login(BOT_TOKEN).catch(err => {
  console.error('❌ Impossible de se connecter. Vérifie ton token dans config.js :', err.message);
  process.exit(1);
});
