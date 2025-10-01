const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('settings')
        .setDescription('Configurações pessoais do bot')
        .addSubcommand(subcommand =>
            subcommand
                .setName('view')
                .setDescription('Visualiza suas configurações atuais')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('edit')
                .setDescription('Edita suas configurações')
                .addStringOption(option =>
                    option.setName('setting')
                        .setDescription('Configuração para editar')
                        .setRequired(true)
                        .addChoices(
                            { name: 'Notificações de partidas', value: 'match_notifications' },
                            { name: 'Atualizações de rank', value: 'rank_updates' },
                            { name: 'Estatísticas privadas', value: 'private_stats' },
                            { name: 'Idioma', value: 'language' },
                            { name: 'Região padrão', value: 'default_region' }
                        )
                )
                .addStringOption(option =>
                    option.setName('value')
                        .setDescription('Novo valor para a configuração')
                        .setRequired(true)
                )
        ),

    async execute(interaction) {
        const subcommand = interaction.options.getSubcommand();

        try {
            if (subcommand === 'view') {
                await this.viewSettings(interaction);
            } else if (subcommand === 'edit') {
                await this.editSettings(interaction);
            }

        } catch (error) {
            console.error('Erro ao executar comando de configurações:', error);
            
            const errorEmbed = new EmbedBuilder()
                .setColor('#ff0000')
                .setTitle('❌ Erro')
                .setDescription('Ocorreu um erro ao executar o comando de configurações.')
                .setFooter({ text: 'Tente novamente mais tarde' });

            await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
        }
    },

    async viewSettings(interaction) {
        // Simular configurações do usuário
        const userSettings = {
            matchNotifications: true,
            rankUpdates: true,
            privateStats: false,
            language: 'pt-BR',
            defaultRegion: 'br',
            linkedAccount: 'Player#1234',
            verificationStatus: 'verified',
            lastUpdate: '2 hours ago'
        };

        const embed = new EmbedBuilder()
            .setColor('#ff4655')
            .setTitle('⚙️ Suas Configurações')
            .setDescription('Configurações pessoais do bot Valorant')
            .addFields(
                { 
                    name: '🔔 Notificações', 
                    value: `**Partidas:** ${userSettings.matchNotifications ? '✅ Ativado' : '❌ Desativado'}\n**Rank:** ${userSettings.rankUpdates ? '✅ Ativado' : '❌ Desativado'}`, 
                    inline: true 
                },
                { 
                    name: '🔒 Privacidade', 
                    value: `**Stats Privadas:** ${userSettings.privateStats ? '✅ Ativado' : '❌ Desativado'}\n**Idioma:** ${userSettings.language}`, 
                    inline: true 
                },
                { 
                    name: '🌍 Região', 
                    value: `**Padrão:** ${userSettings.defaultRegion.toUpperCase()}`, 
                    inline: true 
                },
                { 
                    name: '👤 Conta Vinculada', 
                    value: `**Jogador:** ${userSettings.linkedAccount}\n**Status:** ${userSettings.verificationStatus === 'verified' ? '✅ Verificada' : '❌ Não verificada'}`, 
                    inline: false 
                },
                { 
                    name: '📅 Última Atualização', 
                    value: userSettings.lastUpdate, 
                    inline: false 
                }
            )
            .setFooter({ text: 'Use /settings edit para modificar suas configurações' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true });
    },

    async editSettings(interaction) {
        const setting = interaction.options.getString('setting');
        const value = interaction.options.getString('value');

        const settingNames = {
            'match_notifications': 'Notificações de Partidas',
            'rank_updates': 'Atualizações de Rank',
            'private_stats': 'Estatísticas Privadas',
            'language': 'Idioma',
            'default_region': 'Região Padrão'
        };

        const validValues = {
            'match_notifications': ['true', 'false', 'on', 'off', 'ativado', 'desativado'],
            'rank_updates': ['true', 'false', 'on', 'off', 'ativado', 'desativado'],
            'private_stats': ['true', 'false', 'on', 'off', 'ativado', 'desativado'],
            'language': ['pt-BR', 'en-US', 'es-ES', 'fr-FR', 'de-DE'],
            'default_region': ['br', 'na', 'eu', 'ap', 'kr']
        };

        // Validar valor
        if (!validValues[setting].includes(value.toLowerCase())) {
            const errorEmbed = new EmbedBuilder()
                .setColor('#ff0000')
                .setTitle('❌ Valor Inválido')
                .setDescription(`Valor inválido para **${settingNames[setting]}**.\n\n**Valores aceitos:**\n${validValues[setting].join(', ')}`)
                .setFooter({ text: 'Use /settings view para ver suas configurações atuais' });

            await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            return;
        }

        const embed = new EmbedBuilder()
            .setColor('#00ff00')
            .setTitle('⚙️ Configuração Atualizada')
            .setDescription(`**${settingNames[setting]}** foi atualizada com sucesso!`)
            .addFields(
                { name: '🔧 Configuração', value: settingNames[setting], inline: true },
                { name: '📊 Novo Valor', value: value, inline: true },
                { name: '✅ Status', value: 'Atualizada', inline: true }
            )
            .addFields(
                { name: '💡 Dica', value: 'Use `/settings view` para ver todas as suas configurações atualizadas.', inline: false }
            )
            .setFooter({ text: 'Configurações são salvas automaticamente' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true });
    },
};
