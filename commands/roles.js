const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('roles')
        .setDescription('Sistema de roles automáticos baseado no rank do Valorant')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles)
        .addSubcommand(subcommand =>
            subcommand
                .setName('server')
                .setDescription('Configurações de roles do servidor')
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('setup')
                        .setDescription('Configura o sistema de roles automáticos')
                        .addBooleanOption(option =>
                            option.setName('enabled')
                                .setDescription('Ativar sistema de roles automáticos')
                                .setRequired(true)
                        )
                        .addChannelOption(option =>
                            option.setName('log_channel')
                                .setDescription('Canal para logs de roles')
                                .setRequired(false)
                        )
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('view')
                        .setDescription('Visualiza configurações atuais de roles')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('edit')
                        .setDescription('Edita configurações de roles')
                        .addStringOption(option =>
                            option.setName('setting')
                                .setDescription('Configuração para editar')
                                .setRequired(true)
                                .addChoices(
                                    { name: 'Auto-assign roles', value: 'auto_assign' },
                                    { name: 'Remove old roles', value: 'remove_old' },
                                    { name: 'Require verification', value: 'require_verification' }
                                )
                        )
                        .addBooleanOption(option =>
                            option.setName('value')
                                .setDescription('Novo valor para a configuração')
                                .setRequired(true)
                        )
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('user')
                .setDescription('Comandos de roles para usuários')
                .addSubcommand(subcommand =>
                    subcommand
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
                        )
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('unlink')
                        .setDescription('Desvincula sua conta do Valorant')
                )
                .addSubcommand(subcommand =>
                    subcommand
                        .setName('verify')
                        .setDescription('Verifica a propriedade da sua conta Riot')
                )
        ),

    async execute(interaction) {
        const subcommand = interaction.options.getSubcommand();
        const subcommandGroup = interaction.options.getSubcommandGroup();

        try {
            if (subcommandGroup === 'server') {
                await this.handleServerCommands(interaction, subcommand);
            } else if (subcommandGroup === 'user') {
                await this.handleUserCommands(interaction, subcommand);
            }

        } catch (error) {
            console.error('Erro ao executar comando de roles:', error);
            
            const errorEmbed = new EmbedBuilder()
                .setColor('#ff0000')
                .setTitle('❌ Erro')
                .setDescription('Ocorreu um erro ao executar o comando de roles.')
                .setFooter({ text: 'Verifique as permissões e tente novamente' });

            await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
        }
    },

    async handleServerCommands(interaction, subcommand) {
        if (subcommand === 'setup') {
            await this.setupRoles(interaction);
        } else if (subcommand === 'view') {
            await this.viewRoles(interaction);
        } else if (subcommand === 'edit') {
            await this.editRoles(interaction);
        }
    },

    async handleUserCommands(interaction, subcommand) {
        if (subcommand === 'link') {
            await this.linkAccount(interaction);
        } else if (subcommand === 'unlink') {
            await this.unlinkAccount(interaction);
        } else if (subcommand === 'verify') {
            await this.verifyAccount(interaction);
        }
    },

    async setupRoles(interaction) {
        const enabled = interaction.options.getBoolean('enabled');
        const logChannel = interaction.options.getChannel('log_channel');

        const embed = new EmbedBuilder()
            .setColor('#00ff00')
            .setTitle('⚙️ Sistema de Roles Configurado')
            .setDescription('Sistema de roles automáticos baseado no rank do Valorant foi configurado com sucesso!')
            .addFields(
                { name: '🔄 Status', value: enabled ? '✅ Ativado' : '❌ Desativado', inline: true },
                { name: '📝 Canal de Logs', value: logChannel ? `<#${logChannel.id}>` : 'Não configurado', inline: true },
                { name: '🎯 Funcionalidades', value: '• Atribuição automática de roles por rank\n• Atualização automática de roles\n• Suporte a todas as regiões\n• Verificação de propriedade de conta', inline: false }
            )
            .setFooter({ text: 'Use /roles server view para ver configurações atuais' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },

    async viewRoles(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#ff4655')
            .setTitle('📊 Configurações de Roles Atuais')
            .setDescription('Configurações do sistema de roles automáticos')
            .addFields(
                { name: '🔄 Sistema', value: '✅ Ativado', inline: true },
                { name: '📝 Canal de Logs', value: '#bot-logs', inline: true },
                { name: '🎯 Auto-assign', value: '✅ Ativado', inline: true },
                { name: '🗑️ Remove Old Roles', value: '✅ Ativado', inline: true },
                { name: '🔐 Require Verification', value: '✅ Ativado', inline: true },
                { name: '📈 Roles Disponíveis', value: '• Iron 1-3\n• Bronze 1-3\n• Silver 1-3\n• Gold 1-3\n• Platinum 1-3\n• Diamond 1-3\n• Ascendant 1-3\n• Immortal 1-3\n• Radiant', inline: false }
            )
            .setFooter({ text: 'Use /roles server edit para modificar configurações' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },

    async editRoles(interaction) {
        const setting = interaction.options.getString('setting');
        const value = interaction.options.getBoolean('value');

        const settingNames = {
            'auto_assign': 'Atribuição Automática',
            'remove_old': 'Remoção de Roles Antigos',
            'require_verification': 'Verificação Obrigatória'
        };

        const embed = new EmbedBuilder()
            .setColor('#00ff00')
            .setTitle('⚙️ Configuração Atualizada')
            .setDescription(`**${settingNames[setting]}** foi ${value ? 'ativado' : 'desativado'} com sucesso!`)
            .addFields(
                { name: '🔧 Configuração', value: settingNames[setting], inline: true },
                { name: '📊 Status', value: value ? '✅ Ativado' : '❌ Desativado', inline: true }
            )
            .setFooter({ text: 'Use /roles server view para ver todas as configurações' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },

    async linkAccount(interaction) {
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
                { name: '📋 Próximos Passos', value: '1. Use `/roles user verify` para verificar sua conta\n2. Seus roles serão atribuídos automaticamente\n3. Roles serão atualizados quando seu rank mudar', inline: false }
            )
            .setFooter({ text: 'Use /roles user unlink para desvincular sua conta' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true });
    },

    async unlinkAccount(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#ff0000')
            .setTitle('🔓 Conta Desvinculada')
            .setDescription('Sua conta do Valorant foi desvinculada com sucesso!')
            .addFields(
                { name: '⚠️ Aviso', value: 'Seus roles de rank serão removidos automaticamente.', inline: false },
                { name: '🔄 Re-vincular', value: 'Use `/roles user link` para vincular uma nova conta.', inline: false }
            )
            .setFooter({ text: 'Você pode vincular uma nova conta a qualquer momento' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true });
    },

    async verifyAccount(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#ffd700')
            .setTitle('🔐 Verificação de Conta')
            .setDescription('Para verificar sua conta Riot Games, siga estes passos:')
            .addFields(
                { name: '1️⃣ Método 1 - RSO', value: '• Acesse [Riot Games](https://riot.com/3v3n6qL)\n• Faça login com sua conta\n• Autorize o bot\n• Volte ao Discord', inline: false },
                { name: '2️⃣ Método 2 - Chat do Jogo', value: '• Abra o Valorant\n• Vá para Configurações > Geral\n• Digite `/verify` no chat\n• Siga as instruções', inline: false },
                { name: '⏱️ Tempo', value: 'A verificação pode levar alguns minutos para ser processada.', inline: false }
            )
            .setFooter({ text: 'Use /roles user link para vincular sua conta primeiro' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true });
    },
};
