const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('link')
        .setDescription('Vincula sua conta do Valorant ao Discord')
        .addStringOption(option =>
            option.setName('player')
                .setDescription('Seu nome no Valorant (formato: Nome#Tag)')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('region')
                .setDescription('Sua região no Valorant')
                .setRequired(true)
                .addChoices(
                    { name: 'Brasil', value: 'br' },
                    { name: 'América do Norte', value: 'na' },
                    { name: 'Europa', value: 'eu' },
                    { name: 'Ásia-Pacífico', value: 'ap' },
                    { name: 'Coreia', value: 'kr' }
                )
        ),

    async execute(interaction) {
        const player = interaction.options.getString('player');
        const region = interaction.options.getString('region');

        const embed = new EmbedBuilder()
            .setColor('#00ff00')
            .setTitle('🔗 Conta Vinculada')
            .setDescription(`Sua conta **${player}** foi vinculada com sucesso!`)
            .addFields(
                { name: '👤 Jogador', value: player, inline: true },
                { name: '🌍 Região', value: region.toUpperCase(), inline: true },
                { name: '✅ Status', value: 'Vinculada', inline: true }
            )
            .addFields(
                { name: '📋 Próximos Passos', value: '1. Use `/verify begin` para verificar sua conta\n2. Seus roles serão atribuídos automaticamente\n3. Roles serão atualizados quando seu rank mudar', inline: false }
            )
            .setFooter({ text: 'Use /unlink para desvincular sua conta' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true });
    },
};
