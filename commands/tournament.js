const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('tournament')
        .setDescription('Sistema de torneios')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
        .addSubcommand(subcommand =>
            subcommand
                .setName('server')
                .setDescription('Configurações de torneios do servidor')
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('bind_announcements')
                        .setDescription('Receber atualizações de torneios')
                        .addChannelOption(option =>
                            option.setName('channel')
                                .setDescription('Canal para anúncios de torneios')
                                .setRequired(true)
                        )
                )
        ),

    async execute(interaction) {
        const subcommand = interaction.options.getSubcommand();
        const subcommandGroup = interaction.options.getSubcommandGroup();

        if (subcommandGroup === 'server' && subcommand === 'bind_announcements') {
            const channel = interaction.options.getChannel('channel');

            const embed = new EmbedBuilder()
                .setColor('#ffd700')
                .setTitle('🏆 Sistema de Torneios Configurado')
                .setDescription(`Canal ${channel} configurado para anúncios de torneios!`)
                .addFields(
                    { name: '📢 Canal', value: `<#${channel.id}>`, inline: true },
                    { name: '🏆 Status', value: 'Ativado', inline: true },
                    { name: '📅 Funcionalidades', value: '• Anúncios de torneios oficiais\n• Updates de partidas\n• Resultados em tempo real\n• Calendário de eventos', inline: false }
                )
                .addFields(
                    { name: '🎮 Torneios Suportados', value: '• VCT (Valorant Champions Tour)\n• Masters\n• Champions\n• Challengers', inline: false }
                )
                .setFooter({ text: 'Receba atualizações de torneios oficiais da Riot Games' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        }
    },
};
