/* ===========================================================================
   PREMIUM INVITES STUDIO — CONFIG.JS MESTRE v1.5 — EDITOR + PREVIEW + RSVP SUPABASE
   PARA NOVO CLIENTE: edite SOMENTE este config.js e substitua as artes.
   NÃO precisa editar o index.html e NÃO coloque nome do repositório aqui.

   Passos rápidos:
   1) Dados, links e WhatsApp.
   2) Ativar/desativar telas em funcionalidades.
   3) Trocar os arquivos da pasta assets/ (mesmos nomes).
   4) Se os botões já estiverem desenhados na arte, use estilo "invisivel".
   5) Para ajustar POSIÇÕES e APARÊNCIA, abra o site com ?editor=1.
   6) No editor, use "Somente área de clique" para botões já desenhados na arte.
   7) Copie os dois blocos (hotspots e aparenciaBotoes) gerados pelo editor.
   8) WhatsApp: troque assets/preview-whatsapp.jpg (JPEG 1200x630).
      Publicando por GitHub Pages (Deploy from a branch), as tags são geradas pelo Jekyll.
      O endereço do repositório é detectado automaticamente; não edite o index.html.
   =========================================================================== */
window.CONFIG = {
  // 1. IDENTIDADE DO EVENTO
  nome: "Natalia & Luiza",
  idade: "XVII - XV",
  dataEvento: "2027-03-06T19:00:00-03:00", // ISO com fuso do local do evento
  local: "Mist eventos Curitiba",

  // 2. CONTATOS E LINKS (substituir os exemplos, não reutilizar dados de clientes)
  whatsapp: {
    numero: "41987498531", // DDI + DDD + número, APENAS DÍGITOS, ex.: 5588999999999
    mensagem: "Olá! Gostaria de confirmar minha presença no aniversário da Natalia & Luiza."
  },
  mapa: "https://maps.app.goo.gl/6dVEWiUu174aRGTd8?g_st=aw", // URL completa do Google Maps
  contatoStudio: {
    numero: "+5588988692212", // WhatsApp do estúdio para o pop-up Info
    mensagem: "Olá! Vim pelo convite da Natalia & Luiza e gostaria de conhecer os convites da Premium Invites."
  },
  album: {
    ativo: false, // true APENAS quando o álbum tiver sido contratado
    link: "album/" // caminho relativo: funciona em qualquer repositório GitHub Pages
  },

  // 3. RSVP: alterne sem editar o index.html
  // false = confirmação tradicional por WhatsApp; true = formulário e lista Supabase.
  // Os dados do banco e a autorização da cliente são configurados separadamente
  // no Supabase (consulte documentacao/RSVP-INSTALACAO.md).
  // Navegação v1.8.2: opções independentes, sem alterar RSVP ou álbum.
  navegacao: {
    abrirLinksNaMesmaAba: true,
    pausarMusicaEmSegundoPlano: true,
    retomarMusicaAoVoltar: true,
    preservarEstadoDoConvite: true,
    repetirAnimacaoAoVoltar: false
  },

  confirmacao: {
    usarListaSupabase: false,  // TROQUE APENAS ESTE true/false PARA ALTERNAR O MODO
    eventoId: "cliente-exemplo-2027",  // deve corresponder a rsvp_eventos.evento_id
    supabaseUrl: "https://fzmwqtfcjxqmblraoxoc.supabase.co",  // MESMO PROJETO do Premium Invites
    supabasePublishableKey: "sb_publishable_jahCYyiTSKOCXw9vhEwfkA_oizjGWw5", // publicável; nunca chave secreta
    funcao: "rsvp",             // nome da Edge Function publicada no Supabase
    painel: "painel-confirmacoes.html", // acesso direto via link secreto gerado em SQL 04
    reconhecerNavegador: true, // FIXO nesta versão: token local por navegador/evento
    bloquearNovoCadastro: true, // FIXO nesta versão: bloqueio de novo nome
    permitirAlterarResposta: true,
    permitirEditarNome: false, // FIXO nesta versão: nome imutável após confirmação
    permitirAcompanhantes: true,
    maxAcompanhantes: 20       // número adicional à pessoa titular, até 20; replicar no SQL
  },

  // E-MAIL: no arquivo supabase/sql/03-configurar-notificacoes-email.sql,
  // edite v_ativo := true/false e o destinatario. Isso NÃO vai no config.js público.

  // 4. ATIVAR OU DESATIVAR FUNÇÕES
  // INFO é SEMPRE ATIVO por padrão e não precisa estar aqui.
  funcionalidades: {
    carta: true,
    video: true,       // requer assets/video.mp4
    musica: true,      // requer assets/musica.m4a ou MP3 real (ver AUDIO-IPHONE.md)
    confirmar: true,
    localizacao: true,
    manual: true,
    dresscode: true,
    presentes: true,
    contagem: false,
    pix: true
  },

  // 5. ARQUIVOS DAS ARTES (troque-os preservando os nomes para facilitar)
  artes: {
    carta: "assets/carta.webp",
    principal: "assets/principal.webp",
    manual: "assets/manual.webp",
    dresscode: "assets/dresscode.webp",
    presentes: "assets/presentes.webp",
    info: "assets/info.webp",
    // IMPORTANTE iPhone: o formato do arquivo deve corresponder à extensão.
    // Padrão recomendado: AAC-LC em contêiner M4A. MP3 real também funciona.
    // NUNCA renomear um M4A para .mp3 nem o contrário sem verificar o formato.
    musica: "assets/musica.mp3", // use MP3 verdadeiro, nunca M4A renomeado
    video: "assets/video.mp4",
    previewWhatsApp: "assets/preview-whatsapp.jpg" // arquivo para compartilhar como imagem
  },

  // PRÉVIA DO WHATSAPP: o Jekyll do GitHub Pages prepara as metatags
  // no HTML publicado, sem Actions ou configurações extras por cliente.
  // Nome técnico da imagem: assets/preview-whatsapp.jpg (1200x630 JPEG).
  // O título da prévia usa o NOME DO REPOSITÓRIO e a descrição é padronizada.
  // Nome, WhatsApp e links do convite continuam neste config.js.

  // 6. APARÊNCIA — APENAS CORES E EFEITOS, ARTES SÃO LIVRES
  tema: {
    corFundo: "#0d1b35",
    corDestaque: "#d4adce",
    corTexto: "#ffffff",
    vidro: "rgba(255,255,255,.17)",
    bordaVidro: "rgba(255,255,255,.55)"
  },
  principal: {
    // "invisivel" = áreas clicáveis sobre botões desenhados na própria arte.
    // "glass" = mostra botões Liquid Glass gerados pelo index.html.
    estiloBotoes: "invisivel", // padrão do MASTER: botões já desenhados na arte
    // "automatico" organiza 3, 4 ou 5 botões; "manual" usa posições abaixo.
    layout: "manual", // obrigatório para posições arrastadas no ?editor=1
    mostrarRotulos: true,
    tamanhoGlass: 23, // % de largura; sempre quadrado visual
    topoGlass: 61,    // % de altura onde começa o grupo de botões
    infoEstilo: "invisivel" // botão i continua CLICÁVEL, mas só a arte é visível
  },

  // 7. CONTAGEM REGRESSIVA
  contagem: {
    textoFinal: "A festa começou!",
    corTexto: "#ffffff"
  },

  // 8. PIX — duas chaves independentes (não repetir o nome "pix")
  // Preencha pix.chave e pix2.chave. Ajuste cada área pelo editor ?editor=1.
  // funcionalidades.pix controla os dois; pix2.ativo permite desligar só o segundo.
  pix: {
    chave: "12683378971", // somente se funcionalidade pix estiver ativa
    tela: "presentes", // "presentes" ou "principal"
    texto: "Copiar chave Pix"
  },
  pix2: {
    ativo: true, // false oculta somente o segundo botão
    chave: "12683382901", // segunda chave Pix; preencha com a chave correta
    tela: "presentes", // "presentes" ou "principal"
    texto: "Copiar segunda chave Pix"
  },

  // 9. MÚSICA E VÍDEO
  midia: {
    volume: 0.5,
    videoMudo: true,  // recomendado: a trilha é a música acima, não o áudio do vídeo
    mostrarPularVideo: true
  },

  // 10. ÁREAS CLICÁVEIS - PORCENTAGEM DE 0 a 100 DA ARTE 9:16
  // Com layout automático, as posições principais são geradas conforme as
  // funcionalidades ativas. Com layout manual, vale o que está abaixo.
  // O editor ?editor=1 permite ARRASTAR e REDIMENSIONAR, depois COPIAR O CÓDIGO.
  // Nenhuma destas posições precisa ser alterada para os botões Glass automáticos.
  // Copie estes dois blocos e substitua os correspondentes no config.js.
// IMPORTANTE: mantenha principal.layout: "manual" para respeitar as posições editadas.
hotspots: {
  "confirm": {
    "left": 15.23,
    "top": 56.54,
    "width": 19.62,
    "height": 9.97
  },
  "map": {
    "left": 40.28,
    "top": 56.11,
    "width": 18.29,
    "height": 10.5
  },
  "gift": {
    "left": 65.14,
    "top": 55.9,
    "width": 19.24,
    "height": 10.82
  },
  "dress": {
    "left": 27.38,
    "top": 68.97,
    "width": 19.05,
    "height": 10.29
  },
  "manual": {
    "left": 53.38,
    "top": 69.29,
    "width": 19.24,
    "height": 10.29
  },
  "info": {
    "left": 43.81,
    "top": 80.93,
    "width": 12.38,
    "height": 7.82
  },
  "album": {
    "left": 38,
    "top": 80,
    "width": 24,
    "height": 13.5
  },
  "pix": {
    "left": 11.58,
    "top": 76.47,
    "width": 36.3,
    "height": 5.5
  },
  "pix2": {
    "left": 51.55,
    "top": 76.72,
    "width": 36.87,
    "height": 5.93
  },
  "voltarManual": {
    "left": 26.57,
    "top": 87.46,
    "width": 47.06,
    "height": 4.43
  },
  "voltarDress": {
    "left": 22.95,
    "top": 88.86,
    "width": 54.1,
    "height": 5.61
  },
  "voltarPresentes": {
    "left": 22.19,
    "top": 86.72,
    "width": 54.67,
    "height": 5.72
  },
  "contatoInfo": {
    "left": 37.83,
    "top": 66.96,
    "width": 57.11,
    "height": 10
  },
  "fecharInfo": {
    "left": 84,
    "top": 3,
    "width": 12,
    "height": 9
  },
  "contador": {
    "left": 20,
    "top": 46,
    "width": 60,
    "height": 9
  }
},
  // 11. COMO APARECEM BOTÕES DENTRO DAS ARTES (Voltar/Pix/Contato)
  // Se a arte já tiver "Voltar" desenhado, deixe falso.
  botoesNasArtes: {
    mostrarVoltar: false,
    mostrarPix: false,
    mostrarContatoInfo: false,
    mostrarFecharInfo: true
  },

  // 12. VISUAL INDIVIDUAL DE CADA BOTÃO (NÃO DESATIVA O CLIQUE)
  // "invisivel" = área clicável transparente sobre o botão pintado na arte.
  // "glass" = o navegador desenha o botão com efeito Liquid Glass.
  // "utilitario" = botão simples visível (bom para "Voltar" e "Copiar Pix").
  // Você pode alterar cada valor AQUI ou pelo editor ?editor=1.
  aparenciaBotoes: {
  "confirm": "invisivel",
  "map": "invisivel",
  "gift": "invisivel",
  "dress": "invisivel",
  "manual": "invisivel",
  "album": "invisivel",
  "info": "invisivel",
  "pix": "invisivel",
  "pix2": "invisivel",
  "voltarManual": "invisivel",
  "voltarDress": "invisivel",
  "voltarPresentes": "invisivel",
  "contatoInfo": "invisivel",
  "fecharInfo": "glass"
},

  // 13. TEXTOS
  textos: {
    abrir: "Toque para abrir",
    confirmar: "Confirmar presença",
    localizacao: "Localização",
    manual: "Manual do convidado",
    dresscode: "Dress code",
    presentes: "Presentes",
    album: "Álbum digital",
    info: "Informações",
    voltar: "Voltar",
    pularVideo: "Pular vídeo"
  }
};

