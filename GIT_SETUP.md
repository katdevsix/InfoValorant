# 🚀 Setup do Repositório GitHub

## 📋 Quando o Git estiver instalado, execute:

### 1. **Configurar Git (primeira vez)**
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
```

### 2. **Inicializar Repositório**
```bash
git init
git add .
git commit -m "🎮 Bot Valorant completo - inspirado no ValoTracker"
```

### 3. **Conectar com GitHub**
```bash
git remote add origin https://github.com/katdevsix/InfoValorant.git
git branch -M main
git push -u origin main
```

### 4. **Comandos Úteis**
```bash
# Ver status
git status

# Adicionar mudanças
git add .
git commit -m "Descrição da mudança"

# Enviar para GitHub
git push

# Baixar do GitHub
git pull
```

## 📁 **Estrutura do Projeto:**
```
valorantbot/
├── commands/           # 15 comandos completos
│   ├── stats.js       # Estatísticas
│   ├── match.js       # Partidas
│   ├── roles.js       # Roles automáticos
│   ├── settings.js    # Configurações
│   ├── link.js        # Vincular conta
│   ├── unlink.js      # Desvincular conta
│   ├── verify.js      # Verificar conta
│   ├── live_matches.js # Partidas ao vivo
│   ├── tournament.js   # Torneios
│   ├── lft.js         # Looking for team
│   ├── credits.js     # Créditos
│   ├── help.js        # Ajuda
│   ├── rank.js        # Ranks
│   ├── maps.js        # Mapas
│   └── agents.js      # Agentes
├── index.js           # Bot principal
├── deploy-commands.js # Registro de comandos
├── package.json       # Dependências
├── env.example        # Configuração
├── .gitignore         # Arquivos ignorados
└── README.md          # Documentação
```

## 🎯 **Pronto para usar!**

O bot está completo com todos os comandos do ValoTracker! 🚀
