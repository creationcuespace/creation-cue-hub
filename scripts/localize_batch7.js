// Usage: node scripts/localize_batch7.js [--apply]
// Batch 7 Localization (5 apps, 30 listings):
//   CUE182, CUE176, CUE173, CUE172, CUE171 -> en-US, de-DE, ko-KR, it-IT, pl-PL, pt-BR
// Never overwrites existing localized listings. Dry-run by default.

const path = require('path');
const { google } = require('googleapis');

const BATCH7 = {
  'com.creation.cue182watchface': {
    'en-US': {
      title: 'Digital Watch Face CUE182',
      shortDescription: 'Modern industrial digital watch face with 5 complications & full AOD display.',
      fullDescription: `Compatible with Wear OS smartwatches (API Level 33+).

A powerful, modern digital watch face with an immersive industrial aesthetic and customizable data slots.

Key Features:
▸ 24-hour format or AM/PM (without leading zero, based on phone settings).
▸ Steps counter and distance in km or miles with progress bar.
▸ Battery power display with low-level alert and progress bar.
▸ 3 short text complications and 2 long text complications.
▸ Full Always-On Display (AOD).
▸ Multiple color themes available.

Need help?
Email: creationcuespace@gmail.com`
    },
    'de-DE': {
      title: 'Digitales Zifferblatt CUE182',
      shortDescription: 'Modernes digitales Industrie-Zifferblatt mit 5 Komplikationen & vollem AOD.',
      fullDescription: `Kompatibel mit Wear OS Smartwatches (API-Level 33+).

Ein kraftvolles, modernes digitales Zifferblatt im Industrial-Stil mit anpassbaren Datenfeldern.

Hauptmerkmale:
▸ 24-Stunden-Format oder AM/PM (ohne führende Null, gemäß Telefoneinstellungen).
▸ Schrittzähler und Distanz in km oder Meilen mit Fortschrittsbalken.
▸ Akkuanzeige mit Warnung bei niedrigem Stand und Fortschrittsbalken.
▸ 3 Kurztext- und 2 Langtext-Komplikationen.
▸ Volles Always-On Display (AOD).
▸ Mehrere Farbthemen verfügbar.

Hilfe & Support:
E-Mail: creationcuespace@gmail.com`
    },
    'ko-KR': {
      title: '디지털 워치페이스 CUE182',
      shortDescription: '강렬한 인더스트리얼 스타일 디지털 워치페이스: 5개 컴플리케이션 및 풀 AOD.',
      fullDescription: `Wear OS 스마트워치(API 레벨 33 이상)와 호환됩니다.

몰입감 있는 인더스트리얼 디자인과 커스텀 데이터 슬롯을 갖춘 현대적인 디지털 워치페이스입니다.

주요 기능:
▸ 24시간제 또는 AM/PM 형식(휴대폰 설정에 따라 자동 적용).
▸ 걸음 수 및 이동 거리(km/마일)와 진행 바 표시.
▸ 저전력 경고 및 진행 바가 있는 배터리 잔량 표시.
▸ 짧은 텍스트 3개 및 긴 텍스트 2개 컴플리케이션 지원.
▸ 풀 Always-On Display(AOD) 지원.
▸ 다양한 컬러 테마 제공.

문의:
이메일: creationcuespace@gmail.com`
    },
    'it-IT': {
      title: 'Quadrante Digitale CUE182',
      shortDescription: 'Quadrante digitale in stile industriale con 5 complicazioni e AOD completo.',
      fullDescription: `Compatibile con smartwatch Wear OS (API Level 33+).

Un quadrante digitale moderno e potente con estetica industriale e aree dati personalizzabili.

Caratteristiche principali:
▸ Formato 24 ore o AM/PM (senza zero iniziale, in base alle impostazioni del telefono).
▸ Contapassi e distanza in km o miglia con barra di avanzamento.
▸ Indicatore batteria con avviso di carica bassa e barra di avanzamento.
▸ 3 complicazioni di testo breve e 2 di testo lungo.
▸ Always-On Display (AOD) completo.
▸ Diversi temi di colore disponibili.

Supporto:
Email: creationcuespace@gmail.com`
    },
    'pl-PL': {
      title: 'Cyfrowa Tarcza CUE182',
      shortDescription: 'Nowoczesna cyfrowa tarcza w stylu industrialnym z 5 komplikacjami i pełnym AOD.',
      fullDescription: `Kompatybilna ze smartwatchami Wear OS (API Level 33+).

Nowoczesna cyfrowa tarcza o industrialnym wyglądzie z konfigurowalnymi polami danych.

Główne funkcje:
▸ Format 24-godzinny lub AM/PM (zgodnie z ustawieniami telefonu).
▸ Licznik kroków i dystans w km lub milach z paskiem postępu.
▸ Wskaźnik baterii z ostrzeżeniem o niskim poziomie i paskiem postępu.
▸ 3 komplikacje krótkiego tekstu i 2 długiego tekstu.
▸ Pełny tryb Always-On Display (AOD).
▸ Wiele motywów kolorystycznych.

Kontakt:
E-mail: creationcuespace@gmail.com`
    },
    'pt-BR': {
      title: 'Mostrador Digital CUE182',
      shortDescription: 'Mostrador digital industrial moderno com 5 complicações e AOD completo.',
      fullDescription: `Compatível com smartwatches Wear OS (API Level 33+).

Um mostrador digital moderno e marcante com visual industrial e áreas personalizáveis.

Principais recursos:
▸ Formato 24h ou AM/PM (conforme as configurações do telefone).
▸ Contador de passos e distância em km ou milhas com barra de progresso.
▸ Indicador de bateria com alerta de nível baixo e barra de progresso.
▸ 3 complicações de texto curto e 2 de texto longo.
▸ Always-On Display (AOD) completo.
▸ Múltiplos temas de cores disponíveis.

Suporte:
E-mail: creationcuespace@gmail.com`
    }
  },

  'com.creation.cue176watchface': {
    'en-US': {
      title: 'Hybrid Watch Face CUE176',
      shortDescription: 'Neon-glow hybrid watch face with heart rate, 4 complications & full AOD.',
      fullDescription: `Compatible with Wear OS smartwatches (API Level 33+).

A hybrid watch face featuring a neon glow, health tracking, and customizable text complications.

Key Features:
▸ 24-hour format or AM/PM (without leading zero, based on phone settings).
▸ Steps counter and distance in km or miles with progress bar.
▸ Battery power display with low-level alert and progress bar.
▸ Heart rate display with red marker for High/Low zones.
▸ 1 long text complication and 3 short text complications.
▸ Full Always-On Display (AOD).
▸ Multiple color themes available.

Need help?
Email: creationcuespace@gmail.com`
    },
    'de-DE': {
      title: 'Hybrid Zifferblatt CUE176',
      shortDescription: 'Hybrid-Zifferblatt im Neon-Look mit Herzfrequenz, 4 Komplikationen & AOD.',
      fullDescription: `Kompatibel mit Wear OS Smartwatches (API-Level 33+).

Ein Hybrid-Zifferblatt mit Neon-Glanz, Fitnessdaten und anpassbaren Text-Komplikationen.

Hauptmerkmale:
▸ 24-Stunden-Format oder AM/PM (ohne führende Null, gemäß Telefoneinstellungen).
▸ Schrittzähler und Distanz in km oder Meilen mit Fortschrittsbalken.
▸ Akkuanzeige mit Warnung bei niedrigem Stand und Fortschrittsbalken.
▸ Herzfrequenzanzeige mit roter Markierung für hohe/niedrige Bereiche.
▸ 1 Langtext- und 3 Kurztext-Komplikationen.
▸ Volles Always-On Display (AOD).
▸ Mehrere Farbthemen verfügbar.

Hilfe & Support:
E-Mail: creationcuespace@gmail.com`
    },
    'ko-KR': {
      title: '하이브리드 워치페이스 CUE176',
      shortDescription: '네온 글로우 하이브리드 워치페이스: 심박수, 4개 컴플리케이션 및 풀 AOD.',
      fullDescription: `Wear OS 스마트워치(API 레벨 33 이상)와 호환됩니다.

네온 글로우 스타일과 커스텀 텍스트 컴플리케이션을 갖춘 하이브리드 워치페이스입니다.

주요 기능:
▸ 24시간제 또는 AM/PM 형식(휴대폰 설정 연동).
▸ 걸음 수 및 이동 거리(km/마일)와 진행 바 표시.
▸ 저전력 경고 및 진행 바가 있는 배터리 잔량 표시.
▸ 높음/낮음 구간 빨간색 마커가 있는 심박수 표시.
▸ 긴 텍스트 1개 및 짧은 텍스트 3개 컴플리케이션 지원.
▸ 풀 Always-On Display(AOD) 지원.
▸ 다양한 컬러 테마 제공.

문의:
이메일: creationcuespace@gmail.com`
    },
    'it-IT': {
      title: 'Quadrante Ibrido CUE176',
      shortDescription: 'Quadrante ibrido con bagliore neon, battito cardiaco, 4 complicazioni e AOD.',
      fullDescription: `Compatibile con smartwatch Wear OS (API Level 33+).

Un quadrante ibrido con effetto neon e complicazioni di testo personalizzabili.

Caratteristiche principali:
▸ Formato 24 ore o AM/PM (senza zero iniziale, in base alle impostazioni del telefono).
▸ Contapassi e distanza in km o miglia con barra di avanzamento.
▸ Indicatore batteria con avviso di carica bassa e barra di avanzamento.
▸ Frequenza cardiaca con indicatore rosso per zone alte/basse.
▸ 1 complicazione di testo lungo e 3 di testo breve.
▸ Always-On Display (AOD) completo.
▸ Diversi temi di colore disponibili.

Supporto:
Email: creationcuespace@gmail.com`
    },
    'pl-PL': {
      title: 'Hybrydowa Tarcza CUE176',
      shortDescription: 'Hybrydowa tarcza z neonowym blaskiem, tętnem, 4 komplikacjami i pełnym AOD.',
      fullDescription: `Kompatybilna ze smartwatchami Wear OS (API Level 33+).

Hybrydowa tarcza z neonowym efektem oraz konfigurowalnymi komplikacjami tekstowymi.

Główne funkcje:
▸ Format 24-godzinny lub AM/PM (zgodnie z ustawieniami telefonu).
▸ Licznik kroków i dystans w km lub milach z paskiem postępu.
▸ Wskaźnik baterii z ostrzeżeniem o niskim poziomie i paskiem postępu.
▸ Tętno z czerwonym znacznikiem stref wysokich i niskich.
▸ 1 komplikacja długiego tekstu i 3 krótkiego tekstu.
▸ Pełny tryb Always-On Display (AOD).
▸ Wiele motywów kolorystycznych.

Kontakt:
E-mail: creationcuespace@gmail.com`
    },
    'pt-BR': {
      title: 'Mostrador Híbrido CUE176',
      shortDescription: 'Mostrador híbrido com brilho neon, batimentos, 4 complicações e AOD completo.',
      fullDescription: `Compatível com smartwatches Wear OS (API Level 33+).

Um mostrador híbrido com brilho neon e complicações de texto personalizáveis.

Principais recursos:
▸ Formato 24h ou AM/PM (conforme as configurações do telefone).
▸ Contador de passos e distância em km ou milhas com barra de progresso.
▸ Indicador de bateria com alerta de nível baixo e barra de progresso.
▸ Frequência cardíaca com marcador vermelho para zonas alta e baixa.
▸ 1 complicação de texto longo e 3 de texto curto.
▸ Always-On Display (AOD) completo.
▸ Múltiplos temas de cores disponíveis.

Suporte:
E-mail: creationcuespace@gmail.com`
    }
  },

  'com.creation.cue173watchface': {
    'en-US': {
      title: 'Hybrid Watch Face CUE173',
      shortDescription: 'Modern tactical hybrid watch face with 3 hand styles & 5 custom slots.',
      fullDescription: `Compatible with Wear OS smartwatches (API Level 33+).

A modern hybrid watch face with tactical data displays, selectable analog hands, and customizable complications.

Key Features:
▸ 24-hour format or AM/PM (without leading zero, based on phone settings).
▸ Three selectable analog hand styles (Theme, Light, or Dark).
▸ Steps counter and distance in km or miles with progress bar.
▸ Battery power display with charging indication, low-level alert, and progress bar.
▸ Heart rate display with red marker for high/low zones.
▸ 3 short text complications, 1 image shortcut, and 1 long text complication.
▸ Multiple color themes available.

Need help?
Email: creationcuespace@gmail.com`
    },
    'de-DE': {
      title: 'Hybrid Zifferblatt CUE173',
      shortDescription: 'Taktisches Hybrid-Zifferblatt mit 3 Zeigerstilen, Herzfrequenz & 5 Slots.',
      fullDescription: `Kompatibel mit Wear OS Smartwatches (API-Level 33+).

Ein modernes taktisches Hybrid-Zifferblatt mit wählbaren analogen Zeigern und anpassbaren Datenfeldern.

Hauptmerkmale:
▸ 24-Stunden-Format oder AM/PM (ohne führende Null, gemäß Telefoneinstellungen).
▸ Drei wählbare analoge Zeigerstile (Theme, Hell oder Dunkel).
▸ Schrittzähler und Distanz in km oder Meilen mit Fortschrittsbalken.
▸ Akkuanzeige mit Ladeanzeige, Warnung bei niedrigem Stand und Fortschrittsbalken.
▸ Herzfrequenzanzeige mit roter Markierung für hohe/niedrige Bereiche.
▸ 3 Kurztext-, 1 Langtext-Komplikation und 1 Bild-Verknüpfung.
▸ Mehrere Farbthemen verfügbar.

Hilfe & Support:
E-Mail: creationcuespace@gmail.com`
    },
    'ko-KR': {
      title: '하이브리드 워치페이스 CUE173',
      shortDescription: '택티컬 하이브리드 워치페이스: 3가지 시곗바늘 스타일 및 5개 커스텀 슬롯.',
      fullDescription: `Wear OS 스마트워치(API 레벨 33 이상)와 호환됩니다.

택티컬 데이터와 3가지 아날로그 바늘 스타일을 제공하는 모던 하이브리드 워치페이스입니다.

주요 기능:
▸ 24시간제 또는 AM/PM 형식(휴대폰 설정 연동).
▸ 3가지 아날로그 바늘 스타일 선택(테마, 라이트, 다크).
▸ 걸음 수 및 이동 거리(km/마일)와 진행 바 표시.
▸ 충전 표시, 저전력 경고 및 진행 바가 있는 배터리 잔량 표시.
▸ 높음/낮음 구간 빨간색 마커가 있는 심박수 표시.
▸ 짧은 텍스트 3개, 이미지 바로가기 1개, 긴 텍스트 1개 컴플리케이션 지원.
▸ 다양한 컬러 테마 제공.

문의:
이메일: creationcuespace@gmail.com`
    },
    'it-IT': {
      title: 'Quadrante Ibrido CUE173',
      shortDescription: 'Quadrante ibrido tattico con 3 stili lancette, battito e 5 complicazioni.',
      fullDescription: `Compatibile con smartwatch Wear OS (API Level 33+).

Un quadrante ibrido tattico moderno con lancette analogiche selezionabili e complicazioni personalizzabili.

Caratteristiche principali:
▸ Formato 24 ore o AM/PM (senza zero iniziale, in base alle impostazioni del telefono).
▸ Tre stili di lancette analogiche selezionabili (Tema, Chiaro o Scuro).
▸ Contapassi e distanza in km o miglia con barra di avanzamento.
▸ Indicatore batteria con stato di ricarica, avviso di carica bassa e barra di avanzamento.
▸ Frequenza cardiaca con indicatore rosso per zone alte/basse.
▸ 3 complicazioni di testo breve, 1 scorciatoia immagine e 1 complicazione di testo lungo.
▸ Diversi temi di colore disponibili.

Supporto:
Email: creationcuespace@gmail.com`
    },
    'pl-PL': {
      title: 'Hybrydowa Tarcza CUE173',
      shortDescription: 'Taktyczna tarcza hybrydowa z 3 stylami wskazówek, tętnem i 5 komplikacjami.',
      fullDescription: `Kompatybilna ze smartwatchami Wear OS (API Level 33+).

Nowoczesna taktyczna tarcza hybrydowa z wyborem stylu wskazówek i konfigurowalnymi polami.

Główne funkcje:
▸ Format 24-godzinny lub AM/PM (zgodnie z ustawieniami telefonu).
▸ Trzy style wskazówek analogowych (Motyw, Jasne lub Ciemne).
▸ Licznik kroków i dystans w km lub milach z paskiem postępu.
▸ Wskaźnik baterii ze stanem ładowania, ostrzeżeniem i paskiem postępu.
▸ Tętno z czerwonym znacznikiem stref wysokich i niskich.
▸ 3 komplikacje krótkiego tekstu, 1 skrót graficzny i 1 komplikacja długiego tekstu.
▸ Wiele motywów kolorystycznych.

Kontakt:
E-mail: creationcuespace@gmail.com`
    },
    'pt-BR': {
      title: 'Mostrador Híbrido CUE173',
      shortDescription: 'Mostrador híbrido tático com 3 estilos de ponteiros, batimentos e 5 slots.',
      fullDescription: `Compatível com smartwatches Wear OS (API Level 33+).

Um mostrador híbrido tático moderno com ponteiros analógicos selecionáveis e complicações personalizáveis.

Principais recursos:
▸ Formato 24h ou AM/PM (conforme as configurações do telefone).
▸ Três estilos de ponteiros analógicos (Tema, Claro ou Escuro).
▸ Contador de passos e distância em km ou milhas com barra de progresso.
▸ Indicador de bateria com carregamento, alerta de nível baixo e barra de progresso.
▸ Frequência cardíaca com marcador vermelho para zonas alta e baixa.
▸ 3 complicações de texto curto, 1 atalho de imagem e 1 complicação de texto longo.
▸ Múltiplos temas de cores disponíveis.

Suporte:
E-mail: creationcuespace@gmail.com`
    }
  },

  'com.creation.cue172watchface': {
    'en-US': {
      title: 'Digital Watch Face CUE172',
      shortDescription: 'Robust multi-layered digital watch face with custom complications & shortcuts.',
      fullDescription: `Compatible with Wear OS smartwatches (API Level 33+).

A highly customizable technical watch face with a robust multi-layered design and minimal mode option.

Key Features:
▸ 1 short text complication and 1 long text complication.
▸ 2 configurable app shortcuts.
▸ Optional bottom digital time display.
▸ Step counter in km or miles (can be disabled).
▸ Battery indicator with color-coded icon and low-battery warning.
▸ Heart rate indicator with red markers for high and low zones.
▸ Option to display only time and date for a clean look.
▸ Multiple color themes available.

Need help?
Email: creationcuespace@gmail.com`
    },
    'de-DE': {
      title: 'Digitales Zifferblatt CUE172',
      shortDescription: 'Robustes mehrschichtiges Digital-Zifferblatt mit Komplikationen & Shortcuts.',
      fullDescription: `Kompatibel mit Wear OS Smartwatches (API-Level 33+).

Ein vielseitig anpassbares technisches Zifferblatt im robusten Mehrschicht-Design.

Hauptmerkmale:
▸ 1 Kurztext-Komplikation und 1 Langtext-Komplikation.
▸ 2 konfigurierbare App-Verknüpfungen.
▸ Untere digitale Zeitanzeige kann ausgeblendet werden.
▸ Schrittzähler in km oder Meilen (deaktivierbar).
▸ Akkuanzeige mit farbigem Symbol und Warnung bei niedrigem Stand.
▸ Herzfrequenzanzeige mit roten Markierungen für hohe/niedrige Bereiche.
▸ Option zur reinen Zeit- und Datumsanzeige.
▸ Mehrere Farbthemen verfügbar.

Hilfe & Support:
E-Mail: creationcuespace@gmail.com`
    },
    'ko-KR': {
      title: '디지털 워치페이스 CUE172',
      shortDescription: '견고한 다층 디자인 디지털 워치페이스: 컴플리케이션, 바로가기 및 미니멀 모드.',
      fullDescription: `Wear OS 스마트워치(API 레벨 33 이상)와 호환됩니다.

견고한 다층 구조와 높은 커스터마이징 자유도를 갖춘 테크니컬 워치페이스입니다.

주요 기능:
▸ 짧은 텍스트 1개 및 긴 텍스트 1개 컴플리케이션 지원.
▸ 2개의 커스텀 앱 바로가기.
▸ 하단 디지털 시간 숨기기 가능.
▸ 걸음 수 및 이동 거리(km/마일, 끄기 가능).
▸ 잔량별 컬러 아이콘 및 저전력 경고가 있는 배터리 표시.
▸ 높음/낮음 구간 빨간색 마커가 있는 심박수 표시.
▸ 시간과 날짜만 깔끔하게 표시하는 모드 지원.
▸ 다양한 컬러 테마 제공.

문의:
이메일: creationcuespace@gmail.com`
    },
    'it-IT': {
      title: 'Quadrante Digitale CUE172',
      shortDescription: 'Quadrante digitale tecnico multistrato con complicazioni e scorciatoie.',
      fullDescription: `Compatibile con smartwatch Wear OS (API Level 33+).

Un quadrante tecnico altamente personalizzabile dal design robusto e multistrato.

Caratteristiche principali:
▸ 1 complicazione di testo breve e 1 di testo lungo.
▸ 2 scorciatoie app configurabili.
▸ Ora digitale inferiore nascondibile.
▸ Contapassi in km o miglia (disattivabile).
▸ Indicatore batteria con icona colorata e avviso di carica bassa.
▸ Frequenza cardiaca con indicatori rossi per zone alte e basse.
▸ Opzione per mostrare solo ora e data.
▸ Diversi temi di colore disponibili.

Supporto:
Email: creationcuespace@gmail.com`
    },
    'pl-PL': {
      title: 'Cyfrowa Tarcza CUE172',
      shortDescription: 'Solidna wielowarstwowa tarcza cyfrowa z komplikacjami i 2 skrótami.',
      fullDescription: `Kompatybilna ze smartwatchami Wear OS (API Level 33+).

Wysoce konfigurowalna tarcza techniczna o solidnej, wielowarstwowej konstrukcji.

Główne funkcje:
▸ 1 komplikacja krótkiego tekstu i 1 długiego tekstu.
▸ 2 konfigurowalne skróty do aplikacji.
▸ Możliwość ukrycia dolnego zegara cyfrowego.
▸ Licznik kroków w km lub milach (można wyłączyć).
▸ Wskaźnik baterii z kolorową ikoną i ostrzeżeniem o niskim poziomie.
▸ Tętno z czerwonymi znacznikami stref wysokich i niskich.
▸ Opcja wyświetlania tylko godziny i daty.
▸ Wiele motywów kolorystycznych.

Kontakt:
E-mail: creationcuespace@gmail.com`
    },
    'pt-BR': {
      title: 'Mostrador Digital CUE172',
      shortDescription: 'Mostrador digital técnico em camadas com complicações, atalhos e modo limpo.',
      fullDescription: `Compatível com smartwatches Wear OS (API Level 33+).

Um mostrador técnico altamente personalizável com design robusto em camadas.

Principais recursos:
▸ 1 complicação de texto curto e 1 de texto longo.
▸ 2 atalhos de aplicativo configuráveis.
▸ Hora digital inferior opcional.
▸ Contador de passos em km ou milhas (pode ser desativado).
▸ Indicador de bateria com ícone colorido e alerta de nível baixo.
▸ Frequência cardíaca com marcadores vermelhos para zonas alta e baixa.
▸ Opção para exibir apenas hora e data.
▸ Múltiplos temas de cores disponíveis.

Suporte:
E-mail: creationcuespace@gmail.com`
    }
  },

  'com.creation.cue171watchface': {
    'en-US': {
      title: 'Digital Watch Face CUE171',
      shortDescription: 'Symmetrical tactical watch face with layered gauges, moon phase & full AOD.',
      fullDescription: `Compatible with Wear OS smartwatches (API Level 33+).

A symmetrical circular watch face with layered gauges, tactical styling, and customizable complications.

Key Features:
▸ 12/24-hour format (automatically syncs with phone settings).
▸ Step counter and distance in km or miles with progress bar (toggleable).
▸ Days until the full moon indicator (toggleable).
▸ Battery level progress bar with low-power alerts.
▸ Heart rate monitor with visual markers for High/Low zones.
▸ 1 short text and 1 long text custom complication.
▸ 2 invisible app shortcuts.
▸ Full Always-On Display (AOD) support.
▸ Multiple color themes for personalization.

Need help?
Email: creationcuespace@gmail.com`
    },
    'de-DE': {
      title: 'Digitales Zifferblatt CUE171',
      shortDescription: 'Symmetrisches taktisches Zifferblatt mit Anzeigen, Mondphase & vollem AOD.',
      fullDescription: `Kompatibel mit Wear OS Smartwatches (API-Level 33+).

Ein symmetrisches rundes Zifferblatt mit geschichteten Anzeigen und taktischem Look.

Hauptmerkmale:
▸ 12/24-Stunden-Format (synchronisiert sich automatisch mit dem Telefon).
▸ Schrittzähler und Distanz in km oder Meilen mit Fortschrittsbalken (umschaltbar).
▸ Anzeige der Tage bis zum Vollmond (umschaltbar).
▸ Akku-Fortschrittsbalken mit Warnung bei niedrigem Stand.
▸ Herzfrequenzmesser mit visuellen Markierungen für hohe/niedrige Bereiche.
▸ 1 Kurztext- und 1 Langtext-Komplikation.
▸ 2 unsichtbare App-Verknüpfungen.
▸ Volle Always-On Display (AOD) Unterstützung.
▸ Mehrere Farbthemen zur Personalisierung.

Hilfe & Support:
E-Mail: creationcuespace@gmail.com`
    },
    'ko-KR': {
      title: '디지털 워치페이스 CUE171',
      shortDescription: '대칭형 택티컬 워치페이스: 다층 게이지, 보름달 카운트다운 및 풀 AOD 지원.',
      fullDescription: `Wear OS 스마트워치(API 레벨 33 이상)와 호환됩니다.

다층 게이지와 택티컬 스타일을 갖춘 대칭형 원형 워치페이스입니다.

주요 기능:
▸ 12/24시간 형식(휴대폰 설정 자동 동기화).
▸ 걸음 수 및 이동 거리(km/마일) 목표 진행 바(켜기/끄기 가능).
▸ 보름달까지 남은 일수 표시(켜기/끄기 가능).
▸ 저전력 경고가 있는 배터리 잔량 진행 바.
▸ 높음/낮음 구간 시각 마커가 있는 심박수 모니터.
▸ 짧은 텍스트 1개 및 긴 텍스트 1개 컴플리케이션 지원.
▸ 2개의 투명 앱 바로가기.
▸ 풀 Always-On Display(AOD) 지원.
▸ 다양한 컬러 테마 제공.

문의:
이메일: creationcuespace@gmail.com`
    },
    'it-IT': {
      title: 'Quadrante Digitale CUE171',
      shortDescription: 'Quadrante tattico simmetrico con indicatori, luna piena e AOD completo.',
      fullDescription: `Compatibile con smartwatch Wear OS (API Level 33+).

Un quadrante circolare simmetrico con indicatori a strati e stile tattico.

Caratteristiche principali:
▸ Formato 12/24 ore (sincronizzato automaticamente con il telefono).
▸ Contapassi e distanza in km o miglia con barra obiettivo (attivabile/disattivabile).
▸ Indicatore giorni alla luna piena (attivabile/disattivabile).
▸ Barra di avanzamento batteria con avvisi di carica bassa.
▸ Cardiofrequenzimetro con indicatori visivi per zone alte/basse.
▸ 1 complicazione di testo breve e 1 di testo lungo.
▸ 2 scorciatoie app invisibili.
▸ Supporto completo Always-On Display (AOD).
▸ Diversi temi di colore per la personalizzazione.

Supporto:
Email: creationcuespace@gmail.com`
    },
    'pl-PL': {
      title: 'Cyfrowa Tarcza CUE171',
      shortDescription: 'Symetryczna tarcza taktyczna ze wskaźnikami, fazą księżyca i pełnym AOD.',
      fullDescription: `Kompatybilna ze smartwatchami Wear OS (API Level 33+).

Symetryczna okrągła tarcza z warstwowymi wskaźnikami i taktycznym wyglądem.

Główne funkcje:
▸ Format 12/24-godzinny (automatyczna synchronizacja z telefonem).
▸ Licznik kroków i dystans w km lub milach z paskiem celu (można przełączać).
▸ Wskaźnik dni do pełni księżyca (można przełączać).
▸ Pasek poziomu baterii z ostrzeżeniami o niskim poziomie.
▸ Pulsometr z wizualnymi znacznikami stref wysokich/niskich.
▸ 1 komplikacja krótkiego tekstu i 1 długiego tekstu.
▸ 2 niewidoczne skróty do aplikacji.
▸ Pełna obsługa Always-On Display (AOD).
▸ Wiele motywów kolorystycznych.

Kontakt:
E-mail: creationcuespace@gmail.com`
    },
    'pt-BR': {
      title: 'Mostrador Digital CUE171',
      shortDescription: 'Mostrador tático simétrico com medidores em camadas, lua cheia e AOD completo.',
      fullDescription: `Compatível com smartwatches Wear OS (API Level 33+).

Um mostrador circular simétrico com medidores em camadas e visual tático.

Principais recursos:
▸ Formato 12/24h (sincroniza automaticamente com o telefone).
▸ Contador de passos e distância em km ou milhas com barra de meta (alternável).
▸ Indicador de dias até a lua cheia (alternável).
▸ Barra de nível de bateria com alertas de carga baixa.
▸ Monitor cardíaco com marcadores visuais para zonas alta e baixa.
▸ 1 complicação de texto curto e 1 de texto longo.
▸ 2 atalhos de aplicativo invisíveis.
▸ Suporte completo a Always-On Display (AOD).
▸ Múltiplos temas de cores para personalização.

Suporte:
E-mail: creationcuespace@gmail.com`
    }
  }
};

function validate(pkg, lang, body) {
  if (body.title.length > 30) {
    throw new Error(`${pkg} [${lang}] title too long (${body.title.length} > 30): "${body.title}"`);
  }
  if (body.shortDescription.length > 80) {
    throw new Error(`${pkg} [${lang}] shortDescription too long (${body.shortDescription.length} > 80): "${body.shortDescription}"`);
  }
  if (body.fullDescription.length > 4000) {
    throw new Error(`${pkg} [${lang}] fullDescription too long (${body.fullDescription.length} > 4000)`);
  }
}

async function main() {
  const apply = process.argv.includes('--apply');
  console.log(apply ? '=== BATCH 7 APPLY MODE ===' : '=== BATCH 7 DRY RUN MODE ===');

  const auth = new google.auth.GoogleAuth({
    keyFile: path.join(process.cwd(), 'play-credentials.json'),
    scopes: ['https://www.googleapis.com/auth/androidpublisher'],
  });
  const play = google.androidpublisher({ version: 'v3', auth });

  let total = 0;
  for (const [pkg, langMap] of Object.entries(BATCH7)) {
    let editId = null;
    try {
      const { data: edit } = await play.edits.insert({ packageName: pkg });
      editId = edit.id;
      const { data } = await play.edits.listings.list({ packageName: pkg, editId });
      const listings = data.listings || [];
      const existing = new Set(listings.map(l => l.language));
      const baseEn = listings.find(l => l.language === 'en-GB') || listings.find(l => l.language === 'en-US') || listings[0];

      const toCreate = [];
      for (const [lang, tr] of Object.entries(langMap)) {
        if (!existing.has(lang)) {
          const body = { ...tr };
          if (baseEn && baseEn.video) body.video = baseEn.video;
          validate(pkg, lang, body);
          toCreate.push({ lang, body });
        }
      }

      if (toCreate.length === 0) {
        console.log(`  [SKIP] ${pkg} — all target languages already exist.`);
        await play.edits.delete({ packageName: pkg, editId });
        editId = null;
        continue;
      }

      console.log(`  [${apply ? 'PUSH' : 'PLAN'}] ${pkg} -> adding: ${toCreate.map(x => `${x.lang} (${x.body.title.length}c/${x.body.shortDescription.length}c)`).join(', ')}`);

      if (apply) {
        for (const item of toCreate) {
          await play.edits.listings.update({ packageName: pkg, editId, language: item.lang, requestBody: item.body });
        }
        await play.edits.commit({ packageName: pkg, editId });
        editId = null;
        console.log(`    ✅ Committed ${toCreate.length} listing(s) for ${pkg}`);
      } else {
        await play.edits.delete({ packageName: pkg, editId });
        editId = null;
      }
      total += toCreate.length;
    } catch (e) {
      console.error(`  ❌ Error on ${pkg}: ${e.message}`);
      if (editId) {
        try { await play.edits.delete({ packageName: pkg, editId }); } catch {}
      }
    }
  }
  console.log(`\nDone! Total listings ${apply ? 'committed' : 'planned'}: ${total}`);
}

main().catch(e => { console.error(e); process.exit(1); });
