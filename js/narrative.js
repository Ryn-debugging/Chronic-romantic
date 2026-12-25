/**
 * ============================================================================
 * NARRATIVE ENGINE V2: 8 INTERACTIVE CHAPTERS, LIVE SVG PORTRAIT &
 * 4 FRIEDRICH NIETZSCHE PHILOSOPHICAL ENDINGS
 * ============================================================================
 */

const TSUNDERE_DIALOGUE_ARRAY = [
  {
    id: 'babak_1_jalan_setapak',
    chapter: 'Babak I · Jalan Setapak Bukit',
    zoneLabel: 'Zona 1 · Jalan Setapak',
    timeOfDay: 'day',
    alyaNormX: 0.17,
    exploreObjective: 'Dekati Alya di jalan setapak (atau periksa termos hangat di dekat batu).',
    ambientGreeting: 'Lama sekali jalannya...!',
    emote: '💢',
    moodState: 'TSUN_DINGIN',
    moodLabel: 'Tsun Defensif (82% Tsun · 18% Dere)',
    moodColor: '#e87a90',
    portraitExpression: 'look_away_sharp',
    poeticNarration:
      'Langit biru membentang bak kanvas harapan yang disepuh emas matahari, sementara pegunungan biru di cakrawala berdiri membeku—seperti jarak tak kasatmata yang selalu Alya bangun setiap kali aku melangkah mendekat.',
    tsunSurface:
      '“Jangan salah paham, Raka! Aku berdiri di kaki bukit bunga ini bukan karena menunggumu. Anginnya saja kebetulan enak untuk membaca, dan langkah kakimu berisik sekali!”',
    bodyCue:
      'Ujung sepatunya mengetuk rumput dengan gugup, sementara tangannya menyembunyikan sesuatu yang hangat di balik punggungnya.',
    subtextHint:
      'Isyarat Hati (Dere): Kelopak bunga sudah menumpuk di ujung sepatunya—ia telah berdiri menunggu di jalan setapak ini hampir satu jam sambil menjaga minuman hangat untukmu.',
    choices: [
      {
        text: '“Angin dari pegunungan biru cukup dingin kalau berdiri lama. Terima kasih sudah tetap di sini sampai aku datang, Alya.”',
        kepekaanDelta: 12,
        resonance: true,
        reactionMood: 'FLUKTUATIF_RAGU',
        reactionExpression: 'glare_blush',
        reactionEmote: '😳',
        alyaReaction:
          'Pipi Alya merona tipis. Ia berdeham sambil memalingkan wajah ke arah bunga putih. “S-siapa yang menunggumu?! Aku cuma malas pindah tempat. Tapi... ya sudah, jangan berdiri terlalu jauh kalau tidak mau kedinginan.”',
        narratorFeedback:
          'Kau tidak terpancing oleh nada ketusnya. Ketulusanmu meredakan perisai pertamanya.'
      },
      {
        requiredItem: 'termos_chamomile',
        text: '✦ [Kenangan Termos] “Inisial ‘R’ di termos chamomile kedua dekat batu itu... kau menyeduhnya khusus untukku ya?”',
        kepekaanDelta: 18,
        resonance: true,
        reactionMood: 'DERE_TERSEMBUNYI',
        reactionExpression: 'flustered_wind',
        reactionEmote: '💗',
        alyaReaction:
          'Mata Alya membelalak panik, wajahnya merah padam sampai ke telinga. “K-kau melihatnya?! A-aku cuma menakar daun teh terlalu banyak tadi pagi! Cepat minum sebelum dingin, dasar pengintai menyebalkan!”',
        narratorFeedback:
          'Perhatianmu pada detail kecil di jalan setapak membuat benteng gengsinya runtuh seketika.'
      },
      {
        text: '“Kalau kehadiranku memang merusak konsentrasimu, baiklah aku jalan sendiri saja ke atas.”',
        kepekaanDelta: -6,
        resonance: false,
        reactionMood: 'TSUN_TAJAM',
        reactionExpression: 'look_away_sharp',
        reactionEmote: '...',
        alyaReaction:
          'Bahu Alya menegang. Jemarinya hampir meraih lengan bajumu sebelum ditariknya kembali. “T-terserah! Pergi saja kalau kau memang tidak pernah peka sedikit pun!”',
        narratorFeedback:
          'Kadang kalimat penolakan tajam hanyalah cara seseorang yang takut kecewa untuk meminta ditemani.'
      }
    ]
  },
  {
    id: 'babak_2_bisikan_bunga',
    chapter: 'Babak II · Bisikan Bunga Putih',
    zoneLabel: 'Zona 1 · Lereng Bunga',
    timeOfDay: 'day',
    alyaNormX: 0.27,
    exploreObjective: 'Susul langkah Alya yang mendaki lereng bunga putih menuju Pohon Ek.',
    ambientGreeting: 'Hati-hati menginjak bunganya!',
    emote: '!',
    moodState: 'TSUN_TAJAM',
    moodLabel: 'Fluktuatif Tajam (68% Tsun · 32% Dere)',
    moodColor: '#f0ad4e',
    portraitExpression: 'glare_blush',
    poeticNarration:
      'Setiap langkah kaki kami membuat ratusan tangkai bunga putih merunduk lembut lalu memantul bangkit kembali—seolah mengajarkan bagaimana kelembutan justru lebih tangguh daripada kekerasan.',
    tsunSurface:
      '“Lihat ulahmu! Kau berjalan terburu-buru sampai mahkota bunga putih di dekat kakimu miring semua. Kau selalu saja ceroboh dan terlalu mengejar angan-anganmu sendiri!”',
    bodyCue:
      'Sambil mengomel, Alya berlutut perlahan memperbaiki tangkai bunga yang rebah, lalu menepuk debu rumput dari ujung lengan kemejamu.',
    subtextHint:
      'Isyarat Hati (Dere): Ia tidak marah pada langkahmu—ia cemas melihat napasmu terengah karena berlari menyusulnya mendaki lereng.',
    choices: [
      {
        text: '“Aku mempercepat langkah karena tak ingin kau mendaki bukit ini sendirian. Terima kasih sudah membersihkan lengan kemejaku.”',
        kepekaanDelta: 12,
        resonance: true,
        reactionMood: 'DERE_TERSEMBUNYI',
        reactionExpression: 'flustered_wind',
        reactionEmote: '💗',
        alyaReaction:
          'Gerakan tangannya terhenti di lenganmu. “A-aku cuma tidak tahan melihat kemeja putih terkena noda rumput! Sudah, selaraskan saja langkahmu di sampingku supaya tidak terengah-engah begitu.”',
        narratorFeedback:
          'Cahaya siang menembus awan kumulus, menghangatkan jarak di antara langkah kalian.'
      },
      {
        text: '“Bunga-bunga putih ini tak patah, Alya. Mereka menunduk sejenak menerima angin, lalu kembali tegak menghadap langit.”',
        kepekaanDelta: 9,
        resonance: true,
        reactionMood: 'FLUKTUATIF_RAGU',
        reactionExpression: 'soft_hesitation',
        reactionEmote: '✦',
        alyaReaction:
          'Alya menatap kelopak kecil yang kembali tegak. Nada suaranya melunak. “Kau selalu punya perumpamaan puitis yang membuatku kehilangan kata-kata untuk berdebat...”',
        narratorFeedback:
          'Ketulusan yang tenang membuat mata Alya menatapmu sedikit lebih lama dari biasanya.'
      },
      {
        text: '“Itu cuma bunga liar biasa yang tumbuh di mana-mana, kenapa hal sekecil itu dipermasalahkan?”',
        kepekaanDelta: -6,
        resonance: false,
        reactionMood: 'TSUN_DINGIN',
        reactionExpression: 'look_away_sharp',
        reactionEmote: '💢',
        alyaReaction:
          'Alya segera berdiri dan menarik tangannya menjauh. “Lupakan saja. Bagi orang yang tidak mau melihat, semuanya memang tampak biasa.”',
        narratorFeedback:
          'Angin dingin dari arah pegunungan biru berembus menyisakan hening.'
      }
    ]
  },
  {
    id: 'babak_3_pohon_ek',
    chapter: 'Babak III · Teduh Pohon Ek',
    zoneLabel: 'Zona 2 · Pohon Ek & Bangku Kayu',
    timeOfDay: 'day',
    alyaNormX: 0.41,
    exploreObjective: 'Temui Alya di bawah Pohon Ek Harapan (periksa bangku kayu di dekatnya!).',
    ambientGreeting: 'Teduh juga di bawah pohon ini...',
    emote: '🌿',
    moodState: 'FLUKTUATIF_RAGU',
    moodLabel: 'Fluktuatif Ragu (52% Tsun · 48% Dere)',
    moodColor: '#f5b041',
    portraitExpression: 'soft_hesitation',
    poeticNarration:
      'Di puncak bukit tengah, sebatang pohon ek tua menaungi bangku kayu yang menghadap langsung ke barisan pegunungan biru. Bayangan dedaunan menari lembut di atas pundak Alya.',
    tsunSurface:
      '“Aku sering datang ke bangku ini sendirian karena di sini tidak ada orang yang menuntutku harus bersikap manis atau mudah ditebak. Jadi jangan berharap aku bakal berubah hanya karena kau ikut duduk di sini.”',
    bodyCue:
      'Meski berkata demikian, ia menggeser duduknya menyisakan separuh ruang bangku kayu yang paling teduh tepat untukmu.',
    subtextHint:
      'Isyarat Hati (Dere): Ini adalah tempat persembunyian favoritnya. Mengizinkanmu berada di ruang sunyinya berarti ia sedang menguji apakah kau menerima dirinya apa adanya.',
    choices: [
      {
        text: '“Aku tidak datang untuk mengubahmu menjadi orang lain, Alya. Duduk tenang menikmati angin bersamamu seperti ini sudah lebih dari cukup.”',
        kepekaanDelta: 13,
        resonance: true,
        reactionMood: 'DERE_TERSEMBUNYI',
        reactionExpression: 'soft_hesitation',
        reactionEmote: '💗',
        alyaReaction:
          'Bahu Alya yang tegang perlahan turun. Sudut bibirnya terangkat membentuk senyum tipis yang nyaris tak terlihat. “...Aneh sekali kau ini. Biasanya orang cepat bosan menghadapi sifat keras kepalaku.”',
        narratorFeedback:
          'Di bawah naungan pohon ek, keheningan di antara kalian tak lagi terasa canggung.'
      },
      {
        requiredItem: 'sketsa_bukit',
        text: '✦ [Kenangan Buku Sketsa] “Goresan pensil di buku sketsamu indah sekali... terutama gambar seseorang yang menatap langit itu.”',
        kepekaanDelta: 18,
        resonance: true,
        reactionMood: 'DERE_TERSEMBUNYI',
        reactionExpression: 'glare_blush',
        reactionEmote: '😳',
        alyaReaction:
          'Alya buru-buru mendekap buku catatannya ke dada dengan pipi semerah senja! “J-jangan dilihat! Itu cuma latihan proporsi bayangan punggung manusia—kebetulan saja siluetnya mirip kemejamu! ...T-tapi benarkah goresannya bagus?”',
        narratorFeedback:
          'Selama ini ia diam-diam mengabadikan sosokmu di dalam lembaran yang paling ia jaga.'
      },
      {
        text: '“Pantas saja kau sering kesepian kalau setiap orang yang mendekat langsung kau pasang tembok setinggi itu.”',
        kepekaanDelta: -8,
        resonance: false,
        reactionMood: 'TSUN_DINGIN',
        reactionExpression: 'look_away_sharp',
        reactionEmote: '...',
        alyaReaction:
          'Tatapan Alya meredup dingin. Ia bangkit berdiri dari bangku kayu. “Kau benar. Aku memang lebih cocok sendirian.”',
        narratorFeedback:
          'Menunjuk lukanya secara langsung hanya membuat perisainya kian mengeras.'
      }
    ]
  },
  {
    id: 'babak_4_angin_saputangan',
    chapter: 'Babak IV · Hembusan Golden Hour',
    zoneLabel: 'Zona 2 → 3 · Lereng Angin',
    timeOfDay: 'golden',
    alyaNormX: 0.53,
    exploreObjective: 'Cahaya sore mulai keemasan! Susul Alya di lereng angin menuju Telaga (ada bunga langka di sekitar sini).',
    ambientGreeting: 'Aduh, anginnya makin kencang!',
    emote: '🍃',
    moodState: 'FLUKTUATIF_RAGU',
    moodLabel: 'Sore Keemasan (45% Tsun · 55% Dere)',
    moodColor: '#f5b041',
    portraitExpression: 'flustered_wind',
    miniGameAfterChoice: 'handkerchief_wind',
    poeticNarration:
      'Matahari mulai condong ke barat, menyepuh awan kumulus dengan warna madu dan keemasan. Tiba-tiba angin lembah berembus kencang, menerbangkan kelopak bunga putih—dan merenggut saputangan bordir dari genggaman Alya!',
    tsunSurface:
      '“Ah—saputanganku! Jangan—jangan lari mengejarnya, Raka, nanti kau tersandung di lereng menuju telaga! Biarkan saja kalau memang terbang!”',
    bodyCue:
      'Tangannya terulur putus asa ke arah angin; matanya berkaca-kaca karena saputangan bordir bunga putih itu jelas sangat berharga baginya.',
    subtextHint:
      'Isyarat Hati (Dere): Itu saputangan bordir yang tadi ia pakai membersihkan kemejamu. Ia melarangmu mengejar hanya karena takut kau terluka.',
    choices: [
      {
        text: '“Tunggu sebentar di sini, Alya—aku pasti menangkapnya sebelum jatuh ke air!” (Kejar Saputangan)',
        kepekaanDelta: 10,
        resonance: true,
        reactionMood: 'DERE_TERSEMBUNYI',
        reactionExpression: 'flustered_wind',
        reactionEmote: '!',
        alyaReaction:
          '“R-Raka, hati-hati di dekat batu telaga!” serunya cemas sambil berlari kecil mengikutimu dari belakang.',
        narratorFeedback:
          'Kau melesat menembus angin sore keemasan demi menjaga benda yang ia sayangi!'
      },
      {
        text: '“Anginnya mengarah ke tepi Telaga Cermin, ayo kita kejar sama-sama!” (Kejar Saputangan)',
        kepekaanDelta: 8,
        resonance: true,
        reactionMood: 'FLUKTUATIF_RAGU',
        reactionExpression: 'soft_hesitation',
        reactionEmote: '!',
        alyaReaction:
          '“Dasar keras kepala! Awas saja kalau kau sampai jatuh ke rumput!”',
        narratorFeedback:
          'Angin bukit menjadi saksi langkah kalian yang berpacu mengejar saputangan putih itu.'
      }
    ]
  },
  {
    id: 'babak_5_telaga_cermin',
    chapter: 'Babak V · Telaga Cermin Langit',
    zoneLabel: 'Zona 3 · Telaga Cermin',
    timeOfDay: 'golden',
    alyaNormX: 0.65,
    exploreObjective: 'Hampiri Alya yang sedang menatap pantulan langit sore di tepi Telaga Cermin.',
    ambientGreeting: 'Airnya memantulkan pegunungan itu...',
    emote: '✨',
    moodState: 'DERE_TERSEMBUNYI',
    moodLabel: 'Refleksi Sore (38% Tsun · 62% Dere)',
    moodColor: '#4cd137',
    portraitExpression: 'soft_hesitation',
    poeticNarration:
      'Permukaan Telaga Cermin memantulkan langit sore keemasan sekaligus bayangan pegunungan biru di kejauhan. Alya menerima kembali saputangannya dengan jemari hangat yang sedikit gemetar.',
    tsunSurface:
      '“Lihat bayangan gunung biru di permukaan air itu, Raka. Dari jauh terlihat agung dan tak tersentuh, padahal begitu permukaan airnya beriak sedikit saja, bayangannya hancur berantakan... Persis sepertiku yang berpura-pura kuat.”',
    bodyCue:
      'Untuk pertama kalinya ia berdiri hanya setengah langkah di sampingmu, menatap pantulan wajah kalian berdua yang berdampingan di air telaga.',
    subtextHint:
      'Isyarat Hati (Dere): Di tepi telaga ini Alya sedang membuka filosofi ketakutan terdalamnya—bahwa di balik sikap tajamnya ada kekacauan perasaan yang takut tidak diterima.',
    choices: [
      {
        text: '“Air yang beriak bukan berarti hancur, Alya. Justru karena beriaklah telaga ini hidup dan memantulkan ribuan kilau matahari.”',
        kepekaanDelta: 14,
        resonance: true,
        reactionMood: 'DERE_TERSEMBUNYI',
        reactionExpression: 'soft_hesitation',
        reactionEmote: '💗',
        alyaReaction:
          'Napas Alya tercekat lembut. Ia menatap pantulan cahaya keemasan di permukaan telaga lalu berbisik pelan, “Kau selalu melihat keindahan bahkan pada bagian diriku yang paling berantakan...”',
        narratorFeedback:
          'Filosofi penerimaanmu menenangkan badai di dalam hatinya. Jarak pegunungan biru terasa kian mencair.'
      },
      {
        requiredItem: 'saputangan_telaga',
        text: '✦ [Kenangan Bordir] “Sulaman dua bunga putih kecil di sudut saputanganmu ini... sejak awal kau tidak pernah ingin berdiri sendirian, kan?”',
        kepekaanDelta: 18,
        resonance: true,
        reactionMood: 'DERE_TULUS',
        reactionExpression: 'radiant_sincerity',
        reactionEmote: '💗',
        alyaReaction:
          'Wajah Alya memerah hangat di bawah cahaya sore, namun kali ini ia tidak memalingkan matanya. “...Curang sekali. Kalau kau sudah membaca sejauh itu, aku tidak punya alasan lagi untuk bersembunyi, bukan?”',
        narratorFeedback:
          'Rahasia kecil di bordir saputangan itu menjadi jembatan kejujuran paling hangat sore ini.'
      },
      {
        text: '“Kalau begitu berhentilah memikirkan gunung itu dan cobalah bersikap lebih santai seperti orang lain.”',
        kepekaanDelta: -5,
        resonance: false,
        reactionMood: 'FLUKTUATIF_RAGU',
        reactionExpression: 'look_away_sharp',
        reactionEmote: '...',
        alyaReaction:
          'Alya menggenggam saputangannya erat-erat dan melangkah mundur setengah langkah. “Seandainya semudah itu menjadi seperti orang lain, aku tidak akan mengatakannya padamu.”',
        narratorFeedback:
          'Ia tidak mencari nasihat instan untuk menjadi orang lain, melainkan seseorang yang memahami kedalamannya.'
      }
    ]
  },
  {
    id: 'babak_6_mahkota_bunga',
    chapter: 'Babak VI · Jalinan Mahkota Bunga',
    zoneLabel: 'Zona 3 → 4 · Tanjakan Senja',
    timeOfDay: 'twilight',
    alyaNormX: 0.76,
    exploreObjective: 'Senja mulai turun! Petik bunga putih langka di sepanjang tanjakan puncak lalu temui Alya.',
    ambientGreeting: 'Langitnya berubah lembayung...',
    emote: '🌼',
    moodState: 'DERE_TERSEMBUNYI',
    moodLabel: 'Senja Lembayung (30% Tsun · 70% Dere)',
    moodColor: '#4cd137',
    portraitExpression: 'soft_hesitation',
    poeticNarration:
      'Langit perlahan berganti jubah menjadi lembayung senja dengan bintang-bintang pucat pertama di zenith. Di sekeliling tanjakan menuju puncak, bunga-bunga putih berkelopak enam memantulkan cahaya keemasan terakhir.',
    tsunSurface:
      '“Kenapa kau berhenti dan memandangi bunga-bunga putih di tanjakan ini dengan wajah seserius itu? Kita hampir sampai di puncak bukit, tahu!”',
    bodyCue:
      'Alya merapikan helaian rambutnya yang tertiup angin senja ke belakang telinga, menatap bunga-bunga putih di tanganmu dengan rasa ingin tahu yang malu-malu.',
    subtextHint:
      'Isyarat Hati (Dere): Jika kau merangkai bunga putih ini menjadi mahkota untuknya, ia akan menyimpannya sebagai simbol keberanian melampaui rasa gengsinya.',
    choices: [
      {
        text: '✦ “Kemarilah sebentar, Alya. Aku ingin merangkai bunga-bunga putih ini menjadi mahkota untukmu.” (Rangkai Mahkota Bunga)',
        kepekaanDelta: 10,
        resonance: true,
        triggerMiniGame: 'floral_crown',
        reactionMood: 'DERE_TULUS',
        reactionExpression: 'flustered_wind',
        reactionEmote: '🌼',
        alyaReaction:
          'Saat kau meletakkan mahkota bunga putih itu di atas rambutnya, Alya menyentuh kelopaknya dengan jemari gemetar dan senyum berkaca-kaca. “B-bodoh... bagaimana kalau aku terlihat konyol? ...Tapi jangan berani-berani melepasnya! Bagaimana, cocok tidak?”',
        narratorFeedback:
          'Mahkota Bunga Putih kini menghiasi rambut Alya—membuka jalan menuju rahasia bintang yang menari.'
      },
      {
        text: '“Aku hanya ingin memastikan kita menikmati setiap langkah senja ini sebelum tiba di puncak.”',
        kepekaanDelta: 8,
        resonance: true,
        reactionMood: 'DERE_TERSEMBUNYI',
        reactionExpression: 'soft_hesitation',
        reactionEmote: '✦',
        alyaReaction:
          'Tatapan Alya menghangat di bawah langit lembayung. “...Iya. Anehnya, aku juga belum ingin perjalanan mendaki bukit ini cepat berakhir.”',
        narratorFeedback:
          'Kalian melangkah perlahan berdampingan menyusuri tanjakan bunga putih.'
      }
    ]
  },
  {
    id: 'babak_7_detak_senja',
    chapter: 'Babak VII · Ambang Puncak Senja',
    zoneLabel: 'Zona 4 · Puncak Padang Bunga',
    timeOfDay: 'twilight',
    alyaNormX: 0.85,
    exploreObjective: 'Hampiri Alya di tepi Puncak Padang Bunga Putih.',
    ambientGreeting: 'Dari sini seluruh lembah terlihat...',
    emote: '💗',
    moodState: 'DERE_TERSEMBUNYI',
    moodLabel: 'Ambang Kejujuran (22% Tsun · 78% Dere)',
    moodColor: '#4cd137',
    portraitExpression: 'flustered_wind',
    poeticNarration:
      'Kami berdiri di hamparan tertinggi bukit bunga putih. Di bawah langit senja yang berpadu dengan bintang awal, perisai terakhir di mata Alya bergetar hebat antara keberanian untuk jujur dan ketakutan lama akan penolakan.',
    tsunSurface:
      '“Seandainya... dan ini cuma pengandaian, jadi jangan besar kepala dulu! Seandainya aku bilang bahwa di balik semua kata-kata tajamku ada kekacauan perasaan karena aku terlalu takut kehilanganmu... apa kau akan menertawakanku?”',
    bodyCue:
      'Suaranya nyaris pecah diterpa angin puncak. Ia menunduk hendak melangkah mundur, jemarinya gemetar menanti satu tindakan nyata darimu.',
    subtextHint:
      'Isyarat Hati (Dere): Kata-kata saja belum cukup saat seseorang hampir mundur karena takut—raih dan genggam tangannya tepat mengikuti detak keberanianmu!',
    choices: [
      {
        text: '✦ Melangkah maju dan raih tangan Alya sebelum ia sempat mundur. (Momen Detak Hati)',
        kepekaanDelta: 10,
        resonance: true,
        triggerMiniGame: 'heartbeat_hold',
        reactionMood: 'DERE_TULUS',
        reactionExpression: 'radiant_sincerity',
        reactionEmote: '💗',
        alyaReaction:
          'Jemari Alya tersentak kecil dalam genggamanmu, lalu balas menggenggam tanganmu dengan sangat erat. “...Tanganmu hangat sekali, Raka. Aku tidak ingin berpura-pura dingin lagi.”',
        narratorFeedback:
          'Detak keberanian kalian berpadu meruntuhkan sisa bayang dingin pegunungan biru.'
      },
      {
        text: '“Haha, akhirnya gadis paling keras kepala di bukit ini mengaku juga!”',
        kepekaanDelta: -14,
        resonance: false,
        reactionMood: 'TSUN_TAJAM',
        reactionExpression: 'glare_blush',
        reactionEmote: '💢',
        alyaReaction:
          '“Tuh kan! Sudah kuduga kau pasti mengejekku! Lupakan semua yang barusan kukatakan!” serunya sambil menarik tangannya kembali ke dada.',
        narratorFeedback:
          'Candaan di saat seseorang membuka luka terdalamnya membuat perisai lamanya kembali tertutup.'
      }
    ]
  },
  {
    id: 'babak_8_puncak_harapan',
    chapter: 'Babak VIII · Di Bawah Langit Harapan',
    zoneLabel: 'Zona 4 · Puncak Harapan',
    timeOfDay: 'hope',
    alyaNormX: 0.90,
    exploreObjective: 'Melangkahlah ke puncak tertinggi bersama Alya untuk menentukan akhir perjalanan kalian.',
    ambientGreeting: 'Raka... lihat langitnya!',
    emote: '✦',
    moodState: 'DERE_TULUS',
    moodLabel: 'Puncak Penentuan',
    moodColor: '#4cd137',
    portraitExpression: 'soft_hesitation',
    poeticNarration:
      'Cahaya keemasan menembus celah awan kumulus megah di puncak tertinggi, menyinari lautan bunga putih yang bergelombang tak bertepi. Pegunungan biru di kejauhan kini menjadi saksi jawaban terakhir yang akan mengikat makna perjalanan ini.',
    tsunSurface:
      '“Kita sudah sampai di ujung bukit bunga ini, Raka. Setelah melihat semua sifat keras kepalaku, semua keraguanku, dan jarak yang selama ini kubuat... menurutmu, apa arti dari semua perjalanan rumit kita hari ini?”',
    bodyCue:
      'Mata Alya yang jernih berkilau menatap lurus ke matamu, rambut dan pitanya berkibar bebas diterpa angin puncak.',
    subtextHint:
      'Isyarat Hati (Dere): Jawaban terakhirmu—bersama tingkat Kepekaan dan kenangan yang telah kau rangkai—akan menentukan takdir filosofis hubungan kalian.',
    choices: [
      {
        text: '“Aku mencintai seluruh perjalanan ini apa adanya, Alya—setiap kata tajammu maupun kelembutanmu yang tersembunyi, tak satu pun ingin kuubah.”',
        kepekaanDelta: 16,
        resonance: true,
        reactionMood: 'DERE_TULUS',
        reactionExpression: 'radiant_sincerity',
        reactionEmote: '✦',
        alyaReaction:
          'Setitik air mata bahagia jatuh sebelum berubah menjadi tawa paling tulus di bawah langit cerah. “Kalau begitu jangan lepaskan tanganku! Ayo kita berlari menembus seluruh hamparan bunga putih ini, Raka!”',
        narratorFeedback:
          'Cahaya harapan menyapu seluruh bukit, membuka gerbang resolusi perjalanan kalian.'
      },
      {
        text: '“Kalaupun kita harus mengulang seribu perdebatan kecil di bukit dingin ini dari awal lagi, aku tetap akan memilih mendakinya bersamamu.”',
        kepekaanDelta: 10,
        resonance: true,
        reactionMood: 'DERE_TERSEMBUNYI',
        reactionExpression: 'glare_blush',
        reactionEmote: '💗',
        alyaReaction:
          'Pipi Alya merona hangat sambil tersenyum malu-malu. “S-seribu kali berdebat denganmu terdengar melelahkan... tapi kalau itu denganmu, kurasa aku tidak keberatan mengulanginya.”',
        narratorFeedback:
          'Sebuah janji abadi terucap lembut di antara desau angin puncak.'
      },
      {
        text: '“Entahlah, mungkin kita berdua hanyalah pengembara yang kebetulan berpapasan untuk belajar memahami jarak masing-masing.”',
        kepekaanDelta: -12,
        resonance: false,
        reactionMood: 'FLUKTUATIF_RAGU',
        reactionExpression: 'soft_hesitation',
        reactionEmote: '...',
        alyaReaction:
          'Alya menatap pegunungan biru dalam diam yang panjang, lalu tersenyum tipis penuh perenungan. “Begitu ya... setidaknya angin di bukit ini pernah mempertemukan langkah kita.”',
        narratorFeedback:
          'Angin senja membawa renungan sunyi seorang pengembara di hadapan cakrawala.'
      }
    ]
  }
];

/**
 * ============================================================================
 * 4 MULTI-ENDINGS DENGAN KUTIPAN FILOSOFI FRIEDRICH NIETZSCHE
 * ============================================================================
 */
const NIETZSCHE_ENDINGS = {
  dancing_star: {
    id: 'dancing_star',
    code: 'ENDING I DARI IV · SECRET TRUE ENDING',
    title: 'Bintang yang Menari di Atas Bukit Bunga',
    subtitle: 'Mahkota Bunga Putih & Keberanian Merangkul Kekacauan Hati',
    unlockHint: 'Capai Kepekaan ≥ 80% dan rangkai Mahkota Bunga Putih untuk Alya.',
    isVictoryRun: true,
    epilogue:
      'Dengan mahkota bunga putih melingkar anggun di rambutnya, Alya berlari menggandeng tanganmu membelah lautan kelopak putih yang beterbangan ke langit. Segala kontradiksi dirinya—antara duri kata-kata tajam dan hangatnya perhatian tersembunyi—tak lagi dipadamkan, melainkan bertransformasi menjadi tawa dan cinta yang paling hidup.',
    nietzscheQuote:
      '“Aku berkata kepadamu: seseorang harus masih memiliki kekacauan di dalam dirinya untuk dapat melahirkan bintang yang menari.”',
    nietzscheSource: '— Friedrich Nietzsche, Thus Spoke Zarathustra (Prolog Zarathustra, §5)',
    nietzscheReflection:
      'Makna Filosofis: Cinta yang sejati bukanlah ketiadaan badai emosi, melainkan keberanian merangkul fluktuasi, kerentanan, dan kekacauan batin pasangan hingga melahirkan keindahan yang bercahaya.'
  },
  amor_fati: {
    id: 'amor_fati',
    code: 'ENDING II DARI IV · TRUE ENDING',
    title: 'Amor Fati: Mencintai Setiap Duri & Kelopak',
    subtitle: 'Langkah Berdampingan di Bawah Langit Harapan',
    unlockHint: 'Capai Kepekaan ≥ 72% pada puncak perjalanan tanpa perlu menyangkal sifat asli Alya.',
    isVictoryRun: true,
    epilogue:
      'Transisi cahaya keemasan menyapu seluruh padang rumput saat musik ceria mengalun mengiringi langkah lari kalian berdua. Ratusan bunga putih merunduk membuka jalan; pegunungan biru yang semula tampak dingin kini berdiri sebagai saksi betapa setiap salah paham dan kesabaran telah menyatukan langkah kalian.',
    nietzscheQuote:
      '“Rumusku bagi keagungan dalam diri manusia adalah Amor Fati: bahwa seseorang tidak ingin segala sesuatu menjadi berbeda—tidak ke depan, tidak ke belakang, tidak dalam seluruh keabadian.”',
    nietzscheSource: '— Friedrich Nietzsche, Ecce Homo (“Why I Am So Clever”, §10)',
    nietzscheReflection:
      'Makna Filosofis: Mencintai seseorang berarti mencintai seluruh takdir perjalanannya—termasuk sikap defensif, jarak dingin, dan proses panjang memahami isyarat hatinya—tanpa ingin menghapus satu momen pun.'
  },
  eternal_recurrence: {
    id: 'eternal_recurrence',
    code: 'ENDING III DARI IV · SWEET TSUNDERE ENDING',
    title: 'Kembalinya yang Abadi di Bukit Angin',
    subtitle: 'Janji Pertemuan yang Diulang Ribuan Kali',
    unlockHint: 'Selesaikan puncak cerita dengan Kepekaan menengah (50% – 71%): manis namun masih menyisakan gengsi.',
    isVictoryRun: false,
    epilogue:
      'Alya belum sepenuhnya melepaskan sifat gengsinya; ia masih memalingkan wajah dengan pipi memerah setiap kali tatapan kalian bertemu. Namun sebelum menuruni bukit, ia menyodorkan kelingkingnya dengan cepat dan berbisik agar kau kembali menemuinya di bangku pohon ek esok hari—dan setiap hari setelahnya.',
    nietzscheQuote:
      '“Hidup ini, sebagaimana kau jalani kini dan telah kau jalani, harus kau jalani sekali lagi dan tak terhitung banyaknya lagi... Apakah kau begitu mencintai momen ini hingga menghendaki kembalinya yang abadi?”',
    nietzscheSource: '— Friedrich Nietzsche, The Gay Science (Buku IV, §341 — Beban Terberat)',
    nietzscheReflection:
      'Makna Filosofis: Meski hubungan penuh perdebatan kecil, canggung, dan belum sempurna, kebahagiaan sejati terbukti ketika dua hati rela mengulangi siklus pertemuan itu berulang kali selamanya.'
  },
  mountain_wanderer: {
    id: 'mountain_wanderer',
    code: 'ENDING IV DARI IV · CONTEMPLATIVE ENDING',
    title: 'Sang Pengembara & Bayang Pegunungan Biru',
    subtitle: 'Kesunyian yang Mengajarkan Arti Kepekaan',
    unlockHint: 'Selesaikan cerita dengan Kepekaan di bawah 50% ketika jarak emosional belum terjembatani.',
    isVictoryRun: false,
    epilogue:
      'Angin senja berembus dingin dari puncak pegunungan biru. Karena banyak isyarat tersembunyi di balik kata tajam Alya yang terlewatkan, ia tersenyum getir lalu melangkah turun lebih dulu—meninggalkan sehelai saputangan hangat di bangku kayu agar kau merenungi jarak yang belum sempat kau tempuh.',
    nietzscheQuote:
      '“Barangsiapa telah mencapai kebebasan nalar sedikit saja, tak dapat merasa dirinya selain sebagai seorang pengembara di muka bumi—bukan peziarah menuju satu tujuan akhir, melainkan pengamat dengan mata yang terbuka.”',
    nietzscheSource: '— Friedrich Nietzsche, Human, All Too Human (Bagian IX, §638 — Sang Pengembara)',
    nietzscheReflection:
      'Makna Filosofis: Jarak dan kegagalan memahami hati seseorang bukanlah akhir yang sia-sia, melainkan cermin sunyi bagi seorang pengembara untuk melatih mata batin yang lebih peka sebelum melangkah kembali.'
  }
};

/**
 * Generator SVG Potret Hidup Alya Kirana (Mendukung Kedipan Mata, Lip-Sync, Angin & Mahkota Bunga Putih)
 */
function generateAlyaPortraitSVG(options = 'look_away_sharp') {
  const opts = typeof options === 'string' ? { expression: options } : options || {};
  const expression = opts.expression || 'look_away_sharp';
  const isBlinking = Boolean(opts.isBlinking);
  const mouthFrame = opts.mouthFrame || 0; // 0 = diam, 1 = setengah bicara, 2 = terbuka bicara
  const hasFlowerCrown = Boolean(opts.hasFlowerCrown);
  const windOffset = opts.windOffset || 0;

  const isGlare = expression === 'glare_blush';
  const isLookAway = expression === 'look_away_sharp';
  const isFlustered = expression === 'flustered_wind';
  const isSoft = expression === 'soft_hesitation';
  const isRadiant = expression === 'radiant_sincerity';

  const blushOpacity = isRadiant ? 0.68 : isGlare || isFlustered ? 0.78 : isSoft ? 0.48 : 0.25;
  const eyeOffsetX = isLookAway ? -3.5 : 0;

  // Alis ekspresif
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

  // Mulut dinamis (mendukung lip-sync saat typewriter berbicara!)
  let mouthPath = 'M 75 110 Q 80 108 85 110';
  let mouthFill = 'none';
  if (mouthFrame === 2) {
    mouthPath = 'M 73 107 Q 80 117 87 107 Q 80 104 73 107 Z';
    mouthFill = '#d96b78';
  } else if (mouthFrame === 1) {
    mouthPath = 'M 75 108 Q 80 113 85 108 Q 80 106 75 108 Z';
    mouthFill = '#d96b78';
  } else if (isGlare) {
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

  const eyesMarkup = isBlinking
    ? `
      <path d="M 55 87 Q 63 91 71 87" stroke="#3b1814" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <path d="M 89 87 Q 97 91 105 87" stroke="#3b1814" stroke-width="2.5" fill="none" stroke-linecap="round" />
    `
    : `
      <g transform="translate(${eyeOffsetX}, 0)">
        <ellipse cx="63" cy="86" rx="7.2" ry="${isRadiant ? 8.2 : 7.4}" fill="#ffffff" />
        <ellipse cx="63" cy="86" rx="5.2" ry="${isRadiant ? 6.4 : 5.6}" fill="#2b5b84" />
        <circle cx="63" cy="87" r="2.8" fill="#13293d" />
        <circle cx="65.5" cy="83.5" r="2.1" fill="#ffffff" />
        <circle cx="61" cy="89" r="1.1" fill="#ffe6a3" />
      </g>
      <path d="M 53 82 Q 63 76 72 83" stroke="#3b1814" stroke-width="2.6" fill="none" stroke-linecap="round" />

      <g transform="translate(${eyeOffsetX}, 0)">
        <ellipse cx="97" cy="86" rx="7.2" ry="${isRadiant ? 8.2 : 7.4}" fill="#ffffff" />
        <ellipse cx="97" cy="86" rx="5.2" ry="${isRadiant ? 6.4 : 5.6}" fill="#2b5b84" />
        <circle cx="97" cy="87" r="2.8" fill="#13293d" />
        <circle cx="99.5" cy="83.5" r="2.1" fill="#ffffff" />
        <circle cx="95" cy="89" r="1.1" fill="#ffe6a3" />
      </g>
      <path d="M 88 83 Q 97 76 107 82" stroke="#3b1814" stroke-width="2.6" fill="none" stroke-linecap="round" />
    `;

  const flowerCrownMarkup = hasFlowerCrown
    ? `
      <g id="floral-crown-layer">
        <path d="M 45 50 Q 80 35 115 50" stroke="#4f9e4d" stroke-width="3.2" fill="none" stroke-linecap="round" />
        ${[49, 64, 80, 96, 111]
          .map((cx, i) => {
            const cy = i === 2 ? 41 : i === 1 || i === 3 ? 43.5 : 48;
            return `
              <g transform="translate(${cx}, ${cy})">
                <circle cx="-3.2" cy="0" r="2.8" fill="#ffffff" />
                <circle cx="3.2" cy="0" r="2.8" fill="#ffffff" />
                <circle cx="0" cy="-3.0" r="2.8" fill="#ffffff" />
                <circle cx="0" cy="3.0" r="2.8" fill="#ffffff" />
                <circle cx="0" cy="0" r="2.1" fill="#f7c948" />
              </g>
            `;
          })
          .join('')}
      </g>
    `
    : '';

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
        <stop offset="0%" stop-color="rgba(255, 240, 185, 0.58)"/>
        <stop offset="100%" stop-color="rgba(255, 240, 185, 0)"/>
      </radialGradient>
    </defs>

    <circle cx="80" cy="95" r="72" fill="url(#sunHalo)" />

    <!-- Rambut Belakang Melambai Halus -->
    <path d="M 38 65 Q ${20 + windOffset} 125 ${14 + windOffset * 1.4} 195 L ${146 + windOffset * 1.2} 195 Q ${138 + windOffset} 125 122 65 Z" fill="url(#hairGrad)" />

    <!-- Pita Putih -->
    <path d="M 38 48 L ${16 + windOffset * 0.8} 36 L ${24 + windOffset * 0.6} 58 Z" fill="#ffffff" stroke="#e2d9c8" stroke-width="1"/>
    <path d="M 122 48 L ${144 + windOffset * 0.8} 36 L ${136 + windOffset * 0.6} 58 Z" fill="#ffffff" stroke="#e2d9c8" stroke-width="1"/>

    <!-- Leher & Cardigan -->
    <rect x="69" y="120" width="22" height="24" rx="8" fill="url(#skinGrad)" />
    <path d="M 32 198 Q 38 140 68 136 L 92 136 Q 122 140 128 198 Z" fill="url(#cardiganGrad)" />
    <path d="M 58 136 L 80 176 L 102 136 Z" fill="#fffdf8" />
    <path d="M 72 152 L 80 158 L 88 152 L 84 166 L 76 166 Z" fill="#e87a90" />

    <!-- Wajah -->
    <path d="M 46 68 Q 46 116 80 126 Q 114 116 114 68 Q 114 38 80 38 Q 46 38 46 68 Z" fill="url(#skinGrad)" />

    <!-- Blush -->
    <ellipse cx="59" cy="97" rx="9" ry="4.8" fill="#eb6e82" opacity="${blushOpacity}" />
    <ellipse cx="101" cy="97" rx="9" ry="4.8" fill="#eb6e82" opacity="${blushOpacity}" />

    <!-- Alis & Mata -->
    <path d="${leftBrow}" stroke="#4a201b" stroke-width="2.4" fill="none" stroke-linecap="round" />
    <path d="${rightBrow}" stroke="#4a201b" stroke-width="2.4" fill="none" stroke-linecap="round" />
    ${eyesMarkup}

    <!-- Hidung & Mulut -->
    <path d="M 79 94 L 78 99 L 81 100" stroke="#d9a78a" stroke-width="1.5" fill="none" stroke-linecap="round" />
    <path d="${mouthPath}" stroke="#b85662" stroke-width="2.2" fill="${mouthFill}" stroke-linecap="round" />

    <!-- Poni & Helaian Samping -->
    <path d="M 42 74 Q 44 32 80 32 Q 116 32 118 74 Q 108 52 98 68 Q 88 48 80 68 Q 70 48 61 68 Q 51 52 42 74 Z" fill="url(#hairGrad)" />
    <path d="M 43 68 Q ${38 + windOffset * 0.6} 110 ${47 + windOffset} 148 Q 52 115 49 74 Z" fill="url(#hairGrad)" />
    <path d="M 117 68 Q ${122 + windOffset * 0.6} 110 ${113 + windOffset} 148 Q 108 115 111 74 Z" fill="url(#hairGrad)" />

    <path d="M 55 48 Q 80 39 105 48" stroke="rgba(255, 238, 186, 0.55)" stroke-width="3" fill="none" stroke-linecap="round" />
    ${flowerCrownMarkup}
  </svg>
  `;
}

window.TSUNDERE_DIALOGUE_ARRAY = TSUNDERE_DIALOGUE_ARRAY;
window.NIETZSCHE_ENDINGS = NIETZSCHE_ENDINGS;
window.generateAlyaPortraitSVG = generateAlyaPortraitSVG;
