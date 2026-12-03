# 👁️ Placar BBB — Overlay Manual para OBS Studio

Overlay interativo e painel de controle manual desenvolvido para transmissões ao vivo de **Big Brother Brasil** no **OBS Studio**, sem necessidade de servidores externos ou APIs.

---

## ✨ Recursos

- **Paredão & Grande Final (2 a 4 participantes):** Exibição dinâmica com foto, origem da indicação, barra de progresso e destaque automático em vermelho para o mais votado (ou dourado para o **Campeão / Campeã**).
- **Modo Prova Bate-Volta:** Opção para ocultar porcentagens, exibir status personalizado (ex: `NA PROVA`, `VOTAÇÃO ABERTA`) e marcar quem **Escapou** do paredão.
- **Dinâmica da Semana:** Barra inferior com **Líder**, **Anjo**, **Monstro** e **Imune**.
- **Lista da Casa (VIP / Xepa / Eliminados):** Painel expansível ao clicar no botão `CASA` no topo do placar.
- **Alertas Animados em Tela Cheia:** Banners de 6 segundos para *Eliminado(a)*, *Campeão(ã)*, *Bate-Volta*, *Big Fone* e *Novo Líder*.
- **Exibição Rápida de Prints:** Cole (`Ctrl + V`) qualquer imagem diretamente na tela do placar para exibi-la na live e clique (ou pressione `ESC`) para fechar.

---

## 📁 Estrutura de Arquivos

| Arquivo | Descrição |
| :--- | :--- |
| `bbb_placar.html` | Tela visual transparente para adicionar como **Fonte de Navegador** no OBS. |
| `bbb_controle.html` | Painel de controle para adicionar como **Painel Personalizado (Dock)** no OBS. |
| `styles.css` | Estilos, cores, layout (`640px` de largura) e animações do placar. |
| `script.js` | Lógica de renderização e sincronização em tempo real via `localStorage`. |
| `atualizar_placar.bat` | Script para baixar automaticamente as atualizações deste repositório. |
| `logo_canal.png` | *(Opcional)* Logo exibida no canto superior esquerdo do placar. |

---

## 🚀 Como Configurar no OBS Studio

> **Importante:** Tanto o placar quanto o controle precisam usar o protocolo `file:///` para que compartilhem o mesmo `localStorage` dentro do OBS.

### 1. Adicionar o Placar na Cena
1. Em **Fontes**, clique em `+` → **Navegador (Browser)**.
2. **Desmarque** a opção **Arquivo local** (*Local file*).
3. No campo **URL**, cole o caminho do arquivo `bbb_placar.html` no seu computador:
   ```text
   file:///C:/caminho/para/sua/pasta/bbb-placar/bbb_placar.html
4. Defina a largura como 700 (o card possui 640px centralizados) e altura como 500.

2. Adicionar o Controle como Doca no OBS
No menu superior do OBS, vá em Painéis (Docks) → Painéis de navegador personalizados... (Custom Browser Docks...).

Dê o nome Controle BBB e cole o caminho do arquivo bbb_controle.html:

Plaintext
file:///C:/caminho/para/sua/pasta/bbb-placar/bbb_controle.html
Clique em Aplicar e encaixe o painel na interface do OBS.

🔄 Como Atualizar
Execute o arquivo atualizar_placar.bat na pasta do projeto para baixar a versão mais recente do GitHub. Em seguida:

Clique com o botão direito no painel Controle BBB → Atualizar.

Nas propriedades da fonte Navegador do placar, clique em Atualizar cache da página atual.
