/**
 * ============================================================================
 * NARRATIVE ENGINE & TSUNDERE DIALOGUE ARRAY
 * ============================================================================
 * Mengelola:
 * 1. Array Dialog Tsundere (TSUNDERE_DIALOGUE_ARRAY) yang memadukan penolakan
 *    tajam (Tsun) dengan kepedulian tersembunyi (Dere) serta narasi puitis.
 * 2. Logika fluktuasi suasana hati Alya Kirana dan kalkulasi variabel 'Kepekaan'
 *    serta 'Jarak Emosional' (metafora pegunungan biru statis).
 * 3. Skenario Akhir (Resolusi & Kemenangan Naratif) yang membuka adegan
 *    berlari bersama di padang bunga putih saat Kepekaan mencapai ambang batas.
 * 4. Generator Potret Visual Novel SVG ekspresif untuk Alya Kirana.
 */

const TSUNDERE_DIALOGUE_ARRAY = [
  {
    id: 'babak_1_angin_kaki_gunung',
    chapter: 'Babak I — Bayang Pegunungan Biru',
    moodState: 'TSUN_DINGIN',
    moodLabel: 'Tsun Defensif (82% Tsun · 18% Dere)',
    moodColor: '#e87a90',
    portraitExpression: 'look_away_sharp',
    poeticNarration:
      'Di atas kami, langit biru membentang bak kanvas harapan yang disepuh emas matahari, sementara awan kumulus menjulang megah bagai istana mimpi yang putih bersih. Namun di cakrawala sana, pegunungan biru berdiri statis dan membeku—seperti jarak tak kasatmata yang selalu Alya bangun setiap kali aku melangkah mendekat.',
    tsunSurface:
      '“Jangan salah paham, Raka! Aku berdiri di bukit bunga ini bukan karena menunggumu. Anginnya saja yang kebetulan enak untuk membaca, dan... langkah kakimu terlalu berisik sampai merusak konsentrasiku!”',
    dereHiddenCues:
      'Namun di jemarinya yang gemetar, ia menggenggam dua cangkir termos teh chamomile hangat—dan salah satunya telah ditempeli catatan kecil bertuliskan inisial namamu.',
    subtextHint:
      'Isyarat Tersembunyi (Dere): Perhatikan termos kedua di tangannya dan kelopak bunga putih di ujung sepatunya. Ia sudah berdiri di sini sejak satu jam lalu, menghadap jalan setapak tempatmu biasa datang.',
    choices: [
      {
        tone: 'Kepekaan Tinggi · Membaca Tindakan',
        text: '“Terima kasih sudah membawakan teh hangat untukku, Alya. Pasti angin dari pegunungan biru itu cukup dingin saat kau menunggu.”',
        kepekaanDelta: 20,
        reactionMood: 'FLUKTUATIF_RAGU',
        reactionExpression: 'glare_blush',
        alyaReaction:
          'Pipi Alya seketika merona merah. Ia menyodorkan termos itu tanpa menatap matamu. “A-aku cuma menyeduh terlalu banyak! Cepat minum sebelum dingin, bodoh... jangan sampai kau masuk angin setelah berlari ke sini.”',
        narratorFeedback:
          'Kau tidak terpancing oleh nada tajamnya. Sehelai kelopak bunga putih melayang di antara kalian; jarak dingin pegunungan biru itu terasa menyusut selangkah.'
      },
      {
        tone: 'Kepekaan Sedang · Sabar & Lembut',
        text: '“Maaf kalau langkahku mengganggumu. Bolehkah aku duduk diam di sampingmu menikmati langit siang ini?”',
        kepekaanDelta: 12,
        reactionMood: 'FLUKTUATIF_RAGU',
        reactionExpression: 'soft_hesitation',
        alyaReaction:
          'Ia menghela napas pendek lalu bergeser sedikit memberi ruang di atas rumput. “Terserah. Tapi jangan terlalu dekat... minimal satu rentangan tangan. Ah, ini—minumlah kalau kau haus.”',
        narratorFeedback:
          'Kesabaranmu meredakan perisai pertamanya. Awan kumulus di atas memantulkan sinar hangat ke wajahnya.'
      },
      {
        tone: 'Reaktif Literal · Terpancing Tsun',
        text: '“Kalau kehadiranku memang seburuk itu, baiklah, aku akan pergi agar kau bisa sendiri.”',
        kepekaanDelta: -5,
        reactionMood: 'TSUN_TAJAM',
        reactionExpression: 'look_away_sharp',
        alyaReaction:
          'Bahu Alya menegang. Tangannya hampir terulur menahan ujung kemejamu, namun segera ditariknya kembali. “T-terserah! Pergi saja kalau kau memang tidak pernah mengerti apa-apa!”',
        narratorFeedback:
          'Pegunungan biru di kejauhan terasa kian membeku. Kadang kata penolakan hanyalah cara seseorang yang takut terluka untuk meminta tetap ditemani.'
      }
    ]
  },
  {
    id: 'babak_2_bunga_putih_yang_rebah',
    chapter: 'Babak II — Bisikan Bunga Putih Kecil',
    moodState: 'TSUN_TAJAM',
    moodLabel: 'Fluktuatif Tajam (68% Tsun · 32% Dere)',
    moodColor: '#f0ad4e',
    portraitExpression: 'glare_blush',
    poeticNarration:
      'Hamparan bunga putih kecil di sekeliling kaki kami meliuk lembut mengikuti embusan angin siang. Setiap kali aku bergerak mendekat, tangkai-tangkai putih itu merunduk lalu bangkit kembali—seolah mengajarkan bagaimana ketulusan seharusnya bertahan di hadapan badai keraguan.',
    tsunSurface:
      '“Lihat ulahmu! Kau berlari terburu-buru melewati padang rumput sampai mahkota bunga putih di dekat kakimu miring semua. Kau itu selalu ceroboh, terlalu naif, dan selalu memaksakan impianmu yang berlebihan!”',
    dereHiddenCues:
      'Sambil mengomel, ia berlutut dengan sangat hati-hati, merapikan tangkai bunga putih yang terinjak, lalu membersihkan debu rumput dari lengan kemejamu menggunakan saputangan bordirnya.',
    subtextHint:
      'Isyarat Tersembunyi (Dere): Ia tidak sedang membenci langkahmu. Ia justru cemas karena melihatmu berlari terengah-engah mendaki bukit hanya demi menemuinya tepat waktu.',
    choices: [
      {
        tone: 'Kepekaan Tinggi · Memahami Kecemasannya',
        text: '“Aku berlari karena tak ingin membiarkanmu menatap langit seluas ini sendirian. Terima kasih sudah membersihkan lengan kemejaku, Alya.”',
        kepekaanDelta: 20,
        reactionMood: 'DERE_TERSEMBUNYI',
        reactionExpression: 'flustered_wind',
        alyaReaction:
          'Gerakan tangannya terhenti di lenganmu. Bulu matanya bergetar di bawah cahaya matahari yang kontras. “S-siapa yang kesepian?! Aku cuma... tidak suka melihat kemeja putihmu kotor terkena getah rumput. Sudah, jangan menatapku seperti itu!”',
        narratorFeedback:
          'Cahaya matahari menembus sela awan kumulus, menyinari rona hangat di pipinya. Kau berhasil menangkap kepedulian yang ia sembunyikan di balik omelannya.'
      },
      {
        tone: 'Kepekaan Sedang · Puitis & Tenang',
        text: '“Bunga-bunga putih ini tak patah, Alya. Mereka hanya menunduk sebentar mengikuti langkah kita, lalu mekar kembali ke arah matahari.”',
        kepekaanDelta: 12,
        reactionMood: 'FLUKTUATIF_RAGU',
        reactionExpression: 'soft_hesitation',
        alyaReaction:
          'Alya menatap kelopak putih yang kembali tegak diterpa angin. Suaranya melunak. “Kau selalu punya jawaban puitis untuk segala hal... menyebalkan sekali karena aku tidak bisa membantahnya.”',
        narratorFeedback:
          'Ia menyentuh kelopak bunga putih itu dengan ujung jari yang lembut. Dinding hatinya mulai bergetar.'
      },
      {
        tone: 'Reaktif Literal · Membela Diri',
        text: '“Itu cuma rumput liar dan bunga biasa, Alya. Kenapa kau selalu mencari-cari kesalahanku?”',
        kepekaanDelta: -5,
        reactionMood: 'TSUN_DINGIN',
        reactionExpression: 'look_away_sharp',
        alyaReaction:
          'Ia menarik kembali saputangannya dan berdiri membelakangimu. “Lupakan saja. Kau memang tidak pernah memperhatikan hal-hal kecil.”',
        narratorFeedback:
          'Angin dingin kembali berembus dari arah pegunungan biru. Ia menyembunyikan saputangan itu kembali ke dalam sakunya.'
      }
    ]
  },
  {
    id: 'babak_3_metafora_pegunungan_biru',
    chapter: 'Babak III — Rintangan Dingin di Cakrawala',
    moodState: 'FLUKTUATIF_RAGU',
    moodLabel: 'Fluktuatif Ragu (50% Tsun · 50% Dere)',
    moodColor: '#f5b041',
    portraitExpression: 'flustered_wind',
    poeticNarration:
      'Alya memandang jauh ke arah barisan pegunungan biru yang diam tak bergeming di batas langit. Kontras antara hangatnya cahaya matahari di padang rumput ini dan dinginnya puncak biru di kejauhan itu tampak seperti potret hatinya sendiri—antara keinginan untuk percaya dan ketakutan akan kehilangan.',
    tsunSurface:
      '“Pegunungan biru di sana itu tidak pernah berubah, Raka. Dingin, jauh, dan tak peduli seberapa keras angin mencoba menggesernya. Sama sepertiku. Jadi berhentilah berharap aku akan menjadi gadis manis yang mudah jujur seperti di dalam cerita-ceritamu!”',
    dereHiddenCues:
      'Suaranya bergetar di kalimat terakhir. Tanpa sadar, jarak berdirinya kini hanya tinggal setengah langkah darimu, dan ujung jarinya menyentuh punggung tanganmu seolah takut kau benar-benar berhenti berharap.',
    subtextHint:
      'Isyarat Tersembunyi (Dere): Perhatikan kontradiksi antara ucapannya dan jemarinya yang menyentuh tanganmu. Saat ia menyamakan dirinya dengan gunung yang dingin, ia sebenarnya sedang bertanya: "Apakah kau akan tetap bertahan menempuh jarak itu untukku?"',
    choices: [
      {
        tone: 'Kepekaan Tinggi · Menjawab Ketakutannya',
        text: '“Pegunungan itu memang tampak dingin dari jauh, Alya. Tapi justru di kakinya yang sunyi, ribuan bunga putih ini tumbuh paling tulus. Aku tidak memintamu berubah—aku hanya ingin melangkah ke sisimu.”',
        kepekaanDelta: 22,
        reactionMood: 'DERE_TERSEMBUNYI',
        reactionExpression: 'soft_hesitation',
        alyaReaction:
          'Napas Alya tercekat. Untuk pertama kalinya ia tidak memalingkan wajah saat matamu menatapnya. “Kau ini... benar-benar curang, Raka. Bagaimana bisa aku mempertahankan bentengku kalau kau selalu melihat menembus semuanya?”',
        narratorFeedback:
          'Sinar keemasan matahari jatuh tepat di antara kalian. Kabut biru di kaki pegunungan jauh tampak memudar, digantikan kilau hangat yang jujur.'
      },
      {
        tone: 'Kepekaan Sedang · Menggenggam Lembut',
        text: '“Kalau kau memang sedingin gunung itu, ujung jarimu tidak akan terasa sehangat ini saat menyentuh tanganku.”',
        kepekaanDelta: 15,
        reactionMood: 'DERE_TERSEMBUNYI',
        reactionExpression: 'glare_blush',
        alyaReaction:
          '“I-itu karena sinar mataharinya terlalu terik!” bantahnya gugup, namun ketika kau membalik telapak tanganmu, ia tidak menarik jarinya pergi.',
        narratorFeedback:
          'Pertahanan lisannya masih tersisa, tetapi bahasa tubuhnya telah memilih untuk percaya.'
      },
      {
        tone: 'Reaktif Literal · Menyerah pada Jarak',
        text: '“Mungkin kau benar. Memahami perasaanmu memang terasa mustahil seperti mendaki gunung itu.”',
        kepekaanDelta: -8,
        reactionMood: 'TSUN_DINGIN',
        reactionExpression: 'look_away_sharp',
        alyaReaction:
          'Jemarinya langsung menjauh dari tanganmu. Senyum getir yang tipis muncul di bibirnya. “Begitu ya... bahkan kau pun akhirnya lelah juga.”',
        narratorFeedback:
          'Bayangan awan sempat meredupkan padang rumput. Ia membutuhkan keyakinanmu, bukan persetujuan atas ketakutannya.'
      }
    ]
  },
  {
    id: 'babak_4_langit_harapan_dan_kumulus',
    chapter: 'Babak IV — Di Bawah Awan Kumulus Megah',
    moodState: 'DERE_TERSEMBUNYI',
    moodLabel: 'Dere Tersembunyi (30% Tsun · 70% Dere)',
    moodColor: '#4cd137',
    portraitExpression: 'soft_hesitation',
    poeticNarration:
      'Angin siang bertiup kian kencang, menerbangkan kelopak-kelopak bunga putih ke angkasa biru yang berkilau. Puncak awan kumulus di atas kepala kami memancarkan cahaya putih keemasan yang begitu kontras dan agung—sebuah lukisan tentang cinta murni yang tak lagi butuh persembunyian.',
    tsunSurface:
      '“Seandainya... dan ini cuma pengandaian, jadi jangan besar kepala dulu! Seandainya aku bilang aku lelah terus-menerus berpura-pura kuat di hadapanmu... apa kau akan menertawakanku?”',
    dereHiddenCues:
      'Ia menunduk memegang pita putih di rambutnya yang berkibar, lalu menatapmu dengan mata yang jernih dan berkaca-kaca, menanti satu kepastian terakhir sebelum meruntuhkan seluruh dindingnya.',
    subtextHint:
      'Isyarat Tersembunyi (Dere): Ini adalah titik balik terdalam hatinya. Seluruh penolakan tajamnya selama ini hanyalah perisai dari rasa takut ditertawakan saat menunjukkan ketulusan.',
    choices: [
      {
        tone: 'Kepekaan Puncak · Ketulusan Tanpa Syarat',
        text: '“Aku tidak akan pernah menertawakanmu, Alya. Setiap kata tajammu maupun perhatian kecil yang kau sembunyikan—semuanya membuatku semakin menghargai betapa tulusnya hatimu.”',
        kepekaanDelta: 25,
        reactionMood: 'DERE_TULUS',
        reactionExpression: 'radiant_sincerity',
        alyaReaction:
          'Setitik air mata bahagia berkilau di sudut matanya sebelum berubah menjadi tawa paling jernih yang pernah kau dengar. Ia mengulurkan tangannya ke arahmu di tengah padang bunga. “Kalau begitu... jangan cuma berdiri di situ! Pegang tanganku, Raka—ayo kita berlari sampai ke ujung bukit bunga itu!”',
        narratorFeedback:
          'Kepekaanmu telah menembus seluruh jarak emosional. Langit harapan memancarkan cahaya terhangatnya, membuka jalan menuju resolusi sejati.'
      },
      {
        tone: 'Kepekaan Tinggi · Ajakan Kebebasan',
        text: '“Tentu tidak. Lepaskan saja semua beban itu ke angin siang ini, dan mari kita berlari bersama melintasi padang bunga ini.”',
        kepekaanDelta: 18,
        reactionMood: 'DERE_TULUS',
        reactionExpression: 'radiant_sincerity',
        alyaReaction:
          'Wajah Alya berbinar hangat. Ia menggenggam jemarimu erat-erat. “Awas kalau kau tertinggal di belakangku, ya! Ayo lari!”',
        narratorFeedback:
          'Ikatan yang tulus telah terjalin di bawah langit biru cerah.'
      },
      {
        tone: 'Reaktif Menggoda · Kurang Peka Momen',
        text: '“Haha, akhirnya gadis paling keras kepala di bawah langit ini mengaku juga!”',
        kepekaanDelta: -10,
        reactionMood: 'TSUN_TAJAM',
        reactionExpression: 'glare_blush',
        alyaReaction:
          '“Tuh kan! Sudah kuduga kau pasti akan mengejekku! Lupakan semua yang barusan kukatakan!”',
        narratorFeedback:
          'Ia hampir saja membuka hatinya sepenuhnya, namun godaan di saat yang rapuh membuatnya kembali memasang perisai.'
      }
    ]
  }
];

/**
 * Skenario Resolusi & Kemenangan Naratif (Berlari Bersama di Padang Bunga)
 */
const RESOLUTION_SCENES = {
  victory: [
    {
      chapter: 'Resolusi & Kemenangan Naratif — Langkah di Bawah Langit Harapan',
      speaker: 'Alya Kirana (Ketulusan Penuh · Dere)',
      expression: 'radiant_sincerity',
      poeticNarration:
        'Transisi cahaya hangat menyapu seluruh padang rumput. Musik ceria mengalun mengikuti derap langkah kami yang berlari berdampingan. Ribuan bunga putih kecil merunduk dan berayun mengikuti koordinat langkah kaki kami, melepaskan kelopak-kelopak putih yang menari menuju awan kumulus megah.',
      dialogue:
        '“Haha! Lihat, Raka! Bunga-bunga putih itu membuka jalan setiap kali kita berlari melewatinya! Rasanya... seperti seluruh beban di dadaku terbang bersama angin siang ini!”'
    },
    {
      chapter: 'Resolusi & Kemenangan Naratif — Melampaui Pegunungan Biru',
      speaker: 'Alya Kirana (Ketulusan Penuh · Dere)',
      expression: 'radiant_sincerity',
      poeticNarration:
        'Pegunungan biru statis di kejauhan tak lagi terasa seperti tembok yang memisahkan, melainkan saksi bisu betapa jauh jarak emosional yang telah kami tempuh bersama.',
      dialogue:
        '“Maaf kalau selama ini kata-kataku selalu tajam dan berputar-putar... Terima kasih karena kau cukup peka untuk mendengarkan apa yang tak sanggup kuucapkan. Jangan lepaskan tanganku, ya? Mari terus berlari di bawah langit harapan ini!”'
    }
  ],
  bittersweet: {
    chapter: 'Epilog Kontemplatif — Jarak Pegunungan Biru',
    speaker: 'Alya Kirana (Fluktuatif Tertutup)',
    expression: 'soft_hesitation',
    poeticNarration:
      'Angin padang rumput berembus perlahan. Di kejauhan, pegunungan biru statis masih menyisakan bayang-bayang dingin karena sebagian isyarat tersembunyi di balik kata-kata tajamnya belum sepenuhnya terbaca oleh kepekaanmu.',
    dialogue:
      '“Kau masih belum sepenuhnya mengerti arti di balik sikapku, Raka... Tapi aku masih berdiri di padang bunga ini. Maukah kau merenungkan kembali isyarat hatiku dan mencoba memahami perasaanku sekali lagi?”'
  }
};

/**
 * Generator SVG Potret Ekspresif Alya Kirana (Visual Novel Bust Portrait)
 */
function generateAlyaPortraitSVG(expression = 'look_away_sharp') {
  const isGlare = expression === 'glare_blush';
  const isLookAway = expression === 'look_away_sharp';
  const isFlustered = expression === 'flustered_wind';
  const isSoft = expression === 'soft_hesitation';
  const isRadiant = expression === 'radiant_sincerity';

  const blushOpacity = isRadiant ? 0.65 : isGlare || isFlustered ? 0.75 : isSoft ? 0.45 : 0.25;
  const eyeOffsetX = isLookAway ? -3.5 : 0;

  // Bentuk Alis
  let leftBrow = 'M 54 74 Q 63 70 71 75';
  let rightBrow = 'M 89 75 Q 97 70 106 74';
  if (isGlare || isLookAway) {
    leftBrow = 'M 54 72 L 71 77';
    rightBrow = 'M 89 77 L 106 72';
  } else if (isFlustered || isSoft) {
    leftBrow = 'M 54 76 Q 63 71 71 73';
    rightBrow = 'M 89 73 Q 97 71 106 76';
  } else if (isRadiant) {
    leftBrow = 'M 54 73 Q 63 67 71 73';
    rightBrow = 'M 89 73 Q 97 67 106 73';
  }

  // Bentuk Mulut
  let mouthPath = 'M 75 110 Q 80 108 85 110'; // Tsun cemberut tipis
  let mouthFill = 'none';
  if (isGlare) {
    mouthPath = 'M 74 111 Q 80 106 86 111';
  } else if (isFlustered) {
    mouthPath = 'M 76 109 Q 80 113 84 109 Q 80 106 76 109';
    mouthFill = '#d96b78';
  } else if (isSoft) {
    mouthPath = 'M 74 108 Q 80 113 86 108';
  } else if (isRadiant) {
    mouthPath = 'M 71 106 Q 80 118 89 106 Z';
    mouthFill = '#e06c78';
  }

  return `
  <svg viewBox="0 0 160 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hairGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#8c4338"/>
        <stop offset="55%" stop-color="#692f27"/>
        <stop offset="100%" stop-color="#471d18"/>
      </linearGradient>
      <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff0e3"/>
        <stop offset="100%" stop-color="#fcdbc2"/>
      </linearGradient>
      <linearGradient id="cardiganGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#68a8e0"/>
        <stop offset="100%" stop-color="#3c78b5"/>
      </linearGradient>
      <radialGradient id="sunHalo" cx="75%" cy="20%" r="70%">
        <stop offset="0%" stop-color="rgba(255, 240, 185, 0.55)"/>
        <stop offset="100%" stop-color="rgba(255, 240, 185, 0)"/>
      </radialGradient>
    </defs>

    <!-- Halo Cahaya Harapan di Belakang Karakter -->
    <circle cx="80" cy="95" r="72" fill="url(#sunHalo)" />

    <!-- Rambut Belakang Panjang Melambai -->
    <path d="M 38 65 Q 20 125 14 195 L 146 195 Q 138 125 122 65 Z" fill="url(#hairGrad)" />

    <!-- Pita Putih Musim Panas di Rambut -->
    <path d="M 38 48 L 16 36 L 24 58 Z" fill="#ffffff" stroke="#e2d9c8" stroke-width="1"/>
    <path d="M 122 48 L 144 36 L 136 58 Z" fill="#ffffff" stroke="#e2d9c8" stroke-width="1"/>

    <!-- Leher & Bahu -->
    <rect x="69" y="120" width="22" height="24" rx="8" fill="url(#skinGrad)" />

    <!-- Gaun Putih & Cardigan Biru Langit -->
    <path d="M 32 198 Q 38 140 68 136 L 92 136 Q 122 140 128 198 Z" fill="url(#cardiganGrad)" />
    <path d="M 58 136 L 80 176 L 102 136 Z" fill="#fffdf8" />
    <!-- Pita Merah Muda di Kerah -->
    <path d="M 72 152 L 80 158 L 88 152 L 84 166 L 76 166 Z" fill="#e87a90" />

    <!-- Wajah Anime Ekspresif -->
    <path d="M 46 68 Q 46 116 80 126 Q 114 116 114 68 Q 114 38 80 38 Q 46 38 46 68 Z" fill="url(#skinGrad)" />

    <!-- Rona Pipi (Tsundere Blush) -->
    <ellipse cx="59" cy="97" rx="9" ry="4.8" fill="#eb6e82" opacity="${blushOpacity}" />
    <ellipse cx="101" cy="97" rx="9" ry="4.8" fill="#eb6e82" opacity="${blushOpacity}" />

    <!-- Alis -->
    <path d="${leftBrow}" stroke="#4a201b" stroke-width="2.4" fill="none" stroke-linecap="round" />
    <path d="${rightBrow}" stroke="#4a201b" stroke-width="2.4" fill="none" stroke-linecap="round" />

    <!-- Mata Kiri -->
    <g transform="translate(${eyeOffsetX}, 0)">
      <ellipse cx="63" cy="86" rx="7.2" ry="${isRadiant ? 8.2 : 7.4}" fill="#ffffff" />
      <ellipse cx="63" cy="86" rx="5.2" ry="${isRadiant ? 6.4 : 5.6}" fill="#2b5b84" />
      <circle cx="63" cy="87" r="2.8" fill="#13293d" />
      <circle cx="65.5" cy="83.5" r="2.1" fill="#ffffff" />
      <circle cx="61" cy="89" r="1.1" fill="#ffe6a3" />
    </g>
    <path d="M 53 82 Q 63 76 72 83" stroke="#3b1814" stroke-width="2.6" fill="none" stroke-linecap="round" />

    <!-- Mata Kanan -->
    <g transform="translate(${eyeOffsetX}, 0)">
      <ellipse cx="97" cy="86" rx="7.2" ry="${isRadiant ? 8.2 : 7.4}" fill="#ffffff" />
      <ellipse cx="97" cy="86" rx="5.2" ry="${isRadiant ? 6.4 : 5.6}" fill="#2b5b84" />
      <circle cx="97" cy="87" r="2.8" fill="#13293d" />
      <circle cx="99.5" cy="83.5" r="2.1" fill="#ffffff" />
      <circle cx="95" cy="89" r="1.1" fill="#ffe6a3" />
    </g>
    <path d="M 88 83 Q 97 76 107 82" stroke="#3b1814" stroke-width="2.6" fill="none" stroke-linecap="round" />

    <!-- Hidung Halus -->
    <path d="M 79 94 L 78 99 L 81 100" stroke="#d9a78a" stroke-width="1.5" fill="none" stroke-linecap="round" />

    <!-- Mulut Ekspresif -->
    <path d="${mouthPath}" stroke="#b85662" stroke-width="2.2" fill="${mouthFill}" stroke-linecap="round" />

    <!-- Poni Rambut Depan & Helaian Samping dengan Rim-Light Matahari -->
    <path d="M 42 74 Q 44 32 80 32 Q 116 32 118 74 Q 108 52 98 68 Q 88 48 80 68 Q 70 48 61 68 Q 51 52 42 74 Z" fill="url(#hairGrad)" />
    <path d="M 43 68 Q 38 110 47 148 Q 52 115 49 74 Z" fill="url(#hairGrad)" />
    <path d="M 117 68 Q 122 110 113 148 Q 108 115 111 74 Z" fill="url(#hairGrad)" />

    <!-- Highlight Cahaya Matahari di Puncak Rambut (Kontras Tinggi) -->
    <path d="M 55 48 Q 80 39 105 48" stroke="rgba(255, 238, 186, 0.55)" stroke-width="3" fill="none" stroke-linecap="round" />
  </svg>
  `;
}

window.TSUNDERE_DIALOGUE_ARRAY = TSUNDERE_DIALOGUE_ARRAY;
window.RESOLUTION_SCENES = RESOLUTION_SCENES;
window.generateAlyaPortraitSVG = generateAlyaPortraitSVG;
