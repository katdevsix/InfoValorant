const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('lft')
        .setDescription('Looking for team - Encontre outros jogadores')
        .addStringOption(option =>
            option.setName('role')
                .setDescription('Função que você joga')
                .setRequired(true)
                .addChoices(
                    { name: 'Duelista', value: 'duelist' },
                    { name: 'Controlador', value: 'controller' },
                    { name: 'Iniciador', value: 'initiator' },
                    { name: 'Sentinela', value: 'sentinel' },
                    { name: 'Flexível', value: 'flex' }
                )
        )
        .addStringOption(option =>
            option.setName('rank')
                .setDescription('Seu rank atual')
                .setRequired(true)
                .addChoices(
                    { name: 'Iron', value: 'iron' },
                    { name: 'Bronze', value: 'bronze' },
                    { name: 'Silver', value: 'silver' },
                    { name: 'Gold', value: 'gold' },
                    { name: 'Platinum', value: 'platinum' },
                    { name: 'Diamond', value: 'diamond' },
                    { name: 'Ascendant', value: 'ascendant' },
                    { name: 'Immortal', value: 'immortal' },
                    { name: 'Radiant', value: 'radiant' }
                )
        )
        .addStringOption(option =>
            option.setName('region')
                .setDescription('Sua região')
                .setRequired(true)
                .addChoices(
                    { name: 'Brasil', value: 'br' },
                    { name: 'América do Norte', value: 'na' },
                    { name: 'Europa', value: 'eu' },
                    { name: 'Ásia-Pacífico', value: 'ap' },
                    { name: 'Coreia', value: 'kr' }
                )
        )
        .addStringOption(option =>
            option.setName('description')
                .setDescription('Descrição do que você está procurando')
                .setRequired(false)
        ),

    async execute(interaction) {
        const role = interaction.options.getString('role');
        const rank = interaction.options.getString('rank');
        const region = interaction.options.getString('region');
        const description = interaction.options.getString('description') || 'Procurando time para jogar!';

        const roleEmojis = {
            'duelist': '⚔️',
            'controller': '🛡️',
            'initiator': '🔍',
            'sentinel': '🛠️',
            'flex': '🔄'
        };

        const embed = new EmbedBuilder()
            .setColor('#00ff00')
            .setTitle('👥 Looking for Team')
            .setDescription(`**${interaction.user.username}** está procurando um time!`)
            .addFields(
                { name: '🎭 Função', value: `${roleEmojis[role]} ${role.charAt(0).toUpperCase() + role.slice(1)}`, inline: true },
                { name: '🏆 Rank', value: rank.charAt(0).toUpperCase() + rank.slice(1), inline: true },
                { name: '🌍 Região', value: region.toUpperCase(), inline: true },
                { name: '📝 Descrição', value: description, inline: false }
            )
            .addFields(
                { name: '💬 Como Responder', value: 'Reaja com 👍 se estiver interessado em jogar junto!', inline: false }
            )
            .setFooter({ text: 'Use /lft para procurar outros jogadores' })
            .setTimestamp();

        const message = await interaction.reply({ embeds: [embed], fetchReply: true });
        await message.react('👍');
    },
};
