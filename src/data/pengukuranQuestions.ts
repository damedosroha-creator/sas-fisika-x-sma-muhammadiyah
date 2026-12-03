import type { Question } from '../types/quiz';

export const PENGUKURAN_QUESTIONS: Question[] = [
  {
    id: 1,
    topic: 'pengukuran',
    subtopic: 'Alat Ukur dan Ketelitiannya',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Seorang teknisi laboratorium Fisika SMA Muhammadiyah Batam hendak mengukur tiga objek logam berbeda dengan spesifikasi ketelitian yang disyaratkan pada tabel pengamatan. Perhatikan ilustrasi ketiga alat ukur yang tersedia di meja kerja berikut.',
      visualType: 'tools_comparison',
      table: {
        caption: 'Spesifikasi Objek Ukur dan Kebutuhan Ketelitian',
        headers: ['Objek', 'Dimensi yang Diukur', 'Perkiraan Ukuran', 'Ketelitian Minimal yang Dibutuhkan'],
        rows: [
          ['Cincin Piston', 'Diameter bagian dalam', '± 24 mm', '0,1 mm'],
          ['Pelat Baja Tipis', 'Ketebalan pelat', '± 1,8 mm', '0,01 mm'],
          ['Batang Rel', 'Panjang batang', '± 320 mm', '1 mm'],
        ],
      },
    },
    prompt:
      'Agar hasil pengukuran memenuhi ketelitian yang dibutuhkan tanpa merusak objek, pasangan alat ukur dan bagian alat yang paling tepat digunakan untuk mengukur diameter dalam cincin piston serta ketebalan pelat baja secara berurutan adalah...',
    options: [
      'Mistar untuk diameter dalam cincin dan jangka sorong rahang bawah untuk ketebalan pelat baja',
      'Jangka sorong rahang atas untuk diameter dalam cincin dan mikrometer sekrup untuk ketebalan pelat baja',
      'Jangka sorong rahang bawah untuk diameter dalam cincin dan mikrometer sekrup untuk ketebalan pelat baja',
      'Mikrometer sekrup untuk diameter dalam cincin dan jangka sorong pengukur kedalaman untuk ketebalan pelat baja',
      'Jangka sorong tangkai kedalaman untuk diameter dalam cincin dan mistar untuk ketebalan pelat baja',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban: 'B. Jangka sorong rahang atas untuk diameter dalam cincin dan mikrometer sekrup untuk ketebalan pelat baja',
      landasanTeori:
        'Setiap alat ukur panjang memiliki nilai skala terkecil (NST) atau ketelitian dan fungsi geometris yang berbeda. Mistar memiliki ketelitian $1\\text{ mm}$ ($0,1\\text{ cm}$), jangka sorong umumnya memiliki ketelitian $0,1\\text{ mm}$ ($0,01\\text{ cm}$) dengan tiga fungsi sekaligus (rahang bawah untuk diameter luar, rahang atas untuk diameter dalam, dan tangkai untuk kedalaman), sedangkan mikrometer sekrup memiliki ketelitian $0,01\\text{ mm}$ ($0,001\\text{ cm}$) untuk mengukur benda tipis atau diameter kecil.',
      diketahui: [
        'Diameter dalam cincin piston $\\approx 24\\text{ mm}$, ketelitian minimal $0,1\\text{ mm}$',
        'Ketebalan pelat baja $\\approx 1,8\\text{ mm}$, ketelitian minimal $0,01\\text{ mm}$',
        'Alat tersedia: mistar ($1\\text{ mm}$), jangka sorong ($0,1\\text{ mm}$), mikrometer sekrup ($0,01\\text{ mm}$)',
      ],
      ditanyakan: 'Alat ukur dan bagian alat yang paling tepat untuk mengukur diameter dalam cincin piston dan ketebalan pelat baja.',
      rumus: {
        latex: '\\Delta x = \\frac{1}{2} \\times \\text{NST}',
        keterangan: [
          '$\\Delta x$ = ketidakpastian pengukuran tunggal',
          '$\\text{NST}$ = nilai skala terkecil alat ukur ($1\\text{ mm}$ mistar; $0,1\\text{ mm}$ jangka sorong; $0,01\\text{ mm}$ mikrometer sekrup)',
        ],
      },
      penyelesaian: [
        'Diameter dalam cincin piston membutuhkan pengukuran rongga bagian dalam dan ketelitian $0,1\\text{ mm}$. Bagian yang berfungsi menjepit ke arah luar untuk mengukur rongga dalam adalah rahang atas (rahang dalam) pada jangka sorong.',
        'Ketebalan pelat baja tipis ($\\approx 1,8\\text{ mm}$) mensyaratkan ketelitian hingga $0,01\\text{ mm}$. Alat yang mampu membaca hingga $0,01\\text{ mm}$ dengan menjepit pelat di antara anvil dan spindle adalah mikrometer sekrup.',
        'Batang rel sepanjang $320\\text{ mm}$ cukup diukur menggunakan mistar berketelitian $1\\text{ mm}$.',
      ],
      analisisKonseptual:
        'Pilihan A salah karena mistar berketelitian $1\\text{ mm}$ tidak memenuhi syarat $0,1\\text{ mm}$ dan sulit mengukur diameter dalam secara presisi. Pilihan C keliru karena rahang bawah jangka sorong digunakan untuk mengukur diameter luar, bukan diameter dalam. Pilihan D keliru karena mikrometer sekrup tidak dapat masuk mengukur diameter dalam cincin berongga dan ketelitian jangka sorong hanya $0,1\\text{ mm}$. Pilihan E salah fungsi bagian alat dan ketelitiannya.',
      highlights: [
        'Mistar: ketelitian $1\\text{ mm}$ (panjang umum).',
        'Jangka sorong: ketelitian $0,1\\text{ mm}$; rahang atas = diameter dalam, rahang bawah = diameter luar, tangkai = kedalaman.',
        'Mikrometer sekrup: ketelitian $0,01\\text{ mm}$ (ketebalan pelat, diameter kawat).',
      ],
    },
    mrJoQuestionScript:
      'Baik, mari kita perhatikan soal nomor satu. Seorang teknisi laboratorium ingin mengukur tiga objek logam: cincin piston pada diameter dalamnya dengan ketelitian 0,1 milimeter, pelat baja tipis dengan ketelitian 0,01 milimeter, dan batang rel dengan ketelitian 1 milimeter. Amati ilustrasi ketiga alat ukur berikut. Alat ukur dan bagian manakah yang paling tepat untuk mengukur diameter dalam cincin piston serta ketebalan pelat baja secara berurutan?',
    mrJoExplanationScript:
      'Baik, sekarang kita bahas soal nomor satu. Kunci jawabannya adalah B. Pertama, ingat bahwa mistar memiliki ketelitian 1 milimeter, jangka sorong 0,1 milimeter, dan mikrometer sekrup 0,01 milimeter. Untuk mengukur diameter dalam cincin piston yang membutuhkan ketelitian 0,1 milimeter, kita menggunakan rahang atas pada jangka sorong yang khusus dirancang menjepit bagian dalam rongga. Sementara itu, untuk ketebalan pelat baja yang membutuhkan ketelitian 0,01 milimeter, alat yang paling tepat adalah mikrometer sekrup.',
  },
  {
    id: 2,
    topic: 'pengukuran',
    subtopic: 'Membaca Jangka Sorong',
    cognitiveLevel: 'C3',
    stimulus: {
      text: 'Dalam praktikum Fisika dasar, seorang siswa mengukur diameter luar sebuah silinder tembaga menggunakan jangka sorong yang memiliki ketelitian $0,1\\text{ mm}$ ($0,01\\text{ cm}$). Posisi skala utama dan skala nonius jangka sorong ditunjukkan secara akurat pada diagram berikut.',
      visualType: 'vernier_cylinder',
    },
    prompt:
      'Berdasarkan pembacaan skala jangka sorong tersebut, hasil pengukuran diameter luar silinder tembaga beserta ketidakpastian pengukurannya yang paling tepat adalah...',
    options: [
      '$(2,300 \\pm 0,005)\\text{ cm}$',
      '$(2,350 \\pm 0,005)\\text{ cm}$',
      '$(2,360 \\pm 0,005)\\text{ cm}$',
      '$(2,460 \\pm 0,005)\\text{ cm}$',
      '$(2,630 \\pm 0,010)\\text{ cm}$',
    ],
    correctIndex: 2,
    explanation: {
      kunciJawaban: 'C. $(2,360 \\pm 0,005)\\text{ cm}$',
      landasanTeori:
        'Hasil pengukuran jangka sorong diperoleh dari penjumlahan nilai pada skala utama (SU) tepat di sebelah kiri angka nol skala nonius dengan nilai skala nonius (SN) yang garisnya paling berimpit lurus dengan garis skala utama. Untuk pelaporan pengukuran tunggal, ketidakpastian mutlaknya adalah setengah dari nilai skala terkecil ($\\text{NST} = 0,01\\text{ cm}$), dan jumlah angka desimal nilai ukur disamakan dengan jumlah angka desimal ketidakpastiannya.',
      diketahui: [
        'Ketelitian jangka sorong ($\\text{NST}$) $= 0,1\\text{ mm} = 0,01\\text{ cm}$',
        'Garis skala utama tepat sebelum angka $0$ nonius $= 2,3\\text{ cm}$',
        'Garis skala nonius yang berimpit lurus dengan skala utama $= \\text{garis ke-}6$',
      ],
      ditanyakan: 'Hasil pengukuran diameter luar silinder beserta ketidakpastiannya $(x \\pm \\Delta x)$.',
      rumus: {
        latex: 'x = \\text{SU} + (n \\times \\text{NST}) \\quad \\text{dan} \\quad \\Delta x = \\frac{1}{2} \\times \\text{NST}',
        keterangan: [
          '$\\text{SU}$ = nilai skala utama sebelum angka nol nonius ($\\text{cm}$)',
          '$n$ = indeks garis skala nonius yang berimpit',
          '$\\text{NST}$ = nilai skala terkecil ($0,01\\text{ cm}$)',
          '$\\Delta x$ = ketidakpastian mutlak ($\\text{cm}$)',
        ],
      },
      penyelesaian: [
        'Menentukan skala utama: angka nol nonius berada di antara $2,3\\text{ cm}$ dan $2,4\\text{ cm}$, sehingga $\\text{SU} = 2,3\\text{ cm}$.',
        'Menentukan skala nonius: garis nonius ke-$6$ sejajar tepat dengan garis pada skala utama, sehingga $\\text{SN} = 6 \\times 0,01\\text{ cm} = 0,06\\text{ cm}$.',
        'Menjumlahkan hasil ukur: $x = 2,3\\text{ cm} + 0,06\\text{ cm} = 2,36\\text{ cm}$.',
        'Menghitung ketidakpastian mutlak: $\\Delta x = \\frac{1}{2} \\times 0,01\\text{ cm} = 0,005\\text{ cm}$.',
        'Karena $\\Delta x$ memiliki tiga angka di belakang koma, hasil pengukuran dituliskan menjadi $(2,360 \\pm 0,005)\\text{ cm}$.',
      ],
      analisisKonseptual:
        'Kesalahan umum siswa adalah membaca $2,4\\text{ cm}$ pada skala utama karena melihat angka nol nonius mendekati $2,4$ (menghasilkan $2,46\\text{ cm}$ seperti pilihan D), padahal aturan membaca skala utama selalu mengambil garis tepat di sebelah kiri angka nol nonius. Pilihan E salah dalam membaca posisi nonius dan ketidakpastian.',
      highlights: [
        'Selalu baca skala utama tepat di sebelah KIRI angka $0$ skala nonius.',
        'Cari garis nonius yang paling lurus berimpit, lalu kalikan $0,01\\text{ cm}$.',
        'Ketidakpastian tunggal jangka sorong $= \\pm 0,005\\text{ cm}$ (3 angka di belakang koma).',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita perhatikan soal nomor dua. Coba amati ilustrasi skala jangka sorong yang mengukur diameter luar silinder tembaga berikut. Perhatikan letak angka nol skala nonius terhadap skala utama, dan cari garis skala nonius yang tepat berimpit lurus dengan garis skala utama. Berapakah hasil pengukuran diameter luar beserta ketidakpastiannya?',
    mrJoExplanationScript:
      'Baik, sekarang kita masuk ke pembahasan soal nomor dua. Kunci jawabannya adalah C, yaitu 2,360 kurang lebih 0,005 sentimeter. Pertama, perhatikan angka nol pada skala nonius. Angka nol terletak tepat setelah garis 2,3 sentimeter pada skala utama, sehingga skala utamanya 2,3 sentimeter. Selanjutnya, garis skala nonius yang berimpit lurus adalah garis keenam, maka skala noniusnya 6 dikali 0,01 sama dengan 0,06 sentimeter. Hasil pengukurannya 2,3 ditambah 0,06 sama dengan 2,36 sentimeter. Karena ketidakpastian tunggal jangka sorong adalah setengah dari 0,01 yaitu 0,005 sentimeter, penulisan bakunya adalah 2,360 kurang lebih 0,005 sentimeter.',
  },
  {
    id: 3,
    topic: 'pengukuran',
    subtopic: 'Diameter Dalam dan Skala Jangka Sorong',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Seorang siswa mengukur ketebalan dinding sepotong pipa PVC berbentuk silinder berongga. Pengukuran diameter luar menggunakan rahang bawah jangka sorong menghasilkan nilai $3,42\\text{ cm}$. Selanjutnya, siswa mengukur diameter dalam pipa menggunakan rahang atas jangka sorong dan memperoleh tampilan skala seperti gambar berikut.',
      visualType: 'vernier_pipe_inner',
    },
    prompt:
      'Berdasarkan kedua data pengukuran tersebut, ketebalan dinding pipa PVC tersebut dalam satuan milimeter adalah...',
    options: [
      '$0,29\\text{ mm}$',
      '$2,90\\text{ mm}$',
      '$5,80\\text{ mm}$',
      '$2,40\\text{ mm}$',
      '$4,20\\text{ mm}$',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban: 'B. $2,90\\text{ mm}$',
      landasanTeori:
        'Pada sebuah pipa silinder berongga yang simetris, selisih antara diameter luar ($D_{\\text{luar}}$) dan diameter dalam ($D_{\\text{dalam}}$) merupakan dua kali ketebalan dinding pipa (dinding sisi kiri dan sisi kanan). Oleh karena itu, ketebalan satu sisi dinding pipa sama dengan setengah dari selisih diameter luar dan diameter dalam.',
      diketahui: [
        'Diameter luar pipa ($D_{\\text{luar}}$) $= 3,42\\text{ cm}$',
        'Skala utama diameter dalam ($\\text{SU}$) $= 2,8\\text{ cm}$',
        'Garis nonius berimpit diameter dalam ($n$) $= 4$',
        'Ketelitian jangka sorong ($\\text{NST}$) $= 0,01\\text{ cm}$',
      ],
      ditanyakan: 'Ketebalan dinding pipa PVC ($t$) dalam satuan milimeter ($\\text{mm}$).',
      rumus: {
        latex: 'D_{\\text{dalam}} = \\text{SU} + (n \\times 0,01\\text{ cm}) \\quad \\text{dan} \\quad t = \\frac{D_{\\text{luar}} - D_{\\text{dalam}}}{2}',
        keterangan: [
          '$D_{\\text{luar}}$ = diameter luar pipa ($\\text{cm}$)',
          '$D_{\\text{dalam}}$ = diameter dalam pipa ($\\text{cm}$)',
          '$t$ = ketebalan dinding pipa ($\\text{cm}$ lalu dikonversi ke $\\text{mm}$)',
        ],
      },
      penyelesaian: [
        'Membaca diameter dalam dari gambar: $\\text{SU} = 2,8\\text{ cm}$ dan garis nonius berimpit ke-$4$, sehingga $D_{\\text{dalam}} = 2,8 + (4 \\times 0,01) = 2,84\\text{ cm}$.',
        'Menghitung selisih diameter: $\\Delta D = D_{\\text{luar}} - D_{\\text{dalam}} = 3,42\\text{ cm} - 2,84\\text{ cm} = 0,58\\text{ cm}$.',
        'Menghitung tebal satu sisi dinding: $t = \\frac{0,58\\text{ cm}}{2} = 0,29\\text{ cm}$.',
        'Mengonversi ke milimeter ($1\\text{ cm} = 10\\text{ mm}$): $t = 0,29 \\times 10\\text{ mm} = 2,90\\text{ mm}$.',
      ],
      analisisKonseptual:
        'Pilihan A ($0,29\\text{ mm}$) merupakan jebakan karena tidak mengonversi sentimeter ke milimeter. Pilihan C ($5,80\\text{ mm}$) muncul jika siswa lupa membagi dua selisih diameter, padahal selisih diameter mencakup ketebalan dua sisi dinding pipa yang berseberangan.',
      highlights: [
        'Diameter dalam diukur dengan rahang atas jangka sorong.',
        'Tebal dinding pipa $= \\frac{D_{\\text{luar}} - D_{\\text{dalam}}}{2}$, jangan lupa dibagi dua!',
        '$1\\text{ cm} = 10\\text{ mm}$, sehingga $0,29\\text{ cm} = 2,90\\text{ mm}$.',
      ],
    },
    mrJoQuestionScript:
      'Mari kita cermati soal nomor tiga. Seorang siswa ingin mengetahui ketebalan dinding pipa PVC. Diameter luarnya sudah diukur sebesar 3,42 sentimeter. Kemudian diameter dalamnya diukur dengan rahang atas jangka sorong seperti pada gambar skala berikut. Ingat, selisih diameter luar dan dalam mencakup dua sisi dinding pipa. Berapakah ketebalan dinding pipa dalam satuan milimeter?',
    mrJoExplanationScript:
      'Baik, kita bahas soal nomor tiga. Kunci jawabannya adalah B, yaitu 2,90 milimeter. Pertama, kita baca skala diameter dalam dari gambar: skala utama menunjukkan 2,8 sentimeter dan skala nonius berimpit di garis keempat, sehingga diameter dalam bernilai 2,84 sentimeter. Selanjutnya, selisih diameter luar dan dalam adalah 3,42 dikurangi 2,84 sama dengan 0,58 sentimeter. Karena selisih ini mewakili dua sisi dinding pipa, tebal satu dinding adalah setengah dari 0,58 yaitu 0,29 sentimeter. Jika diubah ke milimeter, dikalikan 10 menjadi 2,90 milimeter.',
  },
  {
    id: 4,
    topic: 'pengukuran',
    subtopic: 'Mikrometer Sekrup dan Ketelitian',
    cognitiveLevel: 'C3',
    stimulus: {
      text: 'Sebuah bengkel listrik membutuhkan lima lapis pelat isolasi identik yang ditumpuk rapat. Ketebalan satu buah pelat diukur menggunakan mikrometer sekrup berketelitian $0,01\\text{ mm}$ dengan hasil pembacaan seperti ditunjukkan pada ilustrasi skala berikut.',
      visualType: 'micrometer_wire',
    },
    prompt:
      'Jika lima lapis pelat identik tersebut ditumpuk rapat, berapakah total ketebalan tumpukan pelat tersebut dalam satuan sentimeter?',
    options: [
      '$2,14\\text{ cm}$',
      '$2,28\\text{ cm}$',
      '$2,39\\text{ cm}$',
      '$4,78\\text{ cm}$',
      '$23,90\\text{ cm}$',
    ],
    correctIndex: 2,
    explanation: {
      kunciJawaban: 'C. $2,39\\text{ cm}$',
      landasanTeori:
        'Mikrometer sekrup terdiri atas skala utama (sleeve) dalam satuan milimeter dengan garis bawah bernilai setengah milimeter ($0,5\\text{ mm}$) dan skala putar (thimble) berisi $50$ skala dengan masing-masing skala bernilai $0,01\\text{ mm}$. Hasil baca merupakan jumlah skala utama terakhir yang terlihat sebelum tepi bidal ditambah nilai skala putar yang segaris dengan sumbu utama.',
      diketahui: [
        'Jumlah pelat identik ($N$) $= 5\\text{ buah}$',
        'Skala utama (sleeve) yang terlihat: angka $4\\text{ mm}$ diikuti satu garis bawah ($0,5\\text{ mm}$) $\\Rightarrow \\text{SU} = 4,50\\text{ mm}$',
        'Skala putar (thimble) yang sejajar sumbu utama $= 28 \\Rightarrow \\text{SP} = 28 \\times 0,01\\text{ mm} = 0,28\\text{ mm}$',
      ],
      ditanyakan: 'Total ketebalan $5$ pelat yang ditumpuk ($t_{\\text{total}}$) dalam satuan sentimeter ($\\text{cm}$).',
      rumus: {
        latex: 't_1 = \\text{SU} + (n \\times 0,01\\text{ mm}) \\quad \\text{dan} \\quad t_{\\text{total}} = N \\times t_1',
        keterangan: [
          '$t_1$ = ketebalan satu pelat ($\\text{mm}$)',
          '$\\text{SU}$ = skala utama mikrometer ($\\text{mm}$)',
          '$n$ = angka skala putar yang berimpit',
          '$N$ = jumlah lapisan pelat',
        ],
      },
      penyelesaian: [
        'Membaca tebal satu pelat: $t_1 = 4,50\\text{ mm} + 0,28\\text{ mm} = 4,78\\text{ mm}$.',
        'Menghitung tebal $5$ pelat: $t_{\\text{total}} = 5 \\times 4,78\\text{ mm} = 23,90\\text{ mm}$.',
        'Mengonversi dari milimeter ke sentimeter ($1\\text{ cm} = 10\\text{ mm}$): $t_{\\text{total}} = \\frac{23,90}{10}\\text{ cm} = 2,39\\text{ cm}$.',
      ],
      analisisKonseptual:
        'Kesalahan yang sering terjadi adalah melewatkan garis setengah milimeter ($0,5\\text{ mm}$) di bagian bawah skala utama sehingga terbaca $4,28\\text{ mm}$ (menghasilkan $5 \\times 4,28 = 21,4\\text{ mm} = 2,14\\text{ cm}$ pada pilihan A). Pilihan E ($23,90\\text{ cm}$) keliru karena belum dibagi $10$ saat konversi dari $\\text{mm}$ ke $\\text{cm}$.',
      highlights: [
        'Perhatikan baik-baik ada atau tidaknya garis $0,5\\text{ mm}$ di bawah skala utama mikrometer sekrup.',
        'Ketelitian mikrometer sekrup adalah $0,01\\text{ mm}$.',
        'Selalu periksa satuan yang diminta soal ($\\text{mm}$ vs $\\text{cm}$).',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita lihat soal nomor empat. Amati skala mikrometer sekrup yang mengukur ketebalan satu buah pelat isolasi berikut. Perhatikan skala utama di bagian atas maupun garis setengah milimeter di bagian bawah, serta angka pada skala putar yang sejajar sumbu tengah. Jika lima pelat identik ditumpuk rapat, berapakah ketebalan totalnya dalam sentimeter?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor empat. Kunci jawabannya adalah C, 2,39 sentimeter. Pertama, pada skala utama mikrometer terlihat angka 4 di atas dan garis setengah milimeter di bawah tepat sebelum tepi bidal, sehingga skala utamanya 4,50 milimeter. Kedua, pada skala putar terlihat garis ke-28 sejajar sumbu tengah, nilainya 0,28 milimeter. Jadi tebal satu pelat adalah 4,50 ditambah 0,28 sama dengan 4,78 milimeter. Untuk lima pelat, tebal totalnya 5 dikali 4,78 sama dengan 23,90 milimeter. Terakhir, konversi ke sentimeter dengan membagi 10 menghasilkan 2,39 sentimeter.',
  },
  {
    id: 5,
    topic: 'pengukuran',
    subtopic: 'Akurat versus Presisi',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Tiga kelompok siswa mengukur panjang sebuah batang standar kalibrasi yang panjang sebenarnya diketahui tepat $12,50\\text{ cm}$. Setiap kelompok mengulang pengukuran sebanyak $5$ kali menggunakan alat yang berbeda. Data pengukuran disajikan pada tabel dan diagram sebaran titik berikut.',
      visualType: 'accuracy_precision_targets',
      table: {
        caption: 'Data Pengukuran Berulang Panjang Batang Standar ($x_0 = 12,50\\text{ cm}$)',
        headers: ['Kelompok', 'Uji 1', 'Uji 2', 'Uji 3', 'Uji 4', 'Uji 5', 'Rata-rata'],
        rows: [
          ['Kelompok A', '12,48 cm', '12,51 cm', '12,49 cm', '12,52 cm', '12,50 cm', '12,50 cm'],
          ['Kelompok B', '11,80 cm', '11,81 cm', '11,79 cm', '11,80 cm', '11,80 cm', '11,80 cm'],
          ['Kelompok C', '12,10 cm', '12,90 cm', '12,35 cm', '12,75 cm', '12,40 cm', '12,50 cm'],
        ],
      },
    },
    prompt:
      'Berdasarkan analisis tingkat kedekatan terhadap nilai sebenarnya dan konsistensi antardata, kesimpulan yang paling tepat mengenai kualitas pengukuran ketiga kelompok adalah...',
    options: [
      'Kelompok B memiliki akurasi lebih tinggi daripada Kelompok A karena rentang datanya paling sempit',
      'Kelompok C memiliki akurasi dan presisi tinggi karena rata-ratanya tepat sama dengan nilai sebenarnya',
      'Kelompok A akurat sekaligus presisi, sedangkan Kelompok B presisi tinggi namun tidak akurat',
      'Kelompok B tidak presisi dan tidak akurat karena semua nilainya menyimpang $0,70\\text{ cm}$',
      'Kelompok A dan Kelompok C sama-sama presisi karena memiliki nilai rata-rata $12,50\\text{ cm}$',
    ],
    correctIndex: 2,
    explanation: {
      kunciJawaban: 'C. Kelompok A akurat sekaligus presisi, sedangkan Kelompok B presisi tinggi namun tidak akurat',
      landasanTeori:
        'Dalam metrologi fisika, akurasi adalah tingkat kedekatan hasil pengukuran (atau nilai rata-ratanya) terhadap nilai sebenarnya ($x_0$). Sementara itu, presisi adalah tingkat kedekatan atau konsistensi antarhasil pengukuran berulang satu sama lain, yang ditandai dengan kecilnya rentang sebaran data.',
      diketahui: [
        'Nilai panjang sebenarnya ($x_0$) $= 12,50\\text{ cm}$',
        'Kelompok A: rata-rata $12,50\\text{ cm}$, rentang sebaran $12,52 - 12,48 = 0,04\\text{ cm}$',
        'Kelompok B: rata-rata $11,80\\text{ cm}$, rentang sebaran $11,81 - 11,79 = 0,02\\text{ cm}$',
        'Kelompok C: rata-rata $12,50\\text{ cm}$, rentang sebaran $12,90 - 12,10 = 0,80\\text{ cm}$',
      ],
      ditanyakan: 'Evaluasi perbandingan akurasi dan presisi Kelompok A, B, dan C.',
      rumus: {
        latex: '\\text{Rentang} = x_{\\text{maks}} - x_{\\text{min}} \\quad \\text{dan} \\quad \\text{Galat} = |\\bar{x} - x_0|',
        keterangan: [
          '$\\text{Rentang}$ = ukuran sebaran data (makin kecil, makin presisi)',
          '$\\text{Galat}$ = selisih rata-rata terhadap nilai benar (makin kecil, makin akurat)',
        ],
      },
      penyelesaian: [
        'Kelompok A memiliki galat $0,00\\text{ cm}$ (sangat akurat) dan rentang sangat sempit $0,04\\text{ cm}$ (sangat presisi).',
        'Kelompok B memiliki rentang paling sempit yaitu $0,02\\text{ cm}$ sehingga sangat konsisten atau presisi tinggi, namun rata-ratanya menyimpang $0,70\\text{ cm}$ dari $12,50\\text{ cm}$ sehingga tidak akurat.',
        'Kelompok C memiliki rata-rata $12,50\\text{ cm}$, namun sebaran datanya sangat lebar ($0,80\\text{ cm}$) sehingga tidak presisi.',
      ],
      analisisKonseptual:
        'Siswa sering keliru menganggap rata-rata yang tepat sama dengan nilai sebenarnya (seperti pada Kelompok C) sudah otomatis presisi. Padahal presisi melihat konsistensi tiap ulangan. Sebaliknya, Kelompok B menunjukkan gejala khas alat yang konsisten (presisi) namun mengalami pergeseran kalibrasi sehingga tidak akurat.',
      highlights: [
        'Akurat = dekat dengan nilai sebenarnya ($x_0$).',
        'Presisi = hasil pengukuran berulang saling berdekatan (konsisten).',
        'Rata-rata benar dengan data menyebar lebar = tidak presisi (Kelompok C).',
      ],
    },
    mrJoQuestionScript:
      'Baik, perhatikan soal nomor lima. Di tabel terdapat data pengukuran berulang oleh tiga kelompok terhadap batang standar 12,50 sentimeter, lengkap dengan ilustrasi sebaran titiknya. Ingat perbedaan akurasi dan presisi. Kesimpulan manakah yang paling tepat menilai kualitas data ketiga kelompok?',
    mrJoExplanationScript:
      'Sekarang kita bahas soal nomor lima. Kunci jawabannya adalah C. Akurasi berkaitan dengan seberapa dekat hasil ukur dengan nilai sebenarnya 12,50 sentimeter, sedangkan presisi melihat seberapa rapat konsistensi antardata ulangan. Kelompok A rata-ratanya 12,50 dan sebarannya rapat, jadi akurat sekaligus presisi. Kelompok B datanya sangat rapat di sekitar 11,80 sentimeter sehingga presisinya tinggi, tetapi melenceng 0,70 sentimeter dari nilai benar sehingga tidak akurat. Sedangkan Kelompok C sebarannya sangat lebar sehingga tidak presisi.',
  },
  {
    id: 6,
    topic: 'pengukuran',
    subtopic: 'Kesalahan Nol dan Kualitas Pengukuran',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Sebelum memulai praktikum massa jenis, seorang siswa menimbang anak timbangan standar bermassa tepat $100,0\\text{ g}$ sebanyak $4$ kali pada Neraca P dan memperoleh hasil $96,2\\text{ g}$; $96,2\\text{ g}$; $96,1\\text{ g}$; dan $96,2\\text{ g}$. Ketika piringan Neraca P dikosongkan, layar digital neraca ternyata menampilkan angka seperti terlihat pada ilustrasi berikut.',
      visualType: 'digital_scale_zero_error',
    },
    prompt:
      'Berdasarkan temuan tersebut, diagnosis jenis kesalahan serta langkah koreksi ilmiah yang paling tepat dilakukan sebelum melanjutkan percobaan adalah...',
    options: [
      'Kesalahan acak; diatasi dengan terus menambah jumlah ulangan penimbangan hingga sepuluh kali',
      'Kesalahan kasar; diatasi dengan mengganti anak timbangan standar dengan benda lain',
      'Kesalahan sistematis berupa kesalahan titik nol; diatasi dengan menera (mengenalkan tombol zero/tare) neraca sebelum menimbang',
      'Kesalahan paralaks; diatasi dengan membaca layar digital neraca dari sudut tegak lurus',
      'Kesalahan sistematis; tidak dapat diperbaiki sehingga neraca tidak perlu dikalibrasi cukup dirata-ratakan',
    ],
    correctIndex: 2,
    explanation: {
      kunciJawaban: 'C. Kesalahan sistematis berupa kesalahan titik nol; diatasi dengan menera (mengenalkan tombol zero/tare) neraca sebelum menimbang',
      landasanTeori:
        'Kesalahan sistematis adalah kesalahan yang menyebabkan hasil ukur selalu menyimpang secara konsisten ke arah tertentu (selalu lebih besar atau selalu lebih kecil). Salah satu penyebab utama kesalahan sistematis adalah kesalahan titik nol (zero error) atau kalibrasi alat yang bergeser. Mengulang pengukuran tanpa memperbaiki kalibrasi hanya menghasilkan data presisi yang tetap tidak akurat.',
      diketahui: [
        'Massa standar sebenarnya $= 100,0\\text{ g}$',
        'Hasil penimbangan berulang: $96,2\\text{ g};\\ 96,2\\text{ g};\\ 96,1\\text{ g};\\ 96,2\\text{ g}$',
        'Tampilan neraca saat kosong $= -3,8\\text{ g}$',
      ],
      ditanyakan: 'Jenis kesalahan pengukuran dan cara mengatasinya secara ilmiah.',
      rumus: {
        latex: 'm_{\\text{sebenarnya}} = m_{\\text{terbaca}} - (\\text{kesalahan nol})',
        keterangan: [
          '$m_{\\text{terbaca}}$ = massa yang tampil pada layar ($96,2\\text{ g}$)',
          '$\\text{kesalahan nol}$ = pembacaan awal saat kosong ($-3,8\\text{ g}$)',
        ],
      },
      penyelesaian: [
        'Terlihat bahwa $96,2\\text{ g} - (-3,8\\text{ g}) = 100,0\\text{ g}$. Artinya, penyimpangan konsisten sebesar $-3,8\\text{ g}$ berasal dari posisi nol neraca yang bergeser.',
        'Karena penyimpangan bersifat tetap dan searah akibat instrumen, kesalahan ini dikategorikan sebagai kesalahan sistematis (kesalahan titik nol/kalibrasi).',
        'Cara tepat mengatasinya adalah menera/mengkalibrasi ulang titik nol neraca (menekan tombol Tare/Zero saat piringan kosong hingga tampil $0,0\\text{ g}$) sebelum melakukan pengukuran.',
      ],
      analisisKonseptual:
        'Menambah jumlah ulangan dan merata-ratakan (pilihan A dan E) hanya efektif meredam kesalahan acak, bukan kesalahan sistematis. Layar digital angka tidak mengalami kesalahan paralaks seperti jarum penunjuk mekanis (pilihan D keliru).',
      highlights: [
        'Kesalahan nol adalah bentuk kesalahan sistematis.',
        'Mengulang pengukuran tidak dapat menghilangkan kesalahan sistematis.',
        'Solusi kesalahan sistematis adalah menera/mengkalibrasi alat terlebih dahulu.',
      ],
    },
    mrJoQuestionScript:
      'Baik, perhatikan soal nomor enam. Anak timbangan 100,0 gram ditimbang empat kali dan selalu terbaca sekitar 96,2 gram. Saat piringan dikosongkan, layar digital menunjukkan angka minus 3,8 gram. Apa jenis kesalahan yang terjadi dan bagaimana cara tepat mengatasinya?',
    mrJoExplanationScript:
      'Kita bahas soal nomor enam. Kunci jawabannya adalah C. Perhatikan bahwa saat kosong neraca menunjukkan minus 3,8 gram, sehingga semua hasil ukur selalu berkurang 3,8 gram secara konsisten. Ini merupakan kesalahan sistematis akibat kesalahan titik nol atau kalibrasi. Ingat, kesalahan sistematis tidak bisa hilang dengan sekadar mengulang pengukuran dan merata-ratakannya. Cara mengatasinya adalah dengan menera atau mengenolkan kembali neraca menggunakan tombol zero atau tare sebelum menimbang.',
  },
  {
    id: 7,
    topic: 'pengukuran',
    subtopic: 'Jenis Kesalahan Pengukuran',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Dalam eksperimen gerak jatuh bebas, tiga siswa mencatat kendala teknis berikut: (1) Waktu reaksi tangan Andi saat menekan stopwatch ketika bola menyentuh lantai bervariasi antara terlalu cepat atau terlambat sedikit; (2) Stopwatch milik Budi ternyata berjalan $5\\%$ lebih cepat dari waktu standar karena kerusakan osilator; (3) Citra tidak sengaja menuliskan angka layar $1,45\\text{ s}$ menjadi $4,15\\text{ s}$ di buku catatan.',
      visualType: 'stopwatch_errors',
    },
    prompt:
      'Pengelompokan jenis kesalahan pada kejadian (1), (2), dan (3) beserta cara penanganan yang tepat secara berurutan adalah...',
    options: [
      '(1) Kasar — menera alat; (2) Acak — mengulang pengukuran; (3) Sistematis — membuang data',
      '(1) Acak — mengulang dan merata-ratakan; (2) Sistematis — kalibrasi alat; (3) Kasar — membuang/mengulang data yang keliru',
      '(1) Sistematis — kalibrasi alat; (2) Acak — mengulang dan merata-ratakan; (3) Kasar — menera stopwatch',
      '(1) Acak — kalibrasi alat; (2) Kasar — mengulang data; (3) Sistematis — mengganti pengamat',
      '(1) Paralaks — sejajar mata; (2) Acak — merata-ratakan; (3) Sistematis — mengganti stopwatch',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban: 'B. (1) Acak — mengulang dan merata-ratakan; (2) Sistematis — kalibrasi alat; (3) Kasar — membuang/mengulang data yang keliru',
      landasanTeori:
        'Kesalahan pengukuran dibagi menjadi tiga kategori utama: (1) Kesalahan acak, yaitu fluktuasi tak terduga ke arah lebih besar maupun lebih kecil (misalnya refleks/waktu reaksi manusia menekan stopwatch atau getaran); (2) Kesalahan sistematis, yaitu penyimpangan konsisten akibat alat (kesalahan nol, kesalahan kalibrasi); (3) Kesalahan kasar, yaitu kekeliruan fatal manusia seperti salah baca atau salah catat angka.',
      diketahui: [
        'Kejadian (1): variasi waktu reaksi tangan saat menekan stopwatch',
        'Kejadian (2): stopwatch selalu berjalan $5\\%$ lebih cepat dari standar',
        'Kejadian (3): salah menuliskan $1,45\\text{ s}$ menjadi $4,15\\text{ s}$',
      ],
      ditanyakan: 'Klasifikasi jenis kesalahan dan solusi masing-masing untuk kejadian (1), (2), dan (3).',
      rumus: {
        latex: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
        keterangan: [
          '$\\bar{x}$ = nilai rata-rata dari $n$ kali pengulangan untuk mereduksi kesalahan acak',
        ],
      },
      penyelesaian: [
        'Kejadian (1) bersifat acak karena refleks manusia kadang sedikit cepat kadang sedikit lambat. Solusinya adalah mengulang pengukuran beberapa kali lalu menghitung rata-ratanya.',
        'Kejadian (2) bersifat sistematis (kesalahan kalibrasi) karena selalu menyimpang $5\\%$ ke arah lebih cepat. Solusinya adalah menera/mengkalibrasi alat atau menggantinya dengan stopwatch terkalibrasi.',
        'Kejadian (3) adalah kesalahan kasar karena ketidaktelitian mencatat angka terbalik. Data pencilan ini harus dibuang atau diukur ulang dengan teliti.',
      ],
      analisisKonseptual:
        'Membedakan ketiganya sangat penting agar tindakan perbaikan di laboratorium tepat sasaran: pengulangan tidak memperbaiki kesalahan kalibrasi, sedangkan kalibrasi alat tidak menghilangkan kesalahan ketik/catat pengamat.',
      highlights: [
        'Reaksi stopwatch = kesalahan acak $\\rightarrow$ ulangi dan rata-ratakan.',
        'Alat melenceng tetap ($5\\%$ lebih cepat) = kesalahan sistematis $\\rightarrow$ kalibrasi/tara.',
        'Salah catat angka = kesalahan kasar $\\rightarrow$ buang/ulangi pengambilan data.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita perhatikan soal nomor tujuh. Ada tiga kendala di laboratorium: pertama, reaksi tangan saat menekan stopwatch bervariasi; kedua, stopwatch selalu berjalan lima persen lebih cepat; ketiga, siswa salah menuliskan angka 1,45 menjadi 4,15 detik. Manakah pengelompokan jenis kesalahan beserta solusi yang paling tepat secara berurutan?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor tujuh. Kunci jawabannya adalah B. Pertama, waktu reaksi manusia saat menekan tombol stopwatch bersifat naik-turun tak menentu, sehingga termasuk kesalahan acak yang diatasi dengan mengulang pengukuran lalu merata-ratakannya. Kedua, stopwatch yang selalu lebih cepat 5 persen adalah kesalahan sistematis akibat kalibrasi alat, solusinya kalibrasi atau tara alat. Ketiga, salah menuliskan angka adalah kesalahan kasar oleh pengamat sehingga data keliru tersebut harus dibuang dan diukur ulang.',
  },
  {
    id: 8,
    topic: 'pengukuran',
    subtopic: 'Mengatasi Kesalahan Acak dengan Rata-Rata',
    cognitiveLevel: 'C3',
    stimulus: {
      text: 'Untuk meminimalkan pengaruh kesalahan acak akibat waktu reaksi jari saat menekan stopwatch, seorang siswa melakukan pengukuran berulang waktu $10$ ayunan penuh sebuah bandul sederhana. Hasil empat kali pengulangan ditampilkan pada tabel pengamatan berikut.',
      visualType: 'pendulum_stopwatch',
      table: {
        caption: 'Data Pengukuran Waktu 10 Ayunan Bandul',
        headers: ['Pengulangan ke-', 'Waktu 10 Ayunan ($t$)'],
        rows: [
          ['1', '14,2 s'],
          ['2', '14,6 s'],
          ['3', '14,4 s'],
          ['4', '14,8 s'],
        ],
      },
    },
    prompt:
      'Berdasarkan data pengukuran berulang tersebut, nilai periode rata-rata satu ayunan bandul ($T$) beserta simpangan setengah rentangnya yang paling tepat adalah...',
    options: [
      '$(1,45 \\pm 0,03)\\text{ s}$',
      '$(1,45 \\pm 0,30)\\text{ s}$',
      '$(14,50 \\pm 0,30)\\text{ s}$',
      '$(1,44 \\pm 0,04)\\text{ s}$',
      '$(1,46 \\pm 0,02)\\text{ s}$',
    ],
    correctIndex: 0,
    explanation: {
      kunciJawaban: 'A. $(1,45 \\pm 0,03)\\text{ s}$',
      landasanTeori:
        'Pengukuran waktu $10$ getaran dilakukan lalu dibagi $10$ untuk memperkecil proporsi kesalahan waktu reaksi manusia pada setiap satu periode. Selanjutnya, pengulangan $4$ kali dan perhitungan rata-rata memperkecil kesalahan acak. Ketidakpastian sederhana dari rentang data berulang dapat dihitung melalui setengah selisih nilai maksimum dan minimum.',
      diketahui: [
        'Data waktu $10$ ayunan: $t_1 = 14,2\\text{ s}$, $t_2 = 14,6\\text{ s}$, $t_3 = 14,4\\text{ s}$, $t_4 = 14,8\\text{ s}$',
        'Jumlah ayunan ($n$) $= 10$',
        'Jumlah pengulangan ($N$) $= 4$',
      ],
      ditanyakan: 'Periode rata-rata satu ayunan ($\\bar{T}$) beserta ketidakpastian setengah rentang ($\\Delta T$).',
      rumus: {
        latex: '\\bar{t} = \\frac{\\sum t_i}{N}, \\quad \\bar{T} = \\frac{\\bar{t}}{n}, \\quad \\Delta T = \\frac{T_{\\text{maks}} - T_{\\text{min}}}{2}',
        keterangan: [
          '$\\bar{t}$ = waktu rata-rata untuk $10$ ayunan ($\\text{s}$)',
          '$\\bar{T}$ = periode rata-rata satu ayunan ($\\text{s}$)',
          '$\\Delta T$ = setengah rentang periode ($\\text{s}$)',
        ],
      },
      penyelesaian: [
        'Menghitung rata-rata waktu $10$ ayunan: $\\bar{t} = \\frac{14,2 + 14,6 + 14,4 + 14,8}{4} = \\frac{58,0}{4} = 14,5\\text{ s}$.',
        'Menghitung periode rata-rata satu ayunan: $\\bar{T} = \\frac{14,5\\text{ s}}{10} = 1,45\\text{ s}$.',
        'Menentukan $T_{\\text{maks}}$ dan $T_{\\text{min}}$: $T_{\\text{maks}} = \\frac{14,8}{10} = 1,48\\text{ s}$ dan $T_{\\text{min}} = \\frac{14,2}{10} = 1,42\\text{ s}$.',
        'Menghitung ketidakpastian setengah rentang: $\\Delta T = \\frac{1,48 - 1,42}{2} = \\frac{0,06}{2} = 0,03\\text{ s}$.',
        'Maka pelaporan periode bandul adalah $(1,45 \\pm 0,03)\\text{ s}$.',
      ],
      analisisKonseptual:
        'Pilihan B keliru karena memakai ketidakpastian untuk $10$ ayunan ($0,30\\text{ s}$) untuk periode $1$ ayunan. Pilihan C merupakan nilai untuk $10$ ayunan penuh, bukan periode $1$ ayunan.',
      highlights: [
        'Mengukur $10$ ayunan lalu membagi $10$ menekan dampak waktu reaksi stopwatch.',
        'Rata-rata pengukuran berulang meredam kesalahan acak.',
        'Jangan lupa membagi nilai rata-rata dan rentang ketidakpastian dengan jumlah ayunan ($10$).',
      ],
    },
    mrJoQuestionScript:
      'Baik, perhatikan soal nomor delapan. Siswa mengukur waktu untuk 10 ayunan bandul sebanyak empat kali ulangan guna mereduksi kesalahan acak stopwatch. Datanya adalah 14,2; 14,6; 14,4; dan 14,8 detik. Hitunglah periode rata-rata untuk satu ayunan beserta simpangan setengah rentangnya!',
    mrJoExplanationScript:
      'Mari kita selesaikan soal nomor delapan. Kunci jawabannya adalah A, yaitu 1,45 kurang lebih 0,03 detik. Langkah pertama, jumlahkan keempat data: 14,2 ditambah 14,6 ditambah 14,4 ditambah 14,8 sama dengan 58,0 detik, lalu bagi 4 menjadi rata-rata 14,5 detik untuk 10 ayunan. Langkah kedua, bagi 10 untuk memperoleh periode satu ayunan, yaitu 1,45 detik. Langkah ketiga, periode maksimum 1,48 dan minimum 1,42, selisihnya 0,06 dibagi dua menjadi 0,03 detik. Jadi hasilnya 1,45 kurang lebih 0,03 detik.',
  },
  {
    id: 9,
    topic: 'pengukuran',
    subtopic: 'Kesalahan Paralaks dan Membaca Meniskus',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Tiga orang siswa membaca volume air jernih di dalam sebuah gelas ukur berskala mililiter yang ditempatkan di atas meja datar. Permukaan air membentuk lengkungan meniskus cekung. Masing-masing siswa membaca dari posisi sudut pandang mata A, B, dan C seperti pada diagram berikut.',
      visualType: 'meniscus_parallax',
    },
    prompt:
      'Agar terhindar dari kesalahan paralaks, posisi mata yang benar beserta nilai volume air yang paling tepat adalah...',
    options: [
      'Posisi A dengan volume terbaca $38\\text{ mL}$ karena tepi atas cairan menempel di angka $38$',
      'Posisi B dengan volume terbaca $36\\text{ mL}$ karena mata sejajar horizontal tepat di dasar meniskus cekung',
      'Posisi C dengan volume terbaca $34\\text{ mL}$ karena sudut pandang dari bawah menyejajarkan lengkungan',
      'Posisi B dengan volume terbaca $37\\text{ mL}$ karena nilai tengah antara dasar dan tepi atas meniskus',
      'Posisi A dengan volume terbaca $36\\text{ mL}$ karena melihat dari atas memperjelas dasar wadah',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban: 'B. Posisi B dengan volume terbaca $36\\text{ mL}$ karena mata sejajar horizontal tepat di dasar meniskus cekung',
      landasanTeori:
        'Kesalahan paralaks adalah kesalahan pembacaan skala akibat posisi mata pengamat tidak tegak lurus atau tidak sejajar dengan garis skala dan penunjuk yang dibaca. Untuk cairan bening yang membasahi dinding kaca seperti air, gaya adhesi lebih besar daripada kohesi sehingga permukaan membentuk meniskus cekung. Volume yang benar dibaca pada bagian dasar lengkungan meniskus dengan posisi mata tepat sejajar horizontal.',
      diketahui: [
        'Cairan di gelas ukur = air (membentuk meniskus cekung)',
        'Dasar lengkungan meniskus cekung sejajar garis skala $= 36\\text{ mL}$',
        'Tepi atas cairan pada dinding gelas $= 38\\text{ mL}$',
        'Posisi A = mata dari atas, Posisi B = mata sejajar dasar meniskus, Posisi C = mata dari bawah',
      ],
      ditanyakan: 'Posisi mata yang bebas kesalahan paralaks dan nilai volume air sebenarnya.',
      rumus: {
        latex: '\\text{Pembacaan Benar} \\iff \\vec{v}_{\\text{pandang}} \\perp \\text{dinding skala di dasar meniskus}',
        keterangan: [
          'Garis pandang harus horizontal tegak lurus terhadap dinding skala gelas ukur',
        ],
      },
      penyelesaian: [
        'Melihat diagram, posisi B menempatkan mata pengamat sejajar secara horizontal dengan bagian terendah (dasar) lengkungan meniskus cekung.',
        'Garis skala yang tepat berimpit dengan dasar meniskus adalah $36\\text{ mL}$.',
        'Jika membaca dari posisi A (terlalu tinggi) atau C (terlalu rendah), arah garis pandang miring memotong skala dinding depan tidak di $36\\text{ mL}$, sehingga memunculkan kesalahan paralaks.',
      ],
      analisisKonseptual:
        'Membaca tepi atas meniskus ($38\\text{ mL}$) keliru karena bagian tersebut hanya lapisan tipis air yang tertarik oleh adhesi kaca, bukan ketinggian utama kolom air. Posisi tengah ($37\\text{ mL}$) juga tidak sesuai konvensi ilmiah meniskus cekung.',
      highlights: [
        'Air dalam gelas ukur membentuk meniskus cekung $\\rightarrow$ baca bagian DASAR lengkungan.',
        'Raksa membentuk meniskus cembung $\\rightarrow$ baca bagian PUNCAK lengkungan.',
        'Posisi mata wajib sejajar horizontal untuk menghindari kesalahan paralaks.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita amati soal nomor sembilan. Perhatikan gambar gelas ukur berisi air yang membentuk lengkungan meniskus cekung, beserta tiga posisi mata A, B, dan C. Ingat aturan membaca meniskus dan cara mencegah kesalahan paralaks. Posisi mata manakah yang benar dan berapakah volume air yang terbaca?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor sembilan. Kunci jawabannya adalah B, posisi B dengan volume 36 mililiter. Karena air membasahi kaca, permukaannya melengkung ke bawah membentuk meniskus cekung. Pembacaan yang tepat harus dilakukan dengan mata sejajar horizontal mengarah ke dasar lengkungan meniskus, yaitu posisi B. Pada gambar, dasar meniskus tepat berada di angka 36 mililiter. Membaca dari posisi A atau C membuat garis pandang miring dan menimbulkan kesalahan paralaks.',
  },
  {
    id: 10,
    topic: 'pengukuran',
    subtopic: 'Kesalahan Paralaks pada Mistar',
    cognitiveLevel: 'C3',
    stimulus: {
      text: 'Seorang siswa mengukur panjang sebatang pensil menggunakan mistar kayu tebal yang ujung angka nolnya sudah aus. Siswa meletakkan pangkal pensil tepat di garis $2,0\\text{ cm}$. Ketika mata siswa melihat lurus tegak lurus dari atas, ujung runcing pensil berada tepat di garis $14,7\\text{ cm}$. Namun, temannya yang melihat miring dari sisi kanan membaca ujung pensil pada skala $15,1\\text{ cm}$ seperti diilustrasikan berikut.',
      visualType: 'ruler_parallax',
    },
    prompt:
      'Panjang pensil sebenarnya dalam satuan milimeter serta besar penyimpangan akibat kesalahan paralaks yang dialami temannya berturut-turut adalah...',
    options: [
      '$147\\text{ mm}$ dan $4\\text{ mm}$',
      '$127\\text{ mm}$ dan $4\\text{ mm}$',
      '$131\\text{ mm}$ dan $2\\text{ mm}$',
      '$127\\text{ mm}$ dan $40\\text{ mm}$',
      '$151\\text{ mm}$ dan $20\\text{ mm}$',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban: 'B. $127\\text{ mm}$ dan $4\\text{ mm}$',
      landasanTeori:
        'Bila ujung nol mistar aus atau rusak, pengukuran tetap akurat apabila titik pangkal benda diletakkan pada skala utuh tertentu (misalnya $2,0\\text{ cm}$) lalu hasil akhir dikurangi titik pangkal tersebut. Untuk mencegah kesalahan paralaks akibat ketebalan mistar, mata harus berada tegak lurus ($90^\\circ$) tepat di atas garis skala yang dibaca.',
      diketahui: [
        'Titik pangkal pensil ($x_1$) $= 2,0\\text{ cm}$',
        'Pembacaan ujung pensil tegak lurus ($x_2$) $= 14,7\\text{ cm}$',
        'Pembacaan miring oleh teman ($x_{\\text{miring}}$) $= 15,1\\text{ cm}$',
      ],
      ditanyakan: 'Panjang pensil sebenarnya ($L$) dan besar kesalahan paralaks ($\\Delta L_{\\text{paralaks}}$) dalam $\\text{mm}$.',
      rumus: {
        latex: 'L = x_2 - x_1 \\quad \\text{dan} \\quad \\Delta L_{\\text{paralaks}} = |x_{\\text{miring}} - x_2|',
        keterangan: [
          '$x_1$ = posisi skala pangkal benda ($\\text{cm}$)',
          '$x_2$ = posisi skala ujung benda dilihat tegak lurus ($\\text{cm}$)',
          '$x_{\\text{miring}}$ = posisi skala terbaca dari sudut miring ($\\text{cm}$)',
        ],
      },
      penyelesaian: [
        'Menghitung panjang sebenarnya: $L = 14,7\\text{ cm} - 2,0\\text{ cm} = 12,7\\text{ cm}$.',
        'Konversi ke milimeter ($\\times 10$): $L = 12,7 \\times 10\\text{ mm} = 127\\text{ mm}$.',
        'Menghitung besar penyimpangan paralaks: $\\Delta L_{\\text{paralaks}} = |15,1\\text{ cm} - 14,7\\text{ cm}| = 0,4\\text{ cm} = 4\\text{ mm}$.',
      ],
      analisisKonseptual:
        'Pilihan A ($147\\text{ mm}$) salah karena lupa mengurangkan titik pangkal $2,0\\text{ cm}$. Pilihan D salah konversi $0,4\\text{ cm}$ menjadi $40\\text{ mm}$ (seharusnya $4\\text{ mm}$).',
      highlights: [
        'Ujung mistar aus dapat diatasi dengan memulai ukur dari skala utuh selain nol, lalu dikurangkan.',
        'Pandangan tegak lurus di atas mistar mencegah kesalahan paralaks.',
        '$1\\text{ cm} = 10\\text{ mm}$, sehingga $0,4\\text{ cm} = 4\\text{ mm}$.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita perhatikan soal nomor sepuluh. Sebuah pensil diukur dengan mistar yang ujung nolnya aus, dimulai dari 2,0 sentimeter. Saat dilihat tegak lurus, ujung pensil menunjuk 14,7 sentimeter, tetapi dari sudut miring terbaca 15,1 sentimeter. Berapakah panjang pensil sebenarnya dan besar penyimpangan paralaksnya dalam milimeter?',
    mrJoExplanationScript:
      'Kita bahas soal nomor sepuluh. Kunci jawabannya adalah B, yaitu 127 milimeter dan 4 milimeter. Pertama, karena pangkal pensil berada di 2,0 sentimeter dan ujungnya saat tegak lurus di 14,7 sentimeter, maka panjang pensil sebenarnya adalah 14,7 dikurangi 2,0 sama dengan 12,7 sentimeter, atau 127 milimeter. Kedua, selisih pembacaan miring 15,1 sentimeter terhadap pembacaan tegak lurus 14,7 sentimeter adalah 0,4 sentimeter, yang setara dengan 4 milimeter.',
  },
  {
    id: 11,
    topic: 'pengukuran',
    subtopic: 'Massa Jenis Benda Tak Beraturan dan Konversi SI',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Seorang siswa menemukan sebuah bongkahan logam yang bentuknya tidak beraturan. Untuk mengidentifikasi jenis logam tersebut, siswa menimbangnya di atas neraca dan mengukur pertambahan volume air di dalam gelas ukur seperti ditunjukkan pada ilustrasi berikut, lalu membandingkannya dengan tabel massa jenis logam.',
      visualType: 'density_balance_cylinder',
      table: {
        caption: 'Tabel Referensi Massa Jenis Beberapa Logam',
        headers: ['Jenis Logam', 'Massa Jenis ($\\text{kg/m}^3$)'],
        rows: [
          ['Aluminium', '2.700'],
          ['Seng', '7.140'],
          ['Besi', '7.870'],
          ['Tembaga', '8.960'],
          ['Perak', '10.500'],
        ],
      },
    },
    prompt:
      'Berdasarkan pembacaan neraca dan gelas ukur tersebut, massa jenis bongkahan logam dalam satuan SI serta jenis logam yang paling sesuai adalah...',
    options: [
      '$1.930\\text{ kg/m}^3$, mendekati Aluminium',
      '$2.700\\text{ kg/m}^3$, yaitu Aluminium',
      '$6.750\\text{ kg/m}^3$, mendekati Seng',
      '$270\\text{ kg/m}^3$, bukan logam murni',
      '$7.870\\text{ kg/m}^3$, yaitu Besi',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban: 'B. $2.700\\text{ kg/m}^3$, yaitu Aluminium',
      landasanTeori:
        'Volume benda padat yang bentuknya tidak beraturan dapat diukur menggunakan metode pencelupan (Hukum Archimedes/perpindahan fluida) pada gelas ukur: volume benda sama dengan selisih volume air setelah benda tenggelam seluruhnya dikurangi volume air mula-mula. Massa jenis ($\\rho$) didefinisikan sebagai perbandingan massa benda terhadap volumenya, dengan satuan SI $\\text{kg/m}^3$.',
      diketahui: [
        'Massa logam pada neraca ($m$) $= 270\\text{ g} = 0,27\\text{ kg}$',
        'Volume awal air ($V_0$) $= 40\\text{ mL}$',
        'Volume air setelah logam tenggelam penuh ($V_1$) $= 140\\text{ mL}$',
        'Konversi: $1\\text{ mL} = 1\\text{ cm}^3 = 10^{-6}\\text{ m}^3$',
      ],
      ditanyakan: 'Massa jenis bongkahan logam ($\\rho$) dalam $\\text{kg/m}^3$ dan identifikasi jenis logam.',
      rumus: {
        latex: 'V = V_1 - V_0 \\quad \\text{dan} \\quad \\rho = \\frac{m}{V}',
        keterangan: [
          '$\\rho$ = massa jenis benda ($\\text{kg/m}^3$)',
          '$m$ = massa benda ($\\text{kg}$)',
          '$V$ = volume benda ($\\text{m}^3$)',
        ],
      },
      penyelesaian: [
        'Menghitung volume logam: $V = 140\\text{ mL} - 40\\text{ mL} = 100\\text{ mL} = 100\\text{ cm}^3$.',
        'Konversi satuan volume ke SI: $V = 100 \\times 10^{-6}\\text{ m}^3 = 1,0 \\times 10^{-4}\\text{ m}^3$.',
        'Konversi massa ke SI: $m = \\frac{270}{1.000}\\text{ kg} = 0,27\\text{ kg}$.',
        'Menghitung massa jenis: $\\rho = \\frac{0,27\\text{ kg}}{1,0 \\times 10^{-4}\\text{ m}^3} = 2.700\\text{ kg/m}^3$.',
        'Mencocokkan dengan tabel referensi: $2.700\\text{ kg/m}^3$ adalah massa jenis Aluminium.',
      ],
      analisisKonseptual:
        'Kesalahan umum adalah menggunakan $V_1 = 140\\text{ mL}$ secara langsung tanpa dikurangi volume awal $40\\text{ mL}$ (menghasilkan $\\frac{270}{140} \\approx 1,93\\text{ g/cm}^3 = 1.930\\text{ kg/m}^3$ pada pilihan A), atau lupa mengonversi $\\text{g/cm}^3$ ke $\\text{kg/m}^3$ dengan mengali $1.000$.',
      highlights: [
        'Volume benda tak beraturan $= V_{\\text{akhir}} - V_{\\text{awal}}$.',
        'Rumus inti: $\\rho = \\frac{m}{V}$.',
        'Konversi cepat: $1\\text{ g/cm}^3 = 1.000\\text{ kg/m}^3$.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita perhatikan soal nomor sebelas. Siswa menimbang bongkahan logam dengan neraca dan memperoleh 270 gram. Lalu logam dicelupkan ke dalam gelas ukur dari volume awal 40 mililiter hingga naik menjadi 140 mililiter. Berdasarkan tabel referensi, berapakah massa jenis logam dalam satuan SI dan apa jenis logamnya?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor sebelas. Kunci jawabannya adalah B, 2.700 kilogram per meter kubik yaitu Aluminium. Pertama, massa logam 270 gram kita ubah ke kilogram menjadi 0,27 kilogram. Kedua, volume logam adalah selisih 140 dikurangi 40 sama dengan 100 mililiter atau 100 sentimeter kubik, yaitu 10 pangkat minus 4 meter kubik. Ketiga, gunakan rumus rho sama dengan massa dibagi volume: 0,27 dibagi 10 pangkat minus 4 menghasilkan 2.700 kilogram per meter kubik, yang sesuai dengan Aluminium.',
  },
  {
    id: 12,
    topic: 'pengukuran',
    subtopic: 'Massa Jenis dan Konversi Satuan SI',
    cognitiveLevel: 'C3',
    stimulus: {
      text: 'Pada kegiatan lapangan geologi, sebuah sampel batu mineral bermassa $450\\text{ gram}$ dimasukkan perlahan ke dalam gelas ukur berukuran besar yang mula-mula berisi $60\\text{ mL}$ air. Permukaan air naik dan berhenti tepat pada skala $210\\text{ mL}$ seperti terlihat pada skema gelas ukur berikut.',
      visualType: 'density_stone_cylinder',
    },
    prompt:
      'Nilai massa jenis sampel batu mineral tersebut jika dinyatakan dalam satuan SI ($\text{kg/m}^3$) adalah...',
    options: [
      '$2.143\\text{ kg/m}^3$',
      '$300\\text{ kg/m}^3$',
      '$3.000\\text{ kg/m}^3$',
      '$7.500\\text{ kg/m}^3$',
      '$30.000\\text{ kg/m}^3$',
    ],
    correctIndex: 2,
    explanation: {
      kunciJawaban: 'C. $3.000\\text{ kg/m}^3$',
      landasanTeori:
        'Satuan SI untuk massa jenis adalah kilogram per meter kubik ($\\text{kg/m}^3$). Apabila massa diketahui dalam gram dan volume dalam mililiter ($\\text{mL} = \\text{cm}^3$), konversi ke SI dapat dilakukan dengan mengubah gram ke kilogram ($\\div 1.000$) dan $\\text{cm}^3$ ke $\\text{m}^3$ ($\\div 1.000.000$), atau menghitung dalam $\\text{g/cm}^3$ terlebih dahulu lalu mengalikannya dengan $1.000$.',
      diketahui: [
        'Massa batu ($m$) $= 450\\text{ g} = 0,45\\text{ kg}$',
        'Volume air mula-mula ($V_0$) $= 60\\text{ mL}$',
        'Volume air dan batu ($V_1$) $= 210\\text{ mL}$',
      ],
      ditanyakan: 'Massa jenis batu ($\\rho$) dalam satuan $\\text{kg/m}^3$.',
      rumus: {
        latex: '\\rho = \\frac{m}{V_1 - V_0}',
        keterangan: [
          '$\\rho$ = massa jenis ($\\text{kg/m}^3$)',
          '$m$ = massa ($\\text{kg}$)',
          '$V_1 - V_0$ = volume batu ($\\text{m}^3$)',
        ],
      },
      penyelesaian: [
        'Menghitung volume batu: $V = 210\\text{ mL} - 60\\text{ mL} = 150\\text{ mL} = 150\\text{ cm}^3$.',
        'Konversi ke SI: $m = 0,45\\text{ kg}$ dan $V = 150 \\times 10^{-6}\\text{ m}^3 = 1,5 \\times 10^{-4}\\text{ m}^3$.',
        'Menghitung massa jenis: $\\rho = \\frac{0,45}{1,5 \\times 10^{-4}} = 0,3 \\times 10^4 = 3.000\\text{ kg/m}^3$.',
      ],
      analisisKonseptual:
        'Pilihan A ($2.143\\text{ kg/m}^3$) muncul jika membagi $450$ dengan $210$ tanpa mengurangkan $60\\text{ mL}$. Pilihan B ($300$) dan E ($30.000$) disebabkan kesalahan pangkat sepuluh saat mengonversi $\\text{cm}^3$ ke $\\text{m}^3$.',
      highlights: [
        '$1\\text{ mL} = 1\\text{ cm}^3 = 10^{-6}\\text{ m}^3$.',
        'Massa $450\\text{ g} = 0,45\\text{ kg}$; Volume $150\\text{ cm}^3 = 1,5 \\times 10^{-4}\\text{ m}^3$.',
        '$3\\text{ g/cm}^3 = 3.000\\text{ kg/m}^3$.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita cermati soal nomor dua belas. Sampel batu bermassa 450 gram dicelupkan ke dalam gelas ukur berisi 60 mililiter air hingga permukaan air naik ke 210 mililiter. Berapakah massa jenis batu tersebut dalam satuan SI kilogram per meter kubik?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor dua belas. Kunci jawabannya adalah C, 3.000 kilogram per meter kubik. Pertama, hitung volume batu dari selisih tinggi air: 210 dikurangi 60 sama dengan 150 mililiter atau 150 sentimeter kubik. Dalam SI, massa 450 gram menjadi 0,45 kilogram, dan 150 sentimeter kubik menjadi 1,5 kali 10 pangkat minus 4 meter kubik. Maka rho sama dengan massa dibagi volume, yaitu 0,45 dibagi 1,5 kali 10 pangkat minus 4, hasilnya tepat 3.000 kilogram per meter kubik.',
  },
  {
    id: 13,
    topic: 'pengukuran',
    subtopic: 'Pemasangan Voltmeter Paralel dan Amperemeter Seri',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Sebuah rangkaian listrik arus searah sederhana terdiri atas sumber tegangan baterai, sakelar tertutup, sebuah lampu pijar $L$, serta dua alat ukur listrik X dan Y yang dipasang seperti pada diagram skematik berikut. Saat sakelar ditutup, alat X terbaca $6,0$ dan alat Y terbaca $0,5$.',
      visualType: 'circuit_meters',
    },
    prompt:
      'Identifikasi jenis alat ukur X dan Y beserta prinsip pemasangan serta besar hambatan lampu $L$ yang paling tepat adalah...',
    options: [
      'X adalah amperemeter (dipasang paralel) dan Y adalah voltmeter (dipasang seri); hambatan lampu $3,0\\ \\Omega$',
      'X adalah voltmeter (dipasang paralel) dan Y adalah amperemeter (dipasang seri); hambatan lampu $12,0\\ \\Omega$',
      'X adalah voltmeter (dipasang seri) dan Y adalah amperemeter (dipasang paralel); hambatan lampu $12,0\\ \\Omega$',
      'X adalah amperemeter (dipasang seri) dan Y adalah voltmeter (dipasang paralel); hambatan lampu $0,08\\ \\Omega$',
      'X adalah ohmmeter (dipasang paralel) dan Y adalah voltmeter (dipasang seri); hambatan lampu $6,5\\ \\Omega$',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban: 'B. X adalah voltmeter (dipasang paralel) dan Y adalah amperemeter (dipasang seri); hambatan lampu $12,0\\ \\Omega$',
      landasanTeori:
        'Voltmeter berfungsi mengukur beda potensial (tegangan) antara dua titik sehingga wajib dipasang secara paralel terhadap komponen yang diukur; voltmeter dirancang memiliki hambatan dalam sangat besar agar arus hampir tidak mengalir melewatinya. Amperemeter berfungsi mengukur kuat arus yang mengalir pada suatu cabang sehingga wajib dipasang seri dalam jalur arus; amperemeter memiliki hambatan dalam sangat kecil agar tidak mengubah kuat arus rangkaian.',
      diketahui: [
        'Alat X mengapit langsung kedua ujung lampu $L$ (cabang paralel), terbaca $V = 6,0\\text{ V}$',
        'Alat Y berada pada jalur utama sebelum/sesudah lampu (jalur seri), terbaca $I = 0,5\\text{ A}$',
      ],
      ditanyakan: 'Jenis serta cara pemasangan alat X dan Y, serta besar hambatan lampu ($R$).',
      rumus: {
        latex: 'R = \\frac{V}{I}',
        keterangan: [
          '$R$ = hambatan listrik lampu ($\\Omega$)',
          '$V$ = tegangan pada voltmeter ($\\text{V}$)',
          '$I$ = kuat arus pada amperemeter ($\\text{A}$)',
        ],
      },
      penyelesaian: [
        'Pada diagram, alat X terhubung bercabang sejajar mengapit lampu $L$ (paralel) $\\Rightarrow$ X adalah voltmeter ($6,0\\text{ V}$).',
        'Alat Y terhubung segaris dalam aliran arus utama (seri) $\\Rightarrow$ Y adalah amperemeter ($0,5\\text{ A}$).',
        'Menghitung hambatan lampu menggunakan Hukum Ohm: $R = \\frac{6,0\\text{ V}}{0,5\\text{ A}} = 12,0\\ \\Omega$.',
      ],
      analisisKonseptual:
        'Jika voltmeter dan amperemeter tertukar posisinya (amperemeter dipasang paralel langsung mengapit sumber atau komponen), arus sangat besar akan melewati hambatan kecil amperemeter dan berisiko merusak alat (hubung singkat). Sebaliknya, voltmeter yang dipasang seri akan memblokir arus karena hambatannya sangat besar.',
      highlights: [
        'Voltmeter $\\rightarrow$ dipasang PARALEL (mengapit komponen).',
        'Amperemeter $\\rightarrow$ dipasang SERI (memutus jalur arus utama).',
        'Hukum Ohm: $V = I \\cdot R \\Rightarrow R = \\frac{V}{I}$.',
      ],
    },
    mrJoQuestionScript:
      'Baik, amati diagram rangkaian listrik pada soal nomor tiga belas. Alat ukur X dipasang mengapit kedua kaki lampu dan menunjukkan angka 6,0. Alat ukur Y berada segaris di jalur utama rangkaian dan menunjukkan angka 0,5. Identifikasi jenis alat X dan Y, cara pemasangannya, serta hitunglah hambatan lampu tersebut!',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor tiga belas. Kunci jawabannya adalah B. Pada gambar, alat X terpasang secara paralel mengapit lampu, sehingga X pasti voltmeter dengan tegangan 6,0 volt. Sementara alat Y terpasang segaris atau seri pada jalur arus, sehingga Y adalah amperemeter yang membaca kuat arus 0,5 ampere. Dengan Hukum Ohm, hambatan lampu adalah tegangan dibagi kuat arus, yaitu 6,0 dibagi 0,5 sama dengan 12,0 ohm.',
  },
  {
    id: 14,
    topic: 'pengukuran',
    subtopic: 'Cara Memakai Termometer dengan Benar',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Empat orang siswa mengukur suhu air yang sedang dipanaskan dalam gelas kimia menggunakan termometer raksa berskala Celsius. Cara masing-masing siswa memegang dan menempatkan termometer digambarkan pada skema empat prosedur (I, II, III, dan IV) berikut.',
      visualType: 'thermometer_usage',
    },
    prompt:
      'Prosedur penggunaan termometer yang benar secara ilmiah beserta alasan fisika yang paling tepat ditunjukkan oleh...',
    options: [
      'Prosedur I, karena menyentuhkan tandon ke dasar gelas memastikan suhu paling cepat tercapai',
      'Prosedur II, karena memegang bagian tandon membantu menjaga kestabilan raksa di dalam pipa kapiler',
      'Prosedur III, karena mengangkat termometer keluar dari air memudahkan mata membaca skala tanpa uap panas',
      'Prosedur IV, karena tandon berada di tengah cairan tanpa menyentuh wadah dan dibaca sejajar mata saat masih tercelup',
      'Prosedur I dan III, karena kedua posisi menghasilkan kesetimbangan termal yang sama cepatnya dengan air',
    ],
    correctIndex: 3,
    explanation: {
      kunciJawaban: 'D. Prosedur IV, karena tandon berada di tengah cairan tanpa menyentuh wadah dan dibaca sejajar mata saat masih tercelup',
      landasanTeori:
        'Termometer bekerja berdasarkan prinsip kesetimbangan termal dan pemuaian zat cair (raksa/alkohol). Agar suhu yang terbaca benar-benar suhu cairan yang diuji, tandon (reservoir) termometer harus terendam di bagian tengah cairan tanpa menyentuh dasar atau dinding wadah yang langsung terkena api, tidak disentuh tangan secara langsung, dan dibaca dalam keadaan masih tercelup setelah kolom raksa berhenti bergerak (setimbang) dengan posisi mata sejajar permukaan raksa.',
      diketahui: [
        'Prosedur I: tandon menyentuh dasar gelas kimia di atas pemanas',
        'Prosedur II: jari pengamat memegang langsung tandon termometer',
        'Prosedur III: termometer diangkat ke udara saat hendak membaca skala',
        'Prosedur IV: termometer digantung di tengah air (tidak menyentuh dasar/dinding) dan dibaca saat masih tercelup sejajar mata',
      ],
      ditanyakan: 'Prosedur penggunaan termometer yang benar dan alasan ilmiahnya.',
      rumus: {
        latex: 'T_{\\text{termometer}} = T_{\\text{cairan}} \\quad (\\text{saat kesetimbangan termal tercapai})',
        keterangan: [
          'Kesetimbangan termal hanya terjadi antara tandon dan cairan jika tidak ada gangguan kalor dari dasar wadah, tangan, atau udara luar',
        ],
      },
      penyelesaian: [
        'Pada Prosedur I, dasar gelas kimia yang dipanaskan langsung oleh api bersuhu jauh lebih tinggi daripada air sehingga hasil ukur menjadi terlalu tinggi.',
        'Pada Prosedur II, panas tubuh dari tangan pengamat memindahkan kalor ke tandon atau merusak pembacaan.',
        'Pada Prosedur III, ketika diangkat ke udara luar yang lebih dingin, raksa segera menyusut turun sehingga pembacaan tidak lagi mencerminkan suhu air.',
        'Prosedur IV memenuhi seluruh syarat kesetimbangan termal dan pencegahan kesalahan paralaks.',
      ],
      analisisKonseptual:
        'Kesalahan prosedural saat memakai termometer (mengangkat keluar sebelum membaca atau menyentuhkan ke dasar panci/gelas kimia) adalah kesalahan paling sering ditemui di laboratorium sekolah.',
      highlights: [
        'Jangan menyentuhkan tandon termometer ke dasar atau dinding wadah.',
        'Pegang bagian atas batang termometer (atau gunakan statif), bukan tandonnya.',
        'Baca skala saat termometer MASIH tercelup dan posisi mata sejajar puncak raksa.',
      ],
    },
    mrJoQuestionScript:
      'Baik, perhatikan empat gambar prosedur pengukuran suhu air yang sedang dipanaskan pada soal nomor empat belas. Prosedur pertama menempelkan tandon ke dasar gelas, prosedur kedua memegang tandon dengan tangan, prosedur ketiga mengangkat termometer ke udara saat membaca, dan prosedur keempat mencelupkan tandon di tengah air lalu membacanya saat masih tercelup. Prosedur manakah yang paling benar secara ilmiah?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor empat belas. Kunci jawabannya adalah D, Prosedur empat. Agar termometer mencapai kesetimbangan termal murni dengan air, tandon tidak boleh menyentuh dasar gelas yang langsung terkena panas api, tidak boleh dipegang tangan yang memiliki suhu tubuh, dan tidak boleh diangkat keluar ke udara sebelum dibaca karena raksa akan segera menyusut. Selain itu, membaca saat tercelup dengan mata sejajar puncak raksa mencegah kesalahan paralaks.',
  },
  {
    id: 15,
    topic: 'pengukuran',
    subtopic: 'Besaran Pokok vs Turunan dan Konversi SI',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Dalam pengujian prototipe turbin air skala laboratorium, tim siswa mencatat enam besaran hasil pengukuran seperti tertera pada tabel di bawah ini.',
      visualType: 'besaran_turbin_diagram',
      table: {
        caption: 'Data Pengamatan Prototipe Turbin Air Mini',
        headers: ['No', 'Parameter Pengamatan', 'Hasil Pengukuran'],
        rows: [
          ['1', 'Massa rotor turbin', '4.500 g'],
          ['2', 'Diameter rotor', '80 cm'],
          ['3', 'Laju aliran air', '2,5 m/s'],
          ['4', 'Daya listrik keluaran', '320 W'],
          ['5', 'Suhu air sungai', '27 °C'],
          ['6', 'Kuat arus keluaran', '4 A'],
        ],
      },
    },
    prompt:
      'Kelompok besaran dari tabel tersebut yang seluruhnya tergolong BESARAN POKOK beserta konversi nilainya ke dalam satuan Sistem Internasional (SI) yang paling tepat adalah...',
    options: [
      'Massa ($4,5\\text{ kg}$), laju aliran air ($2,5\\text{ m/s}$), dan kuat arus ($4\\text{ A}$)',
      'Massa ($4,5\\text{ kg}$), diameter rotor ($0,8\\text{ m}$), suhu ($300,15\\text{ K}$), dan kuat arus ($4\\text{ A}$)',
      'Massa ($45\\text{ kg}$), diameter rotor ($0,8\\text{ m}$), daya listrik ($320\\text{ W}$), dan suhu ($27\\ ^\\circ\\text{C}$)',
      'Diameter rotor ($0,8\\text{ m}$), daya listrik ($320\\text{ W}$), dan kuat arus ($4\\text{ A}$)',
      'Massa ($4,5\\text{ kg}$), suhu ($27\\ ^\\circ\\text{C}$), laju aliran air ($2,5\\text{ m/s}$), dan daya listrik ($320\\text{ W}$)',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban: 'B. Massa ($4,5\\text{ kg}$), diameter rotor ($0,8\\text{ m}$), suhu ($300,15\\text{ K}$), dan kuat arus ($4\\text{ A}$)',
      landasanTeori:
        'Tujuh besaran pokok beserta satuan SI-nya adalah: panjang (meter, $\\text{m}$), massa (kilogram, $\\text{kg}$), waktu (sekon, $\\text{s}$), suhu (kelvin, $\\text{K}$), kuat arus listrik (ampere, $\\text{A}$), intensitas cahaya (kandela, $\\text{cd}$), dan jumlah zat (mol). Besaran lain yang diturunkan dari kombinasi besaran pokok—seperti kecepatan ($\\text{m/s}$) dan daya ($\\text{W} = \\text{kg}\\cdot\\text{m}^2/\\text{s}^3$)—adalah besaran turunan.',
      diketahui: [
        'Massa $= 4.500\\text{ g}$',
        'Diameter (panjang) $= 80\\text{ cm}$',
        'Laju aliran $= 2,5\\text{ m/s}$ (besaran turunan: panjang/waktu)',
        'Daya $= 320\\text{ W}$ (besaran turunan: usaha/waktu)',
        'Suhu $= 27\\ ^\\circ\\text{C}$',
        'Kuat arus $= 4\\text{ A}$',
      ],
      ditanyakan: 'Kelompok yang seluruhnya merupakan besaran pokok dengan nilai konversi SI yang tepat.',
      rumus: {
        latex: 'm_{\\text{SI}} = \\frac{m_{\\text{gram}}}{1.000}, \\quad L_{\\text{SI}} = \\frac{L_{\\text{cm}}}{100}, \\quad T_{\\text{K}} = t_{\\text{C}} + 273,15',
        keterangan: [
          '$m_{\\text{SI}}$ = massa dalam $\\text{kg}$',
          '$L_{\\text{SI}}$ = panjang dalam $\\text{m}$',
          '$T_{\\text{K}}$ = suhu mutlak dalam Kelvin ($\\%$SI)',
        ],
      },
      penyelesaian: [
        'Massa ($4.500\\text{ g}$) $\\rightarrow$ Besaran Pokok $= \\frac{4.500}{1.000} = 4,5\\text{ kg}$.',
        'Diameter ($80\\text{ cm}$) $\\rightarrow$ Besaran Pokok (panjang) $= \\frac{80}{100} = 0,8\\text{ m}$.',
        'Suhu ($27\\ ^\\circ\\text{C}$) $\\rightarrow$ Besaran Pokok $= 27 + 273,15 = 300,15\\text{ K}$.',
        'Kuat arus ($4\\text{ A}$) $\\rightarrow$ Besaran Pokok $= 4\\text{ A}$.',
        'Laju aliran ($\\text{m/s}$) dan daya listrik ($\\text{W}$) dikeluarkan karena termasuk besaran turunan.',
      ],
      analisisKonseptual:
        'Dua jebakan pada soal ini adalah mengira Celsius ($^\\circ\\text{C}$) sebagai satuan SI suhu (padahal satuan SI suhu adalah Kelvin, $\\text{K}$) serta memasukkan laju atau daya ke dalam besaran pokok.',
      highlights: [
        'Satuan SI untuk 4 besaran pokok pada soal: massa ($\\text{kg}$), panjang ($\\text{m}$), suhu ($\\text{K}$), kuat arus ($\\text{A}$).',
        '$1\\text{ kg} = 1.000\\text{ g}$; $1\\text{ m} = 100\\text{ cm}$; $\\text{K} = ^\\circ\\text{C} + 273,15$.',
        'Laju ($\\text{m/s}$) dan daya ($\\text{W}$) merupakan besaran turunan.',
      ],
    },
    mrJoQuestionScript:
      'Baik, perhatikan tabel pengamatan prototipe turbin air pada soal nomor lima belas. Di sana tercatat massa 4.500 gram, diameter 80 sentimeter, laju 2,5 meter per detik, daya 320 watt, suhu 27 derajat Celsius, dan kuat arus 4 ampere. Kelompok manakah yang seluruhnya besaran pokok beserta konversi satuan SI yang paling tepat?',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor lima belas. Kunci jawabannya adalah B. Dari keenam data tersebut, laju aliran dan daya listrik adalah besaran turunan, sehingga harus kita keluarkan. Yang termasuk besaran pokok adalah massa, panjang atau diameter, suhu, dan kuat arus. Dalam satuan SI, massa 4.500 gram menjadi 4,5 kilogram, diameter 80 sentimeter menjadi 0,8 meter, suhu 27 derajat Celsius ditambah 273,15 menjadi 300,15 kelvin, dan kuat arus tetap 4 ampere.',
  },
  {
    id: 16,
    topic: 'pengukuran',
    subtopic: 'Konversi Satuan SI dalam Perhitungan Fisika',
    cognitiveLevel: 'C3',
    stimulus: {
      text: 'Sebuah katrol kecil di laboratorium Fisika digunakan untuk mengangkat sebuah balok beban bermassa $1.200\\text{ gram}$ secara vertikal ke atas setinggi $200\\text{ cm}$ dalam selang waktu $4\\text{ detik}$ dengan percepatan gravitasi $g = 10\\text{ m/s}^2$, seperti diilustrasikan pada skema berikut.',
      visualType: 'konversi_balok_usaha',
    },
    prompt:
      'Dengan mengonversi seluruh besaran ke satuan SI terlebih dahulu, besar usaha pengangkatan dan daya rata-rata katrol tersebut berturut-turut adalah...',
    options: [
      '$240\\text{ J}$ dan $60\\text{ W}$',
      '$24\\text{ J}$ dan $6\\text{ W}$',
      '$2.400\\text{ J}$ dan $600\\text{ W}$',
      '$2,4\\text{ J}$ dan $0,6\\text{ W}$',
      '$24\\text{ J}$ dan $96\\text{ W}$',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban: 'B. $24\\text{ J}$ dan $6\\text{ W}$',
      landasanTeori:
        'Dalam rumus fisika yang menghasilkan satuan turunan SI seperti Joule ($\\text{J} = \\text{kg}\\cdot\\text{m}^2/\\text{s}^2$) dan Watt ($\\text{W} = \\text{J/s}$), semua besaran masukan wajib dikonversi ke satuan dasar SI (kilogram, meter, sekon) sebelum disubstitusikan.',
      diketahui: [
        'Massa balok ($m$) $= 1.200\\text{ g} = 1,2\\text{ kg}$',
        'Ketinggian angkat ($h$) $= 200\\text{ cm} = 2,0\\text{ m}$',
        'Waktu tempuh ($t$) $= 4\\text{ s}$',
        'Percepatan gravitasi ($g$) $= 10\\text{ m/s}^2$',
      ],
      ditanyakan: 'Usaha ($W$) dalam Joule dan daya rata-rata ($P$) dalam Watt.',
      rumus: {
        latex: 'W = m \\cdot g \\cdot h \\quad \\text{dan} \\quad P = \\frac{W}{t}',
        keterangan: [
          '$W$ = usaha atau perubahan energi potensial ($\\text{J}$)',
          '$m$ = massa ($\\text{kg}$)',
          '$g$ = percepatan gravitasi ($\\text{m/s}^2$)',
          '$h$ = tinggi perpindahan ($\\text{m}$)',
          '$P$ = daya rata-rata ($\\text{W}$)',
          '$t$ = waktu ($\\text{s}$)',
        ],
      },
      penyelesaian: [
        'Konversi satuan ke SI: $m = \\frac{1.200}{1.000} = 1,2\\text{ kg}$ dan $h = \\frac{200}{100} = 2,0\\text{ m}$.',
        'Menghitung usaha: $W = 1,2\\text{ kg} \\times 10\\text{ m/s}^2 \\times 2,0\\text{ m} = 24\\text{ J}$.',
        'Menghitung daya rata-rata: $P = \\frac{24\\text{ J}}{4\\text{ s}} = 6\\text{ W}$.',
      ],
      analisisKonseptual:
        'Jika siswa lupa mengubah $200\\text{ cm}$ ke $2\\text{ m}$, akan diperoleh $2.400\\text{ J}$ (pilihan C). Jika lupa mengubah gram ke kilogram, nilainya meleset seribu kali lipat. Pilihan E ($96\\text{ W}$) keliru karena mengalikan $W$ dengan $t$ alih-alih membaginya.',
      highlights: [
        'Selalu ubah $\\text{gram} \\rightarrow \\text{kg}$ dan $\\text{cm} \\rightarrow \\text{m}$ sebelum menghitung Joule atau Watt.',
        'Usaha angkat vertikal: $W = m g h$.',
        'Daya adalah laju usaha tiap detik: $P = \\frac{W}{t}$.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita perhatikan soal nomor enam belas. Sebuah balok bermassa 1.200 gram diangkat vertikal setinggi 200 sentimeter selama 4 detik dengan gravitasi 10 meter per detik kuadrat. Ubah semua besaran ke satuan SI terlebih dahulu, lalu tentukan besar usaha dan daya rata-ratanya!',
    mrJoExplanationScript:
      'Sekarang kita bahas soal nomor enam belas. Kunci jawabannya adalah B, 24 joule dan 6 watt. Pertama, konversi massa 1.200 gram menjadi 1,2 kilogram, dan ketinggian 200 sentimeter menjadi 2 meter. Selanjutnya, hitung usaha dengan rumus W sama dengan m kali g kali h, yaitu 1,2 dikali 10 dikali 2 menghasilkan 24 joule. Terakhir, daya adalah usaha dibagi waktu, sehingga 24 dibagi 4 sama dengan 6 watt.',
  },
  {
    id: 17,
    topic: 'pengukuran',
    subtopic: 'Variabel Percobaan',
    cognitiveLevel: 'C4',
    stimulus: {
      text: 'Sekelompok siswa melakukan eksperimen ayunan bandul untuk menyelidiki bagaimana panjang tali memengaruhi periode ayunan. Mereka merancang empat variasi percobaan dengan mencatat seluruh besaran pengamatan pada tabel berikut.',
      visualType: 'pendulum_variables',
      table: {
        caption: 'Data Rancangan dan Hasil Percobaan Bandul Sederhana',
        headers: ['Percobaan', 'Panjang Tali ($L$)', 'Massa Beban ($m$)', 'Sudut Simpangan ($\\theta$)', 'Periode Ayunan ($T$)'],
        rows: [
          ['1', '20 cm', '50 g', '10°', '0,90 s'],
          ['2', '40 cm', '50 g', '10°', '1,27 s'],
          ['3', '60 cm', '50 g', '10°', '1,55 s'],
          ['4', '80 cm', '50 g', '10°', '1,80 s'],
        ],
      },
    },
    prompt:
      'Identifikasi variabel manipulasi (bebas), variabel kontrol, dan variabel respon (terikat) pada eksperimen tersebut secara berurutan adalah...',
    options: [
      'Massa beban; panjang tali dan sudut simpangan; periode ayunan',
      'Periode ayunan; massa beban dan sudut simpangan; panjang tali',
      'Panjang tali; massa beban dan sudut simpangan; periode ayunan',
      'Sudut simpangan; panjang tali dan periode ayunan; massa beban',
      'Panjang tali dan periode ayunan; massa beban; sudut simpangan',
    ],
    correctIndex: 2,
    explanation: {
      kunciJawaban: 'C. Panjang tali; massa beban dan sudut simpangan; periode ayunan',
      landasanTeori:
        'Dalam metode ilmiah, variabel eksperimen terdiri atas tiga jenis: (1) Variabel manipulasi (bebas), yaitu faktor yang sengaja diubah-ubah oleh peneliti; (2) Variabel kontrol, yaitu faktor yang sengaja dipertahankan konstan agar tidak mengacaukan hasil; (3) Variabel respon (terikat), yaitu besaran yang diamati perubahannya sebagai akibat dari variasi variabel manipulasi.',
      diketahui: [
        'Panjang tali diubah-ubah: $20\\text{ cm}, 40\\text{ cm}, 60\\text{ cm}, 80\\text{ cm}$',
        'Massa beban selalu sama ($50\\text{ g}$) dan sudut simpangan selalu sama ($10^\\circ$)',
        'Periode ayunan berubah mengikuti perubahan panjang tali ($0,90\\text{ s}$ hingga $1,80\\text{ s}$)',
      ],
      ditanyakan: 'Pasangan berurutan variabel manipulasi, variabel kontrol, dan variabel respon.',
      rumus: {
        latex: 'T = 2\\pi \\sqrt{\\frac{L}{g}}',
        keterangan: [
          '$T$ = periode ayunan ($\\text{s}$) sebagai variabel respon',
          '$L$ = panjang tali ($\\text{m}$) sebagai variabel manipulasi',
          '$g$ = percepatan gravitasi ($\\text{m/s}^2$)',
        ],
      },
      penyelesaian: [
        'Faktor yang sengaja divariasikan ($20\\text{--}80\\text{ cm}$) adalah panjang tali $\\Rightarrow$ Variabel Manipulasi.',
        'Faktor yang dijaga tetap ($m = 50\\text{ g}$ dan $\\theta = 10^\\circ$) adalah massa beban dan sudut simpangan $\\Rightarrow$ Variabel Kontrol.',
        'Besaran yang diukur sebagai dampak perubahan panjang tali adalah periode ayunan ($T$) $\\Rightarrow$ Variabel Respon.',
      ],
      analisisKonseptual:
        'Pilihan B menukar antara variabel manipulasi dan variabel respon. Secara teoretis maupun eksperimental, perubahan panjang tali $L$ yang menyebabkan periode $T$ berubah, bukan sebaliknya.',
      highlights: [
        'Variabel Manipulasi = yang sengaja diubah-ubah peneliti.',
        'Variabel Kontrol = yang dijaga tetap/sama.',
        'Variabel Respon = hasil yang diukur dan berubah akibat manipulasi.',
      ],
    },
    mrJoQuestionScript:
      'Baik, kita lihat soal nomor tujuh belas. Perhatikan tabel percobaan ayunan bandul. Panjang tali divariasikan dari 20 hingga 80 sentimeter, sementara massa beban 50 gram dan sudut simpangan 10 derajat dijaga tetap, lalu dicatat periode ayunannya. Tentukan variabel manipulasi, variabel kontrol, dan variabel respon secara berurutan!',
    mrJoExplanationScript:
      'Mari kita bahas soal nomor tujuh belas. Kunci jawabannya adalah C. Dalam tabel terlihat jelas bahwa panjang tali sengaja diubah-ubah dari 20, 40, 60, hingga 80 sentimeter, sehingga panjang tali adalah variabel manipulasi. Massa beban 50 gram dan sudut 10 derajat dipertahankan sama pada setiap uji, sehingga keduanya adalah variabel kontrol. Periode ayunan yang terukur berubah akibat perubahan panjang tali merupakan variabel respon.',
  },
  {
    id: 18,
    topic: 'pengukuran',
    subtopic: 'Evaluasi Variabel Kontrol Eksperimen',
    cognitiveLevel: 'C5',
    stimulus: {
      text: 'Dua orang siswa menguji hipotesis bahwa "luas permukaan alas balok memengaruhi besar gaya gesek benda saat ditarik". Mereka membandingkan hasil dua set-up percobaan dengan neraca pegas seperti tercantum pada tabel dan ilustrasi berikut, lalu menyimpulkan bahwa memperbesar luas alas pasti memperbesar gaya gesek secara drastis.',
      visualType: 'friction_experiment_flaw',
      table: {
        caption: 'Rancangan Perbandingan Percobaan Gaya Gesek Siswa',
        headers: ['Komponen Percobaan', 'Percobaan 1', 'Percobaan 2'],
        rows: [
          ['Bahan dan massa balok', 'Kayu ($m = 200\\text{ g}$)', 'Besi ($m = 800\\text{ g}$)'],
          ['Luas alas menyentuh lintasan', '$20\\text{ cm}^2$', '$40\\text{ cm}^2$'],
          ['Jenis permukaan lintasan', 'Papan kaca licin', 'Karpet kasar'],
          ['Gaya tarik saat mulai bergerak', '$0,3\\text{ N}$', '$5,6\\text{ N}$'],
        ],
      },
    },
    prompt:
      'Evaluasi yang paling tepat mengenai kelemahan validitas eksperimen tersebut beserta langkah perbaikannya adalah...',
    options: [
      'Eksperimen sudah valid karena luas alas membesar dua kali lipat dan gaya gesek pun ikut meningkat',
      'Eksperimen tidak valid karena massa balok dan kekasaran lintasan ikut berubah; seharusnya gunakan satu balok yang sama di atas satu jenis lintasan yang sama dengan sisi alas berbeda luas',
      'Eksperimen tidak valid karena satuan massa masih gram; cukup ubah ke kilogram agar kesimpulan menjadi benar',
      'Eksperimen gagal karena tidak mengukur suhu ruangan; seharusnya gunakan termometer pada setiap tarikan',
      'Eksperimen tidak valid karena gaya gesek hanya dipengaruhi luas alas; seharusnya massa balok besi dikurangi menjadi $400\\text{ g}$',
    ],
    correctIndex: 1,
    explanation: {
      kunciJawaban: 'B. Eksperimen tidak valid karena massa balok dan kekasaran lintasan ikut berubah; seharusnya gunakan satu balok yang sama di atas satu jenis lintasan yang sama dengan sisi alas berbeda luas',
      landasanTeori:
        'Sebuah eksperimen ilmiah yang sahih (valid) hanya boleh mengubah satu variabel manipulasi pada satu waktu, sedangkan semua faktor lain yang turut memengaruhi hasil (gaya normal dari massa benda serta koefisien gesek dari jenis permukaan) harus dijaga konstan sebagai variabel kontrol.',
      diketahui: [
        'Hipotesis uji: pengaruh luas permukaan alas ($A$) terhadap gaya gesek ($f$)',
        'Pada Percobaan 1 vs 2: tidak hanya luas alas berubah ($20 \\rightarrow 40\\text{ cm}^2$), tetapi massa juga berubah ($200\\text{ g} \\rightarrow 800\\text{ g}$) dan lintasan berubah (kaca $\\rightarrow$ karpet)',
      ],
      ditanyakan: 'Evaluasi validitas prosedur eksperimen dan cara memperbaikinya.',
      rumus: {
        latex: 'f_s = \\mu_s \\cdot N = \\mu_s \\cdot (m \\cdot g)',
        keterangan: [
          '$f_s$ = gaya gesek statis maksimum ($\\text{N}$)',
          '$\\mu_s$ = koefisien gesek permukaan (bergantung kekasaran bahan)',
          '$N$ = gaya normal ($\\text{N}$), bergantung massa balok $m$',
        ],
      },
      penyelesaian: [
        'Kenaikan gaya dari $0,3\\text{ N}$ ke $5,6\\text{ N}$ sangat dipengaruhi oleh massa yang naik $4$ kali lipat serta permukaan karpet yang jauh lebih kasar.',
        'Karena variabel kontrol (massa dan jenis permukaan) tidak dikendalikan tetap, kita tidak bisa menyimpulkan apakah kenaikan gaya berasal dari luas alas.',
        'Perbaikan yang tepat adalah memakai satu balok yang sama (massa dan bahan tetap) lalu meletakkannya pada sisi berluas $20\\text{ cm}^2$ dan sisi lain berluas $40\\text{ cm}^2$ di atas lintasan permukaan yang identik.',
      ],
      analisisKonseptual:
        'Secara fisika, gaya gesek kering klasik ($f = \\mu N$) bahkan tidak bergantung pada luas permukaan kontak selama massa dan kekasaran permukaannya sama. Kegagalan mengontrol variabel sering membuat siswa menarik kesimpulan kausalitas yang keliru.',
      highlights: [
        'Eksperimen kausal yang valid hanya memanipulasi SATU variabel utama.',
        'Faktor lain yang berpengaruh (massa dan jenis permukaan) wajib menjadi variabel kontrol.',
      ],
    },
    mrJoQuestionScript:
      'Baik, perhatikan tabel perbandingan percobaan gaya gesek pada soal nomor delapan belas. Siswa ingin menguji apakah luas alas memengaruhi gaya gesek. Namun dari percobaan satu ke dua, tidak hanya luas alas yang berubah, bahan serta massa balok berubah dari kayu 200 gram ke besi 800 gram, dan lintasannya pun diganti dari kaca ke karpet kasar. Bagaimana evaluasi Anda terhadap validitas eksperimen ini?',
    mrJoExplanationScript:
      'Kita bahas soal nomor delapan belas. Kunci jawabannya adalah B. Sebuah eksperimen hanya sahih jika hanya satu variabel manipulasi yang diubah. Pada tabel, variabel kontrol yaitu massa balok dan jenis lintasan ikut berubah drastis, sehingga lonjakan gaya gesek dari 0,3 menjadi 5,6 newton tidak dapat diklaim berasal dari luas alas. Cara memperbaikinya adalah memakai satu balok yang sama agar massanya tetap, lalu membandingkan sisi alas sempit dan sisi alas lebar pada lintasan yang sama.',
  },
];
