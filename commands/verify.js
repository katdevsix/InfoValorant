const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('verify')
        .setDescription('Verifica a propriedade da sua conta Riot Games')
        .addSubcommand(subcommand =>
            subcommand
                .setName('begin')
                .setDescription('Inicia o processo de verificação')
        ),

    async execute(interaction) {
        const subcommand = interaction.options.getSubcommand();

        if (subcommand === 'begin') {
            const embed = new EmbedBuilder()
                .setColor('#ffd700')
                .setTitle('🔐 Verificação de Conta')
                .setDescription('Para verificar sua conta Riot Games, siga estes passos:')
                .addFields(
                    { name: '1️⃣ Método 1 - RSO', value: '• Acesse [Riot Games](https://riot.com/3v3n6qL)\n• Faça login com sua conta\n• Autorize o bot\n• Volte ao Discord', inline: false },
                    { name: '2️⃣ Método 2 - Chat do Jogo', value: '• Abra o Valorant\n• Vá para Configurações > Geral\n• Digite `/verify` no chat\n• Siga as instruções', inline: false },
                    { name: '⏱️ Tempo', value: 'A verificação pode levar alguns minutos para ser processada.', inline: false }
                )
                .setFooter({ text: 'Use /link para vincular sua conta primeiro' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    },
};
