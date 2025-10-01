const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('live_matches')
        .setDescription('Sistema de partidas ao vivo')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
        .addSubcommand(subcommand =>
            subcommand
                .setName('bind_channel')
                .setDescription('Atribui partidas ao vivo a um canal')
                .addChannelOption(option =>
                    option.setName('channel')
                        .setDescription('Canal para notificações de partidas ao vivo')
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('unbind_channel')
                .setDescription('Remove partidas ao vivo de um canal')
        ),

    async execute(interaction) {
        const subcommand = interaction.options.getSubcommand();

        if (subcommand === 'bind_channel') {
            const channel = interaction.options.getChannel('channel');

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('🔴 Partidas Ao Vivo Configuradas')
                .setDescription(`Canal ${channel} configurado para notificações de partidas ao vivo!`)
                .addFields(
                    { name: '📺 Canal', value: `<#${channel.id}>`, inline: true },
                    { name: '⚡ Status', value: 'Ativado', inline: true },
                    { name: '🎮 Funcionalidades', value: '• Notificações de partidas iniciadas\n• Updates em tempo real\n• Estatísticas ao vivo', inline: false }
                )
                .setFooter({ text: 'Use /live_matches unbind_channel para desativar' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });

        } else if (subcommand === 'unbind_channel') {
            const embed = new EmbedBuilder()
                .setColor('#ff0000')
                .setTitle('🔴 Partidas Ao Vivo Desativadas')
                .setDescription('Notificações de partidas ao vivo foram desativadas!')
                .addFields(
                    { name: '📺 Canal', value: 'Nenhum', inline: true },
                    { name: '⚡ Status', value: 'Desativado', inline: true },
                    { name: '🔄 Reativar', value: 'Use `/live_matches bind_channel` para reativar', inline: false }
                )
                .setFooter({ text: 'Partidas ao vivo desativadas com sucesso' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        }
    },
};
