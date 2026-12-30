import libraryOrganizer from "../images/pt-BR/library-organizer.webp";
import nextTrack from "../images/pt-BR/next-track.webp";
import playlistPlayer from "../images/pt-BR/playlist-player.webp";
import spectrumQuality from "../images/pt-BR/spectrum-quality.webp";
import tagFixer from "../images/pt-BR/tag-fixer.webp";
import trackHub from "../images/pt-BR/track-hub.webp";
import trackHubActions from "../images/pt-BR/track-hub-actions.webp";
import trackSections from "../images/pt-BR/track-sections.webp";
import trackSectionsCues from "../images/pt-BR/track-sections-cues.webp";
import transitions from "../images/pt-BR/transitions.webp";
import volumeNormalizer from "../images/pt-BR/volume-normalizer.webp";
import type { DocContent } from "../types";

// Names in ** are the app's own (src/locales/pt-BR in beat-encoder-utilities):
// when the app renames one, change it here and in en-US.ts.
const content: DocContent = {
  ui: {
    name: "Documentação",
    overview: "Visão geral",
    pages: "Todas as páginas",
    onThisPage: "Nesta página",
    previous: "Anterior",
    next: "Próxima",
    pro: "Pro",
    note: "Bom saber",
    warning: "Atenção",
    help: "Não achou a resposta?",
    helpLink: "Escreva pra gente",
    zoom: "Ampliar",
    close: "Fechar",
  },
  groups: {
    start: "Comece aqui",
    tracks: "Prepare suas tracks",
    mix: "Mix Studio",
    reference: "Referência",
  },
  pages: {
    overview: {
      title: "Documentação",
      summary: "Como deixar cada track pronta pra tocar, montar seus sets e mandar tudo pra sua biblioteca de DJ com o Beat Encoder Utilities.",
      sections: [
        {
          id: "start",
          title: "Primeira vez aqui?",
          blocks: [
            "Instale o app, escolha sua pasta de músicas e faça a primeira análise. Leva poucos minutos, e nada muda nos seus arquivos sem o seu ok.",
            { cards: ["install", "first-steps"] },
          ],
        },
        {
          id: "tracks",
          title: "Prepare suas tracks",
          blocks: [
            "Quatro ferramentas acham o que há de errado numa track e corrigem. O Track Hub, em beta, junta todas numa tela só.",
            { cards: ["track-hub", "library-organizer", "tag-fixer", "spectrum-quality", "track-sections", "volume-normalizer"] },
          ],
        },
        {
          id: "mix",
          title: "Monte e leve seu set",
          blocks: [
            "No Mix Studio você monta playlists, ouve como duas tracks combinam, toca o set inteiro e grava o resultado na sua biblioteca de DJ.",
            { cards: ["playlists", "next-track", "transitions", "sync", "export-m3u8"] },
          ],
        },
        {
          id: "reference",
          title: "Consulte",
          blocks: [{ cards: ["search", "settings", "plans", "troubleshooting"] }],
        },
      ],
    },

    install: {
      title: "Instale o app",
      summary: "Baixe o Beat Encoder Utilities para Mac ou Windows e entre na sua conta.",
      sections: [
        {
          id: "mac",
          title: "Instalar no Mac",
          blocks: [
            {
              steps: [
                "Vá em [Download](/#download) e escolha **Processadores Apple** se o seu Mac tem chip M, ou **Processadores Intel** se é mais antigo. O menu Apple, em **Sobre Este Mac**, mostra qual é o seu.",
                "Abra o arquivo baixado e arraste o app para **Aplicativos**.",
                "Abra o app. Na primeira vez, o macOS pode avisar que o desenvolvedor não foi identificado. Nesse caso, feche o aviso, abra os **Ajustes do Sistema**, depois **Privacidade e Segurança**, e escolha **Abrir Mesmo Assim**.",
              ],
            },
          ],
        },
        {
          id: "windows",
          title: "Instalar no Windows",
          blocks: [
            "O jeito mais simples é a Microsoft Store: ela escolhe a versão certa pro seu computador e mantém o app atualizado.",
            {
              steps: [
                "Vá em [Download](/#download) e escolha **Baixar na Microsoft Store**.",
                "Se preferir o instalador, escolha **Processadores Intel ou AMD** (a maioria dos computadores) ou **Processadores ARM** e abra o arquivo baixado.",
                "O Windows SmartScreen pode mostrar um aviso sobre o instalador. Escolha **Mais informações** e depois **Executar assim mesmo**. A versão da Store não mostra esse aviso.",
              ],
            },
          ],
        },
        {
          id: "sign-in",
          title: "Entrar na conta",
          blocks: [
            "O app precisa de uma conta, mesmo no plano gratuito. Ela é criada na primeira vez que você entra.",
            {
              steps: [
                "Escolha **Continuar com Google**, ou digite seu email e peça um link.",
                "Termine no navegador. Se você pediu um link, abra-o no mesmo computador.",
                "Volte pro app. Ele abre sozinho quando o login termina.",
              ],
            },
            { note: "Se você comprou o Pro, entre com o mesmo email que usou na compra. É assim que a licença encontra você." },
          ],
        },
        {
          id: "update",
          title: "Atualizar o app",
          blocks: [
            "Quando sai uma versão nova, o app mostra **Atualização disponível**. Escolha **Baixar a nova versão** e instale por cima da antiga. Sua biblioteca, análises e playlists continuam lá. A versão da Microsoft Store se atualiza sozinha.",
          ],
        },
      ],
    },

    "first-steps": {
      title: "Primeiros passos",
      summary: "Escolha sua pasta de músicas, faça a varredura e confira as primeiras tracks.",
      sections: [
        {
          id: "folder",
          title: "1. Escolha sua pasta de músicas",
          blocks: [
            "Todas as ferramentas trabalham dentro de uma pasta, com tudo o que há nas subpastas. O app lê arquivos FLAC, MP3, AIFF, WAV e M4A.",
            {
              steps: [
                "Abra **Configurações** na barra lateral.",
                "Em **Pasta Raiz de Músicas**, escolha **Procurar** e selecione a pasta onde estão suas músicas.",
              ],
            },
            { note: "Ainda não quer usar a biblioteca inteira? Copie algumas tracks pra uma pasta nova e teste ali. Você pode trocar de pasta quando quiser." },
          ],
        },
        {
          id: "scan",
          title: "2. Faça a varredura",
          blocks: [
            {
              steps: [
                "Abra **Espectro & Qualidade** na barra lateral.",
                "Escolha **Sincronizar & Varrer Biblioteca**. O app lista as tracks da sua pasta. Ele só lê os arquivos, não muda nada.",
              ],
            },
            "Faça isso de novo sempre que adicionar música, pra que as tracks novas apareçam em todo o app.",
          ],
        },
        {
          id: "analyze",
          title: "3. Analise algumas tracks",
          blocks: [
            {
              steps: [
                "Escolha **Selecionar Vários** e marque algumas tracks.",
                "Escolha **Analisar selecionados**. Você pode continuar usando o app enquanto isso, ou escolher **Parar**.",
                "Leia o **Veredito de Qualidade** de cada track. A página [Espectro & Qualidade](/documentation/spectrum-quality/) explica o que cada um quer dizer.",
              ],
            },
          ],
        },
        {
          id: "next",
          title: "4. Decida o que vem depois",
          blocks: [
            {
              list: [
                "Arquivos espalhados por todo lado? [Organize suas pastas](/documentation/library-organizer/).",
                "Artista Desconhecido em tudo? [Corrija suas tags](/documentation/tag-fixer/).",
                "Algumas tracks bem mais altas que outras? [Nivele o volume](/documentation/volume-normalizer/).",
                "Tudo em ordem e uma gig chegando? [Monte uma playlist](/documentation/playlists/).",
              ],
            },
          ],
        },
        {
          id: "safe",
          title: "O que o app faz com seus arquivos",
          blocks: [
            {
              list: [
                "Varrer, analisar e ouvir nunca mudam um arquivo.",
                "Pastas, tags, volume e cues só mudam depois que você vê o que vai acontecer e confirma.",
                "Sua música fica no seu computador. Nada é enviado.",
                "As análises ficam numa pasta chamada **.beat-encoder-utilities** dentro da sua pasta de músicas. Deixe ela lá: é dela também que o app precisa pra desfazer mudanças de pasta.",
              ],
            },
            { warning: "O app pode mover e regravar arquivos, então tenha um backup da sua biblioteca, como com qualquer ferramenta desse tipo." },
          ],
        },
      ],
    },

    "track-hub": {
      title: "Track Hub",
      summary: "Todas as suas tracks numa tela, com o que ainda falta em cada uma.",
      sections: [
        {
          id: "turn-on",
          title: "Ative o Track Hub",
          blocks: [
            "O Track Hub está em beta, então começa desligado.",
            {
              steps: [
                "Abra **Configurações** e ative **Usar o Track Hub**.",
                "O Track Hub entra no lugar das quatro ferramentas na barra lateral, e o app passa a abrir nele. As ferramentas continuam lá, em **Ferramentas completas**.",
              ],
            },
          ],
        },
        {
          id: "find",
          title: "Veja o que precisa de ajuste",
          blocks: [
            {
              steps: [
                "Escolha **Sincronizar & Varrer Biblioteca** se você adicionou música.",
                "Olhe os números no topo. Escolha um deles pra listar só aquelas tracks.",
              ],
            },
            {
              table: {
                head: ["Número", "O que reúne"],
                rows: [
                  ["**Não analisadas**", "Tracks ainda sem veredito de qualidade"],
                  ["**Loudness fora do alvo**", "Tracks longe do alvo que você escolheu no Normalizador de Volume"],
                  ["**Problemas de tags**", "Tracks com uma tag ausente ou genérica que o app sabe sugerir"],
                  ["**Para organizar**", "Tracks que não estão onde a sua estrutura de pastas manda"],
                ],
              },
            },
            {
              image: {
                src: trackHub,
                width: 2232,
                height: 1416,
                alt: "O Track Hub com cinco números no alto: 24 faixas, 6 não analisadas, 14 com loudness fora do alvo, 4 com problemas de tags e 10 para organizar. A lista de tracks vem abaixo.",
                caption: "Os números são botões: escolha **Problemas de tags** e a lista mostra só essas tracks.",
              },
            },
            "Escolha o título de uma coluna pra ordenar, ou **Filtros** pra reduzir a lista. A busca aceita as mesmas palavras [do resto do app](/documentation/search/). Escolha uma track pra ver os detalhes à direita.",
          ],
        },
        {
          id: "fix",
          title: "Corrija as tracks que você escolher",
          blocks: [
            {
              steps: [
                "Marque as tracks em que quer trabalhar.",
                "Escolha **Analisar**, **Corrigir tags**, **Normalizar** ou **Organizar** na barra que aparece.",
                "Confira o que a janela propõe e confirme.",
              ],
            },
            {
              image: {
                src: trackHubActions,
                width: 2232,
                height: 1006,
                alt: "Três tracks marcadas na lista do Track Hub. Acima dela, uma barra diz 3 faixas selecionadas e tem os botões Analisar, Corrigir tags, Normalizar e Organizar.",
                caption: "Com tracks marcadas, a barra com as quatro ações aparece acima da lista.",
              },
            },
            "**Normalizar** faz parte do Pro.",
            { note: "**Problemas de tags** e **Para organizar** são contados depois de uma varredura. Depois de corrigir, escolha **Sincronizar & Varrer Biblioteca** de novo pra atualizar os números." },
          ],
        },
      ],
    },

    "library-organizer": {
      title: "Organizador de Biblioteca",
      summary: "Leve arquivos soltos pra pastas em ordem, veja o plano antes e desfaça se mudar de ideia.",
      sections: [
        {
          id: "organize",
          title: "Organize sua biblioteca",
          blocks: [
            {
              steps: [
                "Abra o **Organizador de Biblioteca**.",
                "Monte a **Estrutura de Pastas**. Adicione **Gênero**, **Artista**, **Ano**, **Mês** ou **Álbum** e arraste pra ordenar. O primeiro é a pasta de fora. A linha **Prévia** mostra um exemplo.",
                "Pra organizar só os arquivos soltos e não mexer nas subpastas, ative **Só arquivos da raiz**.",
                "Escolha **Pré-visualizar Plano de Organização**. Nada é movido ainda.",
                "Confira o **Plano de Movimentação**. Cada linha mostra onde o arquivo está e pra onde iria. Escolha uma linha pra ver os detalhes.",
                "Escolha **Executar** pra mover os arquivos.",
              ],
            },
            {
              image: {
                src: libraryOrganizer,
                width: 1872,
                height: 916,
                alt: "O Plano de Movimentação com dez arquivos. Cada linha tem o lugar atual de um arquivo e, em azul, o novo, como Tech House/Corda Norte/2024. O botão Executar fica acima da lista.",
                caption: "O novo lugar de cada arquivo aparece em azul. Os dois que iriam para uma pasta **Unknown Artist** precisam ter as tags corrigidas primeiro.",
              },
            },
            "Os nomes dos arquivos não mudam, só a pasta. As pastas que ficam vazias são removidas.",
            { note: "As pastas vêm das tags dos seus arquivos. Se muitas tracks fossem parar numa pasta Unknown, [corrija as tags](/documentation/tag-fixer/) primeiro." },
          ],
        },
        {
          id: "undo",
          title: "Desfaça uma organização",
          blocks: [
            {
              steps: [
                "Logo depois de mover, escolha **Desfazer este lote**.",
                "Mais tarde, abra **Organizações aplicadas**, ache a organização e escolha **Reverter**.",
              ],
            },
            "Isso também funciona quando você para no meio do caminho.",
          ],
        },
        {
          id: "conflicts",
          title: "Quando um arquivo é bloqueado",
          blocks: [
            "Se já existe um arquivo com o mesmo nome no destino, a linha aparece como **Bloqueado** e o seu arquivo fica onde está. Nada é sobrescrito.",
            {
              steps: [
                "Escolha **Mostrar só conflitos**.",
                "Se os dois arquivos têm o mesmo tamanho, escolha **Verificar duplicata** pra comparar.",
                "Se o conteúdo é idêntico, você pode apagar a cópia extra com **Apagar este arquivo**. Se é diferente, fique com os dois.",
              ],
            },
            { warning: "Apagar uma duplicata é definitivo. É a única coisa no Organizador que não dá pra desfazer." },
          ],
        },
        {
          id: "various-artists",
          title: "Esvazie a pasta Various Artists",
          pro: true,
          blocks: [
            "Ative **Mover VAs para Artistas** antes de pré-visualizar. Cada arquivo em Various Artists vai pro artista listado que tem pelo menos duas tracks na sua biblioteca. Se houver empate, ou se ninguém tiver duas, o arquivo fica onde está.",
          ],
        },
      ],
    },

    "tag-fixer": {
      title: "Corretor de Tags",
      summary: "Complete artista, título, álbum, gênero e ano, com a sua aprovação em cada um.",
      sections: [
        {
          id: "fix",
          title: "Corrija tags ausentes",
          blocks: [
            {
              steps: [
                "Abra o **Corretor de Tags**.",
                "Em **Campos**, deixe marcado só o que você quer corrigir.",
                "Escolha **Buscar Tags Ausentes**. Nada é gravado ainda.",
                "Confira as **Correções Propostas**. Cada uma mostra o valor atual, a sugestão e de onde ela veio. Pra corrigir uma sugestão, digite por cima. Desmarque os arquivos em que não quer mexer.",
                "Escolha **Aplicar** pra gravar as tags.",
              ],
            },
            {
              image: {
                src: tagFixer,
                width: 1872,
                height: 1030,
                alt: "Correções Propostas para três arquivos. Cada campo tem o valor atual riscado, a sugestão numa caixa de texto e uma etiqueta com a origem: arquivo, pasta ou normalizado.",
                caption: "O valor antigo aparece riscado, dá pra editar a sugestão, e a etiqueta à direita diz [de onde ela veio](#sources).",
              },
            },
            "Seus arquivos ficam onde estão, com os mesmos nomes.",
            { warning: "Não há botão pra desfazer mudanças de tags, então confira a lista antes de aplicar." },
          ],
        },
        {
          id: "sources",
          title: "De onde vêm as sugestões",
          blocks: [
            "O app procura tags vazias ou genéricas, como Artista Desconhecido, e descobre um valor no seu próprio computador. Ele não consulta nada na internet.",
            {
              table: {
                head: ["Origem", "O que quer dizer"],
                rows: [
                  ["**arquivo**", "Lido de um nome como Artista - Título"],
                  ["**pasta**", "Lido da pasta onde o arquivo está, para o álbum"],
                  ["**normalizado**", "A tag existia, mas bagunçada: uma data completa vira o ano, techno vira Techno"],
                ],
              },
            },
            { note: "Arquivos com nome Artista - Título dão os melhores resultados. Um arquivo chamado Track 07 não tem o que ler, então fica sem sugestão de título." },
          ],
        },
        {
          id: "several-artists",
          title: "Tracks com vários artistas",
          pro: true,
          blocks: [
            "Ative **Agrupar tags de vários artistas em um só** pra manter só o artista com mais tracks na sua biblioteca. Desativado, a sugestão lista todos os artistas do nome do arquivo, separados por vírgula.",
          ],
        },
      ],
    },

    "spectrum-quality": {
      title: "Espectro & Qualidade",
      summary: "Descubra o que cada arquivo realmente entrega, seja qual for o rótulo.",
      sections: [
        {
          id: "analyze",
          title: "Analise suas tracks",
          blocks: [
            {
              steps: [
                "Abra **Espectro & Qualidade** e escolha **Sincronizar & Varrer Biblioteca**.",
                "Escolha **Selecionar Vários**, marque as tracks ou use **Selecionar todas**, e escolha **Analisar selecionados**.",
                "Pra analisar uma track só, abra o menu **Ações da Faixa** dela e escolha **Analisar Áudio**.",
              ],
            },
            "No plano gratuito, os resultados são temporários. O Pro guarda tudo de uma sessão pra outra.",
          ],
        },
        {
          id: "verdicts",
          title: "O que os vereditos querem dizer",
          blocks: [
            {
              table: {
                head: ["Veredito", "O que quer dizer"],
                rows: [
                  ["**Master Lossless Legítimo**", "O som completo que um arquivo lossless promete"],
                  ["**MP3 320 kbps Autêntico**", "Um 320 kbps de verdade"],
                  ["**MP3 Autêntico de Alta Taxa**", "Um MP3 honesto, mostrado com o bitrate dele"],
                  ["**Incerto (Corte Fraco nos Agudos)**", "Um MP3 com pouco agudo pra ter certeza. Não é acusação: tracks filtradas e a cappellas costumam cair aqui"],
                  ["**Possível Transcode (~320k)**", "Provavelmente um MP3 de 320 kbps salvo como lossless"],
                  ["**Possível Transcode (~192k)**", "Provavelmente feito a partir de um arquivo de 192 a 256 kbps"],
                  ["**Falso Transcode (Corte em 128k)**", "Feito a partir de um arquivo de baixa qualidade. Vale trocar por outro"],
                ],
              },
            },
            "Cada track também recebe uma pontuação de 0 a 100 e um selo: **HQ**, **Bom**, **Regular** ou **Baixo**. Uma track com clipping não passa de **Bom**. O volume nunca muda a pontuação.",
            { note: "O veredito é uma estimativa feita a partir do próprio som. Ouça antes de apagar qualquer coisa." },
          ],
        },
        {
          id: "spectrogram",
          title: "Veja uma track de perto",
          blocks: [
            {
              steps: [
                "Abra o menu **Ações da Faixa** e escolha **Ver Espectrograma**.",
                "O tempo corre da esquerda pra direita e os agudos ficam em cima; mais claro é mais alto. Um teto reto, sem nada acima, é a marca de uma fonte comprimida.",
                "Arraste as duas pontas de **Janela do Espectro** pra olhar um trecho da track.",
                "Leia **O que fazer** pra ver a correção sugerida e escolha **Entender a avaliação** pra saber de onde saiu a pontuação.",
              ],
            },
            {
              image: {
                src: spectrumQuality,
                width: 1880,
                height: 868,
                alt: "Espectrograma de um arquivo FLAC. O som termina numa linha reta perto de 16,8 kHz, e acima dela só há preto.",
                caption: "Este FLAC foi feito a partir de um MP3 de 128 kbps. O som para de repente perto de 16,8 kHz; num arquivo lossless legítimo, ele vai quase até o alto.",
              },
            },
            {
              table: {
                head: ["Medida", "O que observar"],
                rows: [
                  ["**Frequência de Corte**", "Até onde o som chega. Acima de 20,5 kHz é o certo pra lossless; cerca de 20 kHz, pra um MP3 de 320 kbps"],
                  ["**True Peak**", "O instante mais alto. Vermelho é clipping: a onda foi cortada. Âmbar é um pico entre amostras, e o arquivo está íntegro"],
                  ["**Loudness Integrado**", "O volume geral, comparado com o seu alvo no [Normalizador de Volume](/documentation/volume-normalizer/)"],
                ],
              },
            },
          ],
        },
        {
          id: "bpm-key",
          title: "BPM e tom",
          blocks: [
            "O app usa o BPM e o tom das suas tags. Se a track não tem, ele estima a partir do áudio e avisa que é uma estimativa. Os tons aparecem com o código Camelot, como 8A.",
          ],
        },
        {
          id: "relocate",
          title: "Resolva arquivos movidos ou sumidos",
          blocks: [
            "Se você moveu arquivos fora do app, escolha **Relocalizar Arquivos Ausentes**. O app procura por eles na sua pasta de músicas e reconecta os que achar. Os que não achar saem da lista do app. Nenhum arquivo de música é apagado.",
          ],
        },
      ],
    },

    "track-sections": {
      title: "Seções da faixa e cues",
      summary: "Veja onde estão a intro, os breakdowns e os drops, e transforme as sugestões em memory cues.",
      sections: [
        {
          id: "sections",
          title: "Veja como a track é construída",
          blocks: [
            {
              steps: [
                "[Analise a track](/documentation/spectrum-quality/#analyze).",
                "Abra o espectrograma dela. As seções ficam logo abaixo, de **Intro** a **Outro**.",
                "Escolha uma seção pra tocar a partir dali.",
              ],
            },
            {
              image: {
                src: trackSections,
                width: 1880,
                height: 1008,
                alt: "Um espectrograma com uma barra colorida abaixo que divide a track em intro, groove, breakdown, build-up, drop, segundo breakdown, build-up, segundo drop e outro. O início de cada parte está listado sob a barra.",
                caption: "A barra colorida acompanha o espectrograma. Abaixo dela ficam o início de cada seção e os pontos de entrada e saída.",
              },
            },
            "Contas gratuitas veem os nomes das seções. Os tempos, e tocar a partir delas, fazem parte do Pro.",
            { note: "As seções são estimativas, então nomes e tempos podem estar errados. Se a track mostra **Analise de novo para ver as seções**, ela foi analisada por uma versão antiga do app." },
          ],
        },
        {
          id: "cues",
          title: "Aceite os cues sugeridos",
          pro: true,
          blocks: [
            "**Cues sugeridos** marca onde entrar e sair no mix, o primeiro drop, o breakdown principal e o drop principal.",
            {
              steps: [
                "Na mesma janela, toque um cue sugerido pra ouvir onde ele cai.",
                "Se estiver fora do lugar, mova com **Um compasso antes** ou **Um compasso depois**.",
                "Escolha **Aceitar**. Ele passa a mostrar **Aguardando sincronização**. **Desfazer** volta atrás.",
                "[Sincronize](/documentation/sync/) pra levar os cues aceitos à sua biblioteca de DJ como memory cues.",
              ],
            },
            {
              image: {
                src: trackSectionsCues,
                width: 1872,
                height: 262,
                alt: "Lista de cinco cues sugeridos com seus tempos: ponto de entrada, primeiro drop, breakdown principal, drop principal e ponto de saída. O primeiro drop foi aceito e mostra Aguardando sincronização, com o botão Desfazer; os outros têm o botão Aceitar.",
                caption: "Aqui o primeiro drop foi aceito. As setas ao lado do tempo movem o cue um compasso.",
              },
            },
            "Os cues que você já tem nunca são alterados. Uma track aceita até dez memory cues; se já estiver cheia, a janela de sincronização mostra quais ainda estão esperando.",
          ],
        },
        {
          id: "off",
          title: "Desative",
          blocks: ["Se você não usa as seções, desative **Seções da faixa** em **Configurações**. O app para de procurar e esconde tudo. Os cues que você já aceitou ainda vão na próxima sincronização."],
        },
      ],
    },

    "volume-normalizer": {
      title: "Normalizador de Volume",
      summary: "Deixe todas as tracks no mesmo volume e compare o antes e o depois.",
      sections: [
        {
          id: "target",
          title: "Escolha um alvo",
          pro: true,
          blocks: [
            "O Normalizador de Volume inteiro faz parte do Pro. Escolha um dos **Presets de Alvo**; o app usa esse alvo sempre que avalia o volume.",
            {
              table: {
                head: ["Alvo", "Loudness", "Teto de pico", "Pra quê"],
                rows: [
                  ["**DJ Master**", "−9 LUFS", "−0,1 dBFS", "Clubs e sets"],
                  ["**Streaming**", "−14 LUFS", "−1 dBFS", "Plataformas de streaming"],
                  ["**Conservador**", "−16 LUFS", "−2 dBFS", "Música clássica, ambiente e acústica"],
                ],
              },
            },
            "Uma track a até 1 dB do alvo não precisa de correção.",
          ],
        },
        {
          id: "level",
          title: "Nivele suas tracks",
          blocks: [
            {
              steps: [
                "[Analise as tracks](/documentation/spectrum-quality/#analyze) primeiro, pra que o app conheça o volume delas.",
                "Abra o **Normalizador de Volume**. A coluna **Correção** diz o que cada track precisa.",
                "Escolha um filtro, como **Baixar** ou **Subir**. Ele seleciona essas tracks e ajusta o modo certo.",
                "Confira a seleção e aplique. Arquivos FLAC, WAV e AIFF vão pra **Revisão pendente**; MP3s mudam na hora.",
                "Analise de novo as tracks alteradas no seu software de DJ, pra que o ganho automático dele acompanhe o novo volume.",
              ],
            },
            {
              image: {
                src: volumeNormalizer,
                width: 2272,
                height: 1494,
                alt: "A lista de tracks do Normalizador de Volume, com loudness, true peak e a coluna Correção. Uma track diz Reparar clipping, depois Ganho; três dizem Ganho com um valor em dB; três dizem Nada a fazer.",
                caption: "Os filtros ficam acima da lista, cada um com seu número de tracks. A coluna **Correção** traz a resposta pra cada uma.",
              },
            },
          ],
        },
        {
          id: "modes",
          title: "Os modos de correção",
          blocks: [
            {
              table: {
                head: ["Modo", "Arquivos", "O que faz"],
                rows: [
                  ["**Ganho (arquivos lossless)**", "FLAC, WAV, AIFF", "Sobe ou baixa a track sem mexer na dinâmica. Um teto de pico pode parar antes do alvo"],
                  ["**Ganho MP3 sem perdas**", "MP3", "Muda o volume em passos de 1,5 dB, sem perder qualidade. **Reverter ganho** volta atrás"],
                  ["**Reparar Clipping**", "FLAC, WAV, AIFF", "Repara clipping leve. Faça isso antes do Ganho. Recusa tracks danificadas demais"],
                ],
              },
            },
            "**Ficar mais alta limitando os picos** leva a track ao alvo quando os picos atrapalham. Isso reduz a dinâmica, por isso fica desligado até você ativar.",
            "Arquivos M4A podem ser analisados, mas não corrigidos, porque isso custaria qualidade.",
          ],
        },
        {
          id: "review",
          title: "Ouça e depois confirme",
          blocks: [
            "Os arquivos lossless são processados numa pasta separada. Os originais não mudam até você confirmar.",
            {
              steps: [
                "Vá em **Revisão pendente** e escolha **Carregar player A/B** numa track.",
                "Alterne entre **Original** e **Processado**. Escolha **Níveis igualados** pra comparar a qualidade sem a diferença de volume.",
                "Escolha **Confirmar** pra substituir o original, ou **Descartar** pra jogar fora o arquivo processado.",
              ],
            },
            { warning: "Confirmar substitui o arquivo original, e não dá pra desfazer isso no app." },
          ],
        },
      ],
    },

    playlists: {
      title: "Playlists",
      summary: "Veja as playlists da sua biblioteca de DJ, edite, monte as suas e ouça como um set.",
      sections: [
        {
          id: "open",
          title: "Abra suas playlists",
          blocks: [
            {
              steps: [
                "Abra seu software de DJ pelo menos uma vez neste computador, pra que ele tenha uma biblioteca.",
                "Abra o **Mix Studio**. As playlists da sua biblioteca de DJ ficam à esquerda, abaixo de **Suas playlists**.",
                "Escolha uma pra ver as tracks e dê play em qualquer uma pra [ouvir a playlist dali em diante](/documentation/playlists/#play). **Atualizar** lê a biblioteca de novo.",
              ],
            },
            {
              table: {
                head: ["Situação", "O que quer dizer"],
                rows: [
                  ["**Na biblioteca**", "O arquivo está na sua pasta de músicas"],
                  ["**Fora da biblioteca**", "O arquivo existe, mas fora da sua pasta de músicas"],
                  ["**Movido**", "O arquivo não está mais onde a sua biblioteca de DJ diz, e o app o achou em outro lugar"],
                  ["**Arquivo ausente**", "O arquivo não foi encontrado"],
                  ["**Streaming**", "Uma track de um serviço de streaming, sem arquivo"],
                ],
              },
            },
          ],
        },
        {
          id: "build",
          title: "Monte uma playlist",
          blocks: [
            {
              steps: [
                "Escolha **Nova Playlist** em **Suas playlists** e dê um nome a ela.",
                "Escolha **Adicionar faixas**. Busque na sua biblioteca ou filtre por tom, BPM, gênero e ano.",
                "Marque as tracks e escolha **Adicionar**.",
                "Arraste as tracks pra colocar em ordem. **Faixas compatíveis**, abaixo da lista, [ajuda a achar a próxima](/documentation/next-track/).",
              ],
            },
            "Suas playlists ficam no app até você [sincronizar](/documentation/sync/) ou [exportar](/documentation/export-m3u8/).",
            { note: "Falta uma track em **Adicionar faixas**? Escolha antes **Sincronizar & Varrer Biblioteca** em **Espectro & Qualidade**." },
          ],
        },
        {
          id: "edit",
          title: "Edite uma playlist da sua biblioteca de DJ",
          blocks: [
            "Você pode adicionar, remover, reordenar, renomear, duplicar e excluir. Sua biblioteca de DJ não muda até você [sincronizar](/documentation/sync/); até lá, a playlist editada fica marcada e pode voltar a ser como era.",
            "**Copiar para minhas playlists** cria uma cópia separada pra você mexer. Playlists inteligentes são preenchidas pelas próprias regras, então aqui são só leitura, mas dá pra copiar.",
          ],
        },
        {
          id: "play",
          title: "Ouça a playlist inteira",
          blocks: [
            {
              steps: [
                "Dê play na track em que você quer começar. Ela toca do início, e as seguintes vêm depois, na ordem.",
                "Use o player na parte de baixo do app pra pausar, pra avançar ou voltar dentro da track, ou pra ir pra **Faixa anterior** ou pra **Próxima faixa**.",
                "Veja em **A seguir**, no player, qual track vem depois e como ela entra.",
              ],
            },
            {
              image: {
                src: playlistPlayer,
                width: 2352,
                height: 1180,
                alt: "Uma playlist no Mix Studio com a terceira track, Salt Lanterns, tocando. O player embaixo tem o botão de tocar, Anterior, Próxima, o botão Mixar, o texto A seguir: Warm Static, mix salvo, e uma barra pra avançar ou voltar na track.",
                caption: "O player embaixo: Salt Lanterns está tocando, e a seguir vem Warm Static, com a transição salva pras duas.",
              },
            },
            "A música continua quando você abre outra playlist ou outra página do app. Uma prévia que você toca em outro lugar pausa o player; dê play nele pra continuar.",
            "Você pode mudar a playlist enquanto ela toca, e o player segue a ordem nova. Uma track sem arquivo, como as de um serviço de streaming, é pulada, e o player diz qual foi.",
          ],
        },
        {
          id: "mix",
          title: "Mixe as tracks enquanto tocam",
          pro: true,
          blocks: [
            "Com **Mixar** ligado no player, cada track é mixada na seguinte. Ele começa ligado toda vez que você abre o app. Depois do nome da próxima track, o player diz como ela entra:",
            {
              list: [
                "**mix salvo**: você salvou uma [transição](/documentation/transitions/) pra essas duas tracks, e ela toca como você salvou.",
                "**mix padrão**: você não salvou nenhuma, então o app mixa as duas como a tela de transição as abriria: em 16 compassos, ou 8 se não houver espaço, com **Fade** e **Troca de graves** ligados.",
                "**sem mix**: a próxima track começa quando esta termina. O player dá o motivo.",
              ],
            },
            "No mix, a track que entra toca no BPM da outra. Depois ela volta pro próprio BPM ao longo de 8 compassos.",
            {
              table: {
                head: ["Motivo de não ter mix", "O que quer dizer"],
                rows: [
                  ["**sem grade de batidas**", "Uma das duas tracks não foi analisada no seu software de DJ. Analise por lá, depois feche o player e dê play de novo"],
                  ["**andamentos muito distantes**", "A diferença de BPM passa de 6%, mesmo na metade ou no dobro do tempo"],
                  ["**curta demais**", "Uma das duas não tem espaço pra um mix de 8 compassos"],
                  ["**colide com o último mix**", "Este mix começaria antes de o anterior terminar"],
                  ["**já passou do início**", "A track já passou do ponto em que o mix começaria, por exemplo porque você avançou nela"],
                  ["**Mixar está desligado**", "Escolha **Mixar** no player pra ligar"],
                ],
              },
            },
            "No plano gratuito, não dá pra ligar **Mixar**, e as tracks tocam uma depois da outra.",
          ],
        },
        {
          id: "moved",
          title: "Reconecte tracks que mudaram de lugar",
          blocks: [
            {
              steps: [
                "Abra uma playlist com tracks marcadas como **Movido**.",
                "Escolha **Realocar** numa delas, ou realoque todas as faixas movidas de uma vez.",
                "[Sincronize](/documentation/sync/). Cada track aponta pro lugar novo e mantém cues e histórico, em todas as playlists que a têm.",
              ],
            },
          ],
        },
      ],
    },

    "next-track": {
      title: "Ache a próxima track",
      summary: "Receba sugestões da sua própria biblioteca que combinam em BPM e tom.",
      sections: [
        {
          id: "find",
          title: "Veja as sugestões",
          blocks: [
            {
              steps: [
                "Abra uma playlist no **Mix Studio** e escolha uma track.",
                "Olhe **Faixas compatíveis** abaixo da lista. As melhores vêm primeiro.",
                "Escolha pra onde vai a energia com os botões abaixo do título.",
                "Escolha **Adicionar depois** pra colocar a sugestão logo depois da track que você escolheu.",
              ],
            },
            {
              image: {
                src: nextTrack,
                width: 2188,
                height: 1202,
                alt: "Uma playlist no Mix Studio com a segunda track, Salt Lanterns em 9A, marcada. Abaixo, Faixas compatíveis lista sugestões com BPM, tom, tamanho da intro e o botão Adicionar depois.",
                caption: "Sugestões para uma track em 9A a 123 BPM: primeiro o mesmo tom, depois os tons vizinhos.",
              },
            },
            "Dê play numa sugestão pra ouvir só ela. Se uma playlist estava tocando, ela para.",
            "Uma sugestão fica a até 6% do BPM, ou encaixa na metade ou no dobro do tempo. A track escolhida precisa ter BPM e tom, das tags ou de uma [análise](/documentation/spectrum-quality/#bpm-key).",
          ],
        },
        {
          id: "energy",
          title: "Os movimentos de energia",
          blocks: [
            "Os tons são escritos como na roda Camelot. Os exemplos partem de uma track em 8A.",
            {
              table: {
                head: ["Movimento", "De 8A para", "Quando usar"],
                rows: [
                  ["**Todas compatíveis**", "Melhor tom primeiro", "Todas as tracks num BPM compatível"],
                  ["**Diagonal**", "9B ou 7B", "Uma mudança de clima que ainda combina, mais clara ou mais escura"],
                  ["**+2 Aumento de energia**", "10A", "Uma subida clara pro auge da pista. Faça a transição curta"],
                  ["**−2 Queda de energia**", "6A", "Pra baixar a energia"],
                  ["**+7 Subida de semitom**", "3A", "A maior subida. Poucas notas combinam, então corte rápido"],
                  ["**−7 Descida de semitom**", "1A", "O inverso de +7, também pra um corte rápido"],
                ],
              },
            },
            { note: "Escolha **+2** ou **+7** uma segunda vez pra ter o inverso." },
          ],
        },
        {
          id: "intro",
          title: "Intros longas e curtas",
          pro: true,
          blocks: ["As sugestões também mostram **Intro longa** ou **Intro curta**, pra você saber quanto espaço tem pra mixar. Aparece nas tracks analisadas com **Seções da faixa** ativado."],
        },
      ],
    },

    transitions: {
      title: "Transições",
      summary: "Alinhe duas tracks compasso a compasso, ouça as duas juntas e guarde o que funciona.",
      sections: [
        {
          id: "need",
          title: "Antes de começar",
          pro: true,
          blocks: [
            "A tela de transição faz parte do Pro. Ela usa a grade de batidas do seu software de DJ, então as duas tracks precisam estar na sua biblioteca de DJ e já analisadas por lá. Se uma não estiver, o app diz por quê e ainda pode tocar uma depois da outra.",
          ],
        },
        {
          id: "line-up",
          title: "Alinhe duas tracks",
          blocks: [
            {
              steps: [
                "No **Mix Studio**, escolha uma track e abra uma das **Faixas compatíveis**. Ou escolha o botão redondo entre duas tracks de uma playlist.",
                "A track que sai fica em cima, e a que entra, embaixo. Arraste qualquer uma, ou use os botões, até os drops baterem.",
                "Escolha uma **Sobreposição** de 8, 16 ou 32 compassos.",
                "Escolha o botão redondo de tocar, **Ouvir as duas**. A track que entra vai pro BPM da outra, sem mudar o tom.",
              ],
            },
            {
              image: {
                src: transitions,
                width: 1992,
                height: 868,
                alt: "A tela de transição com Salt Lanterns saindo em cima e Warm Static entrando embaixo. Linhas azuis marcam uma sobreposição de 16 compassos. Na primeira metade a track que entra vai subindo, e na segunda a que sai vai baixando. Uma linha tracejada marca o meio, onde os graves passam de uma track pra outra. Triângulos coloridos marcam os memory cues das duas tracks, e os oito últimos compassos da sobreposição estão em vermelho.",
                caption: "A sobreposição fica entre as linhas azuis, e os graves trocam de track na tracejada. Os triângulos são memory cues. As faixas finas mostram as duas tracks inteiras, com a sobreposição em destaque.",
              },
            },
            { note: "Os kicks não batem, mesmo com os compassos alinhados? A grade deve estar contando a partir da batida errada. Em **Mover por**, escolha **Batidas** e mova a track uma batida por vez." },
          ],
        },
        {
          id: "memory-cues",
          title: "Comece num memory cue",
          blocks: [
            "Os memory cues que a track tem na sua biblioteca de DJ aparecem marcados nas formas de onda, cada um com sua cor. Passe o mouse numa marca pra ver o nome, o compasso e o tempo do cue.",
            "Clique numa marca pra começar ali a sobreposição daquela track. Hot cues não aparecem.",
          ],
        },
        {
          id: "bass",
          title: "Evite o choque de graves",
          blocks: [
            "Os compassos em que os graves das duas tracks tocam juntos aparecem em vermelho.",
            {
              list: [
                "**Troca de graves** passa os graves de uma track pra outra no meio da sobreposição, pra nunca tocarem ao mesmo tempo.",
                "**Fade** sobe a track que entra na primeira metade e baixa a que sai na segunda.",
              ],
            },
            "Os dois começam ligados. Desligue um pra ouvir a diferença que ele faz.",
          ],
        },
        {
          id: "keep",
          title: "Salve e adicione cues",
          blocks: [
            {
              steps: [
                "Escolha **Salvar**. A transição estará lá sempre que essas duas tracks se encontrarem nessa ordem, em qualquer playlist, e você a ouve quando [toca a playlist inteira](/documentation/playlists/#mix).",
                "Escolha **Adicionar cues** pra marcar onde a transição começa e, com **Troca de graves** ligada, onde os graves trocam de track, nas duas tracks.",
                "[Sincronize](/documentation/sync/) pra gravar na sua biblioteca de DJ como memory cues. Os nomes são em inglês: o começo se chama **Outro Mix start** na track que sai e **Intro Mix start** na que entra. O outro cue se chama **Bass swap** nas duas.",
              ],
            },
            "Até sincronizar, **Desfazer cues** remove os que estão esperando. Os que já estão na sua biblioteca de DJ nunca são alterados, então remova esses no seu software de DJ. Cues sincronizados antes da versão 0.4.1 mantêm os nomes antigos.",
          ],
        },
      ],
    },

    sync: {
      title: "Sincronize com sua biblioteca de DJ",
      summary: "Grave playlists, arquivos movidos e cues na sua biblioteca de DJ, com um backup antes.",
      sections: [
        {
          id: "sync",
          title: "Sincronize suas mudanças",
          blocks: [
            {
              steps: [
                "Feche seu software de DJ. A sincronização não roda com ele aberto.",
                "No **Mix Studio**, escolha o botão de sincronizar no canto superior direito.",
                "Leia a lista do que vai mudar: playlists, tracks e cues.",
                "Escolha **Fazer backup e sincronizar**.",
                "Abra seu software de DJ e confira o resultado.",
              ],
            },
            "As playlists que você criou no app vão pra uma pasta chamada **Beat Encoder**. As que você editou são atualizadas onde estão.",
            "No plano gratuito, cada sincronização conta nas suas [10 sincronizações e exportações](/documentation/plans/).",
          ],
        },
        {
          id: "safe",
          title: "Como sua biblioteca fica protegida",
          blocks: [
            {
              list: [
                "Sua biblioteca de DJ é copiada antes de cada sincronização. O app mostra onde está a cópia e guarda as dez últimas.",
                "As mudanças entram todas de uma vez e depois são conferidas. Se algo não bater, o backup é restaurado.",
                "Os cues que você já tem nunca são alterados nem removidos.",
              ],
            },
          ],
        },
        {
          id: "problems",
          title: "Se não der pra sincronizar",
          blocks: [
            {
              table: {
                head: ["O que aparece", "O que fazer"],
                rows: [
                  ["O botão está desativado", "Não há nada pra sincronizar, ou nenhuma pasta de músicas foi escolhida em **Configurações**"],
                  ["O app pede pra fechar seu software de DJ", "Encerre-o por completo e tente de novo"],
                  ["O app diz que seu software de DJ não foi fechado corretamente", "Abra, feche normalmente e tente de novo"],
                  ["A versão ainda não é compatível", "Sua biblioteca não foi alterada. [Exporte suas playlists](/documentation/export-m3u8/) e conte pra gente qual é a sua versão"],
                  ["Alguns cues continuam esperando", "A janela mostra o motivo de cada um: a track não está na sua biblioteca de DJ, não tem grade de batidas ou já tem dez memory cues"],
                ],
              },
            },
          ],
        },
      ],
    },

    "export-m3u8": {
      title: "Exporte uma playlist",
      summary: "Salve qualquer playlist como arquivo M3U8 para outros softwares de DJ e players.",
      sections: [
        {
          id: "export",
          title: "Exporte como M3U8",
          blocks: [
            {
              steps: [
                "Abra a playlist no **Mix Studio** e escolha **Exportar M3U8**.",
                "Escolha o tipo de **Caminhos** (veja abaixo).",
                "Escolha **Escolher arquivo e exportar** e defina onde salvar.",
                "Abra ou importe o arquivo no outro programa.",
              ],
            },
            "O arquivo guarda a lista, não a música. Tracks de streaming ficam de fora, porque não têm arquivo. No plano gratuito, cada exportação conta nas suas [10 sincronizações e exportações](/documentation/plans/).",
          ],
        },
        {
          id: "paths",
          title: "Quais caminhos escolher",
          blocks: [
            {
              table: {
                head: ["Caminhos", "Escolha quando"],
                rows: [
                  ["**Absolutos**", "A música vai ficar onde está, neste computador"],
                  ["**Relativos**", "A playlist e a música viajam juntas, por exemplo num pendrive que você usa no Mac e no Windows"],
                ],
              },
            },
            { note: "Num pendrive, salve o arquivo da playlist na mesma unidade da música. Tracks em outra unidade mantêm o caminho completo e não serão encontradas em outro computador." },
          ],
        },
      ],
    },

    search: {
      title: "Busca e filtros",
      summary: "Ache qualquer track por nome, qualidade, formato ou números.",
      sections: [
        {
          id: "basics",
          title: "Busque por palavras",
          blocks: ["Digite parte do artista, título, álbum ou nome do arquivo em **Espectro & Qualidade** ou no **Track Hub**. Todas as palavras precisam bater, e pequenos erros de digitação são aceitos. Use aspas pra manter uma frase junta: `\"dark side\"`."],
        },
        {
          id: "filters",
          title: "Busque por campo",
          blocks: [
            "Escreva o campo em inglês, dois pontos e o valor, sem espaço entre eles. **Filtros avançados**, em Espectro & Qualidade, e **Filtros**, no Track Hub, oferecem os mesmos campos num formulário.",
            {
              table: {
                head: ["Digite", "Pra achar"],
                rows: [
                  ["`artist:tessel`", "Tracks desse artista. Também `title:` e `album:`"],
                  ["`format:flac`", "Um tipo de arquivo"],
                  ["`status:pending`", "Tracks ainda não analisadas. `status:analyzed` acha as outras"],
                  ["`quality:lossless`", "Arquivos legítimos, incluindo MP3s de alta qualidade"],
                  ["`quality:fake`", "Todos os possíveis transcodes"],
                  ["`quality:uncertain`", "Tracks com o veredito Incerto"],
                  ["`quality:clipped`", "Tracks com clipping"],
                  ["`bitrate:320`", "Um bitrate exato, em kbps"],
                  ["`score:>70`", "Pontuação acima de 70"],
                  ["`cutoff:<16000`", "Som que para abaixo de 16 kHz. O valor é em Hz"],
                  ["`peak:>-0.1`", "Picos acima de −0,1 dBFS"],
                ],
              },
            },
          ],
        },
        {
          id: "combine",
          title: "Combine",
          blocks: [
            {
              list: [
                "Separe valores com vírgula pra aceitar qualquer um: `format:flac,wav`",
                "Adicione outro campo pra reduzir a lista: `artist:tessel quality:lossless`",
                "Use um hífen pra um intervalo: `bitrate:192-320`",
                "Use >, >=, < ou <= pra um limite: `score:>=85`",
              ],
            },
          ],
        },
      ],
    },

    settings: {
      title: "Configurações",
      summary: "O que faz cada opção da tela de Configurações.",
      sections: [
        {
          id: "options",
          title: "As opções",
          blocks: [
            {
              table: {
                head: ["Opção", "O que faz"],
                rows: [
                  ["**Idioma do Aplicativo**", "Inglês ou português do Brasil"],
                  ["**Aparência**", "Claro, escuro ou igual ao sistema"],
                  ["**Barra lateral**", "Nomes completos, ou uma barra fina só com ícones"],
                  ["**Pasta Raiz de Músicas**", "A pasta em que todas as ferramentas trabalham"],
                  ["**Usar o Track Hub**", "Coloca o [Track Hub](/documentation/track-hub/) no lugar das quatro ferramentas"],
                  ["**Seções da faixa**", "Liga ou desliga as [seções e os cues sugeridos](/documentation/track-sections/)"],
                  ["**Conta e Licença**", "Seu plano, este dispositivo e a opção de sair"],
                  ["**Diagnóstico do Motor de Áudio**", "Mostra se o FFmpeg, o motor de áudio que vem com o app, está funcionando"],
                ],
              },
            },
            { note: "Trocar a **Pasta Raiz de Músicas** interrompe o que estiver rodando na antiga. Cada pasta guarda as próprias análises e playlists, então elas voltam quando você voltar pra ela." },
          ],
        },
        {
          id: "diagnostics",
          title: "Exporte o diagnóstico",
          blocks: [
            "Se algo der errado, esse arquivo ajuda a gente a descobrir por quê.",
            {
              steps: [
                "Abra **Configurações** e escolha **Exportar diagnóstico**.",
                "Escolha onde salvar o arquivo .zip.",
                "Mande pra [beat.encoder@gmail.com](mailto:beat.encoder@gmail.com) e conte o que aconteceu.",
              ],
            },
            "Senhas e dados de login nos formatos usuais são removidos. Nomes de arquivos e caminhos de pastas permanecem, então olhe o conteúdo antes se isso for importante pra você.",
          ],
        },
      ],
    },

    plans: {
      title: "Planos e conta",
      summary: "O que é grátis, o que é do Pro e como funciona sua licença.",
      sections: [
        {
          id: "compare",
          title: "Gratuito e Pro",
          blocks: [
            {
              table: {
                head: ["Recurso", "Gratuito", "Pro"],
                rows: [
                  ["Varrer e pré-visualizar", "Ilimitado", "Ilimitado"],
                  ["Organizador de Biblioteca", "1.000 arquivos no total", "Ilimitado"],
                  ["Corretor de Tags", "1.000 arquivos no total", "Ilimitado"],
                  ["Mover VAs para Artistas, agrupar vários artistas", "—", "Incluído"],
                  ["Espectro & Qualidade", "Ilimitado, resultados temporários", "Ilimitado, resultados salvos"],
                  ["Seções da faixa e cues sugeridos", "Só os nomes", "Incluído"],
                  ["Normalizador de Volume", "—", "Incluído"],
                  ["Playlists e faixas compatíveis", "Incluído", "Incluído"],
                  ["Ouvir a playlist inteira", "Uma track depois da outra", "Com mix"],
                  ["Transições", "—", "Incluído"],
                  ["Sincronizações e exportações M3U8", "10 no total", "Ilimitado"],
                  ["Computadores", "Um por vez", "Até 3"],
                ],
              },
            },
            "Pra ver quanto você já usou, abra **Configurações**, depois **Conta e Licença**, e escolha **Ver uso**. Os preços estão na [página de preços](/pricing/).",
          ],
        },
        {
          id: "upgrade",
          title: "Passe pro Pro",
          blocks: [
            {
              steps: [
                "Vá na [página de preços](/pricing/), ou escolha **Comprar Pro** em **Configurações**.",
                "Pague com o mesmo email da sua conta Beat Encoder.",
                "No app, abra **Configurações** e escolha **Atualizar status da licença**. A licença pode levar alguns minutos pra chegar.",
              ],
            },
            "O Pro é um pagamento único, sem assinatura. Vale pra versão principal atual, com 12 meses de atualizações, e essa versão continua funcionando depois disso. Você pode pedir [reembolso](/refunds/) em até 14 dias.",
          ],
        },
        {
          id: "computers",
          title: "Mude de computador",
          blocks: [
            {
              list: [
                "No Pro, entre na conta no computador novo e escolha **Ativar este dispositivo**. Se já houver três em uso, abra **Configurações** num que você não usa mais e escolha **Desativar este dispositivo**.",
                "No plano gratuito, entre na conta no computador novo e ela passa pra lá. Depois de mudar, é preciso esperar 3 dias pra mudar de novo.",
              ],
            },
          ],
        },
        {
          id: "offline",
          title: "Use sem internet",
          blocks: ["O app funciona sem internet, mas confere sua conta de vez em quando. Contas gratuitas precisam se conectar pelo menos a cada 7 dias, e também pra mover arquivos ou gravar tags. O Pro funciona por até 28 dias entre uma conferência e outra."],
        },
      ],
    },

    troubleshooting: {
      title: "Solução de problemas",
      summary: "Respostas pros problemas mais comuns.",
      sections: [
        {
          id: "wont-open",
          title: "O app não abre na primeira vez",
          blocks: ["Seu sistema deve estar avisando sobre um app que ele não conhece. Veja como abrir [no Mac](/documentation/install/#mac) ou [no Windows](/documentation/install/#windows)."],
        },
        {
          id: "pro-missing",
          title: "Comprei o Pro, mas o app mostra Gratuito",
          blocks: [
            {
              steps: [
                "Em **Configurações**, confira se **Conectado como** mostra o email que você usou na compra. Se não, saia e entre com esse email.",
                "Escolha **Atualizar status da licença**.",
                "Continua Gratuito depois de alguns minutos? [Escreva pra gente](mailto:beat.encoder@gmail.com) com o número do pedido.",
              ],
            },
          ],
        },
        {
          id: "another-device",
          title: "O app diz que estou conectado em outro dispositivo",
          blocks: ["Contas gratuitas funcionam em um computador por vez. Escolha **Usar neste dispositivo** pra trazer a conta pra cá. Se você mudou há pouco tempo, a mensagem mostra a data em que dá pra mudar de novo."],
        },
        {
          id: "tracks-missing",
          title: "Algumas tracks não aparecem",
          blocks: [
            {
              list: [
                "Confira se elas estão dentro da **Pasta Raiz de Músicas** mostrada em **Configurações**.",
                "Escolha **Sincronizar & Varrer Biblioteca** em **Espectro & Qualidade**.",
                "Limpe a busca e os filtros.",
                "Confira o formato: o app lê FLAC, MP3, AIFF, WAV e M4A.",
              ],
            },
          ],
        },
        {
          id: "analysis-gone",
          title: "Minhas análises sumiram",
          blocks: ["No plano gratuito, os resultados são temporários. No Pro eles são salvos, mas a track precisa de uma nova análise se outro programa mudou o arquivo, por exemplo ao editar as tags."],
        },
        {
          id: "library-not-found",
          title: "O Mix Studio não acha minha biblioteca de DJ",
          blocks: ["Abra seu software de DJ uma vez neste computador, feche e escolha **Atualizar** no **Mix Studio**. Se o seu software não for compatível, você ainda pode montar playlists no app e [exportar como M3U8](/documentation/export-m3u8/)."],
        },
        {
          id: "no-transition",
          title: "Uma transição não toca",
          blocks: ["As duas tracks precisam de grade de batidas e forma de onda do seu software de DJ. O app diz em qual delas falta algo. Adicione essa track à sua biblioteca de DJ, analise por lá e escolha **Atualizar**."],
        },
        {
          id: "no-mix",
          title: "A playlist toca sem mixar",
          blocks: ["Olhe o player: depois de **sem mix** ele dá o motivo. Mixar faz parte do Pro e precisa das duas tracks analisadas no seu software de DJ. Veja [o que cada motivo quer dizer](/documentation/playlists/#mix)."],
        },
        {
          id: "file-in-use",
          title: "Não dá pra gravar tags ou volume",
          blocks: ["Outro programa deve estar usando o arquivo. Pare a reprodução em qualquer player, feche seu software de DJ e tente de novo."],
        },
        {
          id: "contact",
          title: "Outra coisa",
          blocks: ["Escreva pra [beat.encoder@gmail.com](mailto:beat.encoder@gmail.com). Conte o que você estava fazendo e anexe o arquivo de [Exportar diagnóstico](/documentation/settings/#diagnostics)."],
        },
      ],
    },
  },
};

export default content;
