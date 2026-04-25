const { logLeave } = require('../utils/logger');

module.exports = {
  name: 'guildMemberRemove',
  async execute(member) {
    logLeave(member.guild, member);
  }
};
