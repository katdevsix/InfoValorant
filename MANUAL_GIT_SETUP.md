# 🚀 Setup Manual do Git

## ⚠️ **Git não encontrado automaticamente**

### 🔧 **Soluções:**

#### **1. Reiniciar o Terminal**
- Feche o terminal atual
- Abra um novo terminal/PowerShell
- Tente novamente: `git --version`

#### **2. Verificar Instalação**
- Procure por "Git Bash" no menu iniciar
- Se encontrar, abra o Git Bash
- Execute: `git --version`

#### **3. Adicionar ao PATH (se necessário)**
- Abra "Variáveis de Ambiente" no Windows
- Adicione o caminho do Git ao PATH
- Exemplo: `C:\Program Files\Git\bin`

#### **4. Reinstalar Git**
- Baixe novamente: https://git-scm.com/download/win
- Durante a instalação, marque "Add Git to PATH"

## 📋 **Comandos para quando o Git funcionar:**

```bash
# 1. Configurar Git (primeira vez)
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"

# 2. Inicializar repositório
git init
git add .
git commit -m "🎮 Bot Valorant completo - inspirado no ValoTracker"

# 3. Conectar com GitHub
git remote add origin https://github.com/katdevsix/InfoValorant.git
git branch -M main
git push -u origin main
```

## 🎯 **Alternativa: Upload Manual**

Se o Git não funcionar, você pode:

1. **Zippar a pasta** `valorantbot`
2. **Fazer upload manual** no GitHub
3. **Arrastar e soltar** os arquivos no repositório

## 📁 **Arquivos para enviar:**
- `commands/` (pasta inteira)
- `index.js`
- `deploy-commands.js`
- `package.json`
- `env.example`
- `README.md`
- `.gitignore`
- `install.js`

**O bot está completo e pronto!** 🚀
