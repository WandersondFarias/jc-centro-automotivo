<div align="center">

<img src="img/logo.png" alt="Logo JC Centro Automotivo" width="140">

# JC Centro Automotivo — Sistema de Gestão para Oficina Mecânica

**Sistema web completo para oficinas mecânicas, auto centers e centros automotivos.**
Clientes, veículos, orçamentos, ordens de serviço, estoque, equipe, contas e relatórios em um só lugar.

<!-- ============================================================
     🔗 COLOQUE O LINK DO SEU SISTEMA AQUI
     Troque os dois endereços abaixo pelo link do seu sistema
     (troque NOME-DO-REPOSITORIO pelo nome do seu repositório)
     ============================================================ -->

[![Acessar o sistema](https://img.shields.io/badge/▶_Acessar_o_sistema-online-FF7A1A?style=for-the-badge)](https://wandersondfarias.github.io/NOME-DO-REPOSITORIO/)

**🔗 Link do sistema:** https://wandersondfarias.github.io/NOME-DO-REPOSITORIO/

<br>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Sem dependências](https://img.shields.io/badge/dependências-nenhuma-22c55e?style=flat-square)
![Responsivo](https://img.shields.io/badge/layout-responsivo-3b82f6?style=flat-square)
![Status](https://img.shields.io/badge/status-em_produção-ff7a1a?style=flat-square)

</div>

<br>

<p align="center">
  <img src="screenshots/02-painel.png" alt="Painel principal do sistema" width="100%">
</p>

---

## 📑 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Capturas de tela](#-capturas-de-tela)
- [Segurança](#-segurança)
- [Armazenamento dos dados](#-armazenamento-dos-dados)
- [Tecnologias](#-tecnologias)
- [Como executar](#-como-executar)
- [Publicar no GitHub Pages](#-publicar-no-github-pages)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Contato da oficina](#-contato-da-oficina)
- [Autor](#-autor)

---

## 📌 Sobre o projeto

O **Sistema JC Centro Automotivo** foi desenvolvido para organizar toda a rotina de uma oficina mecânica, desde o primeiro atendimento do cliente até a entrega do veículo e o recebimento do pagamento.

Ele roda **direto no navegador**, sem instalação, sem servidor e sem mensalidade. Foi feito com **HTML, CSS e JavaScript puro**, com visual moderno em tema escuro e layout que se adapta a computador, tablet e celular.

**Público indicado:** oficinas mecânicas, auto centers, centros automotivos, centros de funilaria e pequenas frotas.

---

## ✨ Funcionalidades

| Módulo | O que faz |
| --- | --- |
| 📊 **Painel** | Faturamento do mês com comparação ao mês anterior, OS em aberto, valores a receber, gráfico de receitas x despesas, alertas de estoque e de contas a vencer, carga de trabalho da equipe. |
| 👥 **Clientes** | Cadastro com CPF/CNPJ, telefone/WhatsApp, e-mail e endereço, com máscaras automáticas. Busca rápida e total gasto por cliente. |
| 🚗 **Veículos** | Placa no padrão Mercosul, marca, modelo, ano, cor, combustível e quilometragem, vinculados ao proprietário. |
| 📝 **Orçamentos** | Serviços e peças com cálculo automático, desconto, validade e status. Conversão em ordem de serviço com **um clique**. |
| 🔧 **Ordens de Serviço** | Relato do cliente, diagnóstico, mecânico responsável, previsão de entrega e fluxo de status (*Aberta → Em andamento → Aguardando peça → Concluída → Entregue*). Cadastro rápido de cliente e veículo dentro da própria OS. |
| 🕓 **Histórico de manutenção** | Linha do tempo de tudo o que já foi feito em cada veículo, com quilometragem, peças, serviços e valores. |
| 👷 **Mecânicos** | Especialidade, situação, OS em aberto e concluídas, e percentual de comissão. |
| 📦 **Estoque de peças** | Código, custo, preço de venda, margem, estoque mínimo com alerta e entrada de mercadoria. **Baixa automática** ao concluir a OS. |
| 💰 **Contas** | Contas a receber e a pagar, vencidas e pagas, contas que se repetem todo mês, e **conta a receber gerada automaticamente** ao concluir a OS. |
| 📈 **Relatórios** | Faturamento por período, ticket médio, lucro bruto em peças, comissões por mecânico, serviços e peças mais vendidos, melhores clientes. Exportação para **Excel (CSV)** e impressão. |
| 🖨️ **Impressão** | Ordem de serviço, orçamento e relatório gerencial com o logo da oficina e campo de assinatura. |
| ⚙️ **Configurações** | Dados da oficina, troca de senha, gestão de usuários e administradores, backup e restauração. |

---

## 🖼️ Capturas de tela

> As imagens usam **dados fictícios** de demonstração.

### 🔐 Tela de login
<p align="center"><img src="screenshots/01-login.png" alt="Tela de login" width="100%"></p>

### 📊 Painel principal
<p align="center"><img src="screenshots/02-painel.png" alt="Painel principal" width="100%"></p>

### 🔧 Ordens de serviço
<p align="center"><img src="screenshots/03-ordens-de-servico.png" alt="Lista de ordens de serviço" width="100%"></p>

### 📝 Detalhe da ordem de serviço
<p align="center"><img src="screenshots/04-ordem-de-servico-detalhe.png" alt="Detalhe da ordem de serviço" width="100%"></p>

### 📄 Orçamentos
<p align="center"><img src="screenshots/05-orcamentos.png" alt="Orçamentos" width="100%"></p>

### 🕓 Histórico de manutenção do veículo
<p align="center"><img src="screenshots/06-historico-do-veiculo.png" alt="Histórico do veículo" width="100%"></p>

### 📦 Estoque de peças
<p align="center"><img src="screenshots/07-estoque-de-pecas.png" alt="Estoque de peças" width="100%"></p>

### 💰 Contas a receber e a pagar
<p align="center"><img src="screenshots/08-contas.png" alt="Contas" width="100%"></p>

### 📈 Relatórios
<p align="center"><img src="screenshots/09-relatorios.png" alt="Relatórios" width="100%"></p>

### ⚙️ Configurações e salvamento dos dados
<p align="center"><img src="screenshots/10-configuracoes.png" alt="Configurações" width="100%"></p>

### 📱 Versão para celular
<p align="center"><img src="screenshots/11-versao-celular.png" alt="Versão para celular" width="100%"></p>

---

## 🔐 Segurança

- **Login obrigatório** para acessar o sistema, com criação do administrador no primeiro acesso.
- Senhas guardadas apenas como **hash SHA-256 com salt** (nunca em texto puro).
- **Bloqueio de 60 segundos** após 5 tentativas de login incorretas.
- **Sessão expira** após 20 minutos sem uso ou ao fechar o navegador.
- Exigência de senha com **mínimo de 6 caracteres, letras e números**, com indicador de força.
- **Perfis de acesso:** Administrador, Atendente e Mecânico. Usuários e backup ficam restritos ao administrador.
- O sistema sempre mantém **pelo menos um administrador**, com opção de troca de administrador.
- Recuperação de acesso que **preserva todos os dados** da oficina.

> ℹ️ Por ser um sistema que roda 100% no navegador, o login protege o uso do sistema, mas não substitui a proteção do próprio computador (senha do Windows, antivírus etc.).

---

## 💾 Armazenamento dos dados

Os dados são **salvos automaticamente** a cada alteração e continuam lá depois de fechar o sistema ou desligar o computador. São três camadas:

1. **Navegador (localStorage):** salvamento imediato de cada cadastro.
2. **Cópia de segurança interna (IndexedDB):** se uma cópia falhar, o sistema recupera pela outra.
3. **Arquivo no computador (opcional):** grava tudo automaticamente em um arquivo `.json` escolhido pelo usuário (Google Chrome e Microsoft Edge).

Também é possível **baixar uma cópia** e **restaurar** os dados a qualquer momento em *Configurações*.

> ⚠️ Não use o modo anônimo e não limpe os dados de navegação sem ter uma cópia em arquivo.

---

## 🛠️ Tecnologias

- **HTML5**: estrutura da aplicação.
- **CSS3**: layout responsivo com Grid e Flexbox, tema escuro e animações.
- **JavaScript (ES6+)**: toda a lógica, sem frameworks e sem bibliotecas externas.
- **Canvas API**: gráficos do painel e dos relatórios.
- **Web Storage, IndexedDB e File System Access API**: persistência dos dados.
- **SHA-256** implementado em JavaScript puro para as senhas.
- **Google Maps (iframe)**: mapa de localização da oficina no rodapé.

---

## 🚀 Como executar

Não precisa instalar nada.

```bash
# 1. Baixe ou clone o repositório
git clone https://github.com/wandersondfarias/NOME-DO-REPOSITORIO.git

# 2. Entre na pasta
cd NOME-DO-REPOSITORIO

# 3. Abra o arquivo index.html no navegador (Chrome ou Edge recomendados)
```

No primeiro acesso, crie o **usuário administrador**. Se quiser conhecer o sistema antes de cadastrar dados reais, marque a opção **"Carregar dados de exemplo"**.

> 💡 Se baixar o projeto em `.zip`, **extraia a pasta** antes de abrir o `index.html`.

---

## 🌐 Publicar no GitHub Pages

1. Envie os arquivos para um repositório no GitHub.
2. No repositório, acesse **Settings → Pages**.
3. Em **Source**, selecione **Deploy from a branch**.
4. Escolha a branch **`main`**, a pasta **`/ (root)`** e clique em **Save**.
5. Aguarde alguns minutos. O endereço será parecido com:
   `https://wandersondfarias.github.io/NOME-DO-REPOSITORIO/`
6. Copie esse endereço e cole no **campo de link** no topo deste README.

> Cada pessoa que acessar o link terá seus próprios dados, salvos apenas no navegador dela.

---

## 📁 Estrutura do projeto

```
📦 jc-centro-automotivo
├── 📄 index.html              # Estrutura da página
├── 🎨 style.css               # Estilos, tema e responsividade
├── ⚙️ app.js                  # Toda a lógica do sistema
├── 🖼️ img/
│   ├── logo.png               # Logo da oficina
│   ├── logo256.png            # Logo usado no sistema
│   ├── favicon.png            # Ícone da aba do navegador
│   └── apple-touch-icon.png   # Ícone para a tela inicial do celular
├── 🖼️ screenshots/       # Imagens usadas neste README
└── 📘 README.md
```

---

## 📍 Contato da oficina

<table>
  <tr>
    <td><img src="img/logo256.png" width="90" alt="JC Centro Automotivo"></td>
    <td>
      <b>JC Centro Automotivo</b><br>
      📍 R. Joaquim Cândido Guillobel, 5551 · Vila Santa Terezinha · Franca - SP · CEP 14409-264<br>
      📱 WhatsApp: <a href="https://wa.me/5516991050350">(16) 99105-0350</a><br>
      📸 Instagram: <a href="https://www.instagram.com/jc.centro.automotivo/">@jc.centro.automotivo</a><br>
      🕗 Seg. a sex.: 08:00 às 17:30 · Sáb.: 08:00 às 12:00
    </td>
  </tr>
</table>

---

## 👨‍💻 Autor

Desenvolvido por **Wanderson de Farias**

[![GitHub](https://img.shields.io/badge/GitHub-wandersondfarias-181717?style=flat-square&logo=github)](https://github.com/wandersondfarias)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-wandersonfariaswf-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/wandersonfariaswf/)

---

<div align="center">

© 2026 JC Centro Automotivo · Todos os direitos reservados.

⭐ Se este projeto foi útil, deixe uma estrela no repositório!

</div>
