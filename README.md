<div align="center">

<img src="app/icon.svg" alt="Monograma GS" width="96" />

# Gabriel dos Santos

**Portfólio de desenvolvimento web, mobile e Business Intelligence**

<a href="https://gabrielsantos-portfolio.vercel.app"><img src="docs/button.svg" alt="Acessar portfólio" width="300" /></a>

[Destaques](#destaques) · [Projetos](#projetos-em-destaque) · [Decisões técnicas](#decisões-técnicas) · [Stack](#stack) · [Como rodar](#como-rodar)

</div>

<br />

<a href="https://gabrielsantos-portfolio.vercel.app">
  <img src="docs/preview.png" alt="Tela inicial do portfólio em tema dark, com pétalas vermelhas" width="100%" />
</a>

<div align="center">

![Performance 100](https://img.shields.io/badge/Performance-100-2ea44f?style=flat-square&logo=lighthouse&logoColor=white)
![SEO 100](https://img.shields.io/badge/SEO-100-2ea44f?style=flat-square&logo=lighthouse&logoColor=white)
![Best Practices 100](https://img.shields.io/badge/Best_Practices-100-2ea44f?style=flat-square&logo=lighthouse&logoColor=white)

</div>

## Destaques

<table>
<tr>
<td width="50%" valign="top"><h4>Hero interativo</h4>Pétalas em canvas que reagem ao ponteiro.</td>
<td width="50%" valign="top"><h4>Vitrine de projetos</h4>Imagens, vídeos e lightbox, com links para os repositórios.</td>
</tr>
<tr>
<td valign="top"><h4>Tema e movimento</h4>Dark como padrão, opção light e animações de scroll com GSAP.</td>
<td valign="top"><h4>Contato e SEO</h4>Formulário com EmailJS, Open Graph e JSON-LD.</td>
</tr>
</table>

## Projetos em destaque

<table>
<tr>
<td width="50%" align="center">
<a href="https://gabrielsantos-portfolio.vercel.app/projetos?projeto=1">
<img src="public/assets/projetos/orcapro/dashboard-dark.png" alt="OrçaPro" width="100%" />
</a>
<br /><strong>OrçaPro</strong><br />Gestão financeira full-stack
</td>
<td width="50%" align="center">
<a href="https://gabrielsantos-portfolio.vercel.app/projetos?projeto=2">
<img src="public/assets/projetos/SendPro/home.png" alt="SendPro" width="100%" />
</a>
<br /><strong>SendPro</strong><br />Plataforma de e-mail marketing
</td>
</tr>
<tr>
<td width="50%" align="center">
<a href="https://gabrielsantos-portfolio.vercel.app/projetos?projeto=3">
<img src="public/assets/projetos/marketAnalytics/macro.png" alt="Brazilian Market Analytics" width="100%" />
</a>
<br /><strong>Brazilian Market Analytics</strong><br />Mercado financeiro em Power BI
</td>
<td width="50%" align="center">
<a href="https://gabrielsantos-portfolio.vercel.app/projetos?projeto=4">
<img src="public/assets/projetos/house-edge/capa.png" alt="House Edge Simulator" width="100%" />
</a>
<br /><strong>House Edge Simulator</strong><br />Simulação em Python e Power BI
</td>
</tr>
</table>

## Decisões técnicas

### Uma base de código, dois deploys

A versão divulgada na Workana não pode ter informações de contato. Em vez de manter uma branch ou uma cópia do projeto, a mesma base é hospedada separadamente e uma variável de ambiente ajusta o conteúdo.

```mermaid
flowchart LR
    A[Repositório] --> B[Deploy principal]
    A --> C[Deploy Workana]
    C -. "NEXT_PUBLIC_PORTFOLIO_VARIANT=workana" .-> D[Conteúdo ajustado]
```

| Trecho         | Principal          | Workana                    |
| :------------- | :----------------- | :------------------------- |
| Botão do Hero  | Contato por e-mail | Atalho para projetos       |
| Rodapé do Hero | Redes sociais      | Texto “Workana Freelancer” |
| Seção Sobre    | Download do CV     | Sem download               |

<details>
<summary><strong>Animação independente de FPS e tela</strong></summary>
<br />

A física das pétalas usa o tempo decorrido entre quadros, para manter a mesma velocidade em telas de 60 Hz ou 144 Hz. A escala acompanha a diagonal da tela, dentro de limites mínimo e máximo.

</details>

<details>
<summary><strong>SEO concentrado no layout</strong></summary>
<br />

`app/layout.tsx` reúne título com template, URL canônica, Open Graph, Twitter Card, diretivas para robôs e JSON-LD do tipo `Person`.

</details>

## Stack

<table>
<tr>
<td><strong>Base</strong></td>
<td><img src="https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js_16" /> <img src="https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react&logoColor=61DAFB" alt="React_19" /> <img src="https://img.shields.io/badge/TypeScript_5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript_5" /></td>
</tr>
<tr>
<td><strong>Interface</strong></td>
<td><img src="https://img.shields.io/badge/CSS_Modules-1572B6?style=flat-square&logo=cssmodules&logoColor=white" alt="CSS_Modules" /> <img src="https://img.shields.io/badge/GSAP_3-0AE448?style=flat-square&logo=greensock&logoColor=black" alt="GSAP_3" /> <img src="https://img.shields.io/badge/next--themes-555555?style=flat-square" alt="next--themes" /> <img src="https://img.shields.io/badge/React_Icons-E91E63?style=flat-square&logo=react&logoColor=white" alt="React_Icons" /> <img src="https://img.shields.io/badge/Sonner-333333?style=flat-square" alt="Sonner" /></td>
</tr>
<tr>
<td><strong>Serviços e qualidade</strong></td>
<td><img src="https://img.shields.io/badge/EmailJS-F59E0B?style=flat-square" alt="EmailJS" /> <img src="https://img.shields.io/badge/ESLint_9-4B32C3?style=flat-square&logo=eslint&logoColor=white" alt="ESLint_9" /> <img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" /></td>
</tr>
</table>

<details>
<summary><strong>Estrutura de pastas</strong></summary>
<br />

```text
portfolio/
├── app/
│   ├── components/
│   │   ├── sections/      # Hero, About, Skills, Services, Projects, Contact
│   │   └── ui/            # Header, botões, vitrine, modal e timeline
│   ├── data/              # Projetos, skills, experiência e formação
│   ├── projetos/          # Rota /projetos
│   ├── globals.css        # Variáveis de tema e estilos globais
│   ├── icon.svg
│   ├── layout.tsx         # Fontes, metadados, JSON-LD e providers
│   └── page.tsx           # Página principal
├── public/
│   ├── assets/            # Imagens, vídeos e ícones
│   ├── logo.svg
│   └── og-image.png
├── next.config.ts
├── package.json
└── tsconfig.json
```

</details>

## Como rodar

Requer Node.js 20.9 ou superior.

```bash
git clone https://github.com/GabrielSantos15/portfolio.git
cd portfolio
npm install
npm run dev
```

Acesse `http://localhost:3000`.

| Comando         | Função                      |
| --------------- | --------------------------- |
| `npm run dev`   | Servidor de desenvolvimento |
| `npm run build` | Build de produção           |
| `npm run start` | Executa o build gerado      |
| `npm run lint`  | Análise com ESLint          |

<details>
<summary><strong>Rodar a variante Workana</strong></summary>
<br />

Crie um arquivo `.env.local` na raiz e reinicie o servidor. No deploy separado, cadastre a mesma variável na Vercel antes do build.

```env
NEXT_PUBLIC_PORTFOLIO_VARIANT=workana
```

</details>

<br />

---

<div align="center">

**Gabriel dos Santos**

[![Portfólio](https://img.shields.io/badge/Portfólio-333333?style=for-the-badge&logo=vercel&logoColor=white)](https://gabrielsantos-portfolio.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/GabrielSantos15)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logoColor=white)](https://www.linkedin.com/in/gabrielsantos1509/)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/gabrieldos5689/)
[![E-mail](https://img.shields.io/badge/E--mail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:gabriel.santos.tech256@gmail.com)

</div>
