# Plataforma AURA — Português para o IFRN
> **Seu Futuro Começa Aqui — Preparação Completa para o Exame de Seleção do IFRN**

Uma plataforma educacional completa de Língua Portuguesa e Redação com Inteligência Artificial para estudantes que se preparam para o IFRN.

## 🚀 Tecnologias
- **React 18** + **Vite**
- **Tailwind CSS** + CSS Moderno Responsivo
- **Supabase** (Auth, Database, Edge Functions)
- **Asaas Payment Gateway** (PIX Dinâmico + Cartão de Crédito)
- **Lucide Icons**

## 📦 Como rodar localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Gerar build de produção
npm run build
```

## 🌐 Deploy na Vercel
1. Importe este repositório na **Vercel**.
2. Framework Preset: **Vite**.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.
5. Adicione as variáveis de ambiente em **Settings > Environment Variables**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_SUPABASE_PROJECT_ID`
