// Usage: node scripts/localize_listings.js [--apply]
// Adds missing en-US listings for Top 10 + CUE180/181, plus full 5-language
// localization (de-DE, ko-KR, it-IT, pl-PL, pt-BR) for CUE180 & CUE181.
// Never overwrites existing localized listings. Dry-run by default.

const path = require('path');
const { google } = require('googleapis');

const EN_US_TARGETS = [
  'com.creation.cue166watchface',
  'com.creation.cue116watchface',
  'com.creation.cue175watchface',
  'com.creation.cue142watchface',
  'com.creation.cue174watchface',
  'com.creation.cue003watchface',
  'com.creation.cue177watchface',
  'com.creation.cue151watchface',
  'com.creation.cue110watchface',
  'com.creation.cue180watchface',
  'com.creation.cue181watchface',
];

const EXTRA_TRANSLATIONS = {
  'com.creation.cue180watchface': {
    'de-DE': {
      title: 'Digitales Zifferblatt CUE180',
      shortDescription: 'Modernes digitales Zifferblatt im kraftvollen Industrie-Look für Wear OS.',
      fullDescription: `Hauptmerkmale:
▸ 24-Stunden-Format oder AM/PM (ohne führende Null – basierend auf den Telefoneinstellungen).
▸ Schrittzähler und zurückgelegte Distanz in km oder Meilen mit Fortschrittsbalken.
▸ Akkustandanzeige mit Warnung bei niedrigem Stand, Fortschrittsbalken und farbiger Akku-LED.
▸ 5 Kurztext- und 1 Langtext-Komplikation für maximale Personalisierung.
▸ Vollständiges Always-On-Display (AOD).
▸ Mehrere Farbthemen verfügbar.
▸ Große, klar lesbare Ziffern für ein optimales Benutzererlebnis.
▸ Ein Lichteffekt beim Einschalten des Displays (ein-/ausschaltbar).
▸ Rotierende Hintergrund-Indexlinien für einen dynamischen Look.
▸ Kompatibel mit Wear OS-Uhren ab API-Level 33+.

Support & Feedback:
Bei technischen Fragen oder Wünschen kontaktieren Sie uns bitte:
E-Mail: creationcuespace@gmail.com

Gefällt Ihnen CUE180? Hinterlassen Sie gerne eine Bewertung im Play Store!`
    },
    'ko-KR': {
      title: '디지털 워치페이스 CUE180',
      shortDescription: '강렬한 인더스트리얼 감성의 모던 디지털 Wear OS 워치페이스.',
      fullDescription: `주요 기능:
▸ 24시간 형식 또는 AM/PM 표시 (휴대폰 설정 연동, 선행 0 없음).
▸ 걸음 수 및 이동 거리(km/마일) 표시와 진행률 바.
▸ 배터리 잔량 표시, 진행률 바, 저전력 경고 및 컬러 배터리 LED.
▸ 5개의 짧은 텍스트 컴플리케이션과 1개의 긴 텍스트 컴플리케이션 지원.
▸ 풀 AOD(Always-On Display) 지원.
▸ 다양한 컬러 테마 선택 가능.
▸ 뛰어난 가독성의 선명하고 굵은 숫자 디자인.
▸ 화면이 켜질 때 나타나는 라이트 스윕 효과 (켜기/끄기 가능).
▸ 역동적인 느낌을 더하는 회전형 배경 인덱스 라인.
▸ API 레벨 33 이상 Wear OS 스마트워치 호환.

지원 및 피드백:
설치 문의나 기능 제안은 아래 이메일로 연락해 주세요:
이메일: creationcuespace@gmail.com

CUE180이 마음에 드셨다면 Play 스토어에 소중한 리뷰를 남겨주세요!`
    },
    'it-IT': {
      title: 'Quadrante Digitale CUE180',
      shortDescription: 'Quadrante digitale moderno con design industriale per Wear OS.',
      fullDescription: `Caratteristiche principali:
▸ Formato 24 ore o AM/PM (senza zero iniziale, in base alle impostazioni del telefono).
▸ Contapassi e distanza percorsa in km o miglia con barra di avanzamento.
▸ Indicatore batteria con avviso di batteria scarica, barra di avanzamento e LED colorato.
▸ 5 complicazioni a testo breve e 1 complicazione a testo lungo.
▸ Supporto completo Always-On Display (AOD).
▸ Diversi temi di colore disponibili.
▸ Cifre grandi e ben leggibili per un'esperienza ottimale.
▸ Effetto fascio di luce all'accensione dello schermo (attivabile/disattivabile).
▸ Linee di sfondo rotanti per un tocco dinamico.
▸ Compatibile con smartwatch Wear OS con API Level 33+.

Supporto e Feedback:
Per assistenza tecnica o richieste, contattaci:
Email: creationcuespace@gmail.com

Ti piace CUE180? Lascia una recensione sul Play Store!`
    },
    'pl-PL': {
      title: 'Cyfrowa Tarcza CUE180',
      shortDescription: 'Nowoczesna cyfrowa tarcza zegarka w industrialnym stylu dla Wear OS.',
      fullDescription: `Najważniejsze funkcje:
▸ Format 24-godzinny lub AM/PM (bez zera wiodącego – zgodnie z ustawieniami telefonu).
▸ Licznik kroków i przebyty dystans w km lub milach z paskiem postępu.
▸ Wskaźnik baterii z alertem niskiego poziomu, paskiem postępu i kolorową diodą LED.
▸ 5 krótkich i 1 długa niestandardowa komplikacja.
▸ Pełny tryb Always-On Display (AOD).
▸ Wiele wariantów kolorystycznych do wyboru.
▸ Wyraźne, duże cyfry zapewniające świetną czytelność.
▸ Efekt świetlny przy wybudzaniu ekranu (możliwość włączenia/wyłączenia).
▸ Obracające się linie tła nadające tarczy dynamiczny charakter.
▸ Kompatybilna z zegarkami Wear OS (API Level 33+).

Wsparcie i kontakt:
W razie pytań lub problemów z instalacją napisz do nas:
E-mail: creationcuespace@gmail.com

Podoba Ci się CUE180? Zostaw opinię w Google Play!`
    },
    'pt-BR': {
      title: 'Mostrador Digital CUE180',
      shortDescription: 'Mostrador digital moderno com visual industrial marcante para Wear OS.',
      fullDescription: `Principais recursos:
▸ Formato 24h ou AM/PM (sem zero à esquerda, conforme o celular).
▸ Contador de passos e distância percorrida em km ou milhas com barra de progresso.
▸ Indicador de bateria com alerta de nível baixo, barra de progresso e LED colorido.
▸ 5 complicações de texto curto e 1 complicação de texto longo.
▸ Modo Always-On Display (AOD) completo.
▸ Vários temas de cores disponíveis.
▸ Números grandes e nítidos para leitura rápida.
▸ Efeito de brilho ao ligar a tela (pode ser ativado ou desativado).
▸ Linhas de fundo giratórias para um visual dinâmico.
▸ Compatível com relógios Wear OS (API Level 33+).

Suporte e Feedback:
Dúvidas ou problemas na instalação? Entre em contato:
E-mail: creationcuespace@gmail.com

Gostou do CUE180? Deixe sua avaliação na Google Play!`
    }
  },
  'com.creation.cue181watchface': {
    'de-DE': {
      title: 'Hybrid-Zifferblatt CUE181',
      shortDescription: 'Modernes Hybrid-Zifferblatt mit hohem Kontrast, Mondphase & Fitness-Daten.',
      fullDescription: `CUE181 ist ein modernes, anpassbares Hybrid-Zifferblatt für Wear OS Smartwatches. Mit klarem, kontrastreichem Layout sowie Fitness- und Akku-Tracking behalten Sie alle wichtigen Infos auf einen Blick.

Hauptmerkmale:
▸ Zeitformat: 12-Stunden (AM/PM ohne führende Null) oder 24-Stunden-Digitalzeit, automatisch mit dem Telefon synchronisiert.
▸ Fitness-Tracking: Integrierter Schrittzähler mit Fortschrittsbalken sowie Distanz in km oder Meilen.
▸ Akkuanzeige: Klarer Akkustand in Prozent mit Fortschrittsbalken und Warnung bei niedrigem Stand.
▸ Mondphase: Zeigt die aktuelle Mondphase in Prozent mit Pfeil für zunehmenden/abnehmenden Mond.
▸ Komplikationen: 3 Kurztext- und 1 Langtext-Komplikation – ideal für Wetter, Herzfrequenz, Kalender oder Shortcuts.
▸ Always-On-Display (AOD): Akku-effizienter AOD-Modus mit 2 wählbaren Helligkeitsstufen.
▸ Farbthemen: Mehrere Farboptionen passend zu Ihrem Stil.

Kompatibilität:
Exklusiv für Wear OS-Geräte ab API-Level 33+ (Wear OS 4 und neuer).

Support & Feedback:
E-Mail: creationcuespace@gmail.com

Gefällt Ihnen CUE181? Hinterlassen Sie eine Bewertung bei Google Play!`
    },
    'ko-KR': {
      title: '하이브리드 워치페이스 CUE181',
      shortDescription: '높은 대비의 깔끔한 레이아웃과 문페이즈, 피트니스 기능을 갖춘 하이브리드 워치페이스.',
      fullDescription: `CUE181은 Wear OS 스마트워치를 위해 설계된 모던하고 커스터마이징 가능한 하이브리드 워치페이스입니다. 깔끔한 고대비 레이아웃으로 필수 피트니스 및 배터리 정보를 한눈에 확인할 수 있습니다.

주요 기능:
▸ 시간 형식: 휴대폰 설정과 자동 동기화되는 12시간(선행 0 없는 AM/PM) 또는 24시간 디지털 시간 표시.
▸ 피트니스 추적: 진행률 바가 포함된 걸음 수 카운터 및 이동 거리(km 또는 마일).
▸ 배터리 표시기: 진행률 바와 저전력 알림이 포함된 명확한 배터리 잔량(%).
▸ 문페이즈: 현재 달의 위상(%)과 상현/하현 화살표 표시.
▸ 커스텀 컴플리케이션: 3개의 짧은 텍스트와 1개의 긴 텍스트 슬롯 지원 (날씨, 심박수, 일정, 바로가기 등).
▸ Always-On Display (AOD): 2단계 밝기 조절이 가능한 배터리 효율적 AOD 모드.
▸ 컬러 테마: 워치 스트랩과 스타일에 맞는 다양한 색상 테마.

호환성:
API 레벨 33 이상(Wear OS 4 이상)의 Wear OS 기기 전용.

지원 및 피드백:
이메일: creationcuespace@gmail.com

CUE181이 마음에 드셨다면 Google Play에 리뷰를 남겨주세요!`
    },
    'it-IT': {
      title: 'Quadrante Ibrido CUE181',
      shortDescription: 'Quadrante ibrido moderno ad alto contrasto con fasi lunari e fitness.',
      fullDescription: `CUE181 è un quadrante ibrido moderno e personalizzabile per smartwatch Wear OS. Combina un layout pulito ad alto contrasto con il monitoraggio di attività fisica e batteria.

Caratteristiche principali:
▸ Formato ora: Digitale 12h (AM/PM senza zero iniziale) o 24h, sincronizzato con il telefono.
▸ Fitness: Contapassi integrato con barra di avanzamento e distanza in km o miglia.
▸ Batteria: Percentuale chiara con barra di avanzamento e avviso di batteria scarica.
▸ Fasi lunari: Mostra la percentuale della fase lunare con freccia crescente/calante.
▸ Complicazioni: 3 complicazioni a testo breve e 1 a testo lungo (meteo, battito, calendario, scorciatoie).
▸ Always-On Display (AOD): Modalità AOD a basso consumo con 2 livelli di luminosità.
▸ Temi colore: Diversi colori per abbinarsi al tuo stile.

Compatibilità:
Esclusivamente per dispositivi Wear OS con API Level 33+ (Wear OS 4 e successivi).

Supporto e Feedback:
Email: creationcuespace@gmail.com

Ti piace CUE181? Lascia una recensione su Google Play!`
    },
    'pl-PL': {
      title: 'Hybrydowa Tarcza CUE181',
      shortDescription: 'Nowoczesna hybrydowa tarcza z wysokim kontrastem, fazami księżyca i fitness.',
      fullDescription: `CUE181 to nowoczesna, konfigurowalna tarcza hybrydowa dla zegarków Wear OS. Łączy czytelny układ o wysokim kontraście z codziennym śledzeniem aktywności i baterii.

Najważniejsze funkcje:
▸ Format czasu: Cyfrowy 12h (AM/PM bez zera wiodącego) lub 24h, zsynchronizowany z telefonem.
▸ Aktywność i fitness: Wbudowany licznik kroków z paskiem postępu oraz dystans w km lub milach.
▸ Wskaźnik baterii: Czytelny procent naładowania z paskiem postępu i alertem niskiego poziomu.
▸ Fazy księżyca: Procentowa faza księżyca ze strzałką wskazującą przybywanie lub ubywanie.
▸ Komplikacje: 3 krótkie i 1 długa komplikacja (pogoda, tętno, kalendarz, skróty).
▸ Always-On Display (AOD): Energooszczędny tryb AOD z 2 poziomami jasności.
▸ Motywy kolorystyczne: Wiele kolorów do dopasowania do paska i stylu.

Kompatybilność:
Wyłącznie dla urządzeń Wear OS z API Level 33+ (Wear OS 4 i nowsze).

Wsparcie i kontakt:
E-mail: creationcuespace@gmail.com

Podoba Ci się CUE181? Zostaw recenzję w Google Play!`
    },
    'pt-BR': {
      title: 'Mostrador Híbrido CUE181',
      shortDescription: 'Mostrador híbrido moderno de alto contraste com fase da lua e fitness.',
      fullDescription: `CUE181 é um mostrador híbrido moderno e personalizável para smartwatches Wear OS. Combina um layout limpo de alto contraste com monitoramento diário de atividade e bateria.

Principais recursos:
▸ Formato de hora: Digital 12h (AM/PM sem zero à esquerda) ou 24h, sincronizado com o celular.
▸ Fitness: Contador de passos com barra de progresso e distância em km ou milhas.
▸ Bateria: Porcentagem clara com barra de progresso e alerta de bateria fraca.
▸ Fase da Lua: Exibe a porcentagem atual da lua com seta indicando crescente ou minguante.
▸ Complicações: 3 slots de texto curto e 1 de texto longo (clima, batimentos, agenda, atalhos).
▸ Always-On Display (AOD): Modo AOD econômico com 2 níveis de brilho.
▸ Cores: Vários temas de cores para combinar com seu estilo.

Compatibilidade:
Exclusivo para dispositivos Wear OS com API Level 33+ (Wear OS 4 ou superior).

Suporte e Feedback:
E-mail: creationcuespace@gmail.com

Gostou do CUE181? Deixe sua avaliação no Google Play!`
    }
  }
};

function validateListing(pkg, lang, body) {
  if (!body.title || body.title.length > 30) {
    throw new Error(`${pkg} [${lang}] title too long (${(body.title || '').length}/30): "${body.title}"`);
  }
  if (!body.shortDescription || body.shortDescription.length > 80) {
    throw new Error(`${pkg} [${lang}] shortDescription too long (${(body.shortDescription || '').length}/80): "${body.shortDescription}"`);
  }
  if (!body.fullDescription || body.fullDescription.length > 4000) {
    throw new Error(`${pkg} [${lang}] fullDescription too long (${(body.fullDescription || '').length}/4000)`);
  }
}

async function main() {
  const apply = process.argv.includes('--apply');
  console.log(apply ? '=== APPLY MODE (COMMITTING TO GOOGLE PLAY) ===' : '=== DRY RUN MODE (NO CHANGES WILL BE COMMITTED) ===');

  const auth = new google.auth.GoogleAuth({
    keyFile: path.join(process.cwd(), 'play-credentials.json'),
    scopes: ['https://www.googleapis.com/auth/androidpublisher'],
  });
  const play = google.androidpublisher({ version: 'v3', auth });

  let totalAdded = 0;

  for (const pkg of EN_US_TARGETS) {
    let editId = null;
    try {
      const { data: edit } = await play.edits.insert({ packageName: pkg });
      editId = edit.id;
      const { data } = await play.edits.listings.list({ packageName: pkg, editId });
      const listings = data.listings || [];
      const existingLangs = new Set(listings.map(l => l.language));
      const baseEn = listings.find(l => l.language === 'en-GB') || listings.find(l => l.language === 'en-US') || listings[0];

      const toCreate = [];

      // 1. Add missing en-US
      if (!existingLangs.has('en-US') && baseEn) {
        let shortDesc = baseEn.shortDescription || '';
        if (pkg === 'com.creation.cue181watchface') {
          shortDesc = 'A powerful and modern hybrid watch face with a clean, high-contrast layout.';
        }
        const enUsBody = {
          title: baseEn.title,
          shortDescription: shortDesc,
          fullDescription: baseEn.fullDescription,
        };
        if (baseEn.video) enUsBody.video = baseEn.video;
        validateListing(pkg, 'en-US', enUsBody);
        toCreate.push({ lang: 'en-US', body: enUsBody });
      }

      // 2. Add missing foreign localizations (CUE180 & CUE181)
      if (EXTRA_TRANSLATIONS[pkg]) {
        for (const [lang, tr] of Object.entries(EXTRA_TRANSLATIONS[pkg])) {
          if (!existingLangs.has(lang)) {
            const body = { ...tr };
            if (baseEn && baseEn.video) body.video = baseEn.video;
            validateListing(pkg, lang, body);
            toCreate.push({ lang, body });
          }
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
          await play.edits.listings.update({
            packageName: pkg,
            editId,
            language: item.lang,
            requestBody: item.body,
          });
        }
        await play.edits.commit({ packageName: pkg, editId });
        editId = null;
        console.log(`    ✅ Committed ${toCreate.length} listing(s) for ${pkg}`);
      } else {
        await play.edits.delete({ packageName: pkg, editId });
        editId = null;
      }
      totalAdded += toCreate.length;
    } catch (e) {
      console.error(`  ❌ Error on ${pkg}: ${e.message}`);
      if (editId) {
        try { await play.edits.delete({ packageName: pkg, editId }); } catch {}
      }
    }
  }

  console.log(`\nDone! Total listings ${apply ? 'committed' : 'planned'}: ${totalAdded}`);
  if (!apply) console.log('Run with --apply to commit these listings to Google Play.');
}

main().catch(e => { console.error(e); process.exit(1); });
