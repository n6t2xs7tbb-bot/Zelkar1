const { logVoice } = require('../utils/logger');
const { load, save } = require('../data/db');

module.exports = {
  name: 'voiceStateUpdate',
  async execute(oldState, newState) {
    const guild  = newState.guild || oldState.guild;
    const member = newState.member || oldState.member;
    if (!guild || !member) return;

    const gid = guild.id;
    const uid = member.id;

    // Track VC time
    const stats = load('vcstats');
    if (!stats[gid]) stats[gid] = {};
    if (!stats[gid][uid]) stats[gid][uid] = { totalMs: 0, joinTs: null, sessions: 0 };

    // Join
    if (!oldState.channel && newState.channel) {
      stats[gid][uid].joinTs = Date.now();
      stats[gid][uid].sessions++;
      save('vcstats', stats);
      return logVoice(guild, 'join', { member, channel: newState.channel.name });
    }
    // Leave
    if (oldState.channel && !newState.channel) {
      if (stats[gid][uid].joinTs) {
        stats[gid][uid].totalMs += Date.now() - stats[gid][uid].joinTs;
        stats[gid][uid].joinTs = null;
        save('vcstats', stats);
      }
      return logVoice(guild, 'leave', { member, channel: oldState.channel.name });
    }
    // Move
    if (oldState.channel && newState.channel && oldState.channelId !== newState.channelId) {
      return logVoice(guild, 'move', { member, oldChannel: oldState.channel.name, newChannel: newState.channel.name });
    }
    // Mute/Unmute
    if (!oldState.selfMute && newState.selfMute) return logVoice(guild, 'mute',   { member, channel: newState.channel?.name });
    if (oldState.selfMute  && !newState.selfMute) return logVoice(guild, 'unmute', { member, channel: newState.channel?.name });
    // Deafen
    if (!oldState.selfDeaf && newState.selfDeaf) return logVoice(guild, 'deafen', { member, channel: newState.channel?.name });
  }
};
