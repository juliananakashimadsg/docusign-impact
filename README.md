# Docusign Impact — site do trabalho acadêmico

Projeto acadêmico conceitual (ESPM). Peça fictícia, sem vínculo, patrocínio
ou aprovação da Docusign.

Site estático: HTML, CSS e JavaScript puros. Não tem build, não tem
instalação e não depende de servidor. Para ver no computador, basta abrir
o `index.html` no navegador.

## Arquivos

```
index.html             Sobre nós (página inicial)
acoes.html             Ações
servicos.html          Serviços (acordeão + carrossel das fases)
advogado.html          Contatar um advogado (formulário)
assets/css/styles.css  folha de estilo única
assets/js/main.js      menu, acordeão, carrosséis e barras de rolagem
assets/img/            logo, fotos e os 7 ícones das verticais
downloads/             modelo de Estatuto (placeholder)
```

O `index.html` precisa ficar na **raiz** do repositório. Todos os caminhos
do site são relativos, então ele funciona tanto em `usuario.github.io`
quanto em `usuario.github.io/nome-do-repositorio/`.

## Publicar no GitHub Pages

1. No GitHub: **New repository** → escolha um nome (ele vira parte do
   endereço) → marque **Public** → **Create repository**.
2. Na tela seguinte, clique em **uploading an existing file**.
3. Arraste para dentro da página os arquivos e pastas **de dentro** desta
   pasta — `index.html`, `acoes.html`, `servicos.html`, `advogado.html`,
   `README.md`, `assets` e `downloads`. Não arraste a pasta que contém
   todos eles, senão o site vai parar um nível abaixo.
4. Role até o fim e clique em **Commit changes**.
5. Vá em **Settings → Pages** → em *Source* escolha **Deploy from a
   branch** → branch **main**, pasta **/ (root)** → **Save**.
6. Espere 1 ou 2 minutos e recarregue essa tela: o endereço do site
   aparece ali em cima, no formato
   `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

O repositório precisa ser **público** para o Pages funcionar na conta
gratuita. O site fica no ar por tempo indeterminado, sem custo e sem
depender de nenhuma assinatura.

### Pelo terminal, se preferir

```bash
cd docusign-impact
git init
git add .
git commit -m "Site Docusign Impact"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
git push -u origin main
```

Depois siga o passo 5 acima para ligar o Pages.

## Atualizar o site depois

Trocar qualquer arquivo pelo GitHub (**Add file → Upload files**, mesmo
nome, *Commit changes*) republica sozinho em cerca de um minuto.
