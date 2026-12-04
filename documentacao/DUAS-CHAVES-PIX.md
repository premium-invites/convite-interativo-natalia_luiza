# Duas chaves Pix — Natalia e Luiza

No `config.js`, preencha `pix.chave` com a primeira chave e `pix2.chave` com a segunda. Não duplique o nome `pix`: em JavaScript, o último bloco com o mesmo nome substitui o anterior.

Cada bloco possui seu próprio `texto` e sua própria `tela` (`"presentes"` ou `"principal"`). As duas chaves começam vazias; nenhum dado bancário foi presumido. Clicar sem preencher a chave mostra um aviso.

## Posicionar os dois botões

1. Abra o convite com `?editor=1` e selecione a tela **Presentes**.
2. Escolha **Copiar Pix 1** ou **Copiar Pix 2** no campo **Botão / área de clique**.
3. Arraste e redimensione cada área separadamente. Ajuste a aparência de cada uma: invisível para um botão já desenhado na arte, Liquid Glass ou botão simples para desenhá-lo pelo navegador.
4. Clique em **Copiar posições + aparências**.
5. Substitua os blocos `hotspots` e `aparenciaBotoes` no `config.js` pelo código do editor. Mantenha `principal.layout: "manual"`.

As posições iniciais são `pix` em `top:80` e `pix2` em `top:40`, conforme as duas áreas que foram inseridas no arquivo. São pontos de partida para ajuste sobre a arte.

`funcionalidades.pix: false` desliga os dois botões. `pix2.ativo: false` desliga somente o segundo. Para mover um botão para a principal, altere a `tela` no bloco correspondente e ajuste-o no editor dessa tela.
