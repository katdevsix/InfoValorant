const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Lista todos os comandos disponíveis do bot')
        .addStringOption(option =>
            option.setName('category')
                .setDescription('Categoria de comandos para ver')
                .setRequired(false)
                .addChoices(
                    { name: 'Estatísticas', value: 'stats' },
                    { name: 'Partidas', value: 'matches' },
                    { name: 'Roles', value: 'roles' },
                    { name: 'Configurações', value: 'settings' },
                    { name: 'Informações', value: 'info' }
                )
        ),

    async execute(interaction) {
        const category = interaction.options.getString('category');

        if (category) {
            await this.showCategoryHelp(interaction, category);
        } else {
            await this.showGeneralHelp(interaction);
        }
    },

    async showGeneralHelp(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#ff4655')
            .setTitle('🎮 Valorant Bot - Comandos Disponíveis')
            .setDescription('Bot para estatísticas e informações do Valorant no Discord!')
            .addFields(
                { 
                    name: '📊 Estatísticas', 
                    value: '`/stats general` - Estatísticas gerais\n`/stats agents` - Stats de agentes\n`/stats weapons` - Stats de armas\n`/stats maps` - Stats de mapas', 
                    inline: true 
                },
                { 
                    name: '🎮 Partidas', 
                    value: '`/match view` - Ver partida específica\n`/match latest` - Última partida\n`/rank` - Informações de ranks\n`/maps` - Informações de mapas', 
                    inline: true 
                },
                { 
                    name: '🎭 Agentes', 
                    value: '`/agents` - Lista de agentes\n`/agents [nome]` - Info específica\n`/maps [nome]` - Info de mapas', 
                    inline: true 
                },
                { 
                    name: '⚙️ Roles & Config', 
                    value: '`/roles server` - Configurar roles\n`/roles user` - Vincular conta\n`/settings` - Suas configurações', 
                    inline: true 
                },
                { 
                    name: '🔗 Links Úteis', 
                    value: '[Valorant Tracker](https://tracker.gg/valorant)\n[Valorant API](https://valorant-api.com)\n[Discord Support](https://discord.gg/valorant)', 
                    inline: true 
                },
                { 
                    name: '💡 Dicas', 
                    value: '• Use `/help [categoria]` para ver comandos específicos\n• Todos os comandos suportam autocomplete\n• Use `/settings` para personalizar o bot', 
                    inline: false 
                }
            )
            .setFooter({ text: 'Bot desenvolvido para a comunidade Valorant • Use /help [categoria] para mais detalhes' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },

    async showCategoryHelp(interaction, category) {
        let embed;

        switch (category) {
            case 'stats':
                embed = new EmbedBuilder()
                    .setColor('#ff4655')
                    .setTitle('📊 Comandos de Estatísticas')
                    .setDescription('Comandos para visualizar estatísticas de jogadores')
                    .addFields(
                        { 
                            name: '📈 `/stats general [player] [region]`', 
                            value: 'Mostra estatísticas gerais do jogador\n**Exemplo:** `/stats general player:TenZ#SEN region:na`', 
                            inline: false 
                        },
                        { 
                            name: '🎭 `/stats agents [player] [region]`', 
                            value: 'Mostra estatísticas de agentes\n**Exemplo:** `/stats agents player:aspas#LOUD region:br`', 
                            inline: false 
                        },
                        { 
                            name: '🔫 `/stats weapons [player] [region]`', 
                            value: 'Mostra estatísticas de armas\n**Exemplo:** `/stats weapons player:Player#1234 region:eu`', 
                            inline: false 
                        },
                        { 
                            name: '🗺️ `/stats maps [player] [region]`', 
                            value: 'Mostra estatísticas de mapas\n**Exemplo:** `/stats maps player:Player#5678 region:ap`', 
                            inline: false 
                        }
                    )
                    .setFooter({ text: 'Regiões: br, na, eu, ap, kr' });
                break;

            case 'matches':
                embed = new EmbedBuilder()
                    .setColor('#32CD32')
                    .setTitle('🎮 Comandos de Partidas')
                    .setDescription('Comandos para visualizar informações de partidas')
                    .addFields(
                        { 
                            name: '🔍 `/match view [match_id]`', 
                            value: 'Visualiza detalhes de uma partida específica\n**Exemplo:** `/match view match_id:abc123def456`', 
                            inline: false 
                        },
                        { 
                            name: '⏰ `/match latest [player] [region]`', 
                            value: 'Visualiza a última partida de um jogador\n**Exemplo:** `/match latest player:TenZ#SEN region:na`', 
                            inline: false 
                        },
                        { 
                            name: '🏆 `/rank [rank_name]`', 
                            value: 'Informações sobre ranks do Valorant\n**Exemplo:** `/rank rank_name:diamond`', 
                            inline: false 
                        },
                        { 
                            name: '🗺️ `/maps [map_name]`', 
                            value: 'Informações sobre mapas do Valorant\n**Exemplo:** `/maps map_name:bind`', 
                            inline: false 
                        }
                    )
                    .setFooter({ text: 'Use /help info para comandos de informação' });
                break;

            case 'roles':
                embed = new EmbedBuilder()
                    .setColor('#FFD700')
                    .setTitle('⚙️ Comandos de Roles')
                    .setDescription('Sistema de roles automáticos baseado no rank')
                    .addFields(
                        { 
                            name: '🖥️ Comandos de Servidor', 
                            value: '`/roles server setup` - Configurar sistema\n`/roles server view` - Ver configurações\n`/roles server edit` - Editar configurações', 
                            inline: false 
                        },
                        { 
                            name: '👤 Comandos de Usuário', 
                            value: '`/roles user link` - Vincular conta\n`/roles user unlink` - Desvincular conta\n`/roles user verify` - Verificar conta', 
                            inline: false 
                        },
                        { 
                            name: '🔐 Verificação', 
                            value: '• RSO (Riot Sign-On)\n• Chat do jogo\n• Atualização automática de roles', 
                            inline: false 
                        },
                        { 
                            name: '📋 Permissões Necessárias', 
                            value: '• Gerenciar Roles\n• Enviar Mensagens\n• Usar Comandos Slash', 
                            inline: false 
                        }
                    )
                    .setFooter({ text: 'Apenas administradores podem configurar o sistema de roles' });
                break;

            case 'settings':
                embed = new EmbedBuilder()
                    .setColor('#8B4513')
                    .setTitle('⚙️ Comandos de Configurações')
                    .setDescription('Configurações pessoais do bot')
                    .addFields(
                        { 
                            name: '👁️ `/settings view`', 
                            value: 'Visualiza suas configurações atuais\nMostra todas as configurações salvas', 
                            inline: false 
                        },
                        { 
                            name: '✏️ `/settings edit [setting] [value]`', 
                            value: 'Edita uma configuração específica\n**Configurações disponíveis:**', 
                            inline: false 
                        },
                        { 
                            name: '🔧 Configurações', 
                            value: '• `match_notifications` - Notificações de partidas\n• `rank_updates` - Atualizações de rank\n• `private_stats` - Estatísticas privadas\n• `language` - Idioma do bot\n• `default_region` - Região padrão', 
                            inline: false 
                        },
                        { 
                            name: '💡 Exemplos', 
                            value: '`/settings edit match_notifications true`\n`/settings edit language pt-BR`\n`/settings edit default_region br`', 
                            inline: false 
                        }
                    )
                    .setFooter({ text: 'Configurações são salvas automaticamente' });
                break;

            case 'info':
                embed = new EmbedBuilder()
                    .setColor('#87CEEB')
                    .setTitle('ℹ️ Comandos de Informação')
                    .setDescription('Comandos para obter informações sobre o jogo')
                    .addFields(
                        { 
                            name: '🎭 `/agents [agent_name]`', 
                            value: 'Informações sobre agentes do Valorant\n**Exemplo:** `/agents agent_name:jett`', 
                            inline: false 
                        },
                        { 
                            name: '🗺️ `/maps [map_name]`', 
                            value: 'Informações sobre mapas do Valorant\n**Exemplo:** `/maps map_name:bind`', 
                            inline: false 
                        },
                        { 
                            name: '🏆 `/rank [rank_name]`', 
                            value: 'Informações sobre ranks do Valorant\n**Exemplo:** `/rank rank_name:diamond`', 
                            inline: false 
                        },
                        { 
                            name: '📊 Funcionalidades', 
                            value: '• Habilidades de agentes\n• Callouts de mapas\n• Sistema de ranks\n• Dicas estratégicas', 
                            inline: false 
                        }
                    )
                    .setFooter({ text: 'Use /help [categoria] para ver mais comandos' });
                break;

            default:
                embed = new EmbedBuilder()
                    .setColor('#ff0000')
                    .setTitle('❌ Categoria Inválida')
                    .setDescription('Categoria não encontrada. Use `/help` para ver todas as categorias disponíveis.');
        }

        embed.setTimestamp();
        await interaction.reply({ embeds: [embed] });
    },
};
