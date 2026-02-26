export const QUESTION_BANK = [
  {
    id: "q01",
    topic: "Listrik Dinamis",
    questionText: "Sebuah resistor 12 ohm dialiri arus 2 A. Berapa beda potensial pada resistor tersebut?",
    options: ["6 V", "12 V", "24 V", "48 V"],
    correctIndex: 2,
    explanation: "Gunakan Ohm's Law V = I x R = 2 x 12 = 24 V.",
    difficulty: "easy"
  },
  {
    id: "q02",
    topic: "Listrik Dinamis",
    questionText: "Dua resistor 4 ohm dan 6 ohm disusun seri. Hambatan totalnya adalah...",
    options: ["2.4 ohm", "10 ohm", "24 ohm", "1.0 ohm"],
    correctIndex: 1,
    explanation: "Rangkaian seri: Rtotal = R1 + R2 = 10 ohm.",
    difficulty: "easy"
  },
  {
    id: "q03",
    topic: "Listrik Dinamis",
    questionText: "Daya listrik sebuah alat 60 W saat tegangannya 12 V. Arus yang mengalir sebesar...",
    options: ["0.2 A", "5 A", "12 A", "72 A"],
    correctIndex: 1,
    explanation: "P = V x I, sehingga I = P/V = 60/12 = 5 A.",
    difficulty: "easy"
  },
  {
    id: "q04",
    topic: "Medan Magnet",
    questionText: "Arah gaya Lorentz pada kawat berarus dalam medan magnet ditentukan oleh...",
    options: ["Right hand grip rule", "Kaidah tangan kiri Fleming", "Prinsip Archimedes", "Hukum Snell"],
    correctIndex: 1,
    explanation: "Untuk motor effect digunakan kaidah tangan kiri Fleming (B, I, F).",
    difficulty: "medium"
  },
  {
    id: "q05",
    topic: "Medan Magnet",
    questionText: "Muatan q bergerak tegak lurus medan B dengan kecepatan v. Besar gaya magnetik adalah...",
    options: ["qv/B", "qvB", "qB/v", "q + v + B"],
    correctIndex: 1,
    explanation: "Jika sudut 90 derajat, F = q v B sin90 = q v B.",
    difficulty: "medium"
  },
  {
    id: "q06",
    topic: "Induksi Elektromagnetik",
    questionText: "Menurut Faraday, GGL induksi timbul jika terjadi perubahan...",
    options: ["Massa jenis", "Fluks magnet", "Suhu", "Panjang kawat"],
    correctIndex: 1,
    explanation: "Faraday's law: induced emf proporsional terhadap laju perubahan magnetic flux.",
    difficulty: "easy"
  },
  {
    id: "q07",
    topic: "Induksi Elektromagnetik",
    questionText: "Hukum Lenz menyatakan arah arus induksi selalu...",
    options: ["Searah arus sumber", "Menentang perubahan fluks penyebabnya", "Tegak lurus medan", "Tidak dapat diprediksi"],
    correctIndex: 1,
    explanation: "Lenz: induced current creates magnetic effect that opposes the change in flux.",
    difficulty: "medium"
  },
  {
    id: "q08",
    topic: "Arus AC",
    questionText: "Frekuensi 50 Hz berarti dalam 1 sekon terjadi...",
    options: ["25 getaran", "50 getaran", "100 getaran", "150 getaran"],
    correctIndex: 1,
    explanation: "Frekuensi adalah jumlah siklus per second. 50 Hz = 50 siklus per detik.",
    difficulty: "easy"
  },
  {
    id: "q09",
    topic: "Arus AC",
    questionText: "Nilai Vrms untuk tegangan puncak 100 V adalah sekitar...",
    options: ["50 V", "70.7 V", "100 V", "141 V"],
    correctIndex: 1,
    explanation: "Vrms = Vmax/sqrt(2) = 100/1.414 ≈ 70.7 V.",
    difficulty: "medium"
  },
  {
    id: "q10",
    topic: "Gelombang Elektromagnetik",
    questionText: "Urutan spektrum EM dari frekuensi rendah ke tinggi yang benar adalah...",
    options: ["Gamma - X-ray - UV - radio", "Radio - mikro - inframerah - tampak", "UV - tampak - inframerah - radio", "X-ray - radio - gamma - mikro"],
    correctIndex: 1,
    explanation: "Low to high frequency starts from radio, then microwave, infrared, visible, and so on.",
    difficulty: "medium"
  },
  {
    id: "q11",
    topic: "Gelombang Elektromagnetik",
    questionText: "Semua gelombang elektromagnetik di vakum memiliki...",
    options: ["Panjang gelombang sama", "Frekuensi sama", "Kecepatan sama", "Amplitudo sama"],
    correctIndex: 2,
    explanation: "In vacuum, all EM waves travel at speed c = 3 x 10^8 m/s.",
    difficulty: "easy"
  },
  {
    id: "q12",
    topic: "Fisika Modern",
    questionText: "Efek fotolistrik membuktikan bahwa cahaya memiliki sifat...",
    options: ["Kontinu murni", "Gelombang mekanik", "Partikel (foton)", "Hanya longitudinal"],
    correctIndex: 2,
    explanation: "Photoelectric effect supports quantized energy packets called photons.",
    difficulty: "medium"
  },
  {
    id: "q13",
    topic: "Fisika Modern",
    questionText: "Energi foton dinyatakan dengan rumus...",
    options: ["E = mc", "E = hf", "E = qV", "E = IA"],
    correctIndex: 1,
    explanation: "Planck relation: E = h f.",
    difficulty: "easy"
  },
  {
    id: "q14",
    topic: "Relativitas",
    questionText: "Postulat Einstein menyatakan kecepatan cahaya di vakum...",
    options: ["Bergantung sumber", "Konstan untuk semua pengamat inersial", "Nol pada medan gravitasi", "Lebih kecil dari suara"],
    correctIndex: 1,
    explanation: "Special relativity: speed of light is invariant in all inertial frames.",
    difficulty: "medium"
  },
  {
    id: "q15",
    topic: "Relativitas",
    questionText: "Persamaan kesetaraan massa-energi adalah...",
    options: ["F = ma", "E = mc^2", "p = mv", "W = Fs"],
    correctIndex: 1,
    explanation: "Mass-energy equivalence follows E = mc^2.",
    difficulty: "easy"
  },
  {
    id: "q16",
    topic: "Listrik Dinamis",
    questionText: "Tiga resistor identik masing-masing 6 ohm disusun paralel. R ekivalennya adalah...",
    options: ["18 ohm", "6 ohm", "3 ohm", "2 ohm"],
    correctIndex: 3,
    explanation: "Untuk 3 resistor identik paralel: R_eq = R/n = 6/3 = 2 ohm.",
    difficulty: "medium"
  },
  {
    id: "q17",
    topic: "Listrik Dinamis",
    questionText: "Muatan 30 C berpindah dalam 10 s. Besar arus listriknya...",
    options: ["0.3 A", "3 A", "20 A", "300 A"],
    correctIndex: 1,
    explanation: "I = Q/t = 30/10 = 3 A.",
    difficulty: "easy"
  },
  {
    id: "q18",
    topic: "Medan Magnet",
    questionText: "Satuan medan magnet dalam SI adalah...",
    options: ["Newton", "Tesla", "Weber", "Volt"],
    correctIndex: 1,
    explanation: "Magnetic field strength B in SI is measured in tesla (T).",
    difficulty: "easy"
  },
  {
    id: "q19",
    topic: "Induksi Elektromagnetik",
    questionText: "Transformator ideal dengan Ns > Np berfungsi sebagai...",
    options: ["Step-down transformer", "Step-up transformer", "Rectifier", "Inverter"],
    correctIndex: 1,
    explanation: "If secondary turns are greater, voltage is stepped up.",
    difficulty: "easy"
  },
  {
    id: "q20",
    topic: "Arus AC",
    questionText: "Pada rangkaian AC murni resistif, beda fase antara V dan I adalah...",
    options: ["0 derajat", "45 derajat", "90 derajat", "180 derajat"],
    correctIndex: 0,
    explanation: "Pure resistor: voltage and current are in phase.",
    difficulty: "medium"
  },
  {
    id: "q21",
    topic: "Arus AC",
    questionText: "Jika f = 50 Hz, periode gelombang AC adalah...",
    options: ["0.02 s", "0.2 s", "2 s", "20 s"],
    correctIndex: 0,
    explanation: "T = 1/f = 1/50 = 0.02 second.",
    difficulty: "easy"
  },
  {
    id: "q22",
    topic: "Gelombang Elektromagnetik",
    questionText: "Gelombang dengan energi tertinggi pada spektrum EM adalah...",
    options: ["Radio", "Mikro", "UV", "Gamma"],
    correctIndex: 3,
    explanation: "Gamma rays have the highest frequency and energy.",
    difficulty: "easy"
  },
  {
    id: "q23",
    topic: "Gelombang Elektromagnetik",
    questionText: "Hubungan c, f, dan lambda untuk gelombang EM adalah...",
    options: ["c = f/lambda", "c = f x lambda", "c = lambda/f", "c = f + lambda"],
    correctIndex: 1,
    explanation: "Wave relation in vacuum: c = f lambda.",
    difficulty: "easy"
  },
  {
    id: "q24",
    topic: "Fisika Modern",
    questionText: "Jika frekuensi cahaya dinaikkan, energi foton akan...",
    options: ["Tetap", "Menurun", "Meningkat", "Menjadi nol"],
    correctIndex: 2,
    explanation: "From E = hf, higher frequency means higher photon energy.",
    difficulty: "easy"
  },
  {
    id: "q25",
    topic: "Fisika Modern",
    questionText: "Panjang gelombang de Broglie partikel diberikan oleh...",
    options: ["lambda = h/p", "lambda = p/h", "lambda = hc", "lambda = hf"],
    correctIndex: 0,
    explanation: "de Broglie relation: lambda = h / p.",
    difficulty: "hard"
  },
  {
    id: "q26",
    topic: "Relativitas",
    questionText: "Dilatasi waktu berarti jam yang bergerak relatif terhadap pengamat akan tampak...",
    options: ["Lebih cepat", "Lebih lambat", "Tetap", "Berhenti total"],
    correctIndex: 1,
    explanation: "Time dilation: moving clock is observed to run slower.",
    difficulty: "medium"
  },
  {
    id: "q27",
    topic: "Medan Magnet",
    questionText: "Gaya maksimum pada muatan bergerak dalam medan magnet terjadi saat sudut v terhadap B...",
    options: ["0 derajat", "30 derajat", "60 derajat", "90 derajat"],
    correctIndex: 3,
    explanation: "F = qvB sin(theta), maksimum saat sin(theta)=1 di 90 derajat.",
    difficulty: "medium"
  },
  {
    id: "q28",
    topic: "Induksi Elektromagnetik",
    questionText: "Satuan fluks magnet adalah...",
    options: ["Tesla", "Weber", "Volt", "Henry"],
    correctIndex: 1,
    explanation: "Magnetic flux is measured in weber (Wb).",
    difficulty: "easy"
  },
  {
    id: "q29",
    topic: "Listrik Dinamis",
    questionText: "Energi listrik (Joule) dapat dihitung dari rumus...",
    options: ["W = VIt", "W = V/I", "W = I/t", "W = V + I + t"],
    correctIndex: 0,
    explanation: "Electrical energy consumed is W = V I t.",
    difficulty: "medium"
  },
  {
    id: "q30",
    topic: "Relativitas",
    questionText: "Ketika kecepatan benda mendekati c, massa relativistik cenderung...",
    options: ["Menurun", "Tetap konstan", "Meningkat", "Jadi nol"],
    correctIndex: 2,
    explanation: "At relativistic speeds, effective inertial mass increases.",
    difficulty: "hard"
  }
];
