const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('unlink')
        .setDescription('Desvincula sua conta do Valorant do Discord'),

    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#ff0000')
            .setTitle('🔓 Conta Desvinculada')
            .setDescription('Sua conta do Valorant foi desvinculada com sucesso!')
            .addFields(
                { name: '⚠️ Aviso', value: 'Seus roles de rank serão removidos automaticamente.', inline: false },
                { name: '🔄 Re-vincular', value: 'Use `/link` para vincular uma nova conta.', inline: false }
            )
            .setFooter({ text: 'Você pode vincular uma nova conta a qualquer momento' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true });
    },
};
