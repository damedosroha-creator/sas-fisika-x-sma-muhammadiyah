import type { Question } from '../types/quiz';

export const ENERGI_QUESTIONS: Question[] = [
  {
    id: 19,
    topic: 'energi_terbarukan',
    subtopic: 'Prinsip Kerja PLTS',
    cognitiveLevel: 'C3',
    stimulus: {
      text: 'SMA Muhammadiyah Batam berencana memasang sistem Pembangkit Listrik Tenaga Surya (PLTS) atap untuk menyuplai peralatan laboratorium komputer yang membutuhkan listrik arus bolak-balik (AC) $220\\text{ V}$. Alur kerja sistem PLTS ditunjukkan melalui foto instalasi panel surya dan skema blok komponen di bawah ini.',
      imagePath: '/src/assets/images/plts_solar_panel_1796289061595.jpg',
      imageAlt: 'Rangkaian panel surya fotovoltaik di area terbuka yang terpapar sinar matahari cerah',
      imageCaption: 'Instalasi modul fotovoltaik PLTS untuk menangkap radiasi cahaya matahari.',
      visualType: 'plts_block_diagram',
    },
    prompt:
      'Prinsip konversi energi utama yang berlangsung pada modul sel surya serta fungsi komponen inverter dalam sistem tersebut adalah...',
    options: [
      'Energi panas matahari memanaskan air hingga memutar turbin uap mini, lalu inverter menaikkan frekuensi arus AC',
      'Energi cahaya matahari langsung diubah menjadi energi listrik arus searah (DC) melalui efek fotovoltaik, lalu inverter mengubah arus DC menjadi arus bolak-balik (AC)',
      'Energi kinetik foton memutar kumparan generator di dalam panel menghasilkan arus AC, lalu inverter menyimpannya ke baterai',
      'Energi potensial kimia silikon menghasilkan arus AC langsung, sedangkan inverter menurunkan tegangan dari $220\\text{ V}$ menjadi $12\\text{ V}$',
      'Energi radiasi matahari diubah menjadi energi mekanik pegas mikro, lalu inverter menyearahkan arus AC menjadi DC untuk laboratorium',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban:
        'B. Energi cahaya matahari langsung diubah menjadi energi listrik arus searah (DC) melalui efek fotovoltaik, lalu inverter mengubah arus DC menjadi arus bolak-balik (AC)',
      landasanTeori:
        'Pembangkit Listrik Tenaga Surya (PLTS) berbasis sel fotovoltaik bekerja tanpa bagian mekanik bergerak (tanpa turbin maupun generator). Ketika foton cahaya matahari mengenai bahan semikonduktor (umumnya silikon tipe-p dan tipe-n), elektron terlepas dan mengalir menghasilkan beda potensial serta arus listrik searah (DC) melalui efek fotovoltaik. Agar dapat menyalakan peralatan listrik rumah tangga/sekolah standar ($220\\text{ V}$ AC), arus DC dari baterai atau panel perlu diubah oleh inverter menjadi arus bolak-balik (AC).',
      diketahui: [
        'Sumber energi: radiasi cahaya matahari',
        'Keluaran asli panel surya & baterai: arus listrik searah (DC)',
        'Kebutuhan beban laboratorium komputer: listrik arus bolak-balik (AC) $220\\text{ V}$',
      ],
      ditanyakan: 'Prinsip konversi energi sel surya dan fungsi inverter.',
      rumus: {
        latex: 'E_{\\text{cahaya (foton)}} \\xrightarrow{\\text{efek fotovoltaik}} E_{\\text{listrik DC}} \\xrightarrow{\\text{inverter}} E_{\\text{listrik AC}}',
        keterangan: [
          'Solar Charge Controller (SCC) mengatur pengisian daya ke baterai agar tidak berlebih',
          'Inverter mengonversi tegangan DC menjadi AC sesuai kebutuhan peralatan',
        ],
      },
      penyelesaian: [
        'Panel surya mengonversi energi radiasi cahaya matahari langsung menjadi energi listrik arus searah (DC) melalui efek fotovoltaik pada semikonduktor silikon.',
        'Energi listrik DC dapat disimpan di baterai melalui Solar Charge Controller.',
        'Karena peralatan laboratorium beroperasi dengan arus AC, komponen inverter bertugas mengubah listrik DC menjadi listrik AC.',
      ],
      analisisKonseptual:
        'Pilihan A tertukar dengan prinsip PLTS termal (CSP) atau pemanas air, bukan panel fotovoltaik yang tampak pada foto. Pilihan E terbalik fungsinya: mengubah AC ke DC adalah fungsi rectifier/penyearah, bukan inverter.',
      highlights: [
        'PLTS fotovoltaik mengubah energi cahaya langsung menjadi listrik DC (tanpa turbin).',
        'Inverter berfungsi mengubah arus searah (DC) menjadi arus bolak-balik (AC).',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita masuk ke kelompok materi Energi Terbarukan pada soal nomor sembilan belas. Amati gambar panel surya dan diagram alir komponen PLTS berikut. Sekolah ingin memasok listrik AC 220 volt untuk laboratorium komputer. Bagaimanakah prinsip konversi energi pada sel surya dan apa fungsi inverter?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor sembilan belas. Kunci jawabannya adalah B. Panel surya fotovoltaik bekerja tanpa turbin dan tanpa generator putar. Cahaya matahari mengenai bahan semikonduktor silikon dan langsung melepaskan elektron melalui efek fotovoltaik, menghasilkan listrik arus searah atau DC. Karena komputer laboratorium memakai listrik bolak-balik AC, komponen inverter bertugas mengubah listrik DC dari baterai atau panel menjadi arus AC.',
  },
  {
    id: 20,
    topic: 'energi_terbarukan',
    subtopic: 'Prinsip Kerja PLTB dan Daya Angin',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Sebuah kawasan pesisir membangun ladang Pembangkit Listrik Tenaga Bayu (PLTB) seperti pada gambar. Tim teknisi mencatat hubungan antara kecepatan angin ($v$) dan daya mekanik angin yang menembus sapuan rotor turbin ($P$) pada grafik berikut.',
      imagePath: '/src/assets/images/pltb_wind_turbine_1796289062298.jpg',
      imageAlt: 'Deretan turbin angin tiga bilah berdiri di sepanjang garis pantai yang berangin',
      imageCaption: 'Turbin angin sumbu horizontal di kawasan pesisir berangin kencang.',
      visualType: 'pltb_power_curve',
    },
    prompt:
      'Berdasarkan prinsip fisika PLTB dan grafik tersebut, urutan perubahan energi yang terjadi serta besar daya turbin saat kecepatan angin meningkat dari $4\\text{ m/s}$ menjadi $8\\text{ m/s}$ adalah...',
    options: [
      'Energi potensial udara $\\rightarrow$ energi panas $\\rightarrow$ energi listrik; daya naik menjadi $2$ kali lipat ($120\\text{ kW}$)',
      'Energi kinetik angin $\\rightarrow$ energi kinetik rotasi turbin $\\rightarrow$ energi listrik generator; daya naik menjadi $4$ kali lipat ($240\\text{ kW}$)',
      'Energi kinetik angin $\\rightarrow$ energi mekanik rotasi turbin $\\rightarrow$ energi listrik generator; daya naik menjadi $8$ kali lipat ($480\\text{ kW}$)',
      'Energi kimia udara $\\rightarrow$ energi kinetik turbin $\\rightarrow$ energi listrik; daya naik menjadi $8$ kali lipat ($480\\text{ kW}$)',
      'Energi mekanik rotor $\\rightarrow$ energi potensial angin $\\rightarrow$ energi listrik; daya tetap konstan pada $60\\text{ kW}$',
    ],
    correctIndex: 2,
    explanation: {
      kunciJawaban:
        'C. Energi kinetik angin $\\rightarrow$ energi mekanik rotasi turbin $\\rightarrow$ energi listrik generator; daya naik menjadi $8$ kali lipat ($480\\text{ kW}$)',
      landasanTeori:
        'PLTB memanfaatkan pergerakan massa udara (energi kinetik angin) yang mendorong bilah aerodinamis turbin sehingga poros turbin berputar (energi mekanik rotasi). Poros yang terhubung ke generator listrik melalui gearbox menghasilkan arus listrik berdasarkan induksi elektromagnetik. Secara fisis, laju aliran massa udara per detik sebanding dengan $v$, sedangkan energi kinetik per satuan massa sebanding dengan $v^2$, sehingga daya angin sebanding dengan pangkat tiga kecepatan angin ($P \\propto v^3$).',
      diketahui: [
        'Kecepatan angin awal ($v_1$) $= 4\\text{ m/s}$ dengan daya pada grafik ($P_1$) $= 60\\text{ kW}$',
        'Kecepatan angin akhir ($v_2$) $= 8\\text{ m/s} = 2 v_1$',
      ],
      ditanyakan: 'Urutan perubahan energi pada PLTB dan daya keluaran pada $v_2 = 8\\text{ m/s}$.',
      rumus: {
        latex: 'P = \\frac{1}{2} \\rho_{\\text{udara}} A v^3 C_p \\implies \\frac{P_2}{P_1} = \\left(\\frac{v_2}{v_1}\\right)^3',
        keterangan: [
          '$P$ = daya turbin angin ($\\text{W}$)',
          '$\\rho_{\\text{udara}}$ = massa jenis udara ($\\text{kg/m}^3$)',
          '$A$ = luas sapuan bilah turbin ($\\text{m}^2$)',
          '$v$ = kecepatan angin ($\\text{m/s}$)',
          '$C_p$ = koefisien efisiensi daya turbin',
        ],
      },
      penyelesaian: [
        'Urutan transformasi energi PLTB: Energi kinetik angin $\\rightarrow$ energi mekanik rotasi bilah/poros turbin $\\rightarrow$ energi listrik pada generator.',
        'Perbandingan kecepatan angin: $\\frac{v_2}{v_1} = \\frac{8}{4} = 2$.',
        'Menghitung lonjakan daya: $\\frac{P_2}{P_1} = 2^3 = 8$.',
        'Daya baru saat $v_2 = 8\\text{ m/s}$: $P_2 = 8 \\times 60\\text{ kW} = 480\\text{ kW}$ (sesuai titik pada grafik).',
      ],
      analisisKonseptual:
        'Banyak siswa menduga kenaikan kecepatan dua kali lipat hanya menggandakan daya ($2\\times$) atau empat kali lipat ($v^2$). Karena debit massa udara yang menabrak bilah juga bertambah seiring $v$, total daya meningkat sebanding dengan $v^3$ ($2^3 = 8$ kali lipat).',
      highlights: [
        'Transformasi PLTB: Kinetik angin $\\rightarrow$ Mekanik turbin $\\rightarrow$ Listrik generator.',
        'Daya turbin angin berbanding lurus dengan pangkat tiga kecepatan angin ($P \\propto v^3$).',
        'Kecepatan angin naik $2\\times \\implies$ daya naik $8\\times$.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita perhatikan soal nomor dua puluh. Amati foto turbin angin pesisir dan grafik hubungan daya turbin terhadap kecepatan angin berikut. Saat kecepatan angin 4 meter per detik, dayanya 60 kilowatt. Bagaimana urutan perubahan energi pada PLTB dan berapakah dayanya jika kecepatan angin meningkat dua kali lipat menjadi 8 meter per detik?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor dua pulas. Kunci jawabannya adalah C. Pertama, perubahan energi pada PLTB dimulai dari energi kinetik massa udara yang bergerak, memutar bilah menjadi energi mekanik rotasi turbin, lalu diubah generator menjadi energi listrik. Kedua, ingat bahwa daya angin sebanding dengan pangkat tiga kecepatan angin. Ketika kecepatan angin naik dua kali lipat dari 4 menjadi 8 meter per detik, dayanya melonjak dua pangkat tiga yaitu 8 kali lipat, dari 60 kilowatt menjadi 480 kilowatt.',
  },
  {
    id: 21,
    topic: 'energi_terbarukan',
    subtopic: 'Pemilihan Pembangkit Sesuai Kondisi Geografis',
    cognitiveLevel: 'C5',
    stimulus: {
      text: 'Pemerintah daerah merencanakan program kemandirian listrik desa di empat wilayah dengan karakteristik geografis dan potensi sumber daya alam yang berbeda seperti dirangkum pada tabel pemetaan berikut.',
      visualType: 'geo_four_regions',
      table: {
        caption: 'Profil Potensi Alam Empat Wilayah Pengembangan Energi',
        headers: ['Wilayah', 'Karakteristik Geografis dan Potensi Dominan'],
        rows: [
          ['Wilayah P', 'Pesisir laut terbuka berangin kencang stabil ($8{,}5\\text{ m/s}$) sepanjang tahun'],
          ['Wilayah Q', 'Dataran tinggi di lereng gunung berapi aktif dengan sumber uap panas bawah tanah'],
          ['Wilayah R', 'Lembah pegunungan dengan sungai berarus deras dan terjunan air setinggi $45\\text{ m}$'],
          ['Wilayah S', 'Sentra peternakan sapi perah dengan produksi limbah kotoran ternak melimpah'],
        ],
      },
    },
    prompt:
      'Pasangan jenis pembangkit listrik energi terbarukan yang paling tepat dan optimal untuk dibangun di Wilayah P, Q, R, dan S secara berurutan adalah...',
    options: [
      'PLTA, PLTS, PLTB, dan PLTP',
      'PLTB, PLTP, PLTA, dan Biogas',
      'PLTS, PLTA, PLTP, dan PLTB',
      'PLTB, PLTA, PLTP, dan Biogas',
      'Biogas, PLTP, PLTB, dan PLTA',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban: 'B. PLTB, PLTP, PLTA, dan Biogas',
      landasanTeori:
        'Pemilihan jenis pembangkit energi terbarukan harus disesuaikan dengan potensi sumber daya alam lokal agar efisien, berkelanjutan, dan ekonomis: angin kencang pesisir cocok untuk PLTB, aktivitas vulkanik/panas bumi untuk PLTP, sungai berarus deras dengan beda ketinggian untuk PLTA, intensitas cahaya matahari tinggi untuk PLTS, serta limbah organik ternak/pertanian untuk Biogas.',
      diketahui: [
        'Wilayah P: pesisir berangin kencang ($8,5\\text{ m/s}$)',
        'Wilayah Q: dekat gunung berapi aktif dan reservoir uap panas bumi',
        'Wilayah R: sungai deras dan beda ketinggian terjunan $45\\text{ m}$',
        'Wilayah S: limbah kotoran ternak organik melimpah',
      ],
      ditanyakan: 'Pembangkit energi terbarukan yang paling tepat untuk P, Q, R, dan S secara berurutan.',
      rumus: {
        latex: '\\text{Potensi Lokal} \\longrightarrow \\text{Pembangkit Optimal (Efisiensi Tertinggi)}',
        keterangan: [
          'Kesesuaian geografis menentukan faktor kapasitas pembangkit sepanjang tahun',
        ],
      },
      penyelesaian: [
        'Wilayah P (angin pesisir kencang $8,5\\text{ m/s}$) $\\rightarrow$ PLTB (Tenaga Bayu/Angin).',
        'Wilayah Q (dekat gunung berapi/panas bumi) $\\rightarrow$ PLTP (Tenaga Panas Bumi).',
        'Wilayah R (aliran sungai deras dan tinggi jatuh $45\\text{ m}$) $\\rightarrow$ PLTA (Tenaga Air).',
        'Wilayah S (limbah organik kotoran ternak) $\\rightarrow$ Instalasi Biogas.',
      ],
      analisisKonseptual:
        'Pilihan D tertukar antara Q (gunung berapi) dan R (aliran air deras). Memasang PLTA di kawasan kering tanpa sungai besar atau PLTP di daerah non-vulkanik tidak akan menghasilkan energi yang layak.',
      highlights: [
        'Pesisir berangin $\\rightarrow$ PLTB.',
        'Dekat gunung berapi $\\rightarrow$ PLTP.',
        'Aliran air deras & beda tinggi $\\rightarrow$ PLTA.',
        'Limbah organik/ternak $\\rightarrow$ Biogas.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita perhatikan soal nomor dua puluh satu. Tabel menunjukkan karakteristik empat wilayah: Wilayah P di pesisir berangin kencang, Wilayah Q dekat gunung berapi dengan uap panas, Wilayah R punya sungai deras setinggi 45 meter, dan Wilayah S sentra peternakan dengan limbah organik. Pasangan pembangkit terbarukan manakah yang paling tepat untuk keempat wilayah tersebut secara berurutan?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor dua puluh satu. Kunci jawabannya adalah B: PLTB, PLTP, PLTA, dan Biogas. Wilayah P di pesisir berangin kencang ideal untuk PLTB tenaga bayu. Wilayah Q dekat gunung berapi memanfaatkan uap panas bawah tanah melalui PLTP. Wilayah R dengan sungai deras dan ketinggian terjunan 45 meter cocok untuk PLTA. Sedangkan Wilayah S mengolah limbah kotoran ternak menjadi biogas.',
  },
  {
    id: 22,
    topic: 'energi_terbarukan',
    subtopic: 'Prinsip Kerja PLTP (Panas Bumi)',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Indonesia berada di kawasan Cincin Api Pasifik sehingga memiliki banyak potensi energi panas bumi di sekitar daerah pegunungan vulkanik. Foto dan skema berikut memperlihatkan sistem Pembangkit Listrik Tenaga Panas Bumi (PLTP) yang beroperasi menggunakan sumur produksi dan sumur injeksi.',
      imagePath: '/src/assets/images/pltp_geothermal_plant_1796289063088.jpg',
      imageAlt: 'Pembangkit listrik tenaga panas bumi dengan pipa uap perak dan menara pendingin berlatar pegunungan vulkanik',
      imageCaption: 'Instalasi pipa uap dan menara pendingin PLTP di kawasan pegunungan vulkanik.',
      visualType: 'pltp_steam_cycle',
    },
    prompt:
      'Berdasarkan prinsip kerja PLTP yang berkelanjutan, fungsi utama sumur produksi, turbin uap, dan sumur injeksi kembali dalam sistem tersebut adalah...',
    options: [
      'Sumur produksi menyedot magma cair langsung ke turbin, turbin membakar magma, dan sumur injeksi membuang abu vulkanik',
      'Sumur produksi mengalirkan uap panas bertekanan dari reservoir untuk memutar turbin generator, lalu uap terkondensasi diinjeksikan kembali ke reservoir bawah tanah untuk menjaga cadangan air dan tekanan',
      'Sumur produksi memompa air laut ke dalam kawah gunung berapi, turbin mendinginkan lava, dan sumur injeksi menampung minyak bumi',
      'Sumur produksi menangkap gas metana gunung berapi, turbin menyerap radiasi matahari, dan sumur injeksi mengeringkan lapisan tanah',
      'Sumur produksi menyalurkan uap panas langsung ke kabel jaringan PLN tanpa melalui turbin maupun generator',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban:
        'B. Sumur produksi mengalirkan uap panas bertekanan dari reservoir untuk memutar turbin generator, lalu uap terkondensasi diinjeksikan kembali ke reservoir bawah tanah untuk menjaga cadangan air dan tekanan',
      landasanTeori:
        'PLTP memanfaatkan energi termal alami di dalam kerak bumi (reservoir panas bumi yang dipanaskan batuan panas vulkanik). Uap atau fluida panas bertekanan tinggi dialirkan melalui sumur produksi menuju separator dan turbin uap sehingga memutar generator listrik. Setelah keluar dari turbin, uap didinginkan di kondensor menjadi air lalu dipompakan kembali melalui sumur injeksi ke dalam reservoir agar siklus air dan tekanan uap terjaga secara berkelanjutan.',
      diketahui: [
        'Sumber panas: reservoir panas bumi di kawasan vulkanik',
        'Komponen utama: sumur produksi, separator/turbin uap, generator, kondensor/menara pendingin, sumur injeksi',
      ],
      ditanyakan: 'Fungsi dan alur kerja sumur produksi, turbin, serta sumur injeksi pada PLTP.',
      rumus: {
        latex: 'E_{\\text{termal panas bumi}} \\rightarrow E_{\\text{kinetik uap}} \\rightarrow E_{\\text{mekanik turbin}} \\rightarrow E_{\\text{listrik}}',
        keterangan: [
          'Siklus tertutup melalui sumur injeksi mempertahankan sifat terbarukan sumber panas bumi',
        ],
      },
      penyelesaian: [
        'Sumur produksi mengekstraksi uap panas bertekanan tinggi dari reservoir bawah tanah (bukan magma cair).',
        'Uap memutar bilah turbin yang terkopel dengan generator listrik.',
        'Uap bekas memutar turbin didinginkan di kondensor (tampak kepulan uap air putih bersih pada menara pendingin di foto) lalu diinjeksikan kembali melalui sumur injeksi agar air tanah dan tekanan reservoir tidak habis.',
      ],
      analisisKonseptual:
        'Asap putih yang tampak keluar dari menara pendingin PLTP bukanlah asap polusi pembakaran batu bara, melainkan uap air murni dari proses kondensasi. Selain itu, PLTP tidak pernah menyedot magma secara langsung.',
      highlights: [
        'PLTP memanfaatkan uap air panas bumi (bukan magma langsung).',
        'Sumur injeksi penting untuk mengembalikan air kondensat agar reservoir tetap lestari.',
        'Keunggulan PLTP: beroperasi stabil 24 jam tanpa bergantung cuaca (baseload).',
      ],
    },
    mrJoQuestionScript:
      'Baik, amati foto dan diagram siklus Pembangkit Listrik Tenaga Panas Bumi pada soal nomor dua puluh dua. Pada sistem PLTP terdapat sumur produksi, turbin uap, menara pendingin, dan sumur injeksi. Bagaimanakah peran ketiga komponen utama tersebut agar PLTP dapat menghasilkan listrik secara berkelanjutan?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor dua puluh dua. Kunci jawabannya adalah B. Pada PLTP, sumur produksi mengalirkan uap air panas bertekanan dari reservoir bawah tanah, bukan magma cair, untuk memutar turbin dan generator listrik. Setelah itu, uap didinginkan di kondensor dan airnya dikembalikan ke dalam bumi lewat sumur injeksi agar cadangan air dan tekanan panas bumi terus terjaga.',
  },
  {
    id: 23,
    topic: 'energi_terbarukan',
    subtopic: 'Prinsip Kerja dan Manfaat Biogas',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Sebuah desa sentra peternakan sapi menghadapi penumpukan limbah kotoran ternak yang menimbulkan bau menyengat dan mencemari saluran air. Warga kemudian membangun instalasi biodigester tertutup seperti tampak pada foto dan skema berikut.',
      imagePath: '/src/assets/images/biogas_digester_farm_1796289063638.jpg',
      imageAlt: 'Instalasi kubah biodigester biogas dengan pipa gas di kawasan peternakan pedesaan',
      imageCaption: 'Instalasi biodigester pengolah limbah organik peternakan menjadi biogas.',
      visualType: 'biogas_anaerobic',
    },
    prompt:
      'Berdasarkan proses biokimia di dalam biodigester serta dampak ekologisnya, pernyataan yang paling akurat mengenai prinsip kerja dan manfaat ganda instalasi tersebut adalah...',
    options: [
      'Limbah dibakar bersama oksigen di dalam kubah untuk menghasilkan gas karbon monoksida sebagai bahan bakar',
      'Mikroorganisme melakukan fermentasi anaerob (tanpa oksigen) menguraikan limbah organik menjadi gas metana ($\\text{CH}_4$) sebagai bahan bakar/pembangkit listrik dan menghasilkan pupuk organik dari ampasnya',
      'Limbah didinginkan hingga membeku untuk memisahkan hidrogen murni tanpa keterlibatan bakteri',
      'Bakteri aerob mengubah air seni ternak menjadi listrik arus searah secara langsung seperti panel surya',
      'Gas metana dilepaskan bebas ke atmosfer agar bau berkurang, sedangkan lumpur sisanya dibuang ke sungai',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban:
        'B. Mikroorganisme melakukan fermentasi anaerob (tanpa oksigen) menguraikan limbah organik menjadi gas metana ($\\text{CH}_4$) sebagai bahan bakar/pembangkit listrik dan menghasilkan pupuk organik dari ampasnya',
      landasanTeori:
        'Biogas dihasilkan melalui proses pencernaan anaerob (fermentasi tanpa oksigen) bahan-bahan organik—seperti kotoran ternak, limbah pertanian, atau sampah organik—oleh bakteri metanogen di dalam tangki kedap udara (biodigester). Gas utama yang mudah terbakar adalah metana ($\\text{CH}_4$, sekitar $55\\%\\text{--}70\\%$) dan $\\text{CO}_2$.',
      diketahui: [
        'Bahan baku: limbah organik kotoran ternak',
        'Wadah proses: kubah biodigester tertutup rapat (kedap udara)',
        'Keluaran: gas bahan bakar dan sisa endapan lumpur (slurry/digestat)',
      ],
      ditanyakan: 'Prinsip kerja biokimia biodigester dan manfaat gandanya.',
      rumus: {
        latex: '\\text{Limbah Organik} \\xrightarrow{\\text{fermentasi anaerob}} \\text{CH}_4 + \\text{CO}_2 + \\text{Pupuk Organik}',
        keterangan: [
          '$\\text{CH}_4$ = gas metana yang dapat dibakar untuk kompor atau mesin generator gas',
          'Digestat/slurry = sisa fermentasi kaya hara sebagai pupuk organik',
        ],
      },
      penyelesaian: [
        'Kubah tertutup menciptakan kondisi kedap oksigen (anaerob) yang diperlukan bakteri metanogen.',
        'Gas metana yang tertampung disalurkan lewat pipa untuk memasak atau memutar generator listrik.',
        'Membakar metana terkendali di biodigester justru mencegah metana terlepas liar ke atmosfer (padahal metana adalah gas rumah kaca yang jauh lebih kuat memerangkap panas daripada $\\text{CO}_2$), sekaligus menghasilkan pupuk organik bebas bau.',
      ],
      analisisKonseptual:
        'Pilihan A keliru karena fermentasi biogas tidak memakai pembakaran beroksigen di dalam tangki; justru oksigen harus dicegah masuk ke dalam biodigester. Pilihan E sangat merusak lingkungan karena melepas $\\text{CH}_4$ bebas memperparah pemanasan global.',
      highlights: [
        'Biogas diproses secara ANAEROB (tanpa oksigen) di tangki tertutup.',
        'Kandungan energi utama biogas adalah gas metana ($\\text{CH}_4$).',
        'Manfaat ganda: energi bersih + pupuk organik + mengurangi emisi metana liar.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita perhatikan soal nomor dua puluh tiga. Amati foto instalasi biodigester biogas di desa peternakan berikut. Limbah kotoran ternak dimasukkan ke dalam kubah tertutup rapat. Proses apakah yang terjadi di dalam biodigester dan apa manfaat ganda yang diperoleh warga?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor dua puluh tiga. Kunci jawabannya adalah B. Di dalam tangki kedap udara, bakteri pengurai melakukan fermentasi anaerob, yaitu penguraian tanpa oksigen, sehingga menghasilkan gas metana yang mudah terbakar sebagai sumber energi. Selain menghasilkan gas untuk memasak atau listrik, ampas sisanya juga menjadi pupuk organik bermutu dan mencegah gas metana terlepas liar ke atmosfer.',
  },
  {
    id: 24,
    topic: 'energi_terbarukan',
    subtopic: 'Urutan Perubahan Energi pada PLTA',
    cognitiveLevel: 'C3',
    stimulus: {
      text: 'Perhatikan foto bendungan Pembangkit Listrik Tenaga Air (PLTA) berskala besar dan skema lintasan air dari waduk atas melewati pipa pesat (penstock) menuju rumah turbin di bagian bawah bendungan.',
      imagePath: '/src/assets/images/plta_dam_hydro_1796289062871.jpg',
      imageAlt: 'Bendungan PLTA dengan waduk air di ketinggian dan aliran air deras menuju bangunan pembangkit di bawah',
      imageCaption: 'Waduk penampung air pada ketinggian dan gedung turbin PLTA di hilir bendungan.',
      visualType: 'plta_energy_chain',
    },
    prompt:
      'Urutan transformasi energi yang paling tepat terjadi pada sistem PLTA mulai dari air yang tertampung di waduk hingga listrik dialirkan dari generator adalah...',
    options: [
      'Energi kinetik air $\\rightarrow$ energi potensial gravitasi $\\rightarrow$ energi termal turbin $\\rightarrow$ energi listrik',
      'Energi potensial gravitasi air $\\rightarrow$ energi kinetik aliran air $\\rightarrow$ energi mekanik turbin $\\rightarrow$ energi listrik generator',
      'Energi kimia air $\\rightarrow$ energi potensial pegas $\\rightarrow$ energi mekanik generator $\\rightarrow$ energi listrik',
      'Energi potensial gravitasi air $\\rightarrow$ energi listrik turbin $\\rightarrow$ energi kinetik air $\\rightarrow$ energi magnet',
      'Energi termal waduk $\\rightarrow$ energi potensial listrik $\\rightarrow$ energi mekanik turbin $\\rightarrow$ energi kinetik',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban:
        'B. Energi potensial gravitasi air $\\rightarrow$ energi kinetik aliran air $\\rightarrow$ energi mekanik turbin $\\rightarrow$ energi listrik generator',
      landasanTeori:
        'Berdasarkan hukum kekekalan energi mekanik dan prinsip induksi elektromagnetik, air yang berada di waduk pada ketinggian $h$ menyimpan energi potensial gravitasi. Ketika pintu air dibuka, air meluncur turun melalui pipa pesat sehingga energi potensial berubah menjadi energi kinetik aliran berkecepatan tinggi. Tumbukan air memutar sudu turbin (energi mekanik rotasi), yang memutar rotor generator untuk menghasilkan energi listrik.',
      diketahui: [
        'Air ditampung di waduk atas pada ketinggian $h$',
        'Air mengalir deras menuruni pipa pesat menuju turbin di bawah',
        'Poros turbin terhubung langsung ke generator listrik',
      ],
      ditanyakan: 'Urutan perubahan bentuk energi pada PLTA secara berurutan.',
      rumus: {
        latex: 'E_p = mgh \\longrightarrow E_k = \\frac{1}{2}mv^2 \\longrightarrow E_{\\text{mekanik turbin}} \\longrightarrow E_{\\text{listrik}}',
        keterangan: [
          '$E_p$ = energi potensial gravitasi air di waduk ($\\text{J}$)',
          '$E_k$ = energi kinetik aliran air di pipa pesat ($\\text{J}$)',
        ],
      },
      penyelesaian: [
        'Tahap 1 (Waduk atas): Air diam di ketinggian memiliki energi potensial gravitasi.',
        'Tahap 2 (Pipa pesat): Air meluncur turun berubah menjadi energi kinetik aliran air.',
        'Tahap 3 (Turbin): Aliran air mendorong sudu turbin menjadi energi mekanik putaran.',
        'Tahap 4 (Generator): Putaran rotor di dalam medan magnet menghasilkan energi listrik.',
      ],
      analisisKonseptual:
        'Pilihan A membalik posisi energi kinetik dan potensial pada waduk atas. Pada PLTA konvensional tidak ada pembakaran atau pemanasan uap (energi termal) untuk memutar turbin.',
      highlights: [
        'Urutan wajib PLTA: Potensial gravitasi $\\rightarrow$ Kinetik air $\\rightarrow$ Mekanik turbin $\\rightarrow$ Listrik generator.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita perhatikan soal nomor dua puluh empat. Amati foto bendungan PLTA dan diagram alirannya. Air ditampung di waduk atas, mengalir deras menuruni pipa pesat, lalu memutar turbin dan generator. Manakah urutan perubahan energi yang paling tepat dari awal hingga menghasilkan listrik?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor dua puluh empat. Kunci jawabannya adalah B. Air yang tersimpan di waduk pada posisi tinggi memiliki energi potensial gravitasi. Saat dialirkan turun melalui pipa pesat, energi potensial berubah menjadi energi kinetik aliran air. Aliran deras ini menumbuk sudu turbin menjadi energi mekanik putaran, dan akhirnya generator mengubah energi mekanik tersebut menjadi energi listrik.',
  },
  {
    id: 25,
    topic: 'energi_terbarukan',
    subtopic: 'Daya PLTA Berdasarkan Tinggi Jatuh dan Debit',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Sebuah pembangkit listrik mikrohidro (PLTA skala kecil) dibangun di sebuah lereng desa dengan data teknis ketinggian jatuh air efektif, debit aliran, dan efisiensi turbin-generator seperti ditunjukkan pada diagram dan tabel parameter berikut (gunakan $\\rho_{\\text{air}} = 1.000\\text{ kg/m}^3$ dan $g = 10\\text{ m/s}^2$).',
      visualType: 'plta_head_debit',
      table: {
        caption: 'Parameter Teknis Operasi PLTA Mikrohidro',
        headers: ['Parameter', 'Simbol', 'Nilai'],
        rows: [
          ['Tinggi jatuh air efektif', '$h$', '$20\\text{ m}$'],
          ['Debit aliran air', '$Q$', '$0,5\\text{ m}^3/\\text{s}$'],
          ['Efisiensi sistem turbin-generator', '$\\eta$', '$80\\%$'],
          ['Massa jenis air', '$\\rho$', '$1.000\\text{ kg/m}^3$'],
        ],
      },
    },
    prompt:
      'Berdasarkan parameter tersebut, besar daya listrik yang dihasilkan oleh PLTA mikrohidro itu adalah...',
    options: [
      '$16\\text{ kW}$',
      '$40\\text{ kW}$',
      '$80\\text{ kW}$',
      '$100\\text{ kW}$',
      '$160\\text{ kW}$',
    ],
    correctIndex: 2,
    explanation: {
      kunciJawaban: 'C. $80\\text{ kW}$',
      landasanTeori:
        'Daya potensial aliran air yang jatuh dari ketinggian $h$ dengan debit $Q = \\frac{V}{t}$ berasal dari laju energi potensial gravitasi tiap detik ($P_{\\text{air}} = \\frac{mgh}{t} = \\frac{\\rho V g h}{t} = \\rho g h Q$). Karena tidak seluruh energi mekanik air terkonversi sempurna akibat gesekan pipa, turbin, dan rugi generator, daya listrik keluarannya dikalikan efisiensi sistem $\\eta$.',
      diketahui: [
        'Tinggi jatuh efektif ($h$) $= 20\\text{ m}$',
        'Debit air ($Q$) $= 0,5\\text{ m}^3/\\text{s}$',
        'Efisiensi ($\\% \\eta$) $= 80\\% = 0,80$',
        'Massa jenis air ($\\rho$) $= 1.000\\text{ kg/m}^3$',
        'Percepatan gravitasi ($g$) $= 10\\text{ m/s}^2$',
      ],
      ditanyakan: 'Daya listrik keluaran PLTA ($P$).',
      rumus: {
        latex: 'P = \\eta \\cdot \\rho \\cdot g \\cdot h \\cdot Q',
        keterangan: [
          '$P$ = daya listrik keluaran ($\\text{W}$)',
          '$\\eta$ = efisiensi sistem (tanpa satuan, $0 < \\eta \\le 1$)',
          '$\\rho$ = massa jenis air ($\\text{kg/m}^3$)',
          '$g$ = percepatan gravitasi ($\\text{m/s}^2$)',
          '$h$ = tinggi jatuh air efektif ($\\text{m}$)',
          '$Q$ = debit aliran air ($\\text{m}^3/\\text{s}$)',
        ],
      },
      penyelesaian: [
        'Menghitung daya teoretis aliran air ($100\\%$): $P_{\\text{air}} = 1.000 \\times 10 \\times 20 \\times 0,5 = 100.000\\text{ W} = 100\\text{ kW}$.',
        'Mengalikan dengan efisiensi $\\eta = 0,80$: $P = 0,80 \\times 100.000\\text{ W} = 80.000\\text{ W}$.',
        'Mengonversi ke kilowatt ($\\div 1.000$): $P = 80\\text{ kW}$.',
      ],
      analisisKonseptual:
        'Pilihan D ($100\\text{ kW}$) adalah daya potensial air sebelum memperhitungkan efisiensi $80\\%$. Pilihan B ($40\\text{ kW}$) atau E ($160\\text{ kW}$) muncul jika keliru mengalikan faktor debit $0,5$ atau efisiensi.',
      highlights: [
        'Rumus wajib daya PLTA: $P = \\eta \\rho g h Q$.',
        'Daya berbanding lurus dengan tinggi jatuh ($h$) dan debit air ($Q$).',
        '$1\\text{ kW} = 1.000\\text{ W}$.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita lihat soal nomor dua puluh lima. Perhatikan data teknis PLTA mikrohidro pada tabel: tinggi jatuh air 20 meter, debit air 0,5 meter kubik per detik, efisiensi sistem 80 persen, massa jenis air 1.000 kilogram per meter kubik, dan gravitasi 10 meter per detik kuadrat. Berapakah daya listrik yang dihasilkan PLTA tersebut?',
    mrJoExplanationScript:
      'Mari kita hitung bersama pada soal nomor dua puluh lima. Kunci jawabannya adalah C, 80 kilowatt. Gunakan rumus daya PLTA: P sama dengan eta dikali rho dikali g dikali h dikali Q. Pertama, kita substitusikan nilainya: 0,80 dikali 1.000 dikali 10 dikali 20 dikali 0,5. Perkalian 1.000 kali 10 kali 20 kali 0,5 menghasilkan 100.000 watt atau 100 kilowatt. Kemudian dikalikan efisiensi 0,80 sehingga diperoleh 80.000 watt, atau 80 kilowatt.',
  },
  {
    id: 26,
    topic: 'energi_terbarukan',
    subtopic: 'Analisis Perbandingan Daya PLTA (Tinggi Jatuh & Debit)',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Pada musim hujan, sebuah PLTA menghasilkan daya listrik stabil sebesar $120\\text{ MW}$. Ketika memasuki musim kemarau panjang, debit sungai yang masuk ke turbin berkurang hingga menjadi setengah dari debit musim hujan ($Q_{\\text{kemarau}} = \\frac{1}{2} Q_{\\text{hujan}}$), sedangkan ketinggian permukaan air waduk turun menjadi $80\\%$ dari tinggi jatuh semula ($h_{\\text{kemarau}} = 0,8\\, h_{\\text{hujan}}$). Asumsikan efisiensi turbin-generator tetap sama.',
      visualType: 'plta_season_comparison',
    },
    prompt:
      'Besar daya listrik yang mampu dihasilkan PLTA tersebut pada kondisi musim kemarau adalah...',
    options: [
      '$96\\text{ MW}$',
      '$60\\text{ MW}$',
      '$48\\text{ MW}$',
      '$30\\text{ MW}$',
      '$24\\text{ MW}$',
    ],
    correctIndex: 2,
    explanation: {
      kunciJawaban: 'C. $48\\text{ MW}$',
      landasanTeori:
        'Berdasarkan persamaan daya PLTA $P = \\eta \\rho g h Q$, apabila efisiensi ($\\eta$), massa jenis air ($\\rho$), dan percepatan gravitasi ($g$) bernilai tetap, maka daya listrik keluaran berbanding lurus secara langsung terhadap hasil kali tinggi jatuh air ($h$) dan debit aliran air ($Q$).',
      diketahui: [
        'Daya saat musim hujan ($P_1$) $= 120\\text{ MW}$',
        'Perubahan debit: $Q_2 = \\frac{1}{2} Q_1 = 0,5 Q_1$',
        'Perubahan tinggi jatuh: $h_2 = 80\\%\\, h_1 = 0,8 h_1$',
        '$\\eta$, $\\rho$, dan $g$ konstan',
      ],
      ditanyakan: 'Daya listrik PLTA pada musim kemarau ($P_2$).',
      rumus: {
        latex: '\\frac{P_2}{P_1} = \\frac{h_2 \\cdot Q_2}{h_1 \\cdot Q_1}',
        keterangan: [
          '$P_1, P_2$ = daya listrik musim hujan dan kemarau ($\\text{MW}$)',
          '$h_1, h_2$ = tinggi jatuh air masing-masing kondisi ($\\text{m}$)',
          '$Q_1, Q_2$ = debit aliran air masing-masing kondisi ($\\text{m}^3/\\text{s}$)',
        ],
      },
      penyelesaian: [
        'Menghitung rasio daya: $\\frac{P_2}{P_1} = \\frac{(0,8 h_1)(0,5 Q_1)}{h_1 Q_1} = 0,8 \\times 0,5 = 0,40$ (turun menjadi $40\\%$).',
        'Menghitung daya musim kemarau: $P_2 = 0,40 \\times 120\\text{ MW} = 48\\text{ MW}$.',
      ],
      analisisKonseptual:
        'Pilihan B ($60\\text{ MW}$) keliru karena hanya memperhitungkan penurunan debit menjadi setengahnya tanpa memasukkan penurunan tinggi jatuh air menjadi $0,8$ kali semula. Pilihan A ($96\\text{ MW}$) hanya memperhitungkan penurunan tinggi jatuh tanpa penurunan debit.',
      highlights: [
        'Pada $\\eta, \\rho, g$ tetap, perbandingan daya PLTA cukup menghitung $\\frac{P_2}{P_1} = \\frac{h_2 Q_2}{h_1 Q_1}$.',
        'Penurunan debit dan tinggi muka air waduk saat kemarau langsung menurunkan kapasitas daya PLTA.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita perhatikan soal nomor dua puluh enam. Saat musim hujan, PLTA menghasilkan daya 120 megawatt. Saat kemarau, debit air turun menjadi setengah dari semula dan tinggi jatuh air turun menjadi 80 persen dari semula, dengan efisiensi tetap. Berapakah daya listrik PLTA pada musim kemarau?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor dua puluh enam. Kunci jawabannya adalah C, 48 megawatt. Karena eta, rho, dan g tetap, maka daya PLTA berbanding lurus dengan hasil kali tinggi jatuh h dan debit Q. Rasio daya kemarau terhadap musim hujan adalah 0,8 dikali 0,5 sama dengan 0,4 atau 40 persen. Jadi daya pada musim kemarau adalah 0,4 dikali 120 megawatt, hasilnya 48 megawatt.',
  },
  {
    id: 27,
    topic: 'energi_terbarukan',
    subtopic: 'Faktor yang Memengaruhi Kinerja PLTS',
    cognitiveLevel: 'C5',
    stimulus: {
      text: 'Empat modul panel surya identik berkapasitas puncak masing-masing $100\\text{ Wp}$ diuji secara bersamaan pada tengah hari yang cerah dengan kondisi perlakuan permukaan dan posisi berbeda. Hasil pengukuran daya listrik keluarannya tercatat pada tabel dan grafik batang berikut.',
      visualType: 'plts_factors_comparison',
      table: {
        caption: 'Data Uji Kinerja Empat Kondisi Panel Surya Identik ($100\\text{ Wp}$)',
        headers: ['Panel', 'Kondisi Pengujian', 'Daya Keluaran Terukur'],
        rows: [
          ['Panel 1', 'Bersih, sudut kemiringan menghadap matahari, tanpa bayangan', '92 W'],
          ['Panel 2', 'Permukaan kaca tertutup lapisan debu kering yang tebal', '61 W'],
          ['Panel 3', '25% area sel tertutup bayangan ranting pohon secara parsial', '38 W'],
          ['Panel 4', 'Dipasang datar ($0^\\circ$) saat posisi matahari condong $45^\\circ$', '65 W'],
        ],
      },
    },
    prompt:
      'Analisis yang paling tepat menjelaskan hasil eksperimen keempat panel surya tersebut adalah...',
    options: [
      'Debu tebal pada Panel 2 tidak memengaruhi kinerja karena panas matahari tetap menembus kaca tanpa mengurangi foton',
      'Panel 3 mengalami penurunan daya paling tajam meski hanya $25\\%$ area yang terbayangi karena sel-sel surya terhubung seri sehingga sel yang terbayangi menghambat aliran arus sel lainnya',
      'Sudut kemiringan pada Panel 4 menghasilkan daya terbesar karena posisi datar memantulkan seluruh cahaya ke sel',
      'Intensitas cahaya tidak memengaruhi tegangan maupun arus keluaran, hanya memengaruhi suhu baterai',
      'Untuk memaksimalkan kinerja PLTS di lingkungan berdebu dan berpohon, panel cukup dipasang terbalik menghadap ke bawah',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban:
        'B. Panel 3 mengalami penurunan daya paling tajam meski hanya $25\\%$ area yang terbayangi karena sel-sel surya terhubung seri sehingga sel yang terbayangi menghambat aliran arus sel lainnya',
      landasanTeori:
        'Daya keluaran PLTS sangat dipengaruhi oleh empat faktor utama: (1) intensitas cahaya matahari yang diterima, (2) kebersihan permukaan dari debu/kotoran yang menghalangi atau memantulkan cahaya, (3) ada tidaknya bayangan (shading) yang menutup sebagian sel, dan (4) sudut kemiringan (tilt angle) panel terhadap arah datang sinar matahari agar mendekati tegak lurus ($\\cos \\theta$ maksimum). Pada modul surya standar, sel-sel disusun secara seri; ketika sebagian sel tertutup bayangan, sel tersebut menjadi beban berhambatan tinggi yang membatasi arus seluruh untai seri.',
      diketahui: [
        'Panel 1 (bersih, sudut optimal, tanpa bayangan): $92\\text{ W}$ (tertinggi)',
        'Panel 2 (berdebu tebal): turun menjadi $61\\text{ W}$',
        'Panel 3 (bayangan $25\\%$): anjlok paling rendah menjadi $38\\text{ W}$',
        'Panel 4 (sudut tidak optimal/condong $45^\\circ$): turun menjadi $65\\text{ W}$',
      ],
      ditanyakan: 'Analisis ilmiah faktor-faktor yang menurunkan daya keluaran panel surya.',
      rumus: {
        latex: 'I_{\\text{eff}} = I_0 \\cos \\theta \\quad \\text{dan} \\quad P = V \\cdot I',
        keterangan: [
          '$I_{\\text{eff}}$ = intensitas cahaya efektif yang mengenai permukaan panel ($\\text{W/m}^2$)',
          '$\\theta$ = sudut antara sinar datang dengan garis normal permukaan panel',
        ],
      },
      penyelesaian: [
        'Panel 1 memperoleh sudut datang mendekati normal ($\\theta \\approx 0^\\circ, \\cos 0^\\circ = 1$) tanpa penghalang sehingga dayanya paling tinggi ($92\\text{ W}$).',
        'Panel 4 menerima intensitas efektif lebih kecil karena sudut datang miring $45^\\circ$ ($\\cos 45^\\circ \\approx 0,707$), sehingga dayanya turun di kisaran $65\\text{ W}$ ($\\approx 0,707 \\times 92\\text{ W}$).',
        'Panel 2 terhalang partikel debu yang menyerap dan menghamburkan cahaya.',
        'Panel 3 meski hanya $25\\%$ area yang terbayangi mengalami anjloknya daya hingga $38\\text{ W}$ karena efek rangkaian seri sel (partial shading) yang menghambat arus keseluruhan modul.',
      ],
      analisisKonseptual:
        'Nilai daya Panel 4 ($65\\text{ W}$) sangat konsisten dengan hukum proyeksi kosinus ($92\\text{ W} \\times \\cos 45^\\circ \\approx 65\\text{ W}$). Sementara fenomena partial shading pada Panel 3 merupakan alasan penting mengapa area sekitar PLTS harus bebas naungan pohon/gedung.',
      highlights: [
        '4 faktor penentu kinerja PLTS: intensitas cahaya, debu, bayangan (shading), dan sudut kemiringan panel.',
        'Bayangan parsial (partial shading) menurunkan daya secara drastis akibat hubungan seri sel.',
        'Intensitas efektif maksimum saat sinar matahari jatuh tegak lurus permukaan panel.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita perhatikan soal nomor dua puluh tujuh. Empat panel surya identik diuji: Panel 1 bersih dan menghadap matahari menghasilkan 92 watt; Panel 2 berdebu tebal menghasilkan 61 watt; Panel 3 hanya 25 persen tertutup bayangan pohon tetapi dayanya anjlok paling rendah ke 38 watt; Panel 4 dipasang datar miring 45 derajat menghasilkan 65 watt. Analisis manakah yang paling tepat menjelaskan hasil ini?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor dua puluh tujuh. Kunci jawabannya adalah B. Kinerja panel surya bergantung pada intensitas cahaya, kebersihan permukaan dari debu, ada tidaknya bayangan, serta sudut kemiringan panel. Menariknya, pada Panel 3 meski hanya seperempat bagian yang terkena bayangan, dayanya anjlok paling drastis ke 38 watt. Hal ini terjadi karena sel-sel surya di dalam modul tersambung secara seri, sehingga sel yang gelap menghambat aliran arus seluruh rangkaian.',
  },
  {
    id: 28,
    topic: 'energi_terbarukan',
    subtopic: 'Pemanas Air Tenaga Surya (Pelat Hitam & Kaca)',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Sebuah rumah menggunakan pemanas air tenaga surya tipe kolektor pelat datar yang dipasang di atas genteng seperti tampak pada foto dan diagram penampang berikut. Di bawah lapisan kaca bening terdapat pelat logam berwarna hitam doff yang dilekati pipa-pipa tembaga berisi air, serta lapisan isolator di bagian paling bawah.',
      imagePath: '/src/assets/images/solar_water_heater_1796289063785.jpg',
      imageAlt: 'Pemanas air tenaga surya di atas atap rumah dengan kolektor pelat hitam berkaca dan tangki penyimpanan di atasnya',
      imageCaption: 'Unit kolektor datar pemanas air tenaga surya dengan pelat penyerap hitam dan penutup kaca.',
      visualType: 'solar_water_heater_section',
    },
    prompt:
      'Fungsi fisika dari pelat logam berwarna hitam doff dan lapisan penutup kaca bening pada kolektor pemanas air tersebut secara berurutan adalah...',
    options: [
      'Pelat hitam memantulkan seluruh cahaya matahari agar tidak terlalu panas, dan kaca menyerap air hujan untuk masuk ke pipa',
      'Pelat hitam bertindak sebagai penyerap radiasi kalor yang sangat baik (emisivitas tinggi), sedangkan kaca bening meneruskan cahaya tampak masuk namun menahan radiasi panas inframerah dan menghambat pelepasan kalor konveksi ke udara',
      'Pelat hitam mencegah perpindahan kalor secara konduksi ke pipa air, sedangkan kaca mendinginkan air di dalam tangki',
      'Pelat hitam mengubah cahaya matahari menjadi listrik DC terlebih dahulu, sedangkan kaca berfungsi sebagai isolator listrik',
      'Pelat hitam hanya berfungsi sebagai hiasan estetika atap, sedangkan seluruh pemanasan air dilakukan langsung oleh kaca bening',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban:
        'B. Pelat hitam bertindak sebagai penyerap radiasi kalor yang sangat baik (emisivitas tinggi), sedangkan kaca bening meneruskan cahaya tampak masuk namun menahan radiasi panas inframerah dan menghambat pelepasan kalor konveksi ke udara',
      landasanTeori:
        'Pemanas air tenaga surya memanfaatkan prinsip penyerapan radiasi dan perpindahan kalor (konduksi, konveksi, radiasi). Permukaan berwarna hitam kusam (doff) memiliki koefisien absorptivitas/emisivitas mendekati $1$ ($e \\approx 1$), sehingga sangat efektif menyerap energi radiasi matahari dan memindahkannya secara konduksi ke pipa tembaga berisi air. Lapisan penutup kaca bening bekerja seperti efek rumah kaca: transparan bagi cahaya tampak gelombang pendek dari matahari, tetapi menahan radiasi inframerah gelombang panjang yang dipancarkan pelat panas serta mengurung udara di dalam kotak kolektor agar panas tidak hilang terbawa angin (konveksi).',
      diketahui: [
        'Lapisan atas kolektor: kaca bening',
        'Bagian dalam kolektor: pelat logam hitam doff + pipa tembaga berisi air',
        'Bagian bawah: bahan isolator termal (seperti wol kaca/poliuretan)',
      ],
      ditanyakan: 'Peran fisika pelat hitam dan penutup kaca pada pemanas air tenaga surya.',
      rumus: {
        latex: '\\mathcal{P}_{\\text{serap}} = e \\sigma A T^4 \\quad (\\text{pelat hitam: } e \\approx 1)',
        keterangan: [
          '$e$ = emisivitas / daya serap permukaan ($0 \\le e \\le 1$)',
          '$\\sigma$ = konstanta Stefan-Boltzmann',
          '$A$ = luas permukaan pelat kolektor ($\\text{m}^2$)',
        ],
      },
      penyelesaian: [
        'Pelat logam hitam doff menyerap hampir seluruh spektrum radiasi matahari lalu menyalurkan kalor secara konduksi ke air di dalam pipa.',
        'Kaca penutup meneruskan cahaya matahari masuk mengenai pelat hitam, sekaligus mencegah panas keluar kembali (menahan radiasi inframerah dan memblokir aliran konveksi angin luar).',
        'Air panas yang massa jenisnya lebih kecil naik secara konveksi alami (termosifon) menuju tangki penyimpanan di bagian atas.',
      ],
      analisisKonseptual:
        'Pemanas air tenaga surya pada foto adalah sistem termal langsung (memanaskan air dengan kalor matahari), bukan sistem fotovoltaik yang menghasilkan listrik (pilihan D keliru). Warna putih atau mengilap justru akan memantulkan cahaya matahari sehingga kurang efektif menyerap kalor.',
      highlights: [
        'Pelat hitam doff: penyerap radiasi panas yang sangat efektif ($e \\approx 1$).',
        'Penutup kaca: meneruskan cahaya masuk, menahan panas keluar (mencegah konveksi dan radiasi inframerah).',
        'Air panas mengalir naik ke tangki secara konveksi alami (termosifon).',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita perhatikan soal nomor dua puluh delapan. Amati foto pemanas air tenaga surya dan penampang kolektornya. Di bagian dalam terdapat pelat hitam yang dilekati pipa air, dan di atasnya ditutup kaca bening. Mengapa digunakan pelat berwarna hitam dan mengapa harus ditutup kaca bening?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor dua puluh delapan. Kunci jawabannya adalah B. Secara fisika, permukaan berwarna hitam kusam memiliki daya serap radiasi sangat tinggi sehingga optimal menyerap energi kalor matahari dan meneruskannya ke air dalam pipa. Sementara itu, kaca bening di atasnya bekerja menahan panas: cahaya matahari dapat masuk menembus kaca, namun kalor tidak mudah lepas keluar karena kaca menghambat pancaran inframerah dan angin konveksi.',
  },
  {
    id: 29,
    topic: 'energi_terbarukan',
    subtopic: 'Dampak Lingkungan Energi Terbarukan',
    cognitiveLevel: 'C5',
    stimulus: {
      text: 'Dalam suatu forum diskusi lingkungan, seorang pembicara menyatakan bahwa "karena energi terbarukan tidak membakar bahan bakar fosil, maka pembangunan pembangkit energi terbarukan pasti $100\\%$ bebas dampak lingkungan dan tidak memerlukan kajian lingkungan". Tim siswa lalu mengkaji data perbandingan jejak karbon siklus hidup ($\\text{g CO}_2\\text{eq/kWh}$) serta dampak ekologis non-emisi dari beberapa jenis pembangkit seperti pada tabel dan grafik berikut.',
      visualType: 'renewable_carbon_chart',
      table: {
        caption: 'Perbandingan Emisi Siklus Hidup dan Catatan Ekologis Pembangkit',
        headers: ['Jenis Pembangkit', 'Emisi Siklus Hidup ($\\text{g CO}_2\\text{eq/kWh}$)', 'Potensi Dampak Lingkungan Non-Emisi'],
        rows: [
          ['PLTU Batu Bara', '820', 'Polusi udara tinggi, hujan asam, limbah abu, pemanasan global'],
          ['PLTA Waduk Besar', '24', 'Penggenangan hutan/lahan, gangguan migrasi ikan dan ekosistem sungai'],
          ['PLTB (Turbin Angin)', '11', 'Risiko benturan burung/kelelawar, kebisingan aerodinamis, penggunaan lahan'],
          ['PLTS (Panel Surya)', '48', 'Kebutuhan lahan luas, limbah elektronik panel dan baterai bekas beracun'],
        ],
      },
    },
    prompt:
      'Evaluasi ilmiah yang paling tepat terhadap pernyataan pembicara tersebut berdasarkan data di atas adalah...',
    options: [
      'Pernyataan tersebut sepenuhnya benar karena nilai emisi siklus hidup PLTA, PLTB, dan PLTS bernilai nol mutlak',
      'Pernyataan tersebut keliru; energi terbarukan memang menghasilkan emisi gas rumah kaca jauh lebih rendah daripada fosil, tetapi tetap menimbulkan dampak lingkungan non-emisi yang harus dikelola',
      'Pernyataan tersebut benar untuk PLTA dan PLTB, tetapi PLTU batu bara sebenarnya memiliki dampak ekologis yang lebih kecil',
      'Energi terbarukan sama sekali tidak lebih baik daripada batu bara karena emisi siklus hidup PLTS lebih tinggi daripada PLTU',
      'Pembangkit energi terbarukan tidak memerlukan AMDAL karena tidak menghasilkan limbah padat maupun perubahan bentang alam',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban:
        'B. Pernyataan tersebut keliru; energi terbarukan memang menghasilkan emisi gas rumah kaca jauh lebih rendah daripada fosil, tetapi tetap menimbulkan dampak lingkungan non-emisi yang harus dikelola',
      landasanTeori:
        'Energi terbarukan merupakan solusi utama mitigasi perubahan iklim karena emisi karbon operasional dan siklus hidupnya sangat rendah dibandingkan energi fosil (batu bara, minyak, gas). Namun, istilah "energi bersih/terbarukan" tidak berarti nol dampak ekologis. Setiap teknologi tetap berinteraksi dengan lingkungan saat tahap manufaktur komponen, pembebasan lahan, operasi fisik, maupun pengolahan limbah akhir masa pakainya.',
      diketahui: [
        'Emisi PLTU Batu Bara ($820\\text{ g CO}_2\\text{eq/kWh}$) jauh lebih tinggi dibandingkan PLTS ($48$), PLTA ($24$), dan PLTB ($11$)',
        'PLTA waduk besar mengubah aliran sungai dan menggenangi habitat darat',
        'PLTB dapat mengganggu jalur terbang burung/kelelawar serta kebisingan',
        'PLTS membutuhkan pengelolaan daur ulang limbah panel dan baterai kedaluwarsa',
      ],
      ditanyakan: 'Evaluasi kritis terhadap klaim bahwa energi terbarukan $100\\%$ bebas dampak lingkungan.',
      rumus: {
        latex: '\\text{Rasio Emisi} = \\frac{\\text{PLTU}}{\\text{PLTB}} = \\frac{820}{11} \\approx 74,5\\times \\text{ lebih besar}',
        keterangan: [
          'Meski emisi energi terbarukan puluhan kali lebih kecil, kajian AMDAL tetap wajib untuk mitigasi dampak ekologis lokal',
        ],
      },
      penyelesaian: [
        'Membandingkan data emisi: energi terbarukan memang puluhan kali lebih rendah emisinya dibandingkan PLTU batu bara (bukan nol mutlak karena ada proses produksi material/konstruksi).',
        'Meninjau kolom dampak non-emisi: PLTA, PLTB, dan PLTS tetap memiliki konsekuensi ekologis pada ekosistem sungai, fauna terbang, penggunaan lahan, dan limbah baterai.',
        'Oleh karena itu, pembangkit energi terbarukan tetap memerlukan analisis lingkungan (AMDAL) dan perencanaan lokasi yang bijaksana.',
      ],
      analisisKonseptual:
        'Berpikir kritis ilmiah menghindari cara pandang hitam-putih. Mengakui keterbatasan energi terbarukan bukan berarti kembali ke fosil, melainkan memastikan pembangunan energi terbarukan dirancang ramah ekosistem (misalnya membuat tangga ikan di PLTA, memilih lokasi di luar jalur migrasi burung untuk PLTB, dan mendaur ulang modul PLTS).',
      highlights: [
        'Energi terbarukan jauh lebih rendah emisi daripada energi fosil.',
        'Namun energi terbarukan TETAP dapat berdampak pada lingkungan (ekosistem, lahan, fauna, limbah baterai/panel).',
        'Kajian lingkungan tetap penting dalam pembangunan pembangkit terbarukan.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita perhatikan soal nomor dua puluh sembilan. Ada klaim bahwa energi terbarukan pasti 100 persen bebas dampak lingkungan sehingga tidak butuh kajian lingkungan. Perhatikan tabel perbandingan emisi siklus hidup dan catatan dampak ekologis PLTU, PLTA, PLTB, dan PLTS berikut. Evaluasi manakah yang paling tepat secara ilmiah?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor dua puluh sembilan. Kunci jawabannya adalah B. Dari data terlihat jelas bahwa emisi PLTA, PLTB, dan PLTS memang puluhan kali lebih rendah daripada PLTU batu bara. Namun, klaim bebas dampak 100 persen itu keliru. Pembangunan waduk PLTA dapat mengubah ekosistem sungai dan menggenangi hutan, PLTB dapat mengganggu jalur migrasi burung, dan PLTS menghasilkan limbah elektronik panel serta baterai saat kedaluwarsa. Jadi, kajian lingkungan tetap wajib dilakukan.',
  },
  {
    id: 30,
    topic: 'energi_terbarukan',
    subtopic: 'Upaya Mengurangi Pemanasan Global',
    cognitiveLevel: 'C5',
    stimulus: {
      text: 'Tim audit energi siswa di sebuah sekolah melakukan pendataan konsumsi listrik harian selama jam belajar yang masih seluruhnya dipasok dari jaringan listrik berbahan bakar fosil ($0,85\\text{ kg CO}_2/\\text{kWh}$). Mereka menemukan kondisi pemborosan energi dan rincian beban listrik harian ($100\\text{ kWh/hari}$) seperti pada grafik berikut.',
      visualType: 'school_energy_audit',
      table: {
        caption: 'Audit Konsumsi Listrik Harian Sekolah ($100\\text{ kWh/hari}$)',
        headers: ['Sektor Penggunaan', 'Porsi Energi', 'Konsumsi Harian', 'Temuan Kebiasaan Pengguna'],
        rows: [
          ['Pendingin Ruangan (AC)', '55%', '55 kWh', 'Disetel $18^\\circ\\text{C}$ dengan pintu kelas sering terbuka'],
          ['Pencahayaan Ruang', '20%', '20 kWh', 'Lampu menyala penuh siang hari saat tirai jendela ditutup'],
          ['Peralatan Lab & Komputer', '15%', '15 kWh', 'Komputer sering dibiarkan menyala saat jam istirahat/pulang'],
          ['Pompa Air & Lainnya', '10%', '10 kWh', 'Digunakan berkala sesuai kebutuhan'],
        ],
      },
    },
    prompt:
      'Strategi terpadu yang paling efektif dan realistis untuk menurunkan emisi gas rumah kaca sekolah dalam upaya mengurangi pemanasan global adalah...',
    options: [
      'Menambah unit AC baru agar ruangan lebih cepat dingin di suhu $16^\\circ\\text{C}$ sambil tetap menutup tirai jendela',
      'Menerapkan efisiensi energi (menyetel AC di $25^\\circ\\text{C}$ dengan pintu tertutup, memanfaatkan cahaya alami matahari, mematikan peralatan yang tidak dipakai) serta beralih sebagian ke PLTS atap',
      'Mengganti seluruh lampu dengan lampu pijar berdaya lebih besar agar ruangan tampak lebih terang tanpa perlu membuka jendela',
      'Membiarkan konsumsi $100\\text{ kWh/hari}$ tetap sama tanpa perubahan perilaku karena emisi sekolah kecil dibandingkan pabrik besar',
      'Menggunakan generator berbahan bakar solar sepanjang hari agar tidak memakai listrik dari jaringan PLN',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban:
        'B. Menerapkan efisiensi energi (menyetel AC di $25^\\circ\\text{C}$ dengan pintu tertutup, memanfaatkan cahaya alami matahari, mematikan peralatan yang tidak dipakai) serta beralih sebagian ke PLTS atap',
      landasanTeori:
        'Upaya mitigasi pemanasan global di sektor energi bertumpu pada dua pilar utama: (1) Efisiensi dan konservasi energi melalui perubahan perilaku dan teknologi hemat daya sehingga mengurangi total $\\text{kWh}$ yang dibutuhkan (semakin sedikit listrik fosil terpakai, semakin kecil emisi $\\text{CO}_2$), dan (2) Transisi energi bersih dari pembangkit fosil ke energi terbarukan seperti PLTS atap yang rendah emisi gas rumah kaca.',
      diketahui: [
        'Konsumsi harian awal $= 100\\text{ kWh/hari}$ dengan faktor emisi $0,85\\text{ kg CO}_2/\\text{kWh} \\Rightarrow 85\\text{ kg CO}_2/\\text{hari}$',
        'Sektor terbesar adalah AC ($55\\%$) yang disetel terlalu dingin ($18^\\circ\\text{C}$) dan pintu terbuka',
        'Pencahayaan ($20\\%$) boros karena cahaya alami siang hari terhalang tirai tertutup',
      ],
      ditanyakan: 'Kombinasi strategi paling efektif mengurangi emisi gas rumah kaca dan pemanasan global.',
      rumus: {
        latex: '\\text{Emisi Karbon} = E_{\\text{fosil (kWh)}} \\times \\text{Faktor Emisi}',
        keterangan: [
          'Penurunan $E_{\\text{fosil}}$ melalui penghematan energi dan substitusi PLTS langsung menurunkan emisi $\\text{CO}_2$',
        ],
      },
      penyelesaian: [
        'Menjaga pintu tertutup dan menaikkan setelan AC dari $18^\\circ\\text{C}$ ke suhu nyaman $25^\\circ\\text{C}$ memangkas beban kerja kompresor AC secara drastis pada sektor terbesar ($55\\%$).',
        'Membuka tirai untuk pencahayaan alami dan mematikan komputer tak terpakai memangkas pemborosan di sektor pencahayaan ($20\\%$) dan peralatan ($15\\%$).',
        'Memasang PLTS atap menggantikan listrik berbasis batu bara/fosil dengan energi matahari terbarukan, sehingga jejak karbon turun jauh lebih besar.',
      ],
      analisisKonseptual:
        'Pilihan E (menggunakan genset solar) justru memperburuk emisi gas rumah kaca dan polusi lokal dibandingkan listrik jaringan. Pilihan D mengabaikan peran perilaku kolektif manusia dalam keberlanjutan lingkungan.',
      highlights: [
        'Mitigasi pemanasan global = Efisiensi Energi + Energi Terbarukan + Perilaku Hemat.',
        'Setiap $1\\text{ kWh}$ listrik fosil yang dihemat langsung mencegah pelepasan $\\text{CO}_2$ ke atmosfer.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita sampai pada soal terakhir, nomor tiga puluh. Perhatikan hasil audit energi harian sekolah sebesar 100 kilowatt jam per hari: 55 persen berasal dari AC yang disetel 18 derajat dengan pintu terbuka, 20 persen dari lampu yang menyala siang hari dengan tirai tertutup, dan 15 persen dari komputer yang dibiarkan menyala. Strategi terpadu manakah yang paling efektif untuk mengurangi emisi gas rumah kaca dan pemanasan global?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor tiga puluh. Kunci jawabannya adalah B. Langkah paling efektif mengurangi pemanasan global adalah menggabungkan efisiensi energi dengan pemanfaatan energi terbarukan. Menyetel AC pada suhu 25 derajat Celsius dengan pintu tertutup, membuka tirai agar cahaya matahari masuk menggantikan lampu, dan mematikan perangkat yang menganggur akan memangkas kebutuhan listrik secara signifikan. Kemudian, pemasangan PLTS atap menggantikan pasokan energi fosil sehingga emisi karbon dioksida berkurang drastis.',
  },
];
