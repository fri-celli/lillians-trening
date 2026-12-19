/* Lillians treningsprogram.
   Alt innhold ligger her. For å legge til en video: sett video: 'videos/filnavn.mp4' på øvelsen, eller videos: [{ src, t }] for flere. */
window.PROGRAM = {
  name: 'Lillian',
  credit: 'Laget med omtanke av Frikk og Karianne.',
  note: { title: 'KLAR FOR MER', text: 'Basert på fremgangen din i fjor kan du øke vekten på de fleste øvelsene, så lenge du klarer 12–15 repetisjoner med god form.' },

  areas: [
    { id: 'skuldre', name: 'Skuldre', why: 'Sterke skuldre gjør det lettere å løfte ting opp i hyller og over hodet.' },
    { id: 'bryst', name: 'Bryst', why: 'Hjelper deg å dytte deg opp fra gulvet og bære ting foran kroppen.' },
    { id: 'rygg', name: 'Rygg', why: 'En sterk rygg gir god holdning og beskytter mot vondt i ryggen.' },
    { id: 'armer', name: 'Armer', why: 'Gjør det lettere å bære handleposer og løfte barnebarn.' },
    { id: 'underarmer', name: 'Underarmer', why: 'Sterke underarmer gir godt grep, og gjør det lettere å bære og åpne ting.' },
    { id: 'mage', name: 'Mage', why: 'En sterk mage holder kroppen stødig og beskytter ryggen.' },
    { id: 'sete', name: 'Sete og hofte', why: 'Setemusklene holder deg stødig når du går, og hjelper mot fall.' },
    { id: 'bein', name: 'Lår', why: 'Sterke lår gjør det lett å reise seg, gå i trapper og holde seg selvstendig.' },
    { id: 'legger', name: 'Legger og balanse', why: 'God balanse er det viktigste for å unngå fall.' }
  ],

  exercises: {
    'marsj': {
      name: 'Marsj på stedet', load: { bein: 40, sete: 20, legger: 20, mage: 20 }, kit: 'Ingenting',
      dose: '2–3 minutter', sets: 1, reps: '2 min', rest: 0,
      steps: ['Stå oppreist og løft knærne vekselvis, som om du går.', 'Sving armene rolig med.', 'Øk tempoet litt etter hvert, så du blir varm.'],
      tip: 'Sving gjerne armene ekstra godt for å varme opp skuldrene.', careful: '',
      view: 'side', tempo: [0.55, 0.05, 0.55, 0.05],
      props: [],
      poses: [
        { P: [110, 113], t: 2, an: [-28, -10], af: [32, 70], ln: { ik: [120, 168] }, lf: { ik: [108, 195] } },
        { P: [110, 113], t: 2, an: [32, 70], af: [-28, -10], ln: { ik: [110, 195] }, lf: { ik: [118, 168] } }
      ]
    },
    'knebboy': {
      name: 'Knebøy med manual', load: { bein: 55, sete: 35, mage: 10 }, kit: 'Én manual',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 75,
      steps: ['Stå med føttene litt bredere enn hoftene, og hold manualen inntil brystet.', 'Sett deg ned og bakover, som mot en stol, til lårene er omtrent vannrette.', 'Press deg opp gjennom hele foten.'],
      tip: 'Utfordring: tre sekunder ned, og et sekunds pause i bunnen.',
      careful: 'Knærne skal peke samme vei som tærne, og hælene skal bli i gulvet.',
      view: 'side', tempo: [1.8, 0.4, 1.1, 0.6],
      props: [{ t: 'db', on: ['an'], grip: 'neutral' }],
      poses: [
        { P: [108, 113], t: 3, an: { ik: [124, 74], bend: -1 }, af: { ik: [122, 76], bend: -1 }, ln: { ik: [114, 195] }, lf: { ik: [110, 195] } },
        { P: [84, 150], t: 32, an: { ik: [122, 116], bend: -1 }, af: { ik: [120, 118], bend: -1 }, ln: { ik: [114, 195] }, lf: { ik: [110, 195] } }
      ]
    },
    'utfall': {
      name: 'Utfall bakover', load: { bein: 50, sete: 40, mage: 10 }, kit: 'To manualer',
      dose: '3 runder × 10 per bein', sets: 3, reps: '10 per bein', rest: 75,
      steps: ['Stå rett med en manual i hver hånd.', 'Ta et langt steg bakover, og senk det bakre kneet nesten ned mot gulvet.', 'Press deg opp med det fremre beinet, og sett foten tilbake. Bytt bein etter runden.'],
      tip: 'Utfordring: tyngre manualer, eller tre sekunder ned.',
      careful: 'Det fremre kneet skal være over foten, ikke langt foran tærne.',
      view: 'side', tempo: [1.4, 0.4, 1.2, 0.6],
      props: [{ t: 'db', on: ['an', 'af'] }],
      poses: [
        { P: [112, 113], t: 2, an: [4, 2], af: [-2, -2], ln: { ik: [118, 195] }, lf: { ik: [108, 195] } },
        { P: [100, 150], t: 4, an: [4, 2], af: [-2, -2], ln: { ik: [124, 195] }, lf: { ik: [52, 186], bend: 1, toe: [60, 198] } }
      ]
    },
    'markloft': {
      name: 'Rumensk markløft', load: { bein: 40, sete: 40, rygg: 20 }, kit: 'To manualer',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 75,
      steps: ['Stå rett med en manual i hver hånd foran lårene, og litt bøy i knærne.', 'Skyv hoftene bakover og la manualene gli ned langs beina, med rett rygg.', 'Når du kjenner strekk bak i lårene, presser du hoftene frem og reiser deg.'],
      tip: 'Tenk at du skal lukke en dør med baken.',
      careful: 'Ryggen skal være rett hele tiden. Ikke krum.',
      view: 'side', tempo: [1.8, 0.4, 1.2, 0.6],
      props: [{ t: 'db', on: ['an', 'af'] }],
      poses: [
        { P: [110, 113], t: 2, an: [6, 6], af: [4, 4], ln: { ik: [114, 195] }, lf: { ik: [110, 195] } },
        { P: [94, 116], t: 68, an: [2, 2], af: [0, 0], ln: { ik: [114, 195] }, lf: { ik: [110, 195] } }
      ]
    },
    'bulgarsk': {
      name: 'Bulgarsk utfall', load: { bein: 50, sete: 40, mage: 10 }, kit: 'To manualer og en stol eller sofa',
      dose: '3 runder × 10 per bein', sets: 3, reps: '10 per bein', rest: 75,
      steps: ['Stå med ryggen til en stol, og legg vristen på den bakre foten opp på setet.', 'Hold en manual i hver hånd. Senk deg rett ned til det fremre låret er nesten vannrett.', 'Press deg opp gjennom hælen på det fremre beinet. Bytt bein etter runden.'],
      tip: 'Den tøffeste beinøvelsen i programmet. Når 10 går lett, ta tyngre manualer.',
      careful: 'Det fremre kneet peker samme vei som tærne. Overkroppen er rett, med et lite lean frem.',
      view: 'side', tempo: [1.6, 0.4, 1.1, 0.5],
      props: [{ t: 'bench', x: 20, w: 46, y: 158 }, { t: 'db', on: ['an', 'af'] }],
      poses: [
        { P: [110, 117], t: 4, an: [4, 2], af: [-2, -2], ln: { ik: [126, 195] }, lf: { ik: [48, 152], bend: 1, toe: [36, 158] } },
        { P: [100, 147], t: 10, an: [8, 6], af: [4, 4], ln: { ik: [126, 195] }, lf: { ik: [48, 152], bend: 1, toe: [36, 158] } }
      ]
    },
    'beinapner': {
      name: 'Beinåpner med strikk', load: { sete: 80, bein: 20 }, kit: 'Treningsstrikk',
      dose: '3 runder × 15 per bein', sets: 3, reps: '15 per bein', rest: 45,
      steps: ['Ha strikken rundt beina, like over anklene. Støtt deg lett mot en vegg eller stolrygg.', 'Før det ene beinet rett ut til siden mot strikken, med tærne pekende frem.', 'Hold et sekund ute, og før beinet rolig tilbake. Bytt bein etter runden.'],
      tip: 'Treffer setemusklene på siden av hoften. Tyngre: flytt strikken ned til føttene, eller bruk en strammere strikk.',
      careful: 'Overkroppen står stille. Det er bare beinet som beveger seg.',
      view: 'front', tempo: [0.9, 0.6, 1.2, 0.4],
      props: [{ t: 'band', from: 'll', to: 'lr', at: 'ankle' }],
      poses: [
        { P: [110, 114], ar: [8, 4], al: [8, 4], lr: [2, 2], ll: [1, 1] },
        { P: [106, 114], ar: [8, 4], al: [8, 4], lr: [32, 32], ll: [0, 0] }
      ]
    },
    'seteloft': {
      name: 'Seteløft med manual', load: { sete: 65, bein: 20, mage: 15 }, kit: 'Én manual og en matte',
      dose: '3 runder × 12', sets: 3, reps: '12 ganger', rest: 60,
      steps: ['Ligg på ryggen med bøyde knær, føttene i gulvet og en manual liggende over hoftene.', 'Press hælene ned og løft hoftene til kroppen er rett fra knær til skuldre.', 'Klem setet på toppen i ett sekund, og senk rolig ned.'],
      tip: 'Utfordring: gjør den på ett bein, med manualen på hoften.',
      careful: 'Ikke svai i ryggen. Det er setet som løfter.',
      view: 'side', tempo: [1.0, 1.0, 1.4, 0.5],
      props: [{ t: 'mat', x: 18, w: 190 }, { t: 'dbhip' }],
      poses: [
        { P: [112, 189], N: [58, 190], an: { ik: [124, 196], bend: -1 }, af: { ik: [122, 196], bend: -1 }, ln: { ik: [146, 195] }, lf: { ik: [143, 195] } },
        { P: [114, 163], N: [60, 189], an: { ik: [124, 196], bend: -1 }, af: { ik: [122, 196], bend: -1 }, ln: { ik: [146, 195] }, lf: { ik: [143, 195] } }
      ]
    },
    'sidesteg': {
      name: 'Sidesteg med strikk', load: { sete: 75, bein: 25 }, kit: 'Treningsstrikk',
      dose: '3 runder × 12 steg hver vei', sets: 3, reps: '12 steg hver vei', rest: 45,
      steps: ['Ha strikken rundt beina, like over knærne. Stå med litt bøy i knærne.', 'Ta et steg til siden, og følg etter med den andre foten. Hold strikken stram hele tiden.', 'Ta 12 steg til den ene siden, og 12 tilbake.'],
      tip: 'Tyngre: flytt strikken ned til anklene.',
      careful: 'Hold knærne litt ut, så de ikke faller innover.',
      view: 'front', tempo: [0.9, 0.3, 0.9, 0.3],
      props: [{ t: 'band', from: 'll', to: 'lr', at: 'knee' }],
      poses: [
        { P: [108, 120], ar: { ik: [124, 112], bend: 1 }, al: { ik: [92, 112], bend: 1 }, lr: { ik: [122, 195], bend: 1 }, ll: { ik: [94, 195], bend: 1 } },
        { P: [114, 120], ar: { ik: [130, 112], bend: 1 }, al: { ik: [98, 112], bend: 1 }, lr: { ik: [138, 195], bend: 1 }, ll: { ik: [94, 195], bend: 1 } }
      ]
    },
    'tahev': {
      name: 'Tåhev med manualer', load: { legger: 90, mage: 10 }, kit: 'To manualer',
      dose: '3 runder × 15', sets: 3, reps: '15 ganger', rest: 45,
      steps: ['Stå rett med en manual i hver hånd.', 'Gå opp på tærne så høyt du klarer, og hold et sekund.', 'Senk rolig ned på hælene.'],
      tip: 'Tyngre: gjør den på ett bein, med en hånd mot veggen.',
      careful: '',
      view: 'side', tempo: [0.9, 0.8, 1.3, 0.4],
      props: [{ t: 'db', on: ['an', 'af'] }],
      poses: [
        { P: [108, 113], t: 2, an: [4, 2], af: [-2, -2], ln: { ik: [110, 195], toe: [123, 197] }, lf: { ik: [106, 195], toe: [119, 197] } },
        { P: [110, 103], t: 2, an: [4, 2], af: [-2, -2], ln: { ik: [114, 185], toe: [126, 197] }, lf: { ik: [110, 185], toe: [122, 197] } }
      ]
    },
    'ett-bein': {
      name: 'Stå på ett bein', load: { legger: 45, sete: 30, mage: 25 }, kit: 'Ingenting',
      dose: '3 ganger × 20–30 sek per bein', sets: 3, reps: '20–30 sek per bein', rest: 20, timed: 25,
      steps: ['Stå nær en vegg, så du kan ta tak om du trenger.', 'Løft den ene foten litt opp fra gulvet.', 'Stå stille så lenge du klarer, opptil 30 sekunder. Bytt bein.'],
      tip: 'Vanskeligere: lukk øynene, eller hold en manual i hver hånd.',
      careful: '',
      view: 'front', tempo: [0.9, 2.4, 0.9, 0.8],
      props: [],
      poses: [
        { P: [110, 113], ar: [14, 10], al: [14, 10], lr: [1, 1], ll: [1, 1] },
        { P: [114, 113], ar: [34, 40], al: [34, 40], lr: [2, 2], ll: { ik: [100, 170], bend: 1 } }
      ]
    },
    'pullups': {
      name: 'Australske pullups', load: { rygg: 60, armer: 25, skuldre: 15 }, kit: 'Et solid spisebord',
      dose: '3 runder × 8–10', sets: 3, reps: '8–10 ganger', rest: 75, video: 'videos/pullups.mp4',
      steps: ['Ligg på ryggen under et solid bord, og ta tak i bordkanten med begge hender.', 'Hold kroppen rett fra hæler til skuldre, og trekk brystet opp mot bordkanten.', 'Senk deg rolig ned til armene er strake.'],
      tip: 'Tyngre: legg føttene høyere, eller hold to sekunder på toppen. Ingen bord? Gjør roing med strikk.',
      careful: 'Hold kroppen stiv som en planke hele veien opp.',
      view: 'side', tempo: [1.1, 0.5, 1.6, 0.5],
      props: [{ t: 'table', x: 126, w: 92, y: 118 }],
      poses: [
        { P: [121, 180], N: [173, 170], an: [182, 182], af: [181, 181], ln: { ik: [40, 193], toe: [44, 181] }, lf: { ik: [38, 193], toe: [42, 181] } },
        { P: [116, 158], N: [163, 138], an: { ik: [143, 121], bend: 1 }, af: { ik: [141, 121], bend: 1 }, ln: { ik: [40, 193], toe: [46, 182] }, lf: { ik: [38, 193], toe: [44, 182] } }
      ]
    },
    'roing-strikk': {
      name: 'Roing med strikk', load: { rygg: 60, armer: 25, skuldre: 15 }, kit: 'Treningsstrikk og en matte',
      dose: '3 runder × 12', sets: 3, reps: '12 ganger', rest: 60,
      steps: ['Sitt på gulvet med strake bein, og ha strikken rundt føttene.', 'Sitt rett opp, og trekk albuene bakover langs kroppen. Klem skulderbladene sammen.', 'Slipp rolig frem igjen.'],
      tip: 'Tenk at du skal klemme en blyant mellom skulderbladene.',
      careful: 'Hold skuldrene nede, langt fra ørene.',
      view: 'side', tempo: [1.0, 0.6, 1.4, 0.4],
      props: [{ t: 'mat', x: 30, w: 170 }, { t: 'band', from: 'ln', at: 'foot', to: 'an', to2: 'af' }],
      poses: [
        { P: [78, 188], t: 10, an: { ik: [146, 172], bend: -1 }, af: { ik: [144, 173], bend: -1 }, ln: [90, 90], lf: [88, 88] },
        { P: [78, 188], t: -6, an: { ik: [96, 160], bend: -1 }, af: { ik: [94, 161], bend: -1 }, ln: [90, 90], lf: [88, 88] }
      ]
    },
    'roing-foroverboyd': {
      name: 'Foroverbøyd roing', load: { rygg: 60, armer: 25, skuldre: 15 }, kit: 'To manualer',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 75,
      steps: ['Stå med litt bøy i knærne, og len overkroppen frem med rett rygg. La manualene henge rett ned.', 'Trekk albuene opp og bakover, til manualene er ved hoftene.', 'Senk rolig ned igjen.'],
      tip: 'Klem skulderbladene sammen på toppen.',
      careful: 'Hold ryggen rett, og nakken i forlengelsen av ryggen.',
      view: 'side', tempo: [1.0, 0.5, 1.4, 0.4],
      props: [{ t: 'db', on: ['an', 'af'] }],
      poses: [
        { P: [96, 114], t: 55, an: [2, 2], af: [0, 0], ln: { ik: [110, 195] }, lf: { ik: [106, 195] } },
        { P: [96, 114], t: 55, an: { ik: [122, 120], bend: -1 }, af: { ik: [120, 121], bend: -1 }, ln: { ik: [110, 195] }, lf: { ik: [106, 195] } }
      ]
    },
    'rygghev': {
      name: 'Rygghev', load: { rygg: 70, sete: 20, skuldre: 10 }, kit: 'Matte',
      dose: '3 runder × 12', sets: 3, reps: '12 ganger', rest: 45, video: 'videos/rygghev.mp4',
      steps: ['Ligg på magen med armene langs siden og pannen mot matten.', 'Løft brystet, armene og beina litt opp fra gulvet samtidig.', 'Hold i 2 sekunder, og senk rolig ned.'],
      tip: 'Tyngre: strekk armene frem over hodet.',
      careful: 'Se ned i matten, så nakken holder seg i forlengelsen av ryggen.',
      view: 'side', tempo: [1.1, 1.4, 1.2, 0.6],
      props: [{ t: 'mat', x: 10, w: 200 }],
      poses: [
        { P: [96, 188], N: [148, 189], h: 4, an: [-88, -88], af: [-88, -88], ln: { ik: [15, 190], toe: [4, 194] }, lf: { ik: [15, 190], toe: [4, 194] } },
        { P: [96, 187], N: [146, 172], h: 0, an: [-72, -72], af: [-72, -72], ln: { ik: [17, 179], toe: [6, 182] }, lf: { ik: [17, 179], toe: [6, 182] } }
      ]
    },
    'nedtrekk': {
      name: 'Nedtrekk med strikk', load: { rygg: 75, armer: 10, mage: 15 }, kit: 'Treningsstrikk festet høyt, f.eks. i et rekkverk eller en dør',
      dose: '3 runder × 12–15', sets: 3, reps: '12–15 ganger', rest: 60, video: 'videos/nedtrekk.mp4',
      steps: ['Fest strikken godt til noe stabilt, høyt oppe.', 'Ta tak med begge hender, gå bakover til strikken er stram, og len deg litt frem.', 'Dra strikken ned mot hoftene med strake armer. Det er ryggen som jobber, ikke armene.', 'Slipp rolig tilbake opp.'],
      tip: 'Tenk at du presser hendene ned mot lommene.',
      careful: 'Albuene står i samme vinkel hele veien.',
      view: 'side', tempo: [1.0, 0.6, 1.6, 0.4],
      props: [{ t: 'anchor', x: 206, y: 30 }, { t: 'band', from: 'anchor', x: 206, y: 30, to: 'an', to2: 'af' }],
      poses: [
        { P: [108, 114], t: 14, an: [138, 138], af: [136, 136], ln: { ik: [112, 195] }, lf: { ik: [106, 195] } },
        { P: [108, 114], t: 14, an: [8, 8], af: [6, 6], ln: { ik: [112, 195] }, lf: { ik: [106, 195] } }
      ]
    },
    'facepull': {
      name: 'Face pull med strikk', load: { skuldre: 45, rygg: 45, armer: 10 }, kit: 'Treningsstrikk festet i ansiktshøyde',
      dose: '3 runder × 12–15', sets: 3, reps: '12–15 ganger', rest: 60, videos: [{ src: 'videos/facepull.mp4', t: 'Slik gjør du' }, { src: 'videos/holdning.mp4', t: 'Frikk om holdning' }],
      steps: ['Fest strikken i ansiktshøyde, og ta tak med armene strake frem.', 'Dra strikken mot ansiktet. Albuene går høyt og ut til siden.', 'Klem skulderbladene sammen på slutten, og slipp rolig tilbake.'],
      tip: 'Treffer baksiden av skuldrene og hele øvre rygg. Supert for holdningen.',
      careful: 'Hold albuene i høyde med skuldrene.',
      view: 'side', tempo: [1.0, 0.7, 1.5, 0.4],
      props: [{ t: 'anchor', x: 206, y: 60 }, { t: 'band', from: 'anchor', x: 206, y: 60, to: 'an', to2: 'af' }],
      poses: [
        { P: [104, 113], t: 0, an: [94, 94], af: [92, 92], ln: { ik: [108, 195] }, lf: { ik: [102, 195] } },
        { P: [104, 113], t: -2, an: [-100, 158], af: [-98, 160], ln: { ik: [108, 195] }, lf: { ik: [102, 195] } }
      ]
    },
    'fuglehund': {
      name: 'Firfot med arm og bein', load: { mage: 40, rygg: 35, sete: 25 }, kit: 'Matte',
      dose: '3 runder × 10 per side', sets: 3, reps: '10 per side', rest: 45,
      steps: ['Stå på alle fire med hendene under skuldrene og knærne under hoftene.', 'Strekk den ene armen frem og motsatt bein bak samtidig.', 'Hold i 2 sekunder, kom tilbake, og bytt side.'],
      tip: 'Utfordring: hold strekket i tre sekunder hver gang.',
      careful: 'Hold ryggen flat som et bord. Se ned i gulvet.',
      view: 'side', tempo: [1.2, 1.4, 1.2, 0.5],
      props: [{ t: 'mat', x: 10, w: 200 }],
      poses: [
        { P: [82, 152], N: [138, 141], h: -6, an: { ik: [136, 196] }, af: { ik: [133, 196] }, ln: [0, -90], lf: [2, -90] },
        { P: [82, 152], N: [138, 141], h: 2, an: [100, 100], af: { ik: [133, 196] }, ln: [0, -90], lf: [-88, -88] }
      ]
    },
    'armhevinger': {
      name: 'Armhevinger', load: { bryst: 55, armer: 25, skuldre: 15, mage: 5 }, kit: 'Matte',
      dose: '3 runder × 8–12', sets: 3, reps: '8–12 ganger', rest: 75,
      steps: ['Sett hendene litt bredere enn skuldrene, og hold kroppen rett fra hode til hæler.', 'Bøy armene og senk brystet mot gulvet.', 'Press deg opp igjen.'],
      tip: 'Utfordring: tre sekunder ned, eller legg føttene på en stol.',
      careful: 'Hold magen stram, så hoftene ikke henger.',
      view: 'side', tempo: [1.6, 0.3, 1.0, 0.5],
      props: [{ t: 'mat', x: 20, w: 180 }],
      poses: [
        { P: [116, 160], N: [164, 141], an: { ik: [157, 196], bend: -1 }, af: { ik: [155, 196], bend: -1 }, ln: { ik: [40, 189], toe: [46, 198] }, lf: { ik: [38, 189], toe: [44, 198] } },
        { P: [121, 180], N: [172, 172], an: { ik: [157, 196], bend: -1 }, af: { ik: [155, 196], bend: -1 }, ln: { ik: [40, 189], toe: [46, 198] }, lf: { ik: [38, 189], toe: [44, 198] } }
      ]
    },
    'brystpress-gulv': {
      name: 'Brystpress liggende', load: { bryst: 55, armer: 30, skuldre: 15 }, kit: 'To manualer og en matte',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 60,
      steps: ['Ligg på ryggen med bøyde knær og en vekt i hver hånd.', 'Albuene hviler i gulvet og underarmene peker rett opp.', 'Press vektene rett opp, og senk rolig til albuene treffer gulvet.'],
      tip: 'Kan også gjøres i sengen.',
      careful: 'Pust ut når du presser opp, og senk rolig.',
      view: 'side', tempo: [1.0, 0.4, 1.6, 0.5],
      props: [{ t: 'mat', x: 18, w: 190 }, { t: 'db', on: ['an'] }],
      poses: [
        { P: [116, 188], N: [62, 190], an: { ik: [80, 160], bend: -1 }, af: { ik: [82, 162], bend: -1 }, ln: { ik: [160, 194] }, lf: { ik: [156, 194] } },
        { P: [116, 188], N: [62, 190], an: [178, 178], af: [176, 176], ln: { ik: [160, 194] }, lf: { ik: [156, 194] } }
      ]
    },
    'flies': {
      name: 'Flyes liggende', load: { bryst: 75, skuldre: 20, armer: 5 }, kit: 'To manualer og en matte',
      dose: '3 runder × 12–15', sets: 3, reps: '12–15 ganger', rest: 60,
      steps: ['Ligg på ryggen med bøyde knær, og hold manualene rett over brystet med håndflatene mot hverandre.', 'Senk armene ut til siden i en stor bue, med en liten bøy i albuene, til overarmene nesten treffer gulvet.', 'Før armene opp igjen i samme bue, som om du klemmer et stort tre.'],
      tip: 'Bruk lettere manualer enn på brystpress. Tenk bred bue, ikke press.',
      careful: 'Hold den samme lille bøyen i albuene hele veien.',
      view: 'side', tempo: [1.6, 0.4, 1.1, 0.5],
      props: [{ t: 'mat', x: 18, w: 190 }, { t: 'db', on: ['an', 'af'], grip: 'neutral' }],
      poses: [
        { P: [116, 188], N: [62, 190], an: [180, 184], af: [178, 182], ln: { ik: [160, 194] }, lf: { ik: [156, 194] } },
        { P: [116, 188], N: [62, 190], an: [180, 196], af: [178, 194], fly: 78, ln: { ik: [160, 194] }, lf: { ik: [156, 194] } }
      ]
    },
    'arnold': {
      name: 'Arnold press', load: { skuldre: 70, armer: 25, rygg: 5 }, kit: 'To manualer',
      dose: '3 runder × 10', sets: 3, reps: '10 ganger', rest: 75, video: 'videos/arnold.mp4',
      steps: ['Hold manualene foran ansiktet med håndflatene mot deg og albuene foran kroppen.', 'Før albuene ut til siden mens du vrir håndflatene fremover og presser manualene opp over hodet.', 'Gjør bevegelsen baklengs på vei ned.'],
      tip: 'Treffer alle tre delene av skuldermuskelen.',
      careful: 'Ikke svai i ryggen. Stram magen litt.',
      view: 'front', tempo: [1.3, 0.4, 1.6, 0.4],
      props: [{ t: 'db', on: ['ar', 'al'] }],
      poses: [
        { P: [110, 113], ar: { ik: [118, 56], bend: -1 }, al: { ik: [102, 56], bend: -1 }, lr: [2, 2], ll: [2, 2] },
        { P: [110, 113], ar: [166, 176], al: [166, 176], lr: [2, 2], ll: [2, 2] }
      ]
    },
    'sidehev': {
      name: 'Sidehev', load: { skuldre: 85, rygg: 15 }, kit: 'To lette manualer',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 45, video: 'videos/sidehev.mp4',
      steps: ['Stå rett med en lett vekt i hver hånd langs siden.', 'Løft armene ut til siden til skulderhøyde, med litt bøy i albuene.', 'Senk rolig ned.'],
      tip: 'Bruk lette vekter. Det er tyngre enn det ser ut.',
      careful: 'Ikke løft høyere enn skuldrene.',
      view: 'front', tempo: [1.1, 0.4, 1.5, 0.4],
      props: [{ t: 'db', on: ['ar', 'al'] }],
      poses: [
        { P: [110, 113], ar: [8, 4], al: [8, 4], lr: [2, 2], ll: [2, 2] },
        { P: [110, 113], ar: [84, 92], al: [84, 92], lr: [2, 2], ll: [2, 2] }
      ]
    },
    'strikk-ut': {
      name: 'Strikk fra hverandre', load: { rygg: 55, skuldre: 45 }, kit: 'Treningsstrikk',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 45,
      steps: ['Hold strikken foran deg i brysthøyde med strake armer.', 'Dra hendene ut til siden og klem skulderbladene sammen.', 'Før hendene rolig tilbake.'],
      tip: 'Kjempefin for holdningen. Kan gjøres hver dag.',
      careful: 'Hold skuldrene nede.',
      view: 'front', tempo: [1.0, 0.5, 1.3, 0.4],
      props: [{ t: 'band', from: 'al', to: 'ar' }],
      poses: [
        { P: [110, 113], ar: { ik: [118, 76], bend: 1 }, al: { ik: [102, 76], bend: 1 }, lr: [2, 2], ll: [2, 2] },
        { P: [110, 113], ar: [88, 90], al: [88, 90], lr: [2, 2], ll: [2, 2] }
      ]
    },
    'bicepscurl': {
      name: 'Bicepscurl', load: { armer: 85, underarmer: 15 }, kit: 'To manualer',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 60, videos: [{ src: 'videos/bicepscurl-2026.mp4', t: 'Ny video' }, { src: 'videos/bicepscurl.mp4', t: 'Fra i fjor' }],
      steps: ['Stå rett med en vekt i hver hånd og armene langs siden.', 'Bøy albuene og løft vektene opp mot skuldrene. Bare albuen beveger seg.', 'Senk rolig ned igjen.'],
      tip: 'Det tyngste er midt i bevegelsen. Hold albuene inntil kroppen hele veien.',
      careful: 'Ikke sving med overkroppen.',
      view: 'side', tempo: [1.0, 0.4, 1.6, 0.4],
      props: [{ t: 'db', on: ['an'] }],
      poses: [
        { P: [110, 113], t: 0, an: [4, 4], af: [-4, -4], ln: { ik: [114, 195] }, lf: { ik: [106, 195] } },
        { P: [110, 113], t: 0, an: [4, 150], af: [-4, 146], ln: { ik: [114, 195] }, lf: { ik: [106, 195] } }
      ]
    },
    'hammercurl': {
      name: 'Hammercurl', load: { armer: 65, underarmer: 35 }, kit: 'Manualer',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 60, video: 'videos/hammercurl.mp4',
      steps: ['Stå rett med vekten i hånden og armen langs siden. Tommelen peker fremover.', 'Bøy albuen og løft vekten opp. Bare underarmen beveger seg.', 'Senk rolig ned igjen.'],
      tip: 'Styrker musklene inne i armen, og gjør albuen mer stabil.',
      careful: 'Hold albuen inntil kroppen.',
      view: 'side', tempo: [1.0, 0.4, 1.6, 0.4],
      props: [{ t: 'db', on: ['an'], grip: 'neutral' }],
      poses: [
        { P: [110, 113], t: 0, an: [4, 4], af: [-4, -4], ln: { ik: [114, 195] }, lf: { ik: [106, 195] } },
        { P: [110, 113], t: 0, an: [4, 150], af: [-4, 146], ln: { ik: [114, 195] }, lf: { ik: [106, 195] } }
      ]
    },
    'triceps': {
      name: 'Triceps over hodet', load: { armer: 95, skuldre: 5 }, kit: 'Én manual',
      dose: '3 runder × 10–12 per arm', sets: 3, reps: '10–12 per arm', rest: 60, video: 'videos/triceps.mp4',
      steps: ['Hold vekten i én hånd og før den bak hodet. Albuen peker rett opp mot taket.', 'Støtt albuen med den andre hånden, og strekk armen rolig opp.', 'Senk rolig ned igjen bak hodet. Du trenger ikke strekke helt ut. Bytt arm etter runden.'],
      tip: 'Klarer du 12 ganger lett? Gå saktere, både opp og ned. Da blir det tyngre.',
      careful: 'Hold albuen stille. Det er bare underarmen som beveger seg.',
      view: 'side', tempo: [1.4, 0.4, 1.1, 0.4],
      props: [{ t: 'db', on: ['an'] }],
      poses: [
        { P: [110, 113], t: 0, an: [172, 176], af: [170, 174], ln: { ik: [114, 195] }, lf: { ik: [106, 195] } },
        { P: [110, 113], t: 0, an: [172, -24], af: [170, -26], ln: { ik: [114, 195] }, lf: { ik: [106, 195] } }
      ]
    },
    'kickback': {
      name: 'Triceps kickback', load: { armer: 90, skuldre: 10 }, kit: 'To manualer',
      dose: '3 runder × 12', sets: 3, reps: '12 ganger', rest: 60,
      steps: ['Len overkroppen frem med rett rygg, og hold overarmene inntil kroppen.', 'Strekk armene bakover til de er rette.', 'Bøy rolig tilbake. Overarmen står stille hele tiden.'],
      tip: 'Hold et sekund når armene er strake.',
      careful: 'Overarmen står stille. Ikke sving vekten.',
      view: 'side', tempo: [0.9, 0.6, 1.3, 0.4],
      props: [{ t: 'db', on: ['an', 'af'] }],
      poses: [
        { P: [96, 114], t: 55, an: [-48, 8], af: [-46, 10], ln: { ik: [110, 195] }, lf: { ik: [106, 195] } },
        { P: [96, 114], t: 55, an: [-48, -52], af: [-46, -50], ln: { ik: [110, 195] }, lf: { ik: [106, 195] } }
      ]
    },
    'handledd': {
      name: 'Håndleddscurl', load: { underarmer: 100 }, kit: 'Manualer og en stol eller sofa',
      dose: '3 runder × 15', sets: 3, reps: '15 ganger', rest: 45, video: 'videos/handledd.mp4',
      steps: ['Sitt på kanten av en stol, og legg underarmene på lårene med håndflatene opp.', 'La håndleddene henge utenfor knærne, og senk manualene rolig ned.', 'Bøy håndleddene og løft manualene så høyt du klarer. Bare håndleddet beveger seg.'],
      tip: 'Små, rolige bevegelser. Det skal svi litt mot slutten.',
      careful: 'Bare håndleddet beveger seg. Underarmene ligger stille.',
      view: 'side', tempo: [0.9, 0.4, 1.2, 0.3],
      props: [{ t: 'chair', x: 96, back: 'left' }, { t: 'db', on: ['an'], hand: true }],
      poses: [
        { P: [72, 155], t: 30, an: { ik: [126, 151], bend: -1 }, af: { ik: [124, 151], bend: -1 }, hn: -45, ln: { ik: [114, 195] }, lf: { ik: [110, 195] } },
        { P: [72, 155], t: 30, an: { ik: [126, 151], bend: -1 }, af: { ik: [124, 151], bend: -1 }, hn: 40, ln: { ik: [114, 195] }, lf: { ik: [110, 195] } }
      ]
    },
    'handledd-revers': {
      name: 'Håndleddsekstensjon', load: { underarmer: 100 }, kit: 'Manualer og en stol eller sofa',
      dose: '3 runder × 15', sets: 3, reps: '15 ganger', rest: 45, video: 'videos/handledd-revers.mp4',
      steps: ['Sitt på kanten av en stol, og legg underarmene på lårene med håndflatene ned.', 'La håndleddene henge utenfor knærne.', 'Løft håndbaken og manualen opp, og senk rolig ned.'],
      tip: 'Denne er tyngre enn håndleddscurl, så ta en litt lettere manual her.',
      careful: 'Rolig ned, rolig opp. Ikke rykk.',
      view: 'side', tempo: [0.9, 0.4, 1.2, 0.3],
      props: [{ t: 'chair', x: 96, back: 'left' }, { t: 'db', on: ['an'], hand: true }],
      poses: [
        { P: [72, 155], t: 30, an: { ik: [126, 151], bend: -1 }, af: { ik: [124, 151], bend: -1 }, hn: -40, ln: { ik: [114, 195] }, lf: { ik: [110, 195] } },
        { P: [72, 155], t: 30, an: { ik: [126, 151], bend: -1 }, af: { ik: [124, 151], bend: -1 }, hn: 30, ln: { ik: [114, 195] }, lf: { ik: [110, 195] } }
      ]
    },
    'bondegang': {
      name: 'Bondegang', load: { underarmer: 50, mage: 20, rygg: 15, legger: 15 }, kit: 'To tunge manualer',
      dose: '3 ganger × 40 sek', sets: 3, reps: '40 sek', rest: 60, timed: 40,
      steps: ['Ta en tung manual i hver hånd, og stå rett med skuldrene nede.', 'Gå rolig rundt i rommet med korte, stødige skritt.', 'Hold godt fast i manualene hele veien.'],
      tip: 'Kjempebra for grepet og holdningen.',
      careful: 'Skuldrene ned og bak, og blikket frem.',
      view: 'side', tempo: [0.55, 0.05, 0.55, 0.05],
      props: [{ t: 'db', on: ['an', 'af'] }],
      poses: [
        { P: [110, 114], t: 1, an: [4, 2], af: [-2, -2], ln: { ik: [124, 195] }, lf: { ik: [96, 194] } },
        { P: [110, 114], t: 1, an: [4, 2], af: [-2, -2], ln: { ik: [96, 194] }, lf: { ik: [124, 195] } }
      ]
    },
    'ryggliggende': {
      name: 'Ryggliggende arm og bein', load: { mage: 80, bein: 20 }, kit: 'Matte',
      dose: '3 runder × 10 per side', sets: 3, reps: '10 per side', rest: 45,
      steps: ['Ligg på ryggen med armene rett opp og knærne bøyd i 90 grader over hoftene.', 'Senk den ene armen bakover og motsatt bein frem mot gulvet, rolig.', 'Kom tilbake og bytt side.'],
      tip: 'Utfordring: senk armen og beinet helt ned mot gulvet uten at ryggen slipper.',
      careful: 'Korsryggen skal hele tiden kjennes inntil gulvet.',
      view: 'side', tempo: [1.6, 0.6, 1.4, 0.6],
      props: [{ t: 'mat', x: 18, w: 190 }],
      poses: [
        { P: [112, 188], N: [58, 190], an: [180, 180], af: [176, 176], ln: [178, 92], lf: [176, 90] },
        { P: [112, 188], N: [58, 190], an: [-96, -96], af: [176, 176], ln: [178, 92], lf: [104, 102] }
      ]
    },
    'planke': {
      name: 'Planke', load: { mage: 70, skuldre: 20, rygg: 10 }, kit: 'Matte',
      dose: '3 ganger × 30–45 sek', sets: 3, reps: '30–45 sek', rest: 45, timed: 30,
      steps: ['Legg underarmene i gulvet med albuene rett under skuldrene.', 'Løft kroppen opp på tærne, så den er rett fra hode til hæler.', 'Hold stillingen og pust rolig.'],
      tip: 'Utfordring: løft ett bein, eller hold i 60 sekunder.',
      careful: 'Stram setet og magen, så hoftene holder seg i linje.',
      view: 'side', tempo: [1.5, 1.2, 1.5, 1.2],
      props: [{ t: 'mat', x: 20, w: 180 }],
      poses: [
        { P: [118, 177], N: [167, 167], an: [2, 90], af: [0, 90], ln: { ik: [38, 189], toe: [44, 198] }, lf: { ik: [36, 189], toe: [42, 198] } },
        { P: [118, 176], N: [167, 166], an: [2, 90], af: [0, 90], ln: { ik: [38, 189], toe: [44, 198] }, lf: { ik: [36, 189], toe: [42, 198] } }
      ]
    }
  },

  sessions: {
    overA: { name: 'Overkropp A', code: 'OA', sub: 'Skuldre, bryst og triceps', minutes: 40, list: ['armhevinger', 'brystpress-gulv', 'flies', 'arnold', 'sidehev', 'triceps', 'kickback', 'planke'] },
    bein: { name: 'Underkropp', code: 'U', sub: 'Bein og sete', minutes: 30, list: ['knebboy', 'bulgarsk', 'beinapner'] },
    overB: { name: 'Overkropp B', code: 'OB', sub: 'Rygg, biceps og underarmer', minutes: 40, list: ['pullups', 'nedtrekk', 'facepull', 'rygghev', 'bicepscurl', 'hammercurl', 'handledd', 'handledd-revers'] },
    over: { name: 'Overkropp', code: 'O', sub: 'Hele overkroppen', minutes: 45, list: ['armhevinger', 'pullups', 'arnold', 'nedtrekk', 'flies', 'facepull', 'bicepscurl', 'triceps', 'handledd'] },
    balanse: { name: 'Balanse og holdning', code: 'B', sub: 'Ekstra, når du vil', minutes: 15, list: ['ett-bein', 'sidesteg', 'strikk-ut', 'fuglehund', 'bondegang'] }
  },
  // the plan runs as a cycle, not on fixed weekdays: after the last session comes the next one in the list
  plans: {
    tredelt: { name: 'Tredelt', tag: 'Anbefalt', desc: 'Overkropp A, underkropp, overkropp B, hviledag. Så starter den på nytt.', cycle: ['overA', 'bein', 'overB', 'hvile'] },
    todelt: { name: 'Todelt', desc: 'Overkropp, underkropp, hviledag. Så starter den på nytt.', cycle: ['over', 'bein', 'hvile'] }
  },
  defaultPlan: 'tredelt',
  warmup: 'marsj',
  greeting: { video: 'videos/hilsen-2026.mp4', poster: 'videos/hilsen-2026.jpg', title: 'Julehilsen fra Frikk 2026' },
  greetingOld: { video: 'videos/hilsen.mp4', poster: 'videos/hilsen.jpg', title: 'Julehilsen fra Frikk 2025' },
  tipsVideo: { video: 'videos/tips.mp4', poster: 'videos/tips.jpg' },

  about: [
    ['Du er klar for mer', 'Basert på fremgangen din i fjor kan du øke vekten på de fleste øvelsene, så lenge du klarer 12–15 repetisjoner med god form.'],
    ['Hvordan er planen bygget opp?', 'Du følger en fast rekkefølge: overkropp A (skuldre, bryst og triceps), underkropp, overkropp B (rygg, biceps og underarmer), og så en hviledag. Så starter den på nytt. Appen holder styr på hvilken økt som er neste. Vil du heller ha to økter, kan du velge «Todelt» under Innstillinger.'],
    ['Hvis jeg hopper over en dag?', 'Ingen fare. Appen hopper ikke over økter, den tar bare den neste i rekken når du trener igjen.'],
    ['Hvor mange ganger?', '3 runder med 10–15 repetisjoner. De siste 2–3 skal kjennes tunge, men fortsatt med fin teknikk.'],
    ['Når skal jeg øke?', 'Klarer du 15 med god form i alle rundene, er det på tide med tyngre manualer eller strammere strikk.'],
    ['Tempo', 'Kontrollert ned, kraftig opp. Rolig på vei ned gir mest effekt.'],
    ['Pust', 'Pust ut når du anstrenger deg, og inn når du går tilbake.']
  ]
};

// which body areas each exercise counts for: those that do at least 15 % of the work
for (const e of Object.values(window.PROGRAM.exercises)) e.areas = e.areas || Object.keys(e.load).filter(a => e.load[a] >= 15 && e !== window.PROGRAM.exercises[window.PROGRAM.warmup]);

// one list of Frikk's videos per exercise
for (const e of Object.values(window.PROGRAM.exercises)) e.vids = e.videos || (e.video ? [{ src: e.video }] : []);
