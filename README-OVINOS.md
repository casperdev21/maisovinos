# 🐑 MAIS OVINOS - Guia de Uso e Atualização

## 📋 O que foi criado?

Um site profissional e responsivo sobre criação de ovinos com:
- ✅ Menu interativo no topo com 5 seções
- ✅ Cores verde (do seu logo) intercaladas com branco e bege
- ✅ Conteúdo completo e informativo
- ✅ Design moderno e responsivo
- ✅ Fácil de atualizar

## 📦 Arquivos do Site

```
seu-projeto/
├── index.html      ← Conteúdo do site
├── style.css       ← Estilos e cores
├── script.js       ← Funcionalidades (menus interativos)
└── logo.png        ← ADICIONE AQUI (seu logo)
```

---

## 🚀 Como Usar o Site

### 1. Adicione Seu Logo
1. Coloque o arquivo `logo.png` na mesma pasta dos arquivos HTML/CSS/JS
2. Certifique-se que é uma imagem com fundo transparente ou branco
3. O tamanho ideal é 60x60 pixels

### 2. Personalize as Informações de Contato

**Arquivo: index.html**
Procure pela seção "SEÇÃO: CONTATO" (aproximadamente linha 530) e mude:

```html
<!-- ANTES -->
<p>Sua Cidade, Estado - Brasil</p>
<p><a href="mailto:contato@maisovinos.com">contato@maisovinos.com</a></p>
<p><a href="tel:+5511999999999">(11) 99999-9999</a></p>

<!-- DEPOIS -->
<p>Curitiba, Paraná - Brasil</p>
<p><a href="mailto:seu-email@dominio.com">seu-email@dominio.com</a></p>
<p><a href="tel:+554133333333">(41) 3333-3333</a></p>
```

### 3. Teste Localmente

1. Coloque os 3 arquivos em uma pasta
2. Clique 2x no `index.html` para abrir no navegador
3. Clique nos menus para testar a navegação

---

## 🎨 COMO MUDAR AS CORES

As cores estão no topo do `style.css` (linhas 7-12):

```css
:root {
    --verde-escuro: #1b6b6f;      /* Verde teal escuro do logo */
    --verde-claro: #a8c9b5;       /* Verde claro/pastel */
    --verde-medio: #2a8a8e;       /* Verde médio */
    --branco-logo: #f8f8f8;       /* Branco */
    --bege-ouro: #b8a77d;         /* Bege/ouro do logo */
}
```

**Exemplos de mudança:**

### Verde para Azul (tema de água)
```css
--verde-escuro: #0c63a4;  /* Azul escuro */
--verde-claro: #a8d8ea;   /* Azul claro */
--verde-medio: #2a8acd;   /* Azul médio */
```

### Verde para Roxo (tema premium)
```css
--verde-escuro: #663399;  /* Roxo escuro */
--verde-claro: #d9bfd9;   /* Roxo claro */
--verde-medio: #9966cc;   /* Roxo médio */
```

---

## ✏️ COMO ATUALIZAR O CONTEÚDO

### Alterar Títulos

**Arquivo: index.html**

Procure por tags como `<h2>`, `<h3>`, `<h4>` e mude o texto:

```html
<!-- ANTES -->
<h2>Informações Gerais sobre Ovinos</h2>

<!-- DEPOIS -->
<h2>Guia Completo de Criação de Ovinos</h2>
```

### Adicionar Novo Texto

Procure pelas seções e adicione parágrafos:

```html
<!-- Dentro de qualquer content-section -->
<div class="content-section">
    <h3>Novo Tópico</h3>
    <p>Seu texto aqui...</p>
    <ul>
        <li>Ponto 1</li>
        <li>Ponto 2</li>
    </ul>
</div>
```

### Atualizar Tabelas

**Exemplo: Mudar preços na tabela de raças**

```html
<!-- Procure pela tabela no HTML -->
<table class="info-table">
    <thead>
        <tr>
            <th>Raça</th>
            <th>Origem</th>
            <th>Propósito</th>
            <th>Características</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Sua Raça</td>
            <td>Seu País</td>
            <td>Seu Propósito</td>
            <td>Suas Características</td>
        </tr>
    </tbody>
</table>
```

---

## 📸 COMO ADICIONAR IMAGENS

### Opção 1: Imagem da Web (URL)

```html
<!-- Dentro de qualquer content-section -->
<img src="https://exemplo.com/imagem.jpg" 
     alt="Descrição da imagem" 
     style="width: 100%; max-width: 600px; border-radius: 12px; margin: 2rem 0;">
```

### Opção 2: Imagem Local

1. Crie uma pasta `imagens` na mesma pasta do site
2. Coloque a imagem lá (ex: `ovino.jpg`)
3. Use assim:

```html
<img src="imagens/ovino.jpg" 
     alt="Ovelha em pastagem" 
     style="width: 100%; max-width: 600px; border-radius: 12px; margin: 2rem 0;">
```

---

## ➕ COMO ADICIONAR NOVAS SEÇÕES

### Passo 1: Adicione o Link no Menu

**Arquivo: index.html (procure por `.main-menu`)**

```html
<!-- Adicione uma nova linha após "Contato" -->
<a href="#novaseção" class="menu-link" data-section="novasecao">
    📝 Nova Seção
</a>
```

### Passo 2: Crie a Seção

**Arquivo: index.html (procure por `<!-- SEÇÃO: CONTATO -->`)**

```html
<!-- Adicione antes de </main> -->
<section id="novasecao" class="page-section">
    <div class="section-container">
        <h2>Título da Nova Seção</h2>
        
        <div class="intro-card">
            <h3>Subtítulo</h3>
            <p>Descrição breve aqui...</p>
        </div>

        <!-- Seu conteúdo aqui -->
    </div>
</section>
```

**Pronto!** O menu funcionará automaticamente.

---

## 📱 RESPONSIVIDADE

O site se adapta automaticamente para:
- ✅ Desktop (1200px+)
- ✅ Tablets (768px - 1199px)
- ✅ Mobile (< 768px)

Teste no seu navegador redimensionando a janela!

---

## 🔧 MUDANÇAS FREQUENTES

### Mudar nome do projeto
Procure por "MAIS OVINOS" no HTML e mude para seu nome

### Mudar descrição (subtitle)
```html
<p>Informações para Produtores Rurais e Estudantes de Medicina Veterinária</p>
```

### Adicionar redes sociais no footer
```html
<!-- No footer, antes de </footer> -->
<div class="social-links" style="margin-top: 1rem;">
    <a href="https://facebook.com/maisovinos" target="_blank">Facebook</a> | 
    <a href="https://instagram.com/maisovinos" target="_blank">Instagram</a>
</div>
```

---

## 🌐 COMO FAZER DEPLOY NO VERCEL

### Via GitHub (Recomendado):

1. **Crie um repositório no GitHub**
   - Suba os 3 arquivos (index.html, style.css, script.js)
   - E coloque o logo.png lá também

2. **Conecte ao Vercel**
   - Vá para [vercel.com](https://vercel.com)
   - Clique em "Add New" → "Project"
   - Selecione seu repositório
   - Clique "Deploy"

3. **Pronto!** Seu site estará online em minutos

### Via Vercel CLI:

```bash
# Instale o Vercel CLI
npm i -g vercel

# Entre na pasta do seu projeto
cd meu-projeto

# Faça deploy
vercel
```

---

## 📝 CHECKLIST ANTES DE PUBLICAR

- [ ] Logo adicionado (logo.png)
- [ ] Informações de contato atualizadas
- [ ] Email funcionando
- [ ] Telefone correto
- [ ] Conteúdo revisado
- [ ] Links das bibliografias funcionando
- [ ] Testado em desktop e mobile
- [ ] Cores do seu gosto

---

## 🆘 DÚVIDAS FREQUENTES

### P: Como mudo o fundo?
**R:** Procure por `background: linear-gradient` no CSS e mude as cores

### P: Como adiciono mais cards?
**R:** Copie um card inteiro (div) e mude apenas o conteúdo

### P: Como faço o menu parecer diferente?
**R:** Mude os estilos em `.menu-link` no CSS

### P: Posso usar imagens de base64?
**R:** Sim! Use `<img src="data:image/png;base64,...">`

### P: Como adiciono um vídeo?
**R:** Use `<iframe>` do YouTube:
```html
<iframe width="100%" height="400" 
    src="https://www.youtube.com/embed/VIDEO_ID" 
    frameborder="0" allowfullscreen></iframe>
```

---

## 🚀 PRÓXIMOS PASSOS

1. **Personalize completamente** com suas informações
2. **Adicione seu logo** em alta qualidade
3. **Enriqueça o conteúdo** com mais informações
4. **Teste tudo** antes de publicar
5. **Faça deploy** no Vercel
6. **Compartilhe** com seus colegas!

---

## 📞 Suporte

Se tiver dúvidas sobre:
- **HTML/CSS:** Procure por exemplos online
- **Vercel:** Veja a documentação em [vercel.com/docs](https://vercel.com/docs)
- **Cores:** Use [coolors.co](https://coolors.co) para inspiração

---

**Desenvolvido com ❤️ para produtores rurais e estudantes de medicina veterinária.**

🐑 Bom trabalho!
