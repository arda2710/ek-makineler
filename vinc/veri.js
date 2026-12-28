/* Üretildi: simulasyon/uretim/veri_uret.py 2 (D-vinc-t3, 2026-11-02) — ELLE DÜZENLEME; kaynak değişince yeniden koş:
 *   python -I -X utf8 -B uretim/veri_uret.py <model>  →  python -I -X utf8 -B uretim/model_paketle.py <model>
 * Biçim: yel-veri-1 montaj alt kümesi (yelsite-1 SOZLESME.md §3 + SOZLESME-ONERI P1/P2). Tasarım: tasarim.json md5 d00ef187e58df2ac64f6c5e74056c960. */
/* + ortak-duzen/duzenle.mjs (kol yanda, L kirişsiz, kablo rehberi) */
window.YEL = {
 "bicim": "yel-veri-1",
 "proje": "vinc",
 "taslak": true,
 "taslak_alanlar": [
  "baslik",
  "giris_cumle",
  "metin.hareket_acik",
  "metin.hareket_kapali",
  "metin.ozet",
  "metin.soluk",
  "metin.yazili",
  "adimlar[8].talimat_html",
  "adimlar[9].baslik",
  "adimlar[9].kontrol_html",
  "adimlar[9].parcalar[].yazi",
  "adimlar[9].talimat_html",
  "adimlar[9].yanlis_html",
  "adimlar[10].baslik",
  "adimlar[10].kontrol_html",
  "adimlar[10].parcalar[].yazi",
  "adimlar[10].talimat_html",
  "adimlar[10].yanlis_html",
  "adimlar[11].baslik",
  "adimlar[11].kontrol_html",
  "adimlar[11].parcalar[].yazi",
  "adimlar[11].talimat_html",
  "adimlar[11].yanlis_html",
  "adimlar[12].baslik",
  "adimlar[12].kontrol_html",
  "adimlar[12].parcalar[].yazi",
  "adimlar[12].talimat_html",
  "adimlar[13].baslik",
  "adimlar[13].dikkat_html",
  "adimlar[13].kontrol_html",
  "adimlar[13].parcalar_ek",
  "adimlar[13].talimat_html",
  "adimlar[13].yanlis_html",
  "adimlar[14].baslik",
  "adimlar[14].dikkat_html",
  "adimlar[14].kontrol_html",
  "adimlar[14].parcalar[].yazi",
  "adimlar[14].talimat_html",
  "adimlar[14].yanlis_html",
  "adimlar[15].baslik",
  "adimlar[15].dikkat_html",
  "adimlar[15].kontrol_html",
  "adimlar[15].parcalar[].yazi",
  "adimlar[15].talimat_html",
  "adimlar[15].yanlis_html",
  "adimlar[16].baslik",
  "adimlar[16].dikkat_html",
  "adimlar[16].kontrol_html",
  "adimlar[16].parcalar[].yazi",
  "adimlar[16].talimat_html",
  "adimlar[16].yanlis_html",
  "adimlar[17].baslik",
  "adimlar[17].dikkat_html",
  "adimlar[17].kontrol_html",
  "adimlar[17].parcalar[].yazi",
  "adimlar[17].talimat_html",
  "adimlar[17].yanlis_html",
  "adimlar[18].baslik",
  "adimlar[18].dikkat_html",
  "adimlar[18].kontrol_html",
  "adimlar[18].parcalar[].yazi",
  "adimlar[18].parcalar_ek",
  "adimlar[18].talimat_html",
  "adimlar[18].yanlis_html",
  "adimlar[19].baslik",
  "adimlar[19].dikkat_html",
  "adimlar[19].kontrol_html",
  "adimlar[19].parcalar_ek",
  "adimlar[19].talimat_html",
  "adimlar[19].yanlis_html",
  "adimlar[20].baslik",
  "adimlar[20].dikkat_html",
  "adimlar[20].kontrol_html",
  "adimlar[20].kurarken_dene_html",
  "adimlar[20].talimat_html",
  "adimlar[20].yanlis_html",
  "atif_html",
  "atif_ogretmen_html",
  "ders.malzemeler[2780].not",
  "ders.malzemeler[3001].not",
  "ders.malzemeler[3020].not",
  "ders.malzemeler[30395].not",
  "ders.malzemeler[32073].not",
  "ders.malzemeler[32123b].not",
  "ders.malzemeler[32316].not",
  "ders.malzemeler[32525].not",
  "ders.malzemeler[32526].not",
  "ders.malzemeler[3647].not",
  "ders.malzemeler[3648b].not",
  "ders.malzemeler[3649].not",
  "ders.malzemeler[3705].not",
  "ders.malzemeler[3713].not",
  "ders.malzemeler[39794].not",
  "ders.malzemeler[40490].not",
  "ders.malzemeler[41239].not",
  "ders.malzemeler[4185a].not",
  "ders.malzemeler[43093].not",
  "ders.malzemeler[64179].not",
  "ders.malzemeler[6558].not",
  "ders.malzemeler[87083].not",
  "ders.malzemeler[Bant]",
  "ders.malzemeler[Cetvel ya da mezura]",
  "ders.malzemeler[Küçük düz tornavida]",
  "ders.malzemeler[Makas]",
  "ders.malzemeler[breadboard-400].not",
  "ders.malzemeler[deneyap-mini-v2].not",
  "ders.malzemeler[geekservo].not",
  "ders.malzemeler[i2c-kablo-jst-sh-4p-10cm].not",
  "ders.malzemeler[ip-1mm].not",
  "ders.malzemeler[jumper-erkek-erkek-30cm].not",
  "ders.malzemeler[kumanda].not",
  "ders.malzemeler[modul-ara-v5].not",
  "ders.malzemeler[motor-surucu].not",
  "ders.malzemeler[powerbank].not",
  "ders.malzemeler[tabla].not",
  "ders.malzemeler[usb-a-usb-c-kablo].not",
  "ders.malzemeler[usb-c-fis].not",
  "ders.malzemeler[y-kablo-usb-dupont].not",
  "envanter[3001].ad",
  "envanter[3020].ad",
  "envanter[30395].ad",
  "envanter[32073].ad",
  "envanter[32316].ad",
  "envanter[3647].ad",
  "envanter[3648b].ad",
  "envanter[3705].ad",
  "envanter[3713].ad",
  "envanter[40490].ad",
  "envanter[4185a].ad",
  "envanter[43093].ad",
  "envanter[87083].ad",
  "envanter[ip-1mm].ad",
  "envanter[jumper-erkek-erkek-30cm].ad"
 ],
 "kaynak": {
  "tasarim": {
   "yol": "tasarim.json",
   "md5": "d00ef187e58df2ac64f6c5e74056c960",
   "bicim": "vdd-tasarim-1",
   "surum": "1"
  }
 },
 "baslik": "Vinç",
 "giris_cumle": "LEGO® Technic parçalarıyla bir vinç kuracaksın. Vincin iki motoru var: biri vinci sağa sola döndürür, öbürü ipi sarıp kancayı kaldırır.",
 "metin": {
  "hareket_acik": "Hareket açık: adımlar canlandırılır. Kapatmak için bas.",
  "hareket_kapali": "Hareket kapalı: adımlar canlandırılmaz. Açmak için bas.",
  "yazili": "Adımları paneldeki yazıdan izle ve bir yetişkine haber ver.",
  "soluk": "Kod yüklenince takılır",
  "ozet": "Vincin"
 },
 "ozet": {
  "boy_mm": [
   229.6,
   136.9,
   282.2
  ],
  "parca_sayisi": {
   "lego": 79,
   "basili": 3,
   "elektronik": 8
  }
 },
 "ekranlar": [
  {
   "kimlik": "giris",
   "adres": "",
   "ad": "Giriş",
   "kisa_ad": "Giriş",
   "tur": "giris",
   "sahne": "model",
   "asama": null,
   "sahip": "site",
   "no": null,
   "rotor_rpm": 0
  },
  {
   "kimlik": "malzemeler",
   "adres": "#malzemeler",
   "ad": "Malzemeler",
   "kisa_ad": "Malzeme",
   "tur": "ders",
   "sahne": "envanter",
   "asama": "malzemeler",
   "sahip": "ders",
   "no": null,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-1",
   "adres": "#adim-1",
   "ad": "Adım 1: Taban: 7x11 çerçeve + 4 pim",
   "kisa_ad": "1",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 1,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-2",
   "adres": "#adim-2",
   "ad": "Adım 2: Tabla, breadboard ve kart (araçtakiyle aynı)",
   "kisa_ad": "2",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 2,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-3",
   "adres": "#adim-3",
   "ad": "Adım 3: Arka kiriş 1: tabana tak, arkasına 3 pim",
   "kisa_ad": "3",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 3,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-4",
   "adres": "#adim-4",
   "ad": "Adım 4: Kumanda kolunun çerçevesi: pime tak, ara parçayı koy",
   "kisa_ad": "4",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 4,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-5",
   "adres": "#adim-5",
   "ad": "Adım 5: Motor sürücü modülünü masada kur",
   "kisa_ad": "5",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 5,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-6",
   "adres": "#adim-6",
   "ad": "Adım 6: Kiriş 2: motor sürücü modülünün arkasına tak (masada)",
   "kisa_ad": "6",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 6,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-7",
   "adres": "#adim-7",
   "ad": "Adım 7: Arka grubu tabana tak; I2C kablosunu karta bağla",
   "kisa_ad": "7",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 7,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-8",
   "adres": "#adim-8",
   "ad": "Adım 8: Kumanda kolu: önce kablosunu tak, sonra yerine bastır",
   "kisa_ad": "8",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 8,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-9",
   "adres": "#adim-9",
   "ad": "Adım 9: Ön ayak, yükselti ve dönme durdurucuları",
   "kisa_ad": "9",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 9,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-10",
   "adres": "#adim-10",
   "ad": "Adım 10: Sabit 40 dişli ve dönme aksı",
   "kisa_ad": "10",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 10,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-11",
   "adres": "#adim-11",
   "ad": "Adım 11: Gövde ve dönme motoru (masada)",
   "kisa_ad": "11",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 11,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-12",
   "adres": "#adim-12",
   "ad": "Adım 12: Kule (masada)",
   "kisa_ad": "12",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 12,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-13",
   "adres": "#adim-13",
   "ad": "Adım 13: Döner kısmı dönme aksına tak",
   "kisa_ad": "13",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 13,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-14",
   "adres": "#adim-14",
   "ad": "Adım 14: Kule başı: uzun pimler, karşı kol ve bom",
   "kisa_ad": "14",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 14,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-15",
   "adres": "#adim-15",
   "ad": "Adım 15: Bom ucu ve makara",
   "kisa_ad": "15",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 15,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-16",
   "adres": "#adim-16",
   "ad": "Adım 16: Kaldırma motoru ve 8 dişli",
   "kisa_ad": "16",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 16,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-17",
   "adres": "#adim-17",
   "ad": "Adım 17: Tambur ve 24 dişli",
   "kisa_ad": "17",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 17,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-18",
   "adres": "#adim-18",
   "ad": "Adım 18: Halat, kanca ve yük",
   "kisa_ad": "18",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 18,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-19",
   "adres": "#adim-19",
   "ad": "Adım 19: Motor kablolarını AO ve BO'ya bağla, son kontrol",
   "kisa_ad": "19",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 19,
   "rotor_rpm": 0
  },
  {
   "kimlik": "adim-20",
   "adres": "#adim-20",
   "ad": "Adım 20: Y kablo: önce VM/GND, sonra USB-C; USB-A en son, kod yüklenince",
   "kisa_ad": "20",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 20,
   "rotor_rpm": 0
  },
  {
   "kimlik": "bitti",
   "adres": "#bitti",
   "ad": "Bitti",
   "kisa_ad": "✓",
   "tur": "bitti",
   "sahne": "model",
   "asama": "bitti",
   "sahip": "ders",
   "no": null,
   "rotor_rpm": 0
  }
 ],
 "asamalar": [
  {
   "kimlik": "malzemeler",
   "ad": "Malzemeler",
   "kisa_ad": "Malzeme",
   "ekranlar": [
    "malzemeler"
   ]
  },
  {
   "kimlik": "kur",
   "ad": "Kur",
   "kisa_ad": "Kur",
   "ekranlar": [
    "adim-1",
    "adim-2",
    "adim-3",
    "adim-4",
    "adim-5",
    "adim-6",
    "adim-7",
    "adim-8",
    "adim-9",
    "adim-10",
    "adim-11",
    "adim-12",
    "adim-13",
    "adim-14",
    "adim-15",
    "adim-16",
    "adim-17",
    "adim-18",
    "adim-19",
    "adim-20"
   ]
  },
  {
   "kimlik": "bitti",
   "ad": "Bitti",
   "kisa_ad": "✓",
   "ekranlar": [
    "bitti"
   ]
  }
 ],
 "sahne": {
  "bilesenler": [
   {
    "ad": "taban",
    "parca": "39794",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     0,
     4,
     0
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 1,
    "grup": "taban",
    "rotor": false
   },
   {
    "ad": "pim_tabla1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -24,
     8,
     24
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 1,
    "grup": "taban",
    "rotor": false
   },
   {
    "ad": "pim_tabla2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     24,
     8,
     24
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 1,
    "grup": "taban",
    "rotor": false
   },
   {
    "ad": "pim_tabla3",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -24,
     8,
     -24
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 1,
    "grup": "taban",
    "rotor": false
   },
   {
    "ad": "pim_tabla4",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     24,
     8,
     -24
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 1,
    "grup": "taban",
    "rotor": false
   },
   {
    "ad": "tabla",
    "parca": "tabla",
    "kume": "basili",
    "renk_hex": "#E2432B",
    "renk_ldraw": null,
    "konum": [
     0,
     8.8,
     0
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 2,
    "grup": "taban",
    "rotor": false
   },
   {
    "ad": "breadboard",
    "parca": "breadboard-400",
    "kume": "deneyap",
    "renk_hex": "#F7F7F5",
    "renk_ldraw": null,
    "konum": [
     0,
     21.5,
     0
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 2,
    "grup": "taban",
    "rotor": false
   },
   {
    "ad": "kart",
    "parca": "deneyap-mini-v2",
    "kume": "deneyap",
    "renk_hex": "#003737",
    "renk_ldraw": null,
    "konum": [
     0,
     28.97,
     -16.49
    ],
    "donus": [
     -180,
     0,
     -180
    ],
    "adim": 2,
    "grup": "taban",
    "rotor": false
   },
   {
    "ad": "pim_arka1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -16,
     4,
     -44
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 3,
    "grup": "arka",
    "rotor": false
   },
   {
    "ad": "pim_arka2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     16,
     4,
     -44
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 3,
    "grup": "arka",
    "rotor": false
   },
   {
    "ad": "arka_kiris1",
    "parca": "41239",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     8,
     4,
     -48
    ],
    "donus": [
     90,
     90,
     0
    ],
    "adim": 3,
    "grup": "arka",
    "rotor": false
   },
   {
    "ad": "pim_m20_on1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -40,
     4,
     -52
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 3,
    "grup": "arka",
    "rotor": false
   },
   {
    "ad": "pim_m20_on2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -32,
     4,
     -52
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 3,
    "grup": "arka",
    "rotor": false
   },
   {
    "ad": "pim_bag_on",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     32,
     4,
     -52
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 3,
    "grup": "arka",
    "rotor": false
   },
   {
    "ad": "m20_cerceve",
    "parca": "64179",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -40,
     4,
     -80
    ],
    "donus": [
     -180,
     0,
     -180
    ],
    "adim": 5,
    "grup": "motor_surucu_modulu",
    "rotor": false
   },
   {
    "ad": "pim_v5_m20_1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -24,
     11.3,
     -56
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 5,
    "grup": "motor_surucu_modulu",
    "rotor": false
   },
   {
    "ad": "pim_v5_m20_2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -56,
     11.3,
     -56
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 5,
    "grup": "motor_surucu_modulu",
    "rotor": false
   },
   {
    "ad": "pim_v5_m20_3",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -24,
     11.3,
     -104
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 5,
    "grup": "motor_surucu_modulu",
    "rotor": false
   },
   {
    "ad": "pim_v5_m20_4",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -56,
     11.3,
     -104
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 5,
    "grup": "motor_surucu_modulu",
    "rotor": false
   },
   {
    "ad": "v5_m20",
    "parca": "modul-ara-v5",
    "kume": "basili",
    "renk_hex": "#E2432B",
    "renk_ldraw": null,
    "konum": [
     -40,
     8,
     -80
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 5,
    "grup": "motor_surucu_modulu",
    "rotor": false
   },
   {
    "ad": "m20",
    "parca": "motor-surucu",
    "kume": "deneyap",
    "renk_hex": "#16181B",
    "renk_ldraw": null,
    "konum": [
     -40,
     22.5,
     -80
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 5,
    "grup": "motor_surucu_modulu",
    "rotor": false
   },
   {
    "ad": "pim_m20_arka1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -40,
     4,
     -108
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 6,
    "grup": "arka",
    "rotor": false
   },
   {
    "ad": "pim_m20_arka2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -32,
     4,
     -108
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 6,
    "grup": "arka",
    "rotor": false
   },
   {
    "ad": "arka_kiris2",
    "parca": "41239",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     8,
     4,
     -112
    ],
    "donus": [
     90,
     90,
     0
    ],
    "adim": 6,
    "grup": "arka",
    "rotor": false
   },
   {
    "ad": "pim_v5_m26_1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     16,
     11.3,
     -104
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 4,
    "grup": "kumanda_modulu",
    "rotor": false
   },
   {
    "ad": "pim_v5_m26_2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     48,
     11.3,
     -104
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 4,
    "grup": "kumanda_modulu",
    "rotor": false
   },
   {
    "ad": "pim_v5_m26_3",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     16,
     11.3,
     -56
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 4,
    "grup": "kumanda_modulu",
    "rotor": false
   },
   {
    "ad": "pim_v5_m26_4",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     48,
     11.3,
     -56
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 4,
    "grup": "kumanda_modulu",
    "rotor": false
   },
   {
    "ad": "v5_m26",
    "parca": "modul-ara-v5",
    "kume": "basili",
    "renk_hex": "#E2432B",
    "renk_ldraw": null,
    "konum": [
     32,
     8,
     -80
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 4,
    "grup": "kumanda_modulu",
    "rotor": false
   },
   {
    "ad": "m26",
    "parca": "kumanda",
    "kume": "deneyap",
    "renk_hex": "#16181B",
    "renk_ldraw": null,
    "konum": [
     32,
     22.5,
     -80
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 8,
    "grup": "kumanda_modulu",
    "rotor": false
   },
   {
    "ad": "bag_cercevesi",
    "parca": "64179",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     32,
     4,
     -80
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 4,
    "grup": "arka",
    "rotor": false
   },
   {
    "ad": "pim_bag_arka",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     40,
     4,
     -108
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 4,
    "grup": "arka",
    "rotor": false
   },
   {
    "ad": "usb_fis",
    "parca": "usb-c-fis",
    "kume": "diger",
    "renk_hex": "#3A3A3A",
    "renk_ldraw": null,
    "konum": [
     0.05,
     31.642,
     -42.487
    ],
    "donus": [
     -180,
     0,
     -180
    ],
    "adim": 20,
    "grup": "kablolar",
    "rotor": false
   },
   {
    "ad": "powerbank",
    "parca": "powerbank",
    "kume": "diger",
    "renk_hex": "#3C3F44",
    "renk_ldraw": null,
    "konum": [
     103,
     8.75,
     -159.6
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 20,
    "grup": "masada",
    "rotor": false
   },
   {
    "ad": "on_ayak",
    "parca": "64179",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     0,
     4,
     64
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 9,
    "grup": "sabit_doner_taban",
    "rotor": false
   },
   {
    "ad": "pim_on_ayak1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -16,
     4,
     44
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 9,
    "grup": "sabit_doner_taban",
    "rotor": false
   },
   {
    "ad": "pim_on_ayak2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     16,
     4,
     44
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 9,
    "grup": "sabit_doner_taban",
    "rotor": false
   },
   {
    "ad": "yukselti",
    "parca": "40490",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     0,
     12,
     80
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 9,
    "grup": "sabit_doner_taban",
    "rotor": false
   },
   {
    "ad": "pim_yukselti1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -24,
     8,
     80
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 9,
    "grup": "sabit_doner_taban",
    "rotor": false
   },
   {
    "ad": "pim_yukselti2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     24,
     8,
     80
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 9,
    "grup": "sabit_doner_taban",
    "rotor": false
   },
   {
    "ad": "tasiyici5",
    "parca": "32316",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     0,
     20,
     80
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 10,
    "grup": "sabit_doner_taban",
    "rotor": false
   },
   {
    "ad": "pim_tasiyici1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -16,
     16,
     80
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 10,
    "grup": "sabit_doner_taban",
    "rotor": false
   },
   {
    "ad": "pim_tasiyici2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     16,
     16,
     80
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 10,
    "grup": "sabit_doner_taban",
    "rotor": false
   },
   {
    "ad": "akspim1",
    "parca": "43093",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": 1,
    "konum": [
     -8,
     24,
     80
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 10,
    "grup": "sabit_doner_taban",
    "rotor": false
   },
   {
    "ad": "akspim2",
    "parca": "43093",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": 1,
    "konum": [
     8,
     24,
     80
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 10,
    "grup": "sabit_doner_taban",
    "rotor": false
   },
   {
    "ad": "donus_aksi",
    "parca": "3705",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     0,
     24.2,
     80
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 10,
    "grup": "sabit_doner_taban",
    "rotor": false
   },
   {
    "ad": "durdurucu1",
    "parca": "3705",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -32,
     23.8,
     80
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 9,
    "grup": "donme_durdurucusu",
    "rotor": false
   },
   {
    "ad": "durdurucu_burc1",
    "parca": "32123b",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -32,
     18,
     80
    ],
    "donus": [
     -90,
     0,
     0
    ],
    "adim": 9,
    "grup": "donme_durdurucusu",
    "rotor": false
   },
   {
    "ad": "durdurucu2",
    "parca": "3705",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     32,
     23.8,
     80
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 9,
    "grup": "donme_durdurucusu",
    "rotor": false
   },
   {
    "ad": "durdurucu_burc2",
    "parca": "32123b",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     32,
     18,
     80
    ],
    "donus": [
     -90,
     0,
     0
    ],
    "adim": 9,
    "grup": "donme_durdurucusu",
    "rotor": false
   },
   {
    "ad": "govde",
    "parca": "40490",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     0,
     36,
     80
    ],
    "donus": [
     0,
     -60,
     0
    ],
    "adim": 11,
    "grup": "doner_govde_motor2",
    "rotor": false
   },
   {
    "ad": "kule",
    "parca": "39794",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     20.7846,
     84,
     68
    ],
    "donus": [
     -90,
     0,
     -150
    ],
    "adim": 12,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_kule1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     20.7846,
     40,
     68
    ],
    "donus": [
     -180,
     -30,
     -90
    ],
    "adim": 12,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_kule2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     6.9282,
     40,
     76
    ],
    "donus": [
     -180,
     -30,
     -90
    ],
    "adim": 12,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "motor_don",
    "parca": "geekservo",
    "kume": "deneyap",
    "renk_hex": "#62C3E6",
    "renk_ldraw": null,
    "konum": [
     -24.7846,
     52.06,
     85.0718
    ],
    "donus": [
     180,
     60,
     -90
    ],
    "adim": 11,
    "grup": "doner_govde_motor2",
    "rotor": false
   },
   {
    "ad": "pim_motor_don1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -13.8564,
     40,
     88
    ],
    "donus": [
     -180,
     -30,
     -90
    ],
    "adim": 11,
    "grup": "doner_govde_motor2",
    "rotor": false
   },
   {
    "ad": "pim_motor_don2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -27.7128,
     40,
     96
    ],
    "donus": [
     -180,
     -30,
     -90
    ],
    "adim": 11,
    "grup": "doner_govde_motor2",
    "rotor": false
   },
   {
    "ad": "aks_don",
    "parca": "87083",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     -20.7846,
     39.2,
     92
    ],
    "donus": [
     180,
     -30,
     90
    ],
    "adim": 11,
    "grup": "doner_govde_motor2",
    "rotor": false
   },
   {
    "ad": "disli40",
    "parca": "3649",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     0,
     28,
     80
    ],
    "donus": [
     -90,
     0,
     0
    ],
    "adim": 10,
    "grup": "sabit_doner_taban",
    "rotor": false
   },
   {
    "ad": "pinyon_don",
    "parca": "3647",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     -20.7846,
     28,
     92
    ],
    "donus": [
     -90,
     0,
     22.5
    ],
    "adim": 11,
    "grup": "doner_govde_motor2",
    "rotor": false
   },
   {
    "ad": "karsi_on",
    "parca": "40490",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     51.4256,
     124,
     41.0718
    ],
    "donus": [
     0,
     -60,
     90
    ],
    "adim": 14,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "karsi_arka",
    "parca": "40490",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     59.4256,
     124,
     54.9282
    ],
    "donus": [
     0,
     -60,
     90
    ],
    "adim": 14,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "bom_ic_on",
    "parca": "32525",
    "kume": "lego",
    "renk_hex": "#F4F4F4",
    "renk_ldraw": 15,
    "konum": [
     -24.7846,
     124,
     85.0718
    ],
    "donus": [
     0,
     -60,
     90
    ],
    "adim": 14,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "bom_ic_arka",
    "parca": "32525",
    "kume": "lego",
    "renk_hex": "#F4F4F4",
    "renk_ldraw": 15,
    "konum": [
     -16.7846,
     124,
     98.9282
    ],
    "donus": [
     0,
     -60,
     90
    ],
    "adim": 14,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "bom_dis_on",
    "parca": "32525",
    "kume": "lego",
    "renk_hex": "#F4F4F4",
    "renk_ldraw": 15,
    "konum": [
     -84.2102,
     124,
     110.1436
    ],
    "donus": [
     0,
     -60,
     90
    ],
    "adim": 15,
    "grup": "bom_ucu_makara",
    "rotor": false
   },
   {
    "ad": "bom_dis_arka",
    "parca": "32525",
    "kume": "lego",
    "renk_hex": "#F4F4F4",
    "renk_ldraw": 15,
    "konum": [
     -68.2102,
     124,
     137.8564
    ],
    "donus": [
     0,
     -60,
     90
    ],
    "adim": 15,
    "grup": "bom_ucu_makara",
    "rotor": false
   },
   {
    "ad": "pim_kule_ust0",
    "parca": "6558",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": 1,
    "konum": [
     41.5692,
     124,
     56
    ],
    "donus": [
     -90,
     0,
     120
    ],
    "adim": 14,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "pim_kule_ust16",
    "parca": "6558",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": 1,
    "konum": [
     27.7128,
     124,
     64
    ],
    "donus": [
     -90,
     0,
     120
    ],
    "adim": 14,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "pim_kule_ust32",
    "parca": "6558",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": 1,
    "konum": [
     13.8564,
     124,
     72
    ],
    "donus": [
     -90,
     0,
     120
    ],
    "adim": 14,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "pim_kule_ust48",
    "parca": "6558",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": 1,
    "konum": [
     0,
     124,
     80
    ],
    "donus": [
     -90,
     0,
     120
    ],
    "adim": 14,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "pim_bom_48_on",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -47.5692,
     124,
     93.6077
    ],
    "donus": [
     -90,
     0,
     120
    ],
    "adim": 15,
    "grup": "bom_ucu_makara",
    "rotor": false
   },
   {
    "ad": "pim_bom_48_arka",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -35.5692,
     124,
     114.3923
    ],
    "donus": [
     -90,
     0,
     120
    ],
    "adim": 15,
    "grup": "bom_ucu_makara",
    "rotor": false
   },
   {
    "ad": "pim_bom_64_on",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -61.4256,
     124,
     101.6077
    ],
    "donus": [
     -90,
     0,
     120
    ],
    "adim": 15,
    "grup": "bom_ucu_makara",
    "rotor": false
   },
   {
    "ad": "pim_bom_64_arka",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -49.4256,
     124,
     122.3923
    ],
    "donus": [
     -90,
     0,
     120
    ],
    "adim": 15,
    "grup": "bom_ucu_makara",
    "rotor": false
   },
   {
    "ad": "uc_aks",
    "parca": "32073",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -110.8512,
     124,
     144
    ],
    "donus": [
     -90,
     0,
     120
    ],
    "adim": 15,
    "grup": "bom_ucu_makara",
    "rotor": false
   },
   {
    "ad": "uc_makara",
    "parca": "4185a",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -110.8512,
     124,
     144
    ],
    "donus": [
     -180,
     -30,
     -180
    ],
    "adim": 15,
    "grup": "bom_ucu_makara",
    "rotor": false
   },
   {
    "ad": "uc_burc_on",
    "parca": "3713",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -114.8512,
     124,
     137.0718
    ],
    "donus": [
     -180,
     -30,
     -180
    ],
    "adim": 15,
    "grup": "bom_ucu_makara",
    "rotor": false
   },
   {
    "ad": "uc_burc_arka",
    "parca": "3713",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -106.8512,
     124,
     150.9282
    ],
    "donus": [
     -180,
     -30,
     -180
    ],
    "adim": 15,
    "grup": "bom_ucu_makara",
    "rotor": false
   },
   {
    "ad": "motor_vinc",
    "parca": "geekservo",
    "kume": "deneyap",
    "renk_hex": "#62C3E6",
    "renk_ldraw": null,
    "konum": [
     43.3956,
     116,
     27.1634
    ],
    "donus": [
     -180,
     60,
     -180
    ],
    "adim": 16,
    "grup": "motor1_kaldirma",
    "rotor": false
   },
   {
    "ad": "pim_motor_vinc1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     56.3538,
     124,
     33.6077
    ],
    "donus": [
     -90,
     0,
     120
    ],
    "adim": 16,
    "grup": "motor1_kaldirma",
    "rotor": false
   },
   {
    "ad": "pim_motor_vinc2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     42.4974,
     124,
     41.6077
    ],
    "donus": [
     -90,
     0,
     120
    ],
    "adim": 16,
    "grup": "motor1_kaldirma",
    "rotor": false
   },
   {
    "ad": "aks_motor_vinc",
    "parca": "32073",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     55.4256,
     124,
     48
    ],
    "donus": [
     -90,
     0,
     120
    ],
    "adim": 16,
    "grup": "motor1_kaldirma",
    "rotor": false
   },
   {
    "ad": "pinyon_vinc",
    "parca": "3647",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     63.4256,
     124,
     61.8564
    ],
    "donus": [
     -180,
     -30,
     0
    ],
    "adim": 16,
    "grup": "motor1_kaldirma",
    "rotor": false
   },
   {
    "ad": "disli24",
    "parca": "3648b",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     77.282,
     124,
     53.8564
    ],
    "donus": [
     180,
     -30,
     -172.5
    ],
    "adim": 17,
    "grup": "tambur_24dis",
    "rotor": false
   },
   {
    "ad": "tambur_aks",
    "parca": "3705",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     73.282,
     124,
     46.9282
    ],
    "donus": [
     -90,
     0,
     120
    ],
    "adim": 17,
    "grup": "tambur_24dis",
    "rotor": false
   },
   {
    "ad": "tambur_burc",
    "parca": "32123b",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     80.207,
     124,
     58.9227
    ],
    "donus": [
     -180,
     -30,
     -180
    ],
    "adim": 17,
    "grup": "tambur_24dis",
    "rotor": false
   },
   {
    "ad": "tambur",
    "parca": "4185a",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     69.282,
     124,
     40
    ],
    "donus": [
     -180,
     -30,
     -180
    ],
    "adim": 17,
    "grup": "tambur_24dis",
    "rotor": false
   },
   {
    "ad": "kanca",
    "parca": "30395",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     -120.5605,
     66.8,
     150.183
    ],
    "donus": [
     0,
     -45,
     0
    ],
    "adim": 18,
    "grup": "kanca_yuk",
    "rotor": false
   },
   {
    "ad": "yuk_plaka",
    "parca": "3020",
    "kume": "lego",
    "renk_hex": "#FAC80A",
    "renk_ldraw": null,
    "konum": [
     -119.4292,
     23.8,
     151.3144
    ],
    "donus": [
     -180,
     -30,
     -180
    ],
    "adim": 18,
    "grup": "kanca_yuk",
    "rotor": false
   },
   {
    "ad": "yuk_tugla",
    "parca": "3001",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": 1,
    "konum": [
     -119.4292,
     20.6,
     151.3144
    ],
    "donus": [
     -180,
     -30,
     -180
    ],
    "adim": 18,
    "grup": "kanca_yuk",
    "rotor": false
   }
  ],
  "kablolar": [
   {
    "ad": "i2c_1",
    "yol": [
     [
      -9.506,
      32.062,
      -31.51
     ],
     [
      -12.506,
      32.062,
      -31.51
     ],
     [
      -15.506,
      32.062,
      -31.51
     ],
     [
      -25.828,
      31.081,
      -32.755
     ],
     [
      -36.15,
      30.1,
      -34
     ],
     [
      -45.15,
      29.1,
      -36
     ],
     [
      -54.15,
      28.1,
      -38
     ],
     [
      -62.15,
      26.1,
      -45
     ],
     [
      -54.15,
      25.015,
      -50
     ],
     [
      -47.075,
      23.015,
      -51.714
     ],
     [
      -40,
      21.015,
      -53.428
     ],
     [
      -40,
      21.015,
      -58.428
     ],
     [
      -40,
      21.015,
      -61.428
     ]
    ],
    "cap_mm": 1.5,
    "renk": "#202020",
    "adim": 7,
    "boy_mm": 100,
    "uc0": {
     "bilesen": "kart",
     "nokta": "i2c-yuva-agzi"
    },
    "uc1": {
     "bilesen": "m20",
     "nokta": "jst-sh-soket-2"
    },
    "parca": "i2c-kablo-jst-sh-4p-10cm"
   },
   {
    "ad": "i2c_2",
    "yol": [
     [
      -40,
      21.015,
      -98.565
     ],
     [
      -39.6,
      20.7,
      -102
     ],
     [
      -35.5,
      18,
      -108.5
     ],
     [
      -27,
      16,
      -111
     ],
     [
      -4,
      14.6,
      -111.5
     ],
     [
      19,
      16,
      -111
     ],
     [
      27.5,
      18,
      -108.5
     ],
     [
      31.6,
      20.7,
      -102
     ],
     [
      32,
      21.015,
      -98.565
     ]
    ],
    "cap_mm": 1.5,
    "renk": "#202020",
    "adim": 8,
    "boy_mm": 100,
    "uc0": {
     "bilesen": "m20",
     "nokta": "jst-sh-soket-1"
    },
    "uc1": {
     "bilesen": "m26",
     "nokta": "jst-sh-soket-1"
    },
    "parca": "i2c-kablo-jst-sh-4p-10cm"
   },
   {
    "ad": "y_kablo_vm",
    "yol": [
     [
      -54.2,
      27,
      -70.8
     ],
     [
      -61.2,
      27,
      -70.8
     ],
     [
      -68.2,
      27,
      -70.8
     ],
     [
      -70.321,
      27,
      -71.679
     ],
     [
      -71.2,
      27,
      -73.8
     ],
     [
      -70.321,
      27,
      -75.921
     ],
     [
      -68.2,
      27,
      -76.8
     ],
     [
      -61.85,
      27.05,
      -78.5
     ],
     [
      -55.5,
      27.1,
      -80.2
     ],
     [
      -46.267,
      27.1,
      -80.533
     ],
     [
      -37.033,
      27.1,
      -80.867
     ],
     [
      -27.8,
      27.1,
      -81.2
     ],
     [
      -20.9,
      26.15,
      -83.95
     ],
     [
      -13.5,
      20,
      -88.3
     ],
     [
      -6,
      12,
      -92
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#C0282D",
    "adim": 20,
    "boy_mm": 100,
    "uc0": {
     "bilesen": "m20",
     "nokta": "VM-GND"
    },
    "uc1": {
     "bilesen": null,
     "nokta": "dis",
     "dunya": [
      -6,
      12,
      -92
     ]
    },
    "parca": null
   },
   {
    "ad": "y_kablo_gnd",
    "yol": [
     [
      -54.2,
      27,
      -67.3
     ],
     [
      -61.2,
      27,
      -67.3
     ],
     [
      -68.2,
      27,
      -67.3
     ],
     [
      -70.321,
      28.6,
      -68.179
     ],
     [
      -71.2,
      28.6,
      -70.3
     ],
     [
      -70.321,
      28.6,
      -72.421
     ],
     [
      -68.2,
      28.6,
      -73.3
     ],
     [
      -61.85,
      27.85,
      -75.55
     ],
     [
      -55.5,
      27.1,
      -77.8
     ],
     [
      -46.267,
      27.1,
      -78.133
     ],
     [
      -37.033,
      27.1,
      -78.467
     ],
     [
      -27.8,
      27.1,
      -78.8
     ],
     [
      -20.9,
      26.15,
      -81.55
     ],
     [
      -13.5,
      20.5,
      -86.5
     ],
     [
      -6,
      12,
      -92
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#202020",
    "adim": 20,
    "boy_mm": 100,
    "uc0": {
     "bilesen": "m20",
     "nokta": "VM-GND"
    },
    "uc1": {
     "bilesen": null,
     "nokta": "dis",
     "dunya": [
      -6,
      12,
      -92
     ]
    },
    "parca": null
   },
   {
    "ad": "y_kablo_usbc",
    "yol": [
     [
      0.05,
      31.642,
      -74.487
     ],
     [
      0.05,
      31.642,
      -77.487
     ],
     [
      1.5,
      27,
      -84
     ],
     [
      1.5,
      17,
      -87.5
     ],
     [
      -2,
      12.4,
      -90.5
     ],
     [
      -6,
      12,
      -92
     ]
    ],
    "cap_mm": 3,
    "renk": "#3A3A3A",
    "adim": 20,
    "boy_mm": 90,
    "uc0": {
     "bilesen": "usb_fis",
     "nokta": "kablo_ucu"
    },
    "uc1": {
     "bilesen": null,
     "nokta": "dis",
     "dunya": [
      -6,
      12,
      -92
     ]
    },
    "parca": "y-kablo-usb-dupont"
   },
   {
    "ad": "y_kablo_usba",
    "yol": [
     [
      -6,
      12,
      -92
     ],
     [
      -6,
      10.8,
      -99
     ],
     [
      -5,
      9.8,
      -107
     ],
     [
      -4,
      9.8,
      -115.5
     ],
     [
      -3,
      6,
      -121
     ],
     [
      -1,
      1.75,
      -128
     ],
     [
      0,
      1.75,
      -137
     ],
     [
      2.5,
      1.75,
      -145
     ],
     [
      7.5,
      5.25,
      -152
     ],
     [
      14,
      8.75,
      -156
     ],
     [
      20.5,
      8.75,
      -156
     ],
     [
      27,
      8.75,
      -156
     ]
    ],
    "cap_mm": 3.5,
    "renk": "#3A3A3A",
    "adim": 20,
    "boy_mm": 230,
    "uc0": {
     "bilesen": null,
     "nokta": "dis",
     "dunya": [
      -6,
      12,
      -92
     ]
    },
    "uc1": {
     "bilesen": "powerbank",
     "nokta": "usb-a"
    },
    "parca": null
   },
   {
    "ad": "halat",
    "yol": [
     [
      69.032,
      135.5,
      39.567
     ],
     [
      67.0969,
      135.279,
      40.7023
     ],
     [
      63.5224,
      133.5619,
      42.8021
     ],
     [
      59.9605,
      128.6049,
      44.9109
     ],
     [
      59.3049,
      121.9798,
      45.3435
     ],
     [
      61.8194,
      116.2028,
      43.9441
     ],
     [
      66.6351,
      112.8855,
      41.2161
     ],
     [
      72.2446,
      113.0712,
      38.0298
     ],
     [
      77.008,
      116.8858,
      35.3337
     ],
     [
      79.127,
      122.8728,
      34.1627
     ],
     [
      78.1052,
      129.2171,
      34.8049
     ],
     [
      74.1242,
      134.0261,
      37.1575
     ],
     [
      68.6987,
      135.4668,
      40.3422
     ],
     [
      63.3037,
      133.1585,
      43.5111
     ],
     [
      59.9325,
      127.7633,
      45.5116
     ],
     [
      59.681,
      121.3186,
      45.7092
     ],
     [
      62.4791,
      115.7167,
      44.1459
     ],
     [
      67.4563,
      112.721,
      41.3247
     ],
     [
      73.0491,
      113.2994,
      38.148
     ],
     [
      77.6097,
      117.4296,
      35.5691
     ],
     [
      79.4081,
      123.5491,
      34.5832
     ],
     [
      77.9732,
      130.0019,
      35.4656
     ],
     [
      73.8555,
      134.3351,
      37.8954
     ],
     [
      70.5043,
      135.4446,
      39.8626
     ],
     [
      68.233,
      135.5,
      41.183
     ],
     [
      62.6038,
      135.5,
      44.433
     ],
     [
      56.7581,
      135.5,
      47.808
     ],
     [
      50.9125,
      135.5,
      51.183
     ],
     [
      45.2833,
      135.5,
      54.433
     ],
     [
      39.6541,
      135.5,
      57.683
     ],
     [
      33.8085,
      135.5,
      61.058
     ],
     [
      28.1793,
      135.5,
      64.308
     ],
     [
      22.3336,
      135.5,
      67.683
     ],
     [
      16.7045,
      135.5,
      70.933
     ],
     [
      10.8588,
      135.5,
      74.308
     ],
     [
      5.2296,
      135.5,
      77.558
     ],
     [
      -0.616,
      135.5,
      80.933
     ],
     [
      -6.2452,
      135.5,
      84.183
     ],
     [
      -12.0909,
      135.5,
      87.558
     ],
     [
      -17.72,
      135.5,
      90.808
     ],
     [
      -23.5657,
      135.5,
      94.183
     ],
     [
      -29.4114,
      135.5,
      97.558
     ],
     [
      -35.257,
      135.5,
      100.933
     ],
     [
      -40.8862,
      135.5,
      104.183
     ],
     [
      -46.7319,
      135.5,
      107.558
     ],
     [
      -52.5775,
      135.5,
      110.933
     ],
     [
      -58.2067,
      135.5,
      114.183
     ],
     [
      -63.8359,
      135.5,
      117.433
     ],
     [
      -69.6815,
      135.5,
      120.808
     ],
     [
      -75.3107,
      135.5,
      124.058
     ],
     [
      -81.1563,
      135.5,
      127.433
     ],
     [
      -86.7855,
      135.5,
      130.683
     ],
     [
      -92.6312,
      135.5,
      134.058
     ],
     [
      -98.2603,
      135.5,
      137.308
     ],
     [
      -104.106,
      135.5,
      140.683
     ],
     [
      -108.0031,
      135.5,
      142.933
     ],
     [
      -109.9517,
      135.5,
      144.058
     ],
     [
      -111.9012,
      135.4016,
      145.1835
     ],
     [
      -115.414,
      134.0543,
      147.2116
     ],
     [
      -117.6435,
      132.1317,
      148.4989
     ],
     [
      -119.3908,
      129.3645,
      149.5077
     ],
     [
      -120.4753,
      125.5011,
      150.1338
     ],
     [
      -120.5605,
      123,
      150.183
     ],
     [
      -120.5605,
      116.5,
      150.183
     ],
     [
      -120.5605,
      109.75,
      150.183
     ],
     [
      -120.5605,
      103,
      150.183
     ],
     [
      -120.5605,
      96.5,
      150.183
     ],
     [
      -120.5605,
      90,
      150.183
     ],
     [
      -120.5605,
      83.25,
      150.183
     ],
     [
      -120.5605,
      76.5,
      150.183
     ],
     [
      -120.5605,
      70,
      150.183
     ]
    ],
    "cap_mm": 1,
    "renk": "#E9E3D3",
    "adim": 18,
    "boy_mm": 424.5,
    "uc0": {
     "bilesen": "tambur",
     "nokta": "sarim_basi"
    },
    "uc1": {
     "bilesen": "kanca",
     "nokta": "tepe"
    },
    "parca": "ip-1mm"
   },
   {
    "ad": "sapan",
    "yol": [
     [
      -119.4292,
      49.8,
      151.3144
     ],
     [
      -115.8025,
      43.3009,
      149.2205
     ],
     [
      -112.2928,
      37.0114,
      147.1942
     ],
     [
      -108.7832,
      30.7219,
      145.1679
     ],
     [
      -105.9439,
      25.7571,
      143.5287
     ],
     [
      -105.0531,
      24.9,
      143.0144
     ],
     [
      -105.0531,
      24.6518,
      143.0144
     ],
     [
      -105.0531,
      23.6589,
      143.0144
     ],
     [
      -105.0531,
      21.425,
      143.0144
     ],
     [
      -105.0531,
      16.9571,
      143.0144
     ],
     [
      -105.0531,
      12.4893,
      143.0144
     ],
     [
      -105.0531,
      11,
      143.0144
     ],
     [
      -105.746,
      10.4,
      143.4144
     ],
     [
      -106.177,
      10.4,
      143.6632
     ],
     [
      -107.9008,
      10.4,
      144.6585
     ],
     [
      -112.857,
      10.4,
      147.5199
     ],
     [
      -119.3215,
      10.4,
      151.2522
     ],
     [
      -126.0014,
      10.4,
      155.1089
     ],
     [
      -130.9576,
      10.4,
      157.9703
     ],
     [
      -132.4659,
      10.4,
      158.8412
     ],
     [
      -133.1124,
      10.4,
      159.2144
     ],
     [
      -133.8052,
      11,
      159.6144
     ],
     [
      -133.8052,
      12.4893,
      159.6144
     ],
     [
      -133.8052,
      16.7089,
      159.6144
     ],
     [
      -133.8052,
      21.1768,
      159.6144
     ],
     [
      -133.8052,
      23.6589,
      159.6144
     ],
     [
      -133.8052,
      24.4036,
      159.6144
     ],
     [
      -133.8052,
      24.9,
      159.6144
     ],
     [
      -132.9145,
      25.7571,
      159.1001
     ],
     [
      -130.1922,
      30.5123,
      157.5284
     ],
     [
      -126.5656,
      37.0114,
      155.4346
     ],
     [
      -123.0559,
      43.3009,
      153.4083
     ],
     [
      -119.4292,
      49.8,
      151.3144
     ]
    ],
    "cap_mm": 1,
    "renk": "#E9E3D3",
    "adim": 18,
    "boy_mm": 121.4,
    "uc0": {
     "bilesen": "kanca",
     "nokta": "agiz"
    },
    "uc1": {
     "bilesen": "kanca",
     "nokta": "agiz"
    },
    "parca": "ip-1mm"
   },
   {
    "ad": "kablo_motor_vinc_0",
    "yol": [
     [
      46.728,
      115.821,
      10.667
     ],
     [
      45.278,
      112.645,
      9.912
     ],
     [
      43.682,
      109.451,
      9.863
     ],
     [
      42.079,
      106.258,
      9.902
     ],
     [
      40.695,
      102.968,
      10.033
     ],
     [
      39.396,
      99.724,
      10.751
     ],
     [
      37.867,
      96.778,
      12.053
     ],
     [
      35.602,
      93.02,
      16.03
     ],
     [
      34.422,
      90.821,
      22.743
     ],
     [
      34.197,
      90.066,
      26.252
     ],
     [
      34.161,
      89.23,
      29.75
     ],
     [
      34.641,
      88.266,
      35.645
     ],
     [
      35.713,
      86.647,
      42.553
     ],
     [
      37.153,
      82.49,
      48.177
     ],
     [
      38.034,
      78.502,
      50.647
     ],
     [
      38.233,
      76.205,
      51.282
     ],
     [
      38.297,
      70.224,
      51.438
     ],
     [
      38.172,
      63.046,
      50.974
     ],
     [
      38.362,
      55.858,
      51.141
     ],
     [
      38.152,
      49.883,
      50.945
     ],
     [
      36.813,
      45.48,
      49.667
     ],
     [
      36.014,
      43.346,
      48.919
     ],
     [
      35.34,
      39.882,
      48.395
     ],
     [
      35.759,
      36.387,
      49.045
     ],
     [
      36.365,
      34.203,
      49.823
     ],
     [
      37.457,
      31.067,
      51.204
     ],
     [
      39.562,
      24.8,
      54.037
     ],
     [
      41.108,
      19.446,
      56.247
     ],
     [
      43.009,
      13.191,
      59.243
     ],
     [
      44.663,
      8.404,
      62.444
     ],
     [
      46.72,
      3.479,
      67.224
     ],
     [
      47.85,
      1.979,
      70.276
     ],
     [
      48.885,
      1.338,
      73.655
     ],
     [
      51.21,
      1.057,
      80.451
     ],
     [
      53.947,
      0.896,
      85.78
     ],
     [
      58.472,
      1,
      91.293
     ],
     [
      64.013,
      1,
      93.468
     ],
     [
      65.206,
      1,
      93.586
     ],
     [
      67.565,
      1,
      93.258
     ],
     [
      71.175,
      1,
      90.189
     ],
     [
      74.19,
      1,
      83.718
     ],
     [
      73.931,
      1,
      76.572
     ],
     [
      72.271,
      1,
      70.818
     ],
     [
      68.854,
      1,
      64.519
     ],
     [
      64.873,
      1,
      60.042
     ],
     [
      59.698,
      1,
      55.046
     ],
     [
      53.975,
      1,
      50.689
     ],
     [
      48.711,
      1,
      45.81
     ],
     [
      44.408,
      1,
      40.049
     ],
     [
      40.878,
      1,
      33.787
     ],
     [
      38.709,
      1,
      28.203
     ],
     [
      37.023,
      1,
      21.213
     ],
     [
      35.881,
      1,
      14.111
     ],
     [
      35.355,
      1,
      6.938
     ],
     [
      35.178,
      1,
      0.945
     ],
     [
      35.047,
      0.851,
      -6.246
     ],
     [
      35.05,
      0.578,
      -13.435
     ],
     [
      35.094,
      0.464,
      -19.429
     ],
     [
      35.147,
      0.799,
      -26.611
     ],
     [
      37.047,
      4.6,
      -36.273
     ],
     [
      36.39,
      9.4,
      -43.515
     ],
     [
      31.853,
      10.2,
      -48.773
     ],
     [
      22.091,
      10,
      -50.245
     ],
     [
      11.303,
      10.2,
      -50.994
     ],
     [
      8.003,
      7.6,
      -55.478
     ],
     [
      4.59,
      1.4,
      -61.112
     ],
     [
      -0.62,
      1,
      -63.76
     ],
     [
      -12.066,
      1.934,
      -62.356
     ],
     [
      -13.189,
      2.346,
      -62.438
     ],
     [
      -15.972,
      4.522,
      -62.699
     ],
     [
      -17.021,
      7.928,
      -62.923
     ],
     [
      -17.423,
      11.497,
      -63.121
     ],
     [
      -17.716,
      13.875,
      -63.209
     ],
     [
      -17.966,
      19.725,
      -63.274
     ],
     [
      -18.119,
      20.866,
      -63.297
     ],
     [
      -18.935,
      23.016,
      -63.291
     ],
     [
      -20.145,
      24.931,
      -63.669
     ],
     [
      -21.564,
      26.429,
      -64.655
     ],
     [
      -22.232,
      26.896,
      -65.468
     ],
     [
      -22.995,
      27.167,
      -66.282
     ],
     [
      -23.905,
      27.1,
      -66.98
     ],
     [
      -24.995,
      27.032,
      -67.312
     ],
     [
      -27.3,
      27,
      -67.3
     ]
    ],
    "cap_mm": 1.6,
    "renk": "#C0282D",
    "adim": 19,
    "boy_mm": 438.6,
    "uc0": {
     "bilesen": "motor_vinc",
     "nokta": "kablo_cikisi"
    },
    "uc1": {
     "bilesen": "m20",
     "nokta": "AO"
    },
    "parca": "jumper-erkek-erkek-30cm"
   },
   {
    "ad": "kablo_motor_vinc_1",
    "yol": [
     [
      46.728,
      116.179,
      9.005
     ],
     [
      45.449,
      113.083,
      8.169
     ],
     [
      44.448,
      109.785,
      8.14
     ],
     [
      43.694,
      106.47,
      8.739
     ],
     [
      42.756,
      103.336,
      9.841
     ],
     [
      41.431,
      100.463,
      11.226
     ],
     [
      39.824,
      97.755,
      12.65
     ],
     [
      37.479,
      93.49,
      15.801
     ],
     [
      36.183,
      90.945,
      22.335
     ],
     [
      35.851,
      89.618,
      28.166
     ],
     [
      35.994,
      88.869,
      31.675
     ],
     [
      36.404,
      88.369,
      35.211
     ],
     [
      37.455,
      86.809,
      42.13
     ],
     [
      37.698,
      85.594,
      44.171
     ],
     [
      37.948,
      82,
      47.291
     ],
     [
      38.119,
      75.252,
      49.605
     ],
     [
      38.161,
      68.071,
      49.555
     ],
     [
      38.169,
      62.088,
      49.261
     ],
     [
      38.349,
      56.102,
      49.421
     ],
     [
      37.985,
      48.958,
      49.096
     ],
     [
      36.12,
      43.529,
      47.407
     ],
     [
      35.768,
      42.426,
      47.099
     ],
     [
      35.357,
      38.906,
      46.822
     ],
     [
      36.186,
      35.548,
      47.727
     ],
     [
      37.066,
      33.516,
      48.641
     ],
     [
      39.019,
      29.662,
      50.715
     ],
     [
      40.369,
      26.716,
      52.27
     ],
     [
      41.442,
      23.588,
      53.677
     ],
     [
      43.32,
      17.212,
      56.415
     ],
     [
      44.874,
      12.083,
      59.086
     ],
     [
      46.882,
      6.552,
      63.207
     ],
     [
      48.676,
      2.884,
      67.556
     ],
     [
      49.784,
      1.705,
      70.751
     ],
     [
      50.811,
      1.249,
      74.163
     ],
     [
      52.333,
      1.087,
      78.704
     ],
     [
      53.298,
      0.998,
      80.894
     ],
     [
      55.533,
      0.903,
      85.132
     ],
     [
      56.822,
      0.94,
      87.15
     ],
     [
      58.358,
      0.987,
      88.986
     ],
     [
      61.334,
      1,
      90.969
     ],
     [
      65.973,
      1,
      91.921
     ],
     [
      68.139,
      1,
      90.974
     ],
     [
      70.494,
      1,
      88.279
     ],
     [
      72.073,
      1,
      85.058
     ],
     [
      72.621,
      1,
      82.73
     ],
     [
      72.442,
      1,
      77.955
     ],
     [
      70.536,
      1,
      71.037
     ],
     [
      67.686,
      1,
      65.789
     ],
     [
      62.884,
      1,
      60.447
     ],
     [
      57.632,
      1,
      55.544
     ],
     [
      51.897,
      1,
      51.208
     ],
     [
      46.795,
      1,
      46.167
     ],
     [
      43.235,
      1,
      41.351
     ],
     [
      39.64,
      1,
      35.13
     ],
     [
      37.009,
      1,
      28.449
     ],
     [
      35.572,
      1,
      22.634
     ],
     [
      34.355,
      1,
      15.549
     ],
     [
      33.779,
      1,
      9.587
     ],
     [
      33.519,
      1,
      2.402
     ],
     [
      33.358,
      0.901,
      -4.785
     ],
     [
      33.342,
      0.627,
      -11.969
     ],
     [
      33.381,
      0.47,
      -17.958
     ],
     [
      33.44,
      0.652,
      -25.143
     ],
     [
      35.353,
      4.6,
      -36.127
     ],
     [
      34.81,
      9.4,
      -42.885
     ],
     [
      31.147,
      10.2,
      -47.227
     ],
     [
      21.909,
      10,
      -48.555
     ],
     [
      10.697,
      10.2,
      -49.406
     ],
     [
      6.597,
      7.6,
      -54.522
     ],
     [
      3.41,
      1.4,
      -59.888
     ],
     [
      -1.38,
      1,
      -62.24
     ],
     [
      -11.753,
      1.799,
      -60.632
     ],
     [
      -12.892,
      2.162,
      -60.711
     ],
     [
      -15.852,
      4.105,
      -60.973
     ],
     [
      -17.041,
      7.446,
      -61.199
     ],
     [
      -17.509,
      12.208,
      -61.457
     ],
     [
      -17.754,
      14.591,
      -61.444
     ],
     [
      -18.155,
      20.526,
      -61.337
     ],
     [
      -18.529,
      24.057,
      -61.471
     ],
     [
      -19.033,
      26.332,
      -61.879
     ],
     [
      -19.388,
      27.407,
      -62.223
     ],
     [
      -19.84,
      28.338,
      -62.789
     ],
     [
      -20.957,
      29.472,
      -64.518
     ],
     [
      -22.792,
      29.18,
      -68.808
     ],
     [
      -24.073,
      28.06,
      -70.419
     ],
     [
      -24.995,
      27.403,
      -70.749
     ],
     [
      -26.117,
      27.047,
      -70.8
     ],
     [
      -27.3,
      27,
      -70.8
     ]
    ],
    "cap_mm": 1.6,
    "renk": "#202020",
    "adim": 19,
    "boy_mm": 439.2,
    "uc0": {
     "bilesen": "motor_vinc",
     "nokta": "kablo_cikisi"
    },
    "uc1": {
     "bilesen": "m20",
     "nokta": "AO"
    },
    "parca": "jumper-erkek-erkek-30cm"
   },
   {
    "ad": "kablo_motor_don_0",
    "yol": [
     [
      -15.264,
      65.4,
      78.603
     ],
     [
      -14.335,
      65.22,
      77.868
     ],
     [
      -13.422,
      64.945,
      77.15
     ],
     [
      -12.742,
      64.125,
      76.639
     ],
     [
      -11.805,
      60.721,
      76.047
     ],
     [
      -11.245,
      55.972,
      75.7
     ],
     [
      -11.308,
      53.576,
      75.724
     ],
     [
      -11.522,
      49.986,
      75.806
     ],
     [
      -11.417,
      47.601,
      75.633
     ],
     [
      -10.833,
      45.374,
      74.981
     ],
     [
      -9.782,
      43.506,
      73.942
     ],
     [
      -8.014,
      42.497,
      72.728
     ],
     [
      -6.99,
      42.344,
      72.124
     ],
     [
      -2.791,
      42.541,
      69.823
     ],
     [
      0.369,
      42.842,
      68.131
     ],
     [
      3.525,
      42.898,
      66.405
     ],
     [
      9.843,
      42.877,
      62.961
     ],
     [
      16.168,
      42.903,
      59.53
     ],
     [
      21.407,
      43.246,
      56.635
     ],
     [
      27.744,
      43.294,
      53.252
     ],
     [
      30.92,
      42.675,
      51.68
     ],
     [
      34.004,
      41.479,
      50.316
     ],
     [
      35.654,
      39.809,
      50.01
     ],
     [
      36.837,
      35.319,
      51.019
     ],
     [
      36.944,
      34.184,
      51.392
     ],
     [
      37.369,
      28.575,
      53.465
     ],
     [
      38.805,
      22.009,
      56.015
     ],
     [
      40.702,
      15.644,
      58.778
     ],
     [
      42.371,
      10.65,
      61.636
     ],
     [
      44.331,
      5.183,
      65.868
     ],
     [
      45.408,
      3.032,
      68.532
     ],
     [
      46.519,
      1.752,
      71.689
     ],
     [
      48.253,
      1.143,
      77.386
     ],
     [
      49.49,
      1.07,
      80.763
     ],
     [
      51.066,
      0.924,
      83.993
     ],
     [
      54.074,
      0.927,
      89.174
     ],
     [
      56.434,
      0.991,
      91.877
     ],
     [
      59.485,
      1,
      93.758
     ],
     [
      64.072,
      1,
      95.106
     ],
     [
      66.465,
      1,
      95.193
     ],
     [
      68.768,
      1,
      94.583
     ],
     [
      72.32,
      1,
      91.415
     ],
     [
      75.603,
      1,
      85.057
     ],
     [
      75.89,
      1,
      77.923
     ],
     [
      74.13,
      1,
      70.958
     ],
     [
      71.615,
      1,
      65.528
     ],
     [
      67.118,
      1,
      59.926
     ],
     [
      62.883,
      1,
      55.681
     ],
     [
      57.348,
      1,
      51.097
     ],
     [
      52.62,
      1,
      47.412
     ],
     [
      47.864,
      1,
      42.029
     ],
     [
      43.937,
      1,
      36.005
     ],
     [
      40.923,
      1,
      29.481
     ],
     [
      39.276,
      1,
      23.719
     ],
     [
      37.961,
      1,
      16.646
     ],
     [
      37.26,
      1,
      10.692
     ],
     [
      36.949,
      1,
      3.504
     ],
     [
      36.772,
      0.938,
      -3.689
     ],
     [
      36.741,
      0.671,
      -10.879
     ],
     [
      36.773,
      0.49,
      -16.873
     ],
     [
      36.833,
      0.582,
      -24.066
     ],
     [
      35.353,
      6.35,
      -35.927
     ],
     [
      34.81,
      11,
      -42.285
     ],
     [
      31.147,
      11.95,
      -47.227
     ],
     [
      21.909,
      11.75,
      -48.555
     ],
     [
      10.697,
      11.95,
      -49.806
     ],
     [
      6.597,
      9.2,
      -55.822
     ],
     [
      3.41,
      3.6,
      -61.688
     ],
     [
      -1.38,
      3.2,
      -64.94
     ],
     [
      -13.027,
      2.35,
      -64.13
     ],
     [
      -15.04,
      3.62,
      -64.308
     ],
     [
      -16.344,
      5.6,
      -64.471
     ],
     [
      -17.267,
      10.287,
      -64.755
     ],
     [
      -17.83,
      16.243,
      -65.061
     ],
     [
      -18.216,
      23.408,
      -65.193
     ],
     [
      -18.462,
      28.165,
      -65.52
     ],
     [
      -18.704,
      30.306,
      -66.527
     ],
     [
      -18.886,
      31.157,
      -67.341
     ],
     [
      -19.372,
      31.895,
      -69.536
     ],
     [
      -20.713,
      32.035,
      -72.844
     ],
     [
      -22.567,
      31.684,
      -75.888
     ],
     [
      -23.372,
      31.073,
      -79.306
     ],
     [
      -23.396,
      29.419,
      -83.775
     ],
     [
      -23.661,
      27.623,
      -86.837
     ],
     [
      -25.023,
      27.096,
      -88.666
     ],
     [
      -26.109,
      27.002,
      -89.14
     ],
     [
      -27.3,
      27,
      -89.2
     ]
    ],
    "cap_mm": 1.6,
    "renk": "#C0282D",
    "adim": 19,
    "boy_mm": 440,
    "uc0": {
     "bilesen": "motor_don",
     "nokta": "kablo_cikisi"
    },
    "uc1": {
     "bilesen": "m20",
     "nokta": "BO"
    },
    "parca": "jumper-erkek-erkek-30cm"
   },
   {
    "ad": "kablo_motor_don_1",
    "yol": [
     [
      -14.214,
      65.4,
      79.94
     ],
     [
      -13.281,
      65.227,
      79.213
     ],
     [
      -12.367,
      64.963,
      78.497
     ],
     [
      -11.754,
      64.1,
      77.998
     ],
     [
      -11.367,
      60.573,
      77.593
     ],
     [
      -11.355,
      59.377,
      77.549
     ],
     [
      -11.445,
      53.4,
      77.452
     ],
     [
      -11.614,
      51.013,
      77.517
     ],
     [
      -11.63,
      48.621,
      77.475
     ],
     [
      -11.141,
      46.332,
      77.064
     ],
     [
      -9.313,
      43.651,
      75.619
     ],
     [
      -6.489,
      42.451,
      73.837
     ],
     [
      -5.451,
      42.381,
      73.246
     ],
     [
      -1.26,
      42.64,
      70.95
     ],
     [
      1.889,
      42.883,
      69.242
     ],
     [
      5.038,
      42.896,
      67.515
     ],
     [
      11.345,
      42.876,
      64.079
     ],
     [
      17.657,
      42.921,
      60.655
     ],
     [
      22.894,
      43.268,
      57.779
     ],
     [
      27.104,
      43.397,
      55.507
     ],
     [
      29.223,
      43.181,
      54.418
     ],
     [
      33.413,
      42.285,
      52.3
     ],
     [
      35.243,
      40.952,
      51.635
     ],
     [
      36.096,
      38.751,
      51.724
     ],
     [
      36.249,
      34.096,
      52.788
     ],
     [
      36.16,
      31.801,
      53.466
     ],
     [
      36.201,
      27.254,
      54.955
     ],
     [
      37.615,
      20.654,
      57.386
     ],
     [
      39.252,
      15.393,
      59.718
     ],
     [
      41.265,
      9.464,
      63.222
     ],
     [
      43.217,
      4.161,
      67.621
     ],
     [
      44.331,
      2.329,
      70.486
     ],
     [
      45.385,
      1.456,
      73.796
     ],
     [
      47.172,
      1.107,
      79.493
     ],
     [
      50.2,
      0.894,
      85.992
     ],
     [
      54.119,
      0.963,
      91.989
     ],
     [
      55.865,
      0.997,
      93.621
     ],
     [
      60.118,
      1,
      95.782
     ],
     [
      63.593,
      1,
      96.667
     ],
     [
      67.171,
      1,
      96.782
     ],
     [
      69.463,
      1,
      96.135
     ],
     [
      73.106,
      1,
      93.079
     ],
     [
      76.738,
      1,
      86.918
     ],
     [
      77.686,
      1,
      83.463
     ],
     [
      77.806,
      1,
      79.88
     ],
     [
      76.517,
      1,
      72.83
     ],
     [
      74.447,
      1,
      67.219
     ],
     [
      70.548,
      1,
      61.216
     ],
     [
      65.617,
      1,
      55.998
     ],
     [
      61.237,
      1,
      51.925
     ],
     [
      55.495,
      1,
      47.612
     ],
     [
      50.424,
      1,
      42.554
     ],
     [
      46.295,
      1,
      36.684
     ],
     [
      43.516,
      1,
      31.388
     ],
     [
      41.228,
      1,
      24.59
     ],
     [
      39.826,
      1,
      17.548
     ],
     [
      38.945,
      1,
      10.423
     ],
     [
      38.642,
      1,
      3.248
     ],
     [
      38.487,
      0.964,
      -2.734
     ],
     [
      38.44,
      0.71,
      -9.912
     ],
     [
      38.467,
      0.512,
      -15.893
     ],
     [
      38.525,
      0.535,
      -23.074
     ],
     [
      37.047,
      6.35,
      -36.073
     ],
     [
      36.39,
      11,
      -42.915
     ],
     [
      31.853,
      11.95,
      -48.773
     ],
     [
      22.091,
      11.75,
      -50.245
     ],
     [
      11.303,
      11.95,
      -51.394
     ],
     [
      8.003,
      9.2,
      -56.778
     ],
     [
      4.59,
      3.6,
      -62.912
     ],
     [
      -0.62,
      3.2,
      -66.46
     ],
     [
      -13.008,
      2.417,
      -65.834
     ],
     [
      -14.052,
      2.994,
      -65.922
     ],
     [
      -15.729,
      4.667,
      -66.093
     ],
     [
      -17.09,
      9.214,
      -66.394
     ],
     [
      -17.631,
      12.758,
      -66.598
     ],
     [
      -17.79,
      15.143,
      -66.732
     ],
     [
      -18.047,
      21.094,
      -66.944
     ],
     [
      -18.123,
      22.281,
      -66.991
     ],
     [
      -18.318,
      25.824,
      -67.354
     ],
     [
      -18.752,
      28.838,
      -69.093
     ],
     [
      -19.495,
      29.962,
      -72.353
     ],
     [
      -20.562,
      30.08,
      -75.751
     ],
     [
      -21.472,
      29.804,
      -79.175
     ],
     [
      -21.622,
      29.519,
      -82.729
     ],
     [
      -21.589,
      28.998,
      -86.249
     ],
     [
      -21.827,
      27.595,
      -89.501
     ],
     [
      -22.229,
      27.318,
      -90.583
     ],
     [
      -23.796,
      27.036,
      -92.297
     ],
     [
      -24.922,
      26.995,
      -92.659
     ],
     [
      -27.3,
      27,
      -92.7
     ]
    ],
    "cap_mm": 1.6,
    "renk": "#202020",
    "adim": 19,
    "boy_mm": 446.3,
    "uc0": {
     "bilesen": "motor_don",
     "nokta": "kablo_cikisi"
    },
    "uc1": {
     "bilesen": "m20",
     "nokta": "BO"
    },
    "parca": "jumper-erkek-erkek-30cm"
   }
  ],
  "ayrik": [
   {
    "adimlar": [
     5,
     6
    ],
    "takilma_adimi": 7,
    "bilesenler": [
     "m20_cerceve",
     "pim_v5_m20_1",
     "pim_v5_m20_2",
     "pim_v5_m20_3",
     "pim_v5_m20_4",
     "v5_m20",
     "m20",
     "pim_m20_arka1",
     "pim_m20_arka2",
     "arka_kiris2"
    ],
    "ofset": [
     0,
     0,
     -60
    ],
    "kaynak": "veri_uret.py AYRIK_OFSET (F5a önerisi; tasarim.json alt_grup metninden)"
   },
   {
    "adimlar": [
     11,
     12
    ],
    "takilma_adimi": 13,
    "bilesenler": [
     "govde",
     "pim_motor_don1",
     "pim_motor_don2",
     "motor_don",
     "pinyon_don",
     "aks_don",
     "pim_kule1",
     "pim_kule2",
     "kule"
    ],
    "ofset": [
     0,
     70,
     0
    ],
    "kaynak": "PLAN §2.1 (D7): grup yukarıdan iner; masadayken kutu çakışması 0 (Ek P), 70 mm takılma yolunda da 0 (calisma/T3-vinc/olc.json)"
   }
  ]
 },
 "adimlar": [
  {
   "no": 1,
   "kimlik": "adim-1",
   "baslik": "Taban: 7x11 çerçeve + 4 pim",
   "parcalar_satiri": "Taban çerçevesi 7x11 × 1 (39794) · Siyah kısa pim × 4 (2780)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "39794",
     "ad": "Çerçeve 7x11 (5x9 açık)",
     "adet": 1,
     "bilesenler": [
      "taban"
     ],
     "kume": "lego",
     "yazi": "Taban çerçevesi 7x11 × 1 (39794)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 4,
     "bilesenler": [
      "pim_tabla1",
      "pim_tabla2",
      "pim_tabla3",
      "pim_tabla4"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 4 (2780)"
    }
   ],
   "talimat_html": "<ol><li>7×11 çerçeveyi masaya yatık koy. Uzun kenarı (11 delik) önden arkaya, kısa kenarı (7 delik) sağa-sola uzansın. Bundan sonra adı <strong>taban</strong>. Hangi kısa kenarın arka olacağını 2. adımda kart belirler.</li><li>Bir uzun kenarda köşeden başlayarak delikleri say. 1. delik dik delik (yukarı bakar), 2. delik yatay delik (yana bakar), 3. delik yine dik. Bu 3. delik, köşeden <strong>2. dik delik</strong>tir.</li><li>Dört pimi, iki uzun kenarda her uçtan 2. dik deliğe üstten it. Yarıları yukarıda kalsın.</li></ol>",
   "kontrol_html": "<p>Dört pim bir kare çizer. Yan yana iki pim arasında 6 delik aralığı (48 mm) var. Dördü de dik ve aynı yükseklikte.</p>",
   "yanlis_html": "<p>Pim köşe deliğindeyse ya da bir delik kaymışsa tabla dört pime birden oturmaz. Pimi sonuna kadar itersen tabla tutunamaz. Pimin yarısı yukarıda kalmalı.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "taban",
    "pim_tabla1",
    "pim_tabla2",
    "pim_tabla3",
    "pim_tabla4"
   ],
   "kablolar": [],
   "giris": {
    "taban": [
     0,
     20,
     0
    ],
    "pim_tabla1": [
     0,
     20,
     0
    ],
    "pim_tabla2": [
     0,
     20,
     0
    ],
    "pim_tabla3": [
     0,
     20,
     0
    ],
    "pim_tabla4": [
     0,
     20,
     0
    ]
   },
   "kamera": {
    "yon": [
     1,
     0.8,
     1.2
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": false
  },
  {
   "no": 2,
   "kimlik": "adim-2",
   "baslik": "Tabla, breadboard ve kart (araçtakiyle aynı)",
   "parcalar_satiri": "Basılı tabla × 1 · Breadboard × 1 · Deneyap Kart Mini v2 × 1",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "tabla",
     "ad": "Tabla (3B basılı; 7×11 çerçeveye takılır, kart + breadboard taşır)",
     "adet": 1,
     "bilesenler": [
      "tabla"
     ],
     "kume": "basili",
     "yazi": "Basılı tabla × 1"
    },
    {
     "parca": "breadboard-400",
     "ad": "400'lük breadboard",
     "adet": 1,
     "bilesenler": [
      "breadboard"
     ],
     "kume": "deneyap",
     "yazi": "Breadboard × 1"
    },
    {
     "parca": "deneyap-mini-v2",
     "ad": "Deneyap Kart Mini v2",
     "adet": 1,
     "bilesenler": [
      "kart"
     ],
     "kume": "deneyap",
     "yazi": "Deneyap Kart Mini v2 × 1"
    }
   ],
   "talimat_html": "<ol><li>Tablanın uzun yanı tabanın uzun yanı boyunca olsun. Kancalı çıkıntılar (dikmeler) ön ve arka uçta dursun. Tablanın dört deliğini 4 pime getir, dördüne birden üstten bastır.</li><li>Breadboard&#x27;u tablanın cebine, kancaların altına oturt.</li><li>Kartı breadboard&#x27;un c ve h sıralarına bas. Kartın USB-C ağzı <strong>arkaya</strong> baksın. Kartın en arka pini breadboard&#x27;un arkadan 2. sütununda olsun (araçtaki gibi).</li><li>Artık modelin önü ve arkası belli: USB-C&#x27;nin baktığı yan <strong>arka</strong>. Kartın USB-C&#x27;nin yanındaki küçük I2C soketi, önden bakınca <strong>sol</strong> yanda kalır. Sol yana bundan sonra <strong>motor sürücü yanı</strong> da diyeceğiz.</li></ol>",
   "kontrol_html": "<p>Tabla, pim bileziklerinin üstünde ≈ 0,8 mm boşlukla durur. Bu normal, zorla bastırma. Kartın en arka pininin arkasında breadboard&#x27;da tam 1 boş sütun var. Breadboard sallanmıyor.</p>",
   "yanlis_html": "<p>Kart ters dönükse (USB-C önde) I2C kablosu ve Y kablo tasarımdaki yollara uymaz. Kartı söküp USB-C arkaya bakacak biçimde yeniden tak.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "tabla",
    "breadboard",
    "kart"
   ],
   "kablolar": [],
   "giris": {
    "tabla": [
     0,
     20,
     0
    ],
    "breadboard": [
     0,
     20,
     0
    ],
    "kart": [
     0,
     20,
     0
    ]
   },
   "kamera": {
    "yon": [
     1,
     0.8,
     1.2
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": false
  },
  {
   "no": 3,
   "kimlik": "adim-3",
   "baslik": "Arka kiriş 1: tabana tak, arkasına 3 pim",
   "parcalar_satiri": "Siyah kısa pim × 5 (2780) · Kiriş 1 (13L) × 1 (41239)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 5,
     "bilesenler": [
      "pim_arka1",
      "pim_arka2",
      "pim_m20_on1",
      "pim_m20_on2",
      "pim_bag_on"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 5 (2780)"
    },
    {
     "parca": "41239",
     "ad": "Kalın kiriş 13L",
     "adet": 1,
     "bilesenler": [
      "arka_kiris1"
     ],
     "kume": "lego",
     "yazi": "Kiriş 1 (13L) × 1 (41239)"
    }
   ],
   "talimat_html": "<ol><li>Tabanın arka kısa kenarında, iki köşeden 2. delik yatay delik (arkaya bakar). Bu iki deliğe arkadan birer pim it. Yarıları arkada kalsın.</li><li>13L kirişi (bundan sonra <strong>kiriş 1</strong>) kenarı üstünde tut, delikleri önden arkaya baksın.</li><li>Kirişin bir ucunu seç: bu uç <strong>kısa uç</strong> olacak. Kısa uçtan 4. ve 8. deliği iki pime getir, kirişi tabana bastır.</li><li>Kısa uç <strong>motor sürücü yanına (sol)</strong> gelsin. Kiriş tabandan solda ≈ 1,6 cm, sağda ≈ 3,2 cm taşar.</li><li>Kısa uçtaki 1. ve 2. deliğe ARKADAN birer pim it, yarıları arkada kalsın. Motor sürücü modülü 7. adımda bu iki pime takılır.</li><li>Uzun uçtan 4. deliğe ARKADAN bir pim it, yarısı arkada kalsın. Kumanda çerçevesi 4. adımda bu pime takılır.</li></ol>",
   "kontrol_html": "<p>Kiriş tabana boşluksuz dayanıyor. Kirişin arkasında 3 pim var: kısa uçta yan yana 2, uzun uçtan 4. delikte 1. Tabandan gelen iki pim kirişin arka yüzünden taşmıyor.</p>",
   "yanlis_html": "<p>Kısa uç sağa gelirse motor sürücü modülü kartın I2C soketinden uzak yana düşer, I2C kablosu yetişmez. Kiriş pimlerini önden itersen yarıları öne çıkar, modüller takılamaz.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_arka1",
    "pim_arka2",
    "arka_kiris1",
    "pim_m20_on1",
    "pim_m20_on2",
    "pim_bag_on"
   ],
   "kablolar": [],
   "giris": {
    "pim_arka1": [
     0,
     0,
     -20
    ],
    "pim_arka2": [
     0,
     0,
     -20
    ],
    "arka_kiris1": [
     0,
     0,
     -20
    ],
    "pim_m20_on1": [
     0,
     0,
     -20
    ],
    "pim_m20_on2": [
     0,
     0,
     -20
    ],
    "pim_bag_on": [
     0,
     0,
     -20
    ]
   },
   "kamera": {
    "yon": [
     -1,
     0.9,
     -1.1
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": false
  },
  {
   "no": 4,
   "kimlik": "adim-4",
   "baslik": "Kumanda kolunun çerçevesi: pime tak, ara parçayı koy",
   "parcalar_satiri": "Kumanda çerçevesi 5x7 × 1 (64179) · Siyah kısa pim × 5 (2780) · Basılı ara parça × 1",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "64179",
     "ad": "Kalın çerçeve 5x7 (3x5 açık)",
     "adet": 1,
     "bilesenler": [
      "bag_cercevesi"
     ],
     "kume": "lego",
     "yazi": "Kumanda çerçevesi 5x7 × 1 (64179)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 5,
     "bilesenler": [
      "pim_bag_arka",
      "pim_v5_m26_1",
      "pim_v5_m26_2",
      "pim_v5_m26_3",
      "pim_v5_m26_4"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 5 (2780)"
    },
    {
     "parca": "modul-ara-v5",
     "ad": "Basılı ara parça (3B basılı; Deneyap modülünü 5×7 çerçeveye bağlar)",
     "adet": 1,
     "bilesenler": [
      "v5_m26"
     ],
     "kume": "basili",
     "yazi": "Basılı ara parça × 1"
    }
   ],
   "talimat_html": "<ol><li>5×7 çerçeveyi (bundan sonra <strong>kumanda çerçevesi</strong>) masaya yatık koy. Kiriş 1&#x27;in uzun ucunun arkasında (sağ yanda) dursun, kısa kenarı (5 delik) kirişe baksın.</li><li>Ön kısa kenarın ortadaki (3.) deliğini kiriş 1&#x27;in uzun ucundaki pime getir. Çerçeveyi masada öne kaydırarak pime it.</li><li>Arka kısa kenarda sağ köşeden 2. deliğe ARKADAN bir pim it. Köşedeki dik delik 1. sayılır. Pimin yarısı arkada kalsın. Kiriş 2, 7. adımda bu pime oturur.</li><li>Basılı ara parçayı çerçevenin üstüne koy. Dört köşe deliği çerçevenin dört köşe deliğine denk gelsin.</li><li>Dört pimi ara parçanın köşe deliklerinden üstten çerçeveye it. Kumanda kolunu 8. adımda buraya takacaksın.</li></ol>",
   "kontrol_html": "<p>Çerçeve masada düz yatıyor, ön kenarı kiriş 1&#x27;e boşluksuz dayanıyor. Uzun kenarları önden arkaya uzanıyor. Ara parça oynamıyor. Arka pim sağ köşeden 2. delikte.</p>",
   "yanlis_html": "<p>Arka pimi sol köşeye yakın deliğe takarsan kiriş 2, 7. adımda bu pime denk gelmez. Çerçeveyi 90° dönük koyarsan (uzun kenarı kirişe baksa) da denk gelmez.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "<table class=\"kart\"><thead><tr><th scope=\"col\">Deneme</th><th scope=\"col\">Ne zaman</th><th scope=\"col\">Nasıl</th><th scope=\"col\">Beklenen</th></tr></thead><tbody><tr><td data-etiket=\"Deneme\">Kumanda çerçevesi</td><td data-etiket=\"Ne zaman\">Adım 4</td><td data-etiket=\"Nasıl\">çerçeveyi masada öne kaydırıp pime it</td><td data-etiket=\"Beklenen\">rahat kayar, pime girer</td></tr></tbody></table>",
   "yeni": [
    "bag_cercevesi",
    "pim_bag_arka",
    "v5_m26",
    "pim_v5_m26_1",
    "pim_v5_m26_2",
    "pim_v5_m26_3",
    "pim_v5_m26_4"
   ],
   "kablolar": [],
   "giris": {
    "bag_cercevesi": [
     0,
     0,
     -20
    ],
    "pim_bag_arka": [
     0,
     0,
     -20
    ],
    "pim_v5_m26_1": [
     0,
     16.7,
     0
    ],
    "pim_v5_m26_2": [
     0,
     16.7,
     0
    ],
    "pim_v5_m26_3": [
     0,
     16.7,
     0
    ],
    "pim_v5_m26_4": [
     0,
     16.7,
     0
    ],
    "v5_m26": [
     0,
     20,
     0
    ]
   },
   "kamera": {
    "yon": [
     1,
     1.1,
     -1
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": false
  },
  {
   "no": 5,
   "kimlik": "adim-5",
   "baslik": "Motor sürücü modülünü masada kur",
   "parcalar_satiri": "Motor sürücü çerçevesi 5x7 × 1 (64179) · Siyah kısa pim × 4 (2780) · Basılı ara parça × 1 · Motor sürücü M20 × 1. Kablolar: iki I2C kablosu, şimdilik yalnız birer uçları takılır.",
   "parcalar_ek": "Kablolar: iki I2C kablosu, şimdilik yalnız birer uçları takılır.",
   "parcalar": [
    {
     "parca": "64179",
     "ad": "Kalın çerçeve 5x7 (3x5 açık)",
     "adet": 1,
     "bilesenler": [
      "m20_cerceve"
     ],
     "kume": "lego",
     "yazi": "Motor sürücü çerçevesi 5x7 × 1 (64179)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 4,
     "bilesenler": [
      "pim_v5_m20_1",
      "pim_v5_m20_2",
      "pim_v5_m20_3",
      "pim_v5_m20_4"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 4 (2780)"
    },
    {
     "parca": "modul-ara-v5",
     "ad": "Basılı ara parça (3B basılı; Deneyap modülünü 5×7 çerçeveye bağlar)",
     "adet": 1,
     "bilesenler": [
      "v5_m20"
     ],
     "kume": "basili",
     "yazi": "Basılı ara parça × 1"
    },
    {
     "parca": "motor-surucu",
     "ad": "Deneyap M20 çift kanallı motor sürücü",
     "adet": 1,
     "bilesenler": [
      "m20"
     ],
     "kume": "deneyap",
     "yazi": "Motor sürücü M20 × 1"
    }
   ],
   "talimat_html": "<ol><li>Bu modülü masada kurarsın, 7. adımda tabana takarsın.</li><li>5×7 çerçeveyi (bundan sonra <strong>motor sürücü çerçevesi</strong>) masaya yatık koy.</li><li>Basılı ara parçayı çerçevenin üstüne koy. Ara parçanın dört köşe deliği çerçevenin dört köşe deliğine denk gelsin.</li><li>Dört pimi ara parçanın köşe deliklerinden üstten çerçeveye it (araçtaki gibi).</li><li>M20&#x27;yi bastırmadan ÖNCE iki I2C kablosunun birer ucunu M20&#x27;nin altındaki iki sokete tak. Soketler M20&#x27;nin iki kısa kenarında, alt yüzdedir. Öbür uçlar şimdilik boşta kalsın.</li><li>M20&#x27;nin yazılarına bak. Bir uzun yanında iki klemens bloğu var (AO ve BO). Öbür uzun yanında tek blok var (VM/GND).</li><li>M20&#x27;yi ara parçaya bastır. M20&#x27;nin uzun yanı çerçevenin uzun yanı boyunca olsun.</li></ol>",
   "kontrol_html": "<p>M20 sonuna kadar oturdu. Her pimin bileziği ara parçanın üstüne değiyor. Ara parça oynamıyor. İki I2C kablosunun birer ucu M20&#x27;nin altında, öbür uçları boşta.</p>",
   "yanlis_html": "<p>Ara parçayı 90° dönük koyarsan delikler denk gelmez. I2C kablosunu M20&#x27;yi bastırdıktan sonra takmaya çalışırsan soketlere ulaşamazsın, parmak girmez.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> I2C kablolarını M20&#x27;yi basılı ara parçaya bastırmadan önce tak. Bastırdıktan sonra soketlere ulaşamazsın, M20&#x27;yi sökmen gerekir.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "m20_cerceve",
    "pim_v5_m20_1",
    "pim_v5_m20_2",
    "pim_v5_m20_3",
    "pim_v5_m20_4",
    "v5_m20",
    "m20"
   ],
   "kablolar": [],
   "giris": {
    "m20_cerceve": [
     0,
     0,
     -20
    ],
    "pim_v5_m20_1": [
     0,
     16.7,
     0
    ],
    "pim_v5_m20_2": [
     0,
     16.7,
     0
    ],
    "pim_v5_m20_3": [
     0,
     16.7,
     0
    ],
    "pim_v5_m20_4": [
     0,
     16.7,
     0
    ],
    "v5_m20": [
     0,
     20,
     0
    ],
    "m20": [
     0,
     20,
     0
    ]
   },
   "kamera": {
    "yon": [
     -1,
     1,
     0.8
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": "masada kurulur, adım 7'de takılır",
   "taslak": false
  },
  {
   "no": 6,
   "kimlik": "adim-6",
   "baslik": "Kiriş 2: motor sürücü modülünün arkasına tak (masada)",
   "parcalar_satiri": "Siyah kısa pim × 2 (2780) · Kiriş 2 (13L) × 1 (41239)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_m20_arka1",
      "pim_m20_arka2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    },
    {
     "parca": "41239",
     "ad": "Kalın kiriş 13L",
     "adet": 1,
     "bilesenler": [
      "arka_kiris2"
     ],
     "kume": "lego",
     "yazi": "Kiriş 2 (13L) × 1 (41239)"
    }
   ],
   "talimat_html": "<ol><li>Motor sürücü modülünü masada, M20&#x27;nin BO klemensi sana yakın olacak biçimde tut. BO&#x27;nun yanındaki kısa kenar modülün <strong>arka kenarı</strong>dır. Öbür kısa kenarın yanında AO ve VM/GND klemensleri var.</li><li>Arka kenarda, AO/BO tarafındaki köşeden 2. ve 3. deliğe arkadan birer siyah pim it. 3. delik kenarın ortasıdır. Pimlerin yarısı arkada kalsın.</li><li>13L kirişi (bundan sonra <strong>kiriş 2</strong>) kenarı üstünde tut. Bir ucundaki 1. deliği ortadaki pime, 2. deliğini öbür pime geçir. Kirişi çerçeveye dayanana dek it. Kiriş AO/BO tarafına doğru uzanır.</li><li>M20&#x27;nin arka kenarındaki soketten çıkan I2C kablosu kiriş 2&#x27;nin üstünde boşta kalsın. Onu 8. adımda kumanda koluna takacaksın.</li></ol>",
   "kontrol_html": "<p>Kiriş 2 motor sürücü çerçevesine boşluksuz dayanıyor ve AO/BO tarafına uzanıyor. Arkadaki I2C kablosu kirişin altında kalmamış.</p>",
   "yanlis_html": "<p>Pimleri VM/GND tarafındaki deliklere takarsan kiriş 2&#x27;nin öbür ucu 7. adımda kumanda çerçevesinin pimine denk gelmez.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_m20_arka1",
    "pim_m20_arka2",
    "arka_kiris2"
   ],
   "kablolar": [],
   "giris": {
    "pim_m20_arka1": [
     0,
     0,
     -20
    ],
    "pim_m20_arka2": [
     0,
     0,
     -20
    ],
    "arka_kiris2": [
     0,
     0,
     -20
    ]
   },
   "kamera": {
    "yon": [
     -1,
     0.9,
     -1.1
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": "masada kurulur, adım 7'de takılır",
   "taslak": false
  },
  {
   "no": 7,
   "kimlik": "adim-7",
   "baslik": "Arka grubu tabana tak; I2C kablosunu karta bağla",
   "parcalar_satiri": "yeni parça yok. Kablo: kart ile M20 arasındaki I2C kablosunun boş ucu.",
   "parcalar_ek": "yeni parça yok. Kablo: kart ile M20 arasındaki I2C kablosunun boş ucu.",
   "parcalar": [],
   "talimat_html": "<ol><li>Motor sürücü modülünü ve kiriş 2&#x27;yi tek parça gibi iki elle tut. Motor sürücü öne (kiriş 1&#x27;e) baksın. VM/GND klemensi dışarı, motor sürücü yanına (sol) baksın.</li><li>Grubu üç pime birden, masada öne doğru it:<ul><li>kiriş 1&#x27;in kısa ucundaki 2 pim, motor sürücü çerçevesinin ön kenarına girer. Delikler arka kenardaki pimlerin tam karşısıdır: AO/BO tarafındaki köşeden 2. ve 3. delik.</li><li>kumanda çerçevesinin arkasındaki pim, kiriş 2&#x27;nin motor sürücüden uzak ucundan 3. deliğe girer.</li></ul></li><li>M20&#x27;nin ön soketinden çıkan I2C kablosunu al. Boş ucunu kartın USB-C yanındaki I2C soketine tak. Fazlası tablanın motor sürücü yanındaki arka köşesinde gevşek bir ilmik olsun.</li></ol>",
   "kontrol_html": "<p>Motor sürücü çerçevesi kiriş 1&#x27;e, kiriş 2 kumanda çerçevesine boşluksuz dayanıyor. Bütün arka kısım masada düz yatıyor. I2C kablosu gergin değil, fişi soketine tam girmiş.</p>",
   "yanlis_html": "<p>Grubu ters tutarsan (VM/GND kumanda çerçevesine baksa) kiriş 2 o çerçevenin pimine denk gelmez. Kablolar da yollarına uymaz.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [],
   "kablolar": [
    "i2c_1"
   ],
   "giris": {},
   "kamera": {
    "yon": [
     -1,
     0.9,
     -1.1
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": false
  },
  {
   "no": 8,
   "kimlik": "adim-8",
   "baslik": "Kumanda kolu: önce kablosunu tak, sonra yerine bastır",
   "parcalar_satiri": "Kumanda kolu M26 × 1. Kablo: motor sürücünün arkasından gelen I2C kablosunun boş ucu.",
   "parcalar_ek": "Kablo: motor sürücünün arkasından gelen I2C kablosunun boş ucu.",
   "parcalar": [
    {
     "parca": "kumanda",
     "ad": "Deneyap M26 kumanda kolu (joystick)",
     "adet": 1,
     "bilesenler": [
      "m26"
     ],
     "kume": "deneyap",
     "yazi": "Kumanda kolu M26 × 1"
    }
   ],
   "talimat_html": "<ol><li>M20&#x27;nin arka soketinden çıkan I2C kablosunun boş ucunu al.</li><li>Kumanda kolunu (M26) ters çevir: altındaki iki kısa kenarda birer I2C soketi var.</li><li>Kabloyu arkada kalacak sokete tak. Fiş tek yönlü girer, zorlama.</li><li>SONRA M26&#x27;yı kumanda çerçevesindeki ara parçaya bastır. Uzun yanı çerçevenin uzun yanı boyunca olsun.</li><li>Kabloyu kiriş 2&#x27;nin üstünden geçir. İki modülün arkasında hafif bir yay yapsın.</li></ol>",
   "kontrol_html": "<p>Kumanda kolu sonuna kadar oturdu, motor sürücünün yanında duruyor. I2C kablosu iki modülün arkasından geçiyor, gergin değil.</p>",
   "yanlis_html": "<p>Kabloyu öndeki sokete takarsan 10 cm&#x27;lik kablo arkadan dolaşmaya yetmez. M26&#x27;yı önce bastırırsan sokete parmak girmez: kolu çıkar, önce kabloyu tak.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> I2C kablosunu M26&#x27;yı bastırmadan önce tak. Bastırdıktan sonra sokete ulaşamazsın.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "m26"
   ],
   "kablolar": [
    "i2c_2"
   ],
   "giris": {
    "m26": [
     0,
     20,
     0
    ]
   },
   "kamera": {
    "yon": [
     0.7,
     1,
     -1.1
    ],
    "cerceve": [
     "m20",
     "v5_m20",
     "m20_cerceve",
     "arka_kiris2",
     "bag_cercevesi",
     "v5_m26",
     "m26"
    ]
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 9,
   "kimlik": "adim-9",
   "baslik": "Ön ayak, yükselti ve dönme durdurucuları",
   "parcalar_satiri": "Siyah kısa pim × 4 (2780) · Ön ayak 5x7 × 1 (64179) · Yükselti 9L × 1 (40490) · Yarım burç × 2 (32123b) · Durdurucu aks 4L × 2 (3705)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 4,
     "bilesenler": [
      "pim_on_ayak1",
      "pim_on_ayak2",
      "pim_yukselti1",
      "pim_yukselti2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 4 (2780)"
    },
    {
     "parca": "64179",
     "ad": "Kalın çerçeve 5x7 (3x5 açık)",
     "adet": 1,
     "bilesenler": [
      "on_ayak"
     ],
     "kume": "lego",
     "yazi": "Ön ayak 5x7 × 1 (64179)"
    },
    {
     "parca": "40490",
     "ad": "Kalın kiriş 9L",
     "adet": 1,
     "bilesenler": [
      "yukselti"
     ],
     "kume": "lego",
     "yazi": "Yükselti 9L × 1 (40490)"
    },
    {
     "parca": "32123b",
     "ad": "Yarım burç, düz",
     "adet": 2,
     "bilesenler": [
      "durdurucu_burc1",
      "durdurucu_burc2"
     ],
     "kume": "lego",
     "yazi": "Yarım burç × 2 (32123b)"
    },
    {
     "parca": "3705",
     "ad": "Aks 4L",
     "adet": 2,
     "bilesenler": [
      "durdurucu1",
      "durdurucu2"
     ],
     "kume": "lego",
     "yazi": "Durdurucu aks 4L × 2 (3705)"
    }
   ],
   "talimat_html": "<ol><li>Tabanın ön kısa kenarında, iki köşeden 2. deliğe önden birer pim it. Bu delikler yatay deliktir, öne bakar. Pimlerin yarısı önde kalsın. (3. adımda arka kenarda kullandığın deliklerin aynısı, bu kez önde.)</li><li>5×7 çerçeveyi (bundan sonra <strong>ön ayak</strong>) masaya yatık koy. Uzun kenarı (7 delik) sağa-sola uzansın.</li><li>Ayağın arka uzun kenarında iki köşeden 2. deliği iki pime getir. Ayağı masada arkaya iterek pimlere bastır.</li><li>Ayağın ön uzun kenarında iki köşe deliğine üstten birer pim it. Yarıları yukarıda kalsın.</li><li>Gri 9&#x27;luk kirişi (bundan sonra <strong>yükselti</strong>) uçtan 2. delikleriyle bu iki pime bastır. Yükseltinin iki ucu ayaktan dışarı taşar.</li><li>Yükseltinin iki uç deliğine üstten birer yarım burç koy.</li><li>Siyah 4&#x27;lük aksları burçlardan aşağı it. Aksların alt ucu yükseltinin alt yüzüyle bir hizada kalsın, masaya değmesin.</li><li>Bu iki aks <strong>dönme durdurucusu</strong> olur: vinç dönerken onlara dayanıp durur.</li></ol>",
   "kontrol_html": "<p>Ön ayak masada düz yatıyor, tabana boşluksuz dayanıyor. Yükseltinin iki ucu ayaktan eşit taşıyor. İki durdurucu aks dik duruyor. Aksların alt ucu yükseltinin altıyla bir hizada, masaya değmiyor.</p>",
   "yanlis_html": "<p>Yükseltiyi bir delik kaydırırsan bir ucu taşmaz, o yanda durdurucunun yeri kalmaz. İki uç eşit taşmalı. Aksı masaya dek itersen durdurucu çalışmaz, vinç tam tur döner. Burcu unutursan aks aşağı kayar.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_on_ayak1",
    "pim_on_ayak2",
    "on_ayak",
    "pim_yukselti1",
    "pim_yukselti2",
    "yukselti",
    "durdurucu_burc1",
    "durdurucu_burc2",
    "durdurucu1",
    "durdurucu2"
   ],
   "kablolar": [],
   "giris": {
    "pim_on_ayak1": [
     0,
     0,
     20
    ],
    "pim_on_ayak2": [
     0,
     0,
     20
    ],
    "on_ayak": [
     0,
     0,
     20
    ],
    "pim_yukselti1": [
     0,
     20,
     0
    ],
    "pim_yukselti2": [
     0,
     20,
     0
    ],
    "yukselti": [
     0,
     20,
     0
    ],
    "durdurucu_burc1": [
     0,
     20,
     0
    ],
    "durdurucu_burc2": [
     0,
     20,
     0
    ],
    "durdurucu1": [
     0,
     20,
     0
    ],
    "durdurucu2": [
     0,
     20,
     0
    ]
   },
   "kamera": {
    "yon": [
     1,
     0.8,
     1.2
    ],
    "cerceve": [
     "on_ayak",
     "pim_on_ayak*",
     "pim_yukselti*",
     "yukselti",
     "durdurucu*",
     "taban"
    ]
   },
   "kamera_kaynak": "PLAN §2.1 önerisi (yel 9'un kamerası); D-vinc-t1 (R2-görsel M5): çerçeve 'gorunen'den ön yarıya (ön ayak küçük kalıyordu); kareyle doğrulandı (2026-11-01)",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 10,
   "kimlik": "adim-10",
   "baslik": "Sabit 40 dişli ve dönme aksı",
   "parcalar_satiri": "Siyah kısa pim × 2 (2780) · Taşıyıcı 5L × 1 (32316) · Mavi aks-pim × 2 (43093) · 40 dişli × 1 (3649) · Dönme aksı 4L × 1 (3705)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_tasiyici1",
      "pim_tasiyici2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    },
    {
     "parca": "32316",
     "ad": "Kalın kiriş 5L",
     "adet": 1,
     "bilesenler": [
      "tasiyici5"
     ],
     "kume": "lego",
     "yazi": "Taşıyıcı 5L × 1 (32316)"
    },
    {
     "parca": "43093",
     "ad": "Mavi aks-pim (bir ucu pim, bir ucu artı aks)",
     "adet": 2,
     "bilesenler": [
      "akspim1",
      "akspim2"
     ],
     "kume": "lego",
     "yazi": "Mavi aks-pim × 2 (43093)"
    },
    {
     "parca": "3649",
     "ad": "Technic dişli 40 diş",
     "adet": 1,
     "bilesenler": [
      "disli40"
     ],
     "kume": "lego",
     "yazi": "40 dişli × 1 (3649)"
    },
    {
     "parca": "3705",
     "ad": "Aks 4L",
     "adet": 1,
     "bilesenler": [
      "donus_aksi"
     ],
     "kume": "lego",
     "yazi": "Dönme aksı 4L × 1 (3705)"
    }
   ],
   "talimat_html": "<ol><li>Yükseltinin iki ucundan sayınca 3. deliklere üstten birer pim it. Uçtaki delik 1. sayılır.</li><li>Gri 5&#x27;lik kirişi (bundan sonra <strong>taşıyıcı</strong>) uç delikleriyle bu iki pime bastır.</li><li>Taşıyıcının 2. ve 4. deliğine birer mavi aks-pimin <strong>pim ucunu</strong> it. Artı ucu yukarıda kalsın.</li><li>40 dişliyi iki artı uca bastır. Artık dişli dönmez.</li><li>Siyah 4&#x27;lük aksı (bundan sonra <strong>dönme aksı</strong>) dişlinin ortasındaki artı delikten aşağı it. Aks alttaki ön ayağa dayanınca üstte yaklaşık 8 mm kalır.</li></ol>",
   "kontrol_html": "<p>Taşıyıcı yükseltinin tam ortasında. 40 dişliyi elle çevirmeye çalış: dönmüyor. Dönme aksı dişlinin ortasında dik duruyor. Dönme aksının ucu ile iki durdurucu aksın ucu aynı yükseklikte.</p>",
   "yanlis_html": "<p>Aks-pimin artı ucunu kirişe sokarsan 40 dişli artı uçlara oturmaz. Aks-pimi çıkar, ters çevirip yeniden it.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_tasiyici1",
    "pim_tasiyici2",
    "tasiyici5",
    "akspim1",
    "akspim2",
    "disli40",
    "donus_aksi"
   ],
   "kablolar": [],
   "giris": {
    "pim_tasiyici1": [
     0,
     20,
     0
    ],
    "pim_tasiyici2": [
     0,
     20,
     0
    ],
    "tasiyici5": [
     0,
     20,
     0
    ],
    "akspim1": [
     0,
     20,
     0
    ],
    "akspim2": [
     0,
     20,
     0
    ],
    "disli40": [
     0,
     20,
     0
    ],
    "donus_aksi": [
     0,
     20,
     0
    ]
   },
   "kamera": {
    "yon": [
     1,
     0.9,
     1.2
    ],
    "cerceve": [
     "on_ayak",
     "yukselti",
     "tasiyici5",
     "akspim*",
     "disli40",
     "donus_aksi",
     "durdurucu*"
    ]
   },
   "kamera_kaynak": "PLAN §2.1 önerisi; T4'te kareyle doğrulandı (2026-10-31; ana ve ek açılar, 1280×800); D-vinc-t1 (R2-görsel M1): ek açı 'yandan: katlar' (çizim 4'ün yönü), kareyle doğrulandı (2026-11-01)",
   "ek_kameralar": [
    {
     "ad": "yandan: katlar",
     "yon": [
      -0.55,
      0.2,
      0.84
     ],
     "cerceve": [
      "on_ayak",
      "yukselti",
      "tasiyici5",
      "akspim*",
      "disli40",
      "donus_aksi",
      "durdurucu*"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 11,
   "kimlik": "adim-11",
   "baslik": "Gövde ve dönme motoru (masada)",
   "parcalar_satiri": "Gövde 9L × 1 (40490) · Siyah kısa pim × 2 (2780) · Mavi motor × 1 · 8 dişli × 1 (3647) · Başlıklı aks 4L × 1 (87083)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "40490",
     "ad": "Kalın kiriş 9L",
     "adet": 1,
     "bilesenler": [
      "govde"
     ],
     "kume": "lego",
     "yazi": "Gövde 9L × 1 (40490)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_motor_don1",
      "pim_motor_don2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    },
    {
     "parca": "geekservo",
     "ad": "Mavi Geekservo blok DC motor (2 telli, çift yanlı çapraz aks yuvası)",
     "adet": 1,
     "bilesenler": [
      "motor_don"
     ],
     "kume": "deneyap",
     "yazi": "Mavi motor × 1"
    },
    {
     "parca": "3647",
     "ad": "Technic dişli 8 diş",
     "adet": 1,
     "bilesenler": [
      "pinyon_don"
     ],
     "kume": "lego",
     "yazi": "8 dişli × 1 (3647)"
    },
    {
     "parca": "87083",
     "ad": "Başlıklı aks 4L (durdurmalı aks)",
     "adet": 1,
     "bilesenler": [
      "aks_don"
     ],
     "kume": "lego",
     "yazi": "Başlıklı aks 4L × 1 (87083)"
    }
   ],
   "talimat_html": "<ol><li>Bu kısmı masada kurarsın, 13. adımda dönme aksına takarsın.</li><li>Gri 9&#x27;luk kirişi (bundan sonra <strong>gövde</strong>) masaya yatır. Bir ucundaki 1. ve 3. deliğe üstten birer pim it.</li><li>Bir motoru (bundan sonra <strong>dönme motoru</strong>) bu iki pime bastır. Artı yuvası aşağı, kablosu yukarı baksın.</li><li>Gövdeyi ters çevir. 8 dişliyi başlıklı aksa geçir.</li><li>Aksı aynı uçtan 2. delikten, iki pimin arasından, motorun artı yuvasına it. Aks motora yaklaşık 15 mm girer.</li><li>Gövdeyi yeniden çevir: motor üstte, 8 dişli altta kalsın.</li></ol>",
   "kontrol_html": "<p>Dönme motoru gövdeye sıkı oturdu. Motorun uzun ucu gövdenin bir yanından dışarı taşıyor. 8 dişli gövdenin altında, aksın başlığıyla gövde arasında.</p>",
   "yanlis_html": "<p>8 dişliyi sonraya bırakırsan, gövde dönme aksına oturunca onu takamazsın.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "govde",
    "pim_motor_don1",
    "pim_motor_don2",
    "motor_don",
    "pinyon_don",
    "aks_don"
   ],
   "kablolar": [],
   "giris": {
    "govde": [
     0,
     20,
     0
    ],
    "pim_motor_don1": [
     0,
     20,
     0
    ],
    "pim_motor_don2": [
     0,
     20,
     0
    ],
    "motor_don": [
     0,
     20,
     0
    ],
    "pinyon_don": [
     0,
     -20,
     0
    ],
    "aks_don": [
     0,
     -20,
     0
    ]
   },
   "kamera": {
    "yon": [
     0.8,
     -0.35,
     1
    ],
    "cerceve": [
     "govde",
     "motor_don",
     "pim_motor_don*",
     "pinyon_don",
     "aks_don"
    ]
   },
   "kamera_kaynak": "PLAN §2.1 önerisi (alttan-yandan: 8 dişli ile başlıklı aks alttan girer); T4'te kareyle doğrulandı (2026-10-31; ana ve ek açılar, 1280×800)",
   "ek_kameralar": [],
   "alt_grup": "masada kurulur, adım 13'te takılır",
   "taslak": true
  },
  {
   "no": 12,
   "kimlik": "adim-12",
   "baslik": "Kule (masada)",
   "parcalar_satiri": "Siyah kısa pim × 2 (2780) · Kule çerçevesi 7x11 × 1 (39794)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_kule1",
      "pim_kule2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    },
    {
     "parca": "39794",
     "ad": "Çerçeve 7x11 (5x9 açık)",
     "adet": 1,
     "bilesenler": [
      "kule"
     ],
     "kume": "lego",
     "yazi": "Kule çerçevesi 7x11 × 1 (39794)"
    }
   ],
   "talimat_html": "<ol><li>Motor üstte kalsın. 8 dişli altta olduğu için gövde masada düz durmaz: gövdeyi bir elinle tut.</li><li>Gövdenin motorsuz ucundan sayınca 2. ve 4. deliğe üstten birer pim it.</li><li>Koyu gri 7×11 çerçeveyi (bundan sonra <strong>kule</strong>) dik tut. Uzun kenarı yukarı uzansın.</li><li>Kulenin alt kenarında aşağı bakan 3 delik var. Ortadakini ve motor tarafındakini bu iki pime getir, kuleyi bastır.</li></ol>",
   "kontrol_html": "<p>Kule gövdenin üstünde dik duruyor. Dönme motoru kulenin dışında, gövdenin öbür ucunda.</p>",
   "yanlis_html": "",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_kule1",
    "pim_kule2",
    "kule"
   ],
   "kablolar": [],
   "giris": {
    "pim_kule1": [
     0,
     20,
     0
    ],
    "pim_kule2": [
     0,
     20,
     0
    ],
    "kule": [
     0,
     20,
     0
    ]
   },
   "kamera": {
    "yon": [
     0.8,
     -0.35,
     1
    ],
    "cerceve": [
     "govde",
     "kule",
     "pim_kule*",
     "motor_don"
    ]
   },
   "kamera_kaynak": "PLAN §2.1 önerisi [1, 0.6, 1.2]; D-vinc-t1 (R2-görsel I1): alçak yandan [1, 0.02, 1.2], masadaki grup elektroniğin üstüne binmiş görünmesin (kalabalık 0,104 -> 0,001); D-vinc-t2 (R2-görsel-t2 B1): adım 11'in yönü [0.8, -0.35, 1] (alttan-yandan): [1, 0.02, 1.2]'de kumanda kolu alt kenarda kesiliyor, Ön+Sol ve Arka+Sağ etiketleri yan yana düşüyordu; inceleyicinin ölçümü kalabalık 0, kesik parça 0, çift etiket yok, sapma <= 9°; T4 karesiyle doğrulandı (2026-11-01)",
   "ek_kameralar": [],
   "alt_grup": "masada kurulur, adım 13'te takılır",
   "taslak": true
  },
  {
   "no": 13,
   "kimlik": "adim-13",
   "baslik": "Döner kısmı dönme aksına tak",
   "parcalar_satiri": "Yeni parça yok.",
   "parcalar_ek": "Yeni parça yok.",
   "parcalar": [],
   "talimat_html": "<ol><li>Gövde, dönme motoru ve kule birlikte <strong>döner kısım</strong> olur. Onu iki elle tut.</li><li>Motorlu ucu öne, kuleyi arkaya çevir.</li><li>Gövdenin ortadaki deliğini dönme aksına geçir.</li><li>8 dişli 40 dişliye oturana dek döner kısmı hafifçe sağa sola çevirerek indir.</li></ol>",
   "kontrol_html": "<p>Gövde 40 dişlinin üstünde düz duruyor. 8 dişlinin dişleri 40 dişlinin dişlerine geçti. Döner kısmı elle yavaşça çevir: iki yanda durdurucu aksa dayanıp duruyor, tam tur dönmüyor. Dönerken dönme motorunun ve kulenin altı durdurucu aksların ucuna sürtmüyor.</p>",
   "yanlis_html": "<p>Motorlu uç arkaya bakarsa vincin kolu sonra kartın üstüne uzanır. Döner kısmı kaldır, motorlu ucu öne çevirip yeniden indir. Döner kısım durdurucuya takılmadan tam tur dönüyorsa durdurucu akslar aşağı kaymıştır. Aksları yukarı çek, alt uçları yükseltinin altıyla bir hizada olsun. Motorun ya da kulenin altı aksların ucuna sürtüyorsa aksları 1–2 mm aşağı it. Gövde yine onlara dayanır. Aksların alt ucu o zaman yükseltinin altından biraz çıkar, bu sorun değil: yalnız masaya değmesinler.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Döner kısmı çevirirken dönme motorunun üstüne hafifçe bastır. Çok zorlanıyorsa zorlama, motorun dişlileri zarar görebilir.</p>",
   "kurarken_dene_html": "",
   "yeni": [],
   "kablolar": [],
   "giris": {},
   "kamera": {
    "yon": [
     1,
     0.45,
     1.2
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "PLAN §2.1 önerisi (grup yukarıdan iner); T4'te kareyle doğrulandı (2026-10-31; ana ve ek açılar, 1280×800)",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 14,
   "kimlik": "adim-14",
   "baslik": "Kule başı: uzun pimler, karşı kol ve bom",
   "parcalar_satiri": "Uzun mavi pim × 4 (6558) · Karşı kol 9L × 2 (40490) · Bom 11L × 2 (32525)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "6558",
     "ad": "Sürtünmeli uzun pim 3L",
     "adet": 4,
     "bilesenler": [
      "pim_kule_ust0",
      "pim_kule_ust16",
      "pim_kule_ust32",
      "pim_kule_ust48"
     ],
     "kume": "lego",
     "yazi": "Uzun mavi pim × 4 (6558)"
    },
    {
     "parca": "40490",
     "ad": "Kalın kiriş 9L",
     "adet": 2,
     "bilesenler": [
      "karsi_arka",
      "karsi_on"
     ],
     "kume": "lego",
     "yazi": "Karşı kol 9L × 2 (40490)"
    },
    {
     "parca": "32525",
     "ad": "Kalın kiriş 11L",
     "adet": 2,
     "bilesenler": [
      "bom_ic_arka",
      "bom_ic_on"
     ],
     "kume": "lego",
     "yazi": "Bom 11L × 2 (32525)"
    }
   ],
   "talimat_html": "<ol><li>Döner kısma üstten bak: dönme motorunun uzun ucu gövdenin bir yanından dışarı taşar. Kulenin o yana bakan yüzüne bundan sonra <strong>motor yüzü</strong>, öbür yüzüne <strong>pim yüzü</strong> diyeceğiz.</li><li>Kulenin üst kenarında yüzden yüze geçen 4 delik var: köşeden 1., 3., 5. ve 7. delik.</li><li>Bu deliklere pim yüzünden birer uzun mavi pim it. Pimin <strong>uzun ucu</strong> (bilezikten uzak uç) önce girsin. Bilezik pim yüzünde kalır, uzun uç motor yüzünden bir delik boyu dışarı çıkar.</li><li>Pim yüzünde gri 9&#x27;luk kirişin (bundan sonra <strong>karşı kol</strong>) ucundaki 1. ve 3. deliği, dönme motorunun durduğu uçtan uzak iki pime bas. Karşı kol kuleden dışarı, motorun ters yönüne uzansın.</li><li>Beyaz 11&#x27;lik kirişin (bundan sonra <strong>bom</strong>) ucundaki 1. ve 3. deliği o uca yakın iki pime bas. Bom kuleden dışarı, dönme motorunun üstünden uzansın.</li><li>Motor yüzünde de aynısını yap: bir gri 9&#x27;luk, bir beyaz 11&#x27;lik.</li><li>Bastırırken kuleyi öbür elinle tut.</li></ol>",
   "kontrol_html": "<p>İki yüzde de iki kiriş kuleye boşluksuz dayanıyor. Mavi pimlerin bileziği pim yüzünde. Bom dönme motorunun üstünde, karşı kol kulenin öbür yanında.</p>",
   "yanlis_html": "<p>Pimi kısa ucundan itersen motor yüzünden pim çıkmaz, o yüzdeki kirişler takılmaz. Pimi çıkar, ters çevirip yeniden it.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Döner kısım aksın üstünde yalnız ağırlığıyla durur. Onu yukarı çekme, bastırırken arkasından destekle: öbür elinle karşı yüzden tut.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_kule_ust0",
    "pim_kule_ust16",
    "pim_kule_ust32",
    "pim_kule_ust48",
    "karsi_arka",
    "bom_ic_arka",
    "karsi_on",
    "bom_ic_on"
   ],
   "kablolar": [],
   "giris": {
    "pim_kule_ust0": [
     10,
     0,
     17.32
    ],
    "pim_kule_ust16": [
     10,
     0,
     17.32
    ],
    "pim_kule_ust32": [
     10,
     0,
     17.32
    ],
    "pim_kule_ust48": [
     10,
     0,
     17.32
    ],
    "karsi_arka": [
     10,
     0,
     17.32
    ],
    "bom_ic_arka": [
     10,
     0,
     17.32
    ],
    "karsi_on": [
     -10,
     0,
     -17.32
    ],
    "bom_ic_on": [
     -10,
     0,
     -17.32
    ]
   },
   "kamera": {
    "yon": [
     0.6,
     0.8,
     1
    ],
    "cerceve": [
     "govde",
     "kule",
     "motor_don",
     "pim_kule_ust*",
     "karsi_*",
     "bom_ic_*"
    ]
   },
   "kamera_kaynak": "PLAN §2.1 yönü (pim yüzü); çerçeve 'gorunen'den döner kısma daraltıldı (T3 karesi: bütün modelde kule başı küçük kalıyordu); T4'te kareyle doğrulandı (2026-10-31; ana ve ek açılar, 1280×800)",
   "ek_kameralar": [
    {
     "ad": "motor yüzü",
     "yon": [
      -0.6,
      0.8,
      -1
     ],
     "cerceve": [
      "govde",
      "kule",
      "motor_don",
      "pim_kule_ust*",
      "karsi_*",
      "bom_ic_*"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 15,
   "kimlik": "adim-15",
   "baslik": "Bom ucu ve makara",
   "parcalar_satiri": "Siyah kısa pim × 4 (2780) · Dış kiriş 11L × 2 (32525) · Burç × 2 (3713) · Makara (gri kasnak) × 1 (4185a) · Gri aks 5L × 1 (32073)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 4,
     "bilesenler": [
      "pim_bom_48_arka",
      "pim_bom_64_arka",
      "pim_bom_48_on",
      "pim_bom_64_on"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 4 (2780)"
    },
    {
     "parca": "32525",
     "ad": "Kalın kiriş 11L",
     "adet": 2,
     "bilesenler": [
      "bom_dis_arka",
      "bom_dis_on"
     ],
     "kume": "lego",
     "yazi": "Dış kiriş 11L × 2 (32525)"
    },
    {
     "parca": "3713",
     "ad": "Burç",
     "adet": 2,
     "bilesenler": [
      "uc_burc_arka",
      "uc_burc_on"
     ],
     "kume": "lego",
     "yazi": "Burç × 2 (3713)"
    },
    {
     "parca": "4185a",
     "ad": "Kasnak (kayış tekeri)",
     "adet": 1,
     "bilesenler": [
      "uc_makara"
     ],
     "kume": "lego",
     "yazi": "Makara (gri kasnak) × 1 (4185a)"
    },
    {
     "parca": "32073",
     "ad": "Aks 5L",
     "adet": 1,
     "bilesenler": [
      "uc_aks"
     ],
     "kume": "lego",
     "yazi": "Gri aks 5L × 1 (32073)"
    }
   ],
   "talimat_html": "<ol><li>Pim yüzünde bomun dış ucundaki 1. ve 3. deliğe dışarıdan birer pim it.</li><li>Yeni bir beyaz 11&#x27;liğin (bundan sonra <strong>dış kiriş</strong>) ucundaki 1. ve 3. deliği bu pimlere bas. Kiriş bomun ucundan dışarı uzansın: bom uzar.</li><li>Önce bu yüzü bitir, sonra motor yüzünde de aynısını yap.</li><li>Gri 5&#x27;lik aksı pim yüzündeki dış kirişin uç deliğine sok. Aksın ucu iki dış kirişin arasına girsin.</li><li>Bu aralıkta aksa sırayla bir burç, gri kasnak (bundan sonra <strong>makara</strong>) ve bir burç geçir.</li><li>Sonra aksı öbür dış kirişe it.</li></ol>",
   "kontrol_html": "<p>Bomun iki yüzünde de iki beyaz kiriş üç delik boyunca üst üste biniyor. Makara iki burcun arasında serbest dönüyor. Aksın iki ucu da dış kirişlerin dış yüzüyle bir hizada.</p>",
   "yanlis_html": "<p>Aksı iki dış kirişten de geçirirsen makara ile burçlar artık araya giremez. İki dış kirişi aynı anda takmaya çalışırsan pimler iki yandan birden girmez.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Döner kısmı yukarı çekme, bastırırken arkasından destekle: öbür elinle karşı yüzden tut.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_bom_48_arka",
    "pim_bom_64_arka",
    "bom_dis_arka",
    "pim_bom_48_on",
    "pim_bom_64_on",
    "bom_dis_on",
    "uc_burc_arka",
    "uc_makara",
    "uc_burc_on",
    "uc_aks"
   ],
   "kablolar": [],
   "giris": {
    "pim_bom_48_arka": [
     10,
     0,
     17.32
    ],
    "pim_bom_64_arka": [
     10,
     0,
     17.32
    ],
    "bom_dis_arka": [
     10,
     0,
     17.32
    ],
    "pim_bom_48_on": [
     -10,
     0,
     -17.32
    ],
    "pim_bom_64_on": [
     -10,
     0,
     -17.32
    ],
    "bom_dis_on": [
     -10,
     0,
     -17.32
    ],
    "uc_burc_arka": [
     0,
     20,
     0
    ],
    "uc_makara": [
     0,
     20,
     0
    ],
    "uc_burc_on": [
     0,
     20,
     0
    ],
    "uc_aks": [
     10,
     0,
     17.32
    ]
   },
   "kamera": {
    "yon": [
     -0.7,
     0.6,
     0.7
    ],
    "cerceve": [
     "bom_*",
     "uc_*",
     "pim_bom_*"
    ]
   },
   "kamera_kaynak": "PLAN §2.1 önerisi (bom ucu tarafı); T4'te kareyle doğrulandı (2026-10-31; ana ve ek açılar, 1280×800)",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 16,
   "kimlik": "adim-16",
   "baslik": "Kaldırma motoru ve 8 dişli",
   "parcalar_satiri": "Siyah kısa pim × 2 (2780) · Mavi motor × 1 · 8 dişli × 1 (3647) · Gri aks 5L × 1 (32073)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_motor_vinc1",
      "pim_motor_vinc2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    },
    {
     "parca": "geekservo",
     "ad": "Mavi Geekservo blok DC motor (2 telli, çift yanlı çapraz aks yuvası)",
     "adet": 1,
     "bilesenler": [
      "motor_vinc"
     ],
     "kume": "deneyap",
     "yazi": "Mavi motor × 1"
    },
    {
     "parca": "3647",
     "ad": "Technic dişli 8 diş",
     "adet": 1,
     "bilesenler": [
      "pinyon_vinc"
     ],
     "kume": "lego",
     "yazi": "8 dişli × 1 (3647)"
    },
    {
     "parca": "32073",
     "ad": "Aks 5L",
     "adet": 1,
     "bilesenler": [
      "aks_motor_vinc"
     ],
     "kume": "lego",
     "yazi": "Gri aks 5L × 1 (32073)"
    }
   ],
   "talimat_html": "<ol><li>Motor yüzündeki karşı kolun ortadaki (5.) deliğini bul. Onun iki yanındaki deliklere dışarıdan birer pim it.</li><li>İkinci motorun (bundan sonra <strong>kaldırma motoru</strong>) artı yuvasını ortadaki deliğe getir. Motoru iki pime bas.</li><li>Motorun kablosu dış yüzden çıksın, uzun ucu aşağıda kalsın.</li><li>8 dişliyi gri 5&#x27;lik aksın bir ucuna geçir.</li><li>Aksı pim yüzünden, 8 dişli dışarıda kalacak biçimde iki karşı koldan geçir. Ucunu motorun artı yuvasına it.</li></ol>",
   "kontrol_html": "<p>Kaldırma motoru karşı kola boşluksuz oturdu. 8 dişli pim yüzünde, karşı kolun dışında ve ona dayalı. Aksın ucu dişlinin dış yüzüyle bir hizada.</p>",
   "yanlis_html": "<p>Motorun kablo çıkan yüzünü kirişe dayarsan kablo ezilir. Motoru çıkar, öbür yüzünü kirişe dayayıp yeniden bas. Aksın ucu dişliden dışarı taşıyorsa aks motora tam girmemiştir: aksı sonuna dek it.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Döner kısmı yukarı çekme, bastırırken arkasından destekle: öbür elinle karşı yüzden tut.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_motor_vinc1",
    "pim_motor_vinc2",
    "motor_vinc",
    "pinyon_vinc",
    "aks_motor_vinc"
   ],
   "kablolar": [],
   "giris": {
    "pim_motor_vinc1": [
     -10,
     0,
     -17.32
    ],
    "pim_motor_vinc2": [
     -10,
     0,
     -17.32
    ],
    "motor_vinc": [
     -10,
     0,
     -17.32
    ],
    "pinyon_vinc": [
     10,
     0,
     17.32
    ],
    "aks_motor_vinc": [
     10,
     0,
     17.32
    ]
   },
   "kamera": {
    "yon": [
     -0.6,
     0.7,
     -1
    ],
    "cerceve": [
     "kule",
     "karsi_*",
     "bom_ic_*",
     "motor_vinc",
     "pim_motor_vinc*",
     "aks_motor_vinc",
     "pinyon_vinc"
    ]
   },
   "kamera_kaynak": "PLAN §2.1 yönü (motor yüzü); çerçeve kule başına daraltıldı (T3 karesi: 'gorunen' ile motor küçük kalıyordu); T4'te kareyle doğrulandı (2026-10-31; ana ve ek açılar, 1280×800)",
   "ek_kameralar": [
    {
     "ad": "8 dişli",
     "yon": [
      0.6,
      0.7,
      1
     ],
     "cerceve": [
      "karsi_*",
      "pinyon_vinc",
      "aks_motor_vinc",
      "motor_vinc"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 17,
   "kimlik": "adim-17",
   "baslik": "Tambur ve 24 dişli",
   "parcalar_satiri": "Tambur (gri kasnak) × 1 (4185a) · 24 dişli × 1 (3648b) · Yarım burç × 1 (32123b) · Tambur aksı 4L × 1 (3705)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "4185a",
     "ad": "Kasnak (kayış tekeri)",
     "adet": 1,
     "bilesenler": [
      "tambur"
     ],
     "kume": "lego",
     "yazi": "Tambur (gri kasnak) × 1 (4185a)"
    },
    {
     "parca": "3648b",
     "ad": "Technic dişli 24 diş",
     "adet": 1,
     "bilesenler": [
      "disli24"
     ],
     "kume": "lego",
     "yazi": "24 dişli × 1 (3648b)"
    },
    {
     "parca": "32123b",
     "ad": "Yarım burç, düz",
     "adet": 1,
     "bilesenler": [
      "tambur_burc"
     ],
     "kume": "lego",
     "yazi": "Yarım burç × 1 (32123b)"
    },
    {
     "parca": "3705",
     "ad": "Aks 4L",
     "adet": 1,
     "bilesenler": [
      "tambur_aks"
     ],
     "kume": "lego",
     "yazi": "Tambur aksı 4L × 1 (3705)"
    }
   ],
   "talimat_html": "<ol><li>Siyah 4&#x27;lük aksın (bundan sonra <strong>tambur aksı</strong>) bir ucuna önce 24 dişliyi, sonra yarım burcu geçir. 24 dişliyi burca kadar it: ikisi aksın ucunda yan yana dursun.</li><li>Aksın öbür ucunu pim yüzündeki karşı kolun dış ucundan 3. deliğine sok. Aksın ucu iki karşı kolun arasına girsin.</li><li>İkinci gri kasnağı (bundan sonra <strong>tambur</strong>) bu aralıkta aksa geçir.</li><li>Sonra aksı öbür karşı kola it.</li></ol>",
   "kontrol_html": "<p>24 dişlinin dişleri 8 dişlinin dişlerine geçti. Aksın ucu motor yüzündeki karşı kolun deliğine girdi. Tamburu elle yavaşça çevirince 8 dişli de döner.</p>",
   "yanlis_html": "<p>Aksı iki karşı koldan da geçirirsen tambur artık araya giremez. Aksı geri çek, tamburu aralıkta aksa geçir.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Döner kısmı yukarı çekme, bastırırken arkasından destekle: öbür elinle karşı yüzden tut. Tambur zor dönüyorsa zorlama, motorun dişlileri zarar görebilir.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "tambur",
    "disli24",
    "tambur_burc",
    "tambur_aks"
   ],
   "kablolar": [],
   "giris": {
    "tambur": [
     0,
     20,
     0
    ],
    "disli24": [
     10,
     0,
     17.32
    ],
    "tambur_burc": [
     10,
     0,
     17.32
    ],
    "tambur_aks": [
     10,
     0,
     17.32
    ]
   },
   "kamera": {
    "yon": [
     0.6,
     0.7,
     1
    ],
    "cerceve": [
     "karsi_*",
     "tambur*",
     "disli24",
     "pinyon_vinc",
     "motor_vinc"
    ]
   },
   "kamera_kaynak": "PLAN §2.1 önerisi (pim yüzü); T4'te kareyle doğrulandı (2026-10-31; ana ve ek açılar, 1280×800)",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 18,
   "kimlik": "adim-18",
   "baslik": "Halat, kanca ve yük",
   "parcalar_satiri": "Kanca × 1 (30395) · Mavi tuğla 2x4 × 1 (3001) · Sarı plaka 2x4 × 1 (3020). İnce ip: uzun parçası halat, kısa parçası yük ipi.",
   "parcalar_ek": "İnce ip: uzun parçası halat, kısa parçası yük ipi.",
   "parcalar": [
    {
     "parca": "30395",
     "ad": "Kanca",
     "adet": 1,
     "bilesenler": [
      "kanca"
     ],
     "kume": "lego",
     "yazi": "Kanca × 1 (30395)"
    },
    {
     "parca": "3001",
     "ad": "Tuğla 2x4 (yük)",
     "adet": 1,
     "bilesenler": [
      "yuk_tugla"
     ],
     "kume": "lego",
     "yazi": "Mavi tuğla 2x4 × 1 (3001)"
    },
    {
     "parca": "3020",
     "ad": "Plaka 2x4 (yük)",
     "adet": 1,
     "bilesenler": [
      "yuk_plaka"
     ],
     "kume": "lego",
     "yazi": "Sarı plaka 2x4 × 1 (3020)"
    }
   ],
   "talimat_html": "<ol><li>İnce ipi iki parçaya kes. Uzun parça <strong>halat</strong> olur: en az 43 cm. Kısa parça <strong>yük ipi</strong> olur: en az 13 cm. Düğümler için ikisini de birkaç cm uzun kes.</li><li>Halatın bir ucunu tamburun oluğuna dola ve düğüm at. Halatı tambura 2 tur sar.</li><li>Sararken halatı tambur ile kaldırma motorunun gri aksı arasındaki dar aralıktan geçir. Aksın dışından dolama.</li><li>Halatı bom ucundaki makaranın üstünden aşağı sarkıt. Ucuna kancayı bağla.</li><li>Sarı plakayı mavi tuğlanın üstüne bas. İkisi tek bir yük olur.</li><li>Yük ipini yükün altından geçir. İki ucunu birbirine bağla, halkayı kancaya as.</li></ol>",
   "kontrol_html": "<p>Kanca makaranın altında asılı. Yük kancada, masaya değmiyor.</p>",
   "yanlis_html": "<p>Yük masaya değiyorsa kancanın düğümünü çöz. Halatı biraz kısaltıp kancayı yeniden bağla.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> İpi çekerken döner kısmı yukarı kaldırma. Öbür elinle arkasından destekle: kuleyi tut.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "kanca",
    "yuk_tugla",
    "yuk_plaka"
   ],
   "kablolar": [
    "halat",
    "sapan"
   ],
   "giris": {
    "kanca": [
     0,
     20,
     0
    ],
    "yuk_tugla": [
     0,
     20,
     0
    ],
    "yuk_plaka": [
     0,
     20,
     0
    ]
   },
   "kamera": {
    "yon": [
     -0.8,
     0.6,
     1
    ],
    "cerceve": [
     "kanca",
     "yuk_*",
     "uc_*",
     "bom_*",
     "tambur",
     "karsi_*"
    ]
   },
   "kamera_kaynak": "PLAN §2.1 önerisi; D-vinc-t1 (R2-görsel M5): çerçeve 'gorunen'den bom, tambur ve yük bölgesine (kanca ve yük küçük kalıyordu; halat bütün); kareyle doğrulandı (2026-11-01)",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 19,
   "kimlik": "adim-19",
   "baslik": "Motor kablolarını AO ve BO'ya bağla, son kontrol",
   "parcalar_satiri": "Yeni parça yok. Kablo: motor kabloları ve erkek-erkek jumper'lar (kablolar parça sayımına girmez).",
   "parcalar_ek": "Yeni parça yok. Kablo: motor kabloları ve erkek-erkek jumper'lar (kablolar parça sayımına girmez).",
   "parcalar": [],
   "talimat_html": "<ol><li>Her motorun kablosunun ucuna 2 erkek-erkek jumper tak. Kaldırma motorunun iki jumper&#x27;ı, dönme motorununkilerden başka renkte olsun.</li><li>Jumper&#x27;ların hepsi aynı renkse kaldırma motorununkilere küçük bir bant sar. Teller birleşince hangi çiftin hangi motordan geldiğini böyle bilirsin.</li><li>Bomu sol öne çevir: resimde &quot;Sol&quot; ve &quot;Ön&quot; yazılarına bak. Üstten görmek için &quot;üstten: kablo yolu&quot; düğmesine bas. Telleri bu duruşta yerleştir.</li><li>Kaldırma motorunun tellerini kulenin motor yüzünden, karşı kol tarafındaki kenara yakın aşağı sarkıt.</li><li>Dönme motorunun tellerini motor ile kule arasından aşağı indir. Kulenin dibinde, motor yüzü boyunca öbür motorun tellerine götür ve kat.</li><li>Dönme motorunun tellerini motor yüzünde kulenin alt kenarına bir parça bantla tuttur. Gövdenin hizasına sarkmasınlar: sarkan tel, vinç dönünce durdurucu aksa takılır.</li><li>Dört teli birlikte kulenin dibinden indir. Masada, modelin sağ önünde geniş bir halka yap.</li><li>Sonra telleri tabanın sağından arkaya götür, klemenslere sağdan getir.</li><li>Kaldırma motorunun (karşı koldaki) jumper&#x27;larını M20&#x27;nin <strong>AO</strong> klemensine sok: kırmızı tele takılı jumper&#x27;ı + vidaya, siyah tele takılı jumper&#x27;ı − vidaya.</li><li>Dönme motorunun (gövdedeki) jumper&#x27;larını <strong>BO</strong> klemensine aynı biçimde sok. Bu iki teli AO&#x27;nun tellerinin arkasından, biraz daha yukarıdan geçir.</li><li>Her tel ayrı vidada olsun, metal uçları birbirine değmesin. Vidaları tornavidayla sık.</li><li>Güç yokken döner kısmı iki yana, durdurucuya dayanana dek yavaşça çevir. Hiçbir tel gerilmemeli, hiçbir tel durdurucu aks ile gövdenin arasına girmemeli.</li></ol>",
   "kontrol_html": "<p>Dört jumper dört ayrı vidada sıkı, hafifçe çekince çıkmıyor. Kaldırma motorunun jumper&#x27;ları AO&#x27;da, dönme motorununkiler BO&#x27;da. Döner kısım iki yana dönüyor, hiçbir tel gerilmiyor. Bomu sağa, sonuna dek çevir: dönme motorunun telleri kulenin dibindeki durdurucu aksa değmiyor.</p>",
   "yanlis_html": "<p>Teller kısa gelirse döner kısım dönünce klemensten çıkar. 20 cm&#x27;lik jumper yetmez, en az 30 cm&#x27;lik kullan. Bir tel durdurucu aks ile gövdenin arasına giriyorsa teli yukarı al, kulenin alt kenarına yeniden bantla.</p><p>Güç verince vinç ya da kanca ters yöne giderse gücü kes: Y kablonun USB-A fişini powerbank&#x27;tan çek. Sonra o motorun iki jumper&#x27;ının yerini değiştir. Kumanda kolunu itince yanlış motor dönüyorsa jumper&#x27;lar karışmıştır. Kumanda kolunu bir yöne itince bir motor, öbür yöne itince öbür motor dönüyorsa da öyle. Yine önce gücü kes. Her jumper&#x27;ı motoruna kadar izle, doğru klemense tak.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Döner kısmı çevirirken dönme motorunun üstüne hafifçe bastır. Çok zorlanıyorsa zorlama, motorun dişlileri zarar görebilir.</p>",
   "kurarken_dene_html": "",
   "yeni": [],
   "kablolar": [
    "kablo_motor_vinc_0",
    "kablo_motor_vinc_1",
    "kablo_motor_don_0",
    "kablo_motor_don_1"
   ],
   "giris": {},
   "kamera": {
    "yon": [
     -1,
     0.9,
     -1.1
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "PLAN §2.1 önerisi (yel 17'nin kamerası); T4'te kareyle doğrulandı (2026-10-31; ana ve ek açılar, 1280×800)",
   "ek_kameralar": [
    {
     "ad": "üstten: kablo yolu",
     "yon": [
      0.4,
      1.6,
      0.5
     ],
     "cerceve": [
      "m20",
      "v5_m20",
      "m20_cerceve",
      "kule",
      "govde",
      "on_ayak",
      "taban",
      "tabla"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 20,
   "kimlik": "adim-20",
   "baslik": "Y kablo: önce VM/GND, sonra USB-C; USB-A en son, kod yüklenince",
   "parcalar_satiri": "USB-C fişi × 1 · Powerbank × 1. USB-C fişi Y kabloyla gelir; powerbank masada durur, modele takılmaz. Kablo: Y kablonun dört kolu.",
   "parcalar_ek": "USB-C fişi Y kabloyla gelir; powerbank masada durur, modele takılmaz. Kablo: Y kablonun dört kolu.",
   "parcalar": [
    {
     "parca": "usb-c-fis",
     "ad": "USB-C fişi (Y kablonun USB-C kolunun ucu)",
     "adet": 1,
     "bilesenler": [
      "usb_fis"
     ],
     "kume": "diger",
     "yazi": "USB-C fişi × 1"
    },
    {
     "parca": "powerbank",
     "ad": "Powerbank (USB-A çıkışlı; masada, modelin arkasında; LEGO'ya bağlı değil; görsellerde Power Way QC10 boyunda)",
     "adet": 1,
     "bilesenler": [
      "powerbank"
     ],
     "kume": "diger",
     "yazi": "Powerbank × 1"
    }
   ],
   "talimat_html": "<ol><li>Powerbank&#x27;ı masaya, modelin arkasına yatır. Kiriş 2&#x27;nin ≈ 1 cm arkasında, kumanda kolunun arkasında dursun. USB-A ağzı sola, modele baksın. Gövdesi sağa doğru uzanır. Powerbank LEGO&#x27;ya takılmaz.</li><li>Y kablonun ek yerini (makaron) motor sürücü ile kumanda kolunun arasındaki boşluğa koy.</li><li>USB-A kolunu arkaya uzat: kiriş 2&#x27;nin üstünden geçer, masaya iner, powerbank&#x27;a gider. USB-A fişini powerbank&#x27;ın yanına bırak, <strong>takma</strong>. Görselde fiş powerbank&#x27;a takılı çizildi: o, kod yüklendikten sonraki son hâl.</li><li><strong>(1) Önce VM/GND:</strong> DuPont kolunu motor sürücünün üstünden geçir. Kol, iç yandaki iki klemensin (AO ile BO) arasından dış yana geçer. BO&#x27;ya giden iki motor teli bu kolun üstünden çapraz geçer: kolu bu tellerin altından geçir, telleri sıkıştırma.</li><li>Kırmızı (VM etiketli) teli M20&#x27;nin <strong>VM</strong> vidasına dıştan sok. Öbür teli (mavi ya da siyah) <strong>GND</strong> vidasına sok. M20&#x27;nin üstündeki yazıya bak. DuPont ucu klemensten dümdüz dışarı çıkar, tel arkasında küçük bir U yapıp geri döner. Vidaları tornavidayla sık. Her teli hafifçe çek, çıkmamalı. Kol gergin kalıyorsa zorlama, bir yetişkine söyle.</li><li><strong>(2) Sonra USB-C:</strong> USB-C kolunun fişini kartın USB-C ağzına arkadan tak. Kolun fazlası çerçevelerin arasındaki boşlukta gevşek bir ilmik olsun. Kodu yüklerken bu fişi bir süre çıkaracaksın; kurulumun son hâlinde fiş takılıdır.</li><li><strong>(3) Yetişkin kontrolü — USB-A henüz takılmaz:</strong> bir yetişkin kırmızı telin VM&#x27;de, öbür telin GND&#x27;de olduğunu kontrol etsin. Adım burada biter. USB-A fişini şimdi takma: önce kodu yüklersin. USB-A&#x27;yı powerbank&#x27;a takmak kod yüklendikten sonraki ilk iş. Güç o anda gelir.</li></ol>",
   "kontrol_html": "<p>Kırmızı tel VM&#x27;de, öbür tel GND&#x27;de, vidalar sıkı. İki telin metal ucu birbirine değmiyor. Y kablonun ek yeri iki modülün arasında. USB-A fişi powerbank&#x27;a takılı DEĞİL. Hiçbir kol gergin değil. Powerbank LEGO&#x27;ya değmeden masada duruyor. Bir yetişkin bağlantıyı kontrol etti.</p>",
   "yanlis_html": "<p>Telleri ters takarsan (kırmızı GND&#x27;de) USB-A takıldığı anda kısa devre olur: motor sürücü, I2C kablosu ve kart bozulabilir. Bu yüzden USB-A&#x27;dan önce bir yetişkin kontrol eder. Modeli taşırken powerbank&#x27;ı kablodan çekme: önce USB-A fişini çıkar. Yoksa yük USB-C fişine ve VM/GND vidalarına biner.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> M20&#x27;nin güç girişinde TERS KUTUP KORUMASI YOK. Kırmızı (VM etiketli) tel VM&#x27;ye, öbür tel GND&#x27;ye gider. Ters bağlarsan USB-A takıldığı anda motor sürücü, I2C kablosu ve kart bozulabilir. Sıra: önce VM/GND, sonra USB-C, en son USB-A. Bu adım yetişkin kontrolüyle biter; USB-A fişini kod yüklenmeden ve bir yetişkin kontrol etmeden powerbank&#x27;a takma.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "usb_fis",
    "powerbank"
   ],
   "kablolar": [
    "y_kablo_vm",
    "y_kablo_gnd",
    "y_kablo_usbc",
    "y_kablo_usba"
   ],
   "giris": {
    "usb_fis": [
     0,
     0,
     -20
    ],
    "powerbank": [
     0,
     20,
     0
    ]
   },
   "kamera": {
    "yon": [
     0.8,
     1.1,
     -1
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "veri_uret.py KAMERA_SITE: tasarim.json kadrajı kule üstünü ve rotoru kesiyor (F2b notu, F5a ön-sınama)",
   "ek_kameralar": [
    {
     "ad": "yakın: kablolar",
     "yon": [
      0.8,
      1.1,
      -1
     ],
     "cerceve": [
      "m20",
      "v5_m20",
      "usb_fis",
      "kart",
      "powerbank",
      "arka_kiris2",
      "y_kablo_*",
      "m26"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": true,
   "soluk": [
    "y_kablo_usba"
   ]
  }
 ],
 "envanter": [
  {
   "parca": "39794",
   "ad": "Çerçeve 7x11 (5x9 açık)",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#646464",
   "renk_ldraw": 72,
   "modelde": true,
   "ornek": "taban",
   "aracta": true,
   "kaynak": "https://brickarchitect.com/parts/39794"
  },
  {
   "parca": "2780",
   "ad": "Sürtünmeli pim 2L",
   "adet": 36,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#1B2A34",
   "renk_ldraw": 0,
   "modelde": true,
   "ornek": "pim_tabla1",
   "aracta": true,
   "kaynak": "https://brickarchitect.com/parts/2780"
  },
  {
   "parca": "tabla",
   "ad": "Tabla (3B basılı; 7×11 çerçeveye takılır, kart + breadboard taşır)",
   "adet": 1,
   "kume": "basili",
   "grup": "elektronik",
   "renk_hex": "#E2432B",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "tabla",
   "aracta": true,
   "kaynak": "yerel: arac_prototip (3B basılı tabla; reports/F1-varlik-deneyap.md)"
  },
  {
   "parca": "breadboard-400",
   "ad": "400'lük breadboard",
   "adet": 1,
   "kume": "deneyap",
   "grup": "elektronik",
   "renk_hex": "#F7F7F5",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "breadboard",
   "aracta": true,
   "kaynak": "yerel: arac_prototip (400 delikli breadboard; ağ yer tutucu)"
  },
  {
   "parca": "deneyap-mini-v2",
   "ad": "Deneyap Kart Mini v2",
   "adet": 1,
   "kume": "deneyap",
   "grup": "elektronik",
   "renk_hex": "#003737",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "kart",
   "aracta": true,
   "kaynak": "https://raw.githubusercontent.com/deneyapkart/deneyapkart-arduino-core/e12c4668506ff982ffe85ae93717cfe923d750c0/docs/DeneyapMini_PinOutEng_mpv2.0.png"
  },
  {
   "parca": "41239",
   "ad": "Kalın kiriş 13L",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#646464",
   "renk_ldraw": 72,
   "modelde": true,
   "ornek": "arka_kiris1",
   "aracta": true,
   "kaynak": "https://brickarchitect.com/parts/41239"
  },
  {
   "parca": "64179",
   "ad": "Kalın çerçeve 5x7 (3x5 açık)",
   "adet": 3,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#1B2A34",
   "renk_ldraw": 0,
   "modelde": true,
   "ornek": "m20_cerceve",
   "aracta": true,
   "kaynak": "https://brickarchitect.com/parts/64179"
  },
  {
   "parca": "modul-ara-v5",
   "ad": "Basılı ara parça (3B basılı; Deneyap modülünü 5×7 çerçeveye bağlar)",
   "adet": 2,
   "kume": "basili",
   "grup": "elektronik",
   "renk_hex": "#E2432B",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "v5_m20",
   "aracta": true,
   "kaynak": "yerel: arac_prototip (3B basılı v5 modül ara parçası; reports/F1-varlik-deneyap.md)"
  },
  {
   "parca": "motor-surucu",
   "ad": "Deneyap M20 çift kanallı motor sürücü",
   "adet": 1,
   "kume": "deneyap",
   "grup": "elektronik",
   "renk_hex": "#16181B",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "m20",
   "aracta": true,
   "kaynak": "https://docs.deneyapkart.org/tr/Moduls/Dual-Channel-Motor-Driver/Technical-Specifications"
  },
  {
   "parca": "6558",
   "ad": "Sürtünmeli uzun pim 3L",
   "adet": 4,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#1E5AA8",
   "renk_ldraw": 1,
   "modelde": true,
   "ornek": "pim_kule_ust0",
   "aracta": true,
   "kaynak": "https://brickarchitect.com/parts/6558"
  },
  {
   "parca": "kumanda",
   "ad": "Deneyap M26 kumanda kolu (joystick)",
   "adet": 1,
   "kume": "deneyap",
   "grup": "elektronik",
   "renk_hex": "#16181B",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "m26",
   "aracta": true,
   "kaynak": "https://cdn.deneyapkart.org/media/upload/userFormUpload/kaXVbIzibBxvhOGLyomgYxexJ6FWKzE2.pdf"
  },
  {
   "parca": "usb-c-fis",
   "ad": "USB-C fişi (Y kablonun USB-C kolunun ucu)",
   "adet": 1,
   "kume": "diger",
   "grup": "elektronik",
   "renk_hex": "#3A3A3A",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "usb_fis",
   "aracta": false,
   "kaynak": "https://git.cuvoodoo.info/kingkevin/qeda_library/src/branch/usb-cable-tester/connector/connector_usb-c_plug.yaml"
  },
  {
   "parca": "powerbank",
   "ad": "Powerbank (USB-A çıkışlı; masada, modelin arkasında; LEGO'ya bağlı değil; görsellerde Power Way QC10 boyunda)",
   "adet": 1,
   "kume": "diger",
   "grup": "elektronik",
   "renk_hex": "#3C3F44",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "powerbank",
   "aracta": true,
   "kaynak": "yerel: D:/Atolye/legoTasarimlar/arac_prototip/kilavuz-veri.js (araçta kafeste; Power Way QC10); Özgür kararı 2026-10-28 (notes.md \"Güç\")"
  },
  {
   "parca": "40490",
   "ad": "Kalın kiriş 9L",
   "adet": 4,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "yukselti",
   "aracta": true,
   "kaynak": "LDraw.org Parts Library: parts/40490.dat"
  },
  {
   "parca": "32316",
   "ad": "Kalın kiriş 5L",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "tasiyici5",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32316"
  },
  {
   "parca": "43093",
   "ad": "Mavi aks-pim (bir ucu pim, bir ucu artı aks)",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#1E5AA8",
   "renk_ldraw": 1,
   "modelde": true,
   "ornek": "akspim1",
   "aracta": true,
   "kaynak": "LDraw.org Parts Library: parts/43093.dat"
  },
  {
   "parca": "3705",
   "ad": "Aks 4L",
   "adet": 4,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#1B2A34",
   "renk_ldraw": 0,
   "modelde": true,
   "ornek": "donus_aksi",
   "aracta": true,
   "kaynak": "LDraw.org Parts Library: parts/3705.dat"
  },
  {
   "parca": "32123b",
   "ad": "Yarım burç, düz",
   "adet": 3,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "durdurucu_burc1",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32123"
  },
  {
   "parca": "geekservo",
   "ad": "Mavi Geekservo blok DC motor (2 telli, çift yanlı çapraz aks yuvası)",
   "adet": 2,
   "kume": "deneyap",
   "grup": "elektronik",
   "renk_hex": "#62C3E6",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "motor_don",
   "aracta": true,
   "kaynak": "https://thepihut.com/products/geekservo-lego-compatible-block-motor"
  },
  {
   "parca": "87083",
   "ad": "Başlıklı aks 4L (durdurmalı aks)",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#646464",
   "renk_ldraw": 72,
   "modelde": true,
   "ornek": "aks_don",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/87083"
  },
  {
   "parca": "3649",
   "ad": "Technic dişli 40 diş",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "disli40",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/3649"
  },
  {
   "parca": "3647",
   "ad": "Technic dişli 8 diş",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#646464",
   "renk_ldraw": 72,
   "modelde": true,
   "ornek": "pinyon_don",
   "aracta": false,
   "kaynak": "LDraw.org Parts Library: parts/3647.dat"
  },
  {
   "parca": "32525",
   "ad": "Kalın kiriş 11L",
   "adet": 4,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#F4F4F4",
   "renk_ldraw": 15,
   "modelde": true,
   "ornek": "bom_ic_on",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32525"
  },
  {
   "parca": "32073",
   "ad": "Aks 5L",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "uc_aks",
   "aracta": true,
   "kaynak": "LDraw.org Parts Library: parts/32073.dat"
  },
  {
   "parca": "4185a",
   "ad": "Kasnak (kayış tekeri)",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "uc_makara",
   "aracta": false,
   "kaynak": "LDraw.org Parts Library: parts/4185a.dat"
  },
  {
   "parca": "3713",
   "ad": "Burç",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "uc_burc_on",
   "aracta": true,
   "kaynak": "LDraw.org Parts Library: parts/3713.dat"
  },
  {
   "parca": "3648b",
   "ad": "Technic dişli 24 diş",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#1B2A34",
   "renk_ldraw": 0,
   "modelde": true,
   "ornek": "disli24",
   "aracta": false,
   "kaynak": "LDraw.org Parts Library: parts/3648b.dat"
  },
  {
   "parca": "30395",
   "ad": "Kanca",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#646464",
   "renk_ldraw": 72,
   "modelde": true,
   "ornek": "kanca",
   "aracta": false,
   "kaynak": "LDraw.org Parts Library: parts/30395.dat"
  },
  {
   "parca": "3020",
   "ad": "Plaka 2x4 (yük)",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#FAC80A",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "yuk_plaka",
   "aracta": false,
   "kaynak": "LDraw.org Parts Library: parts/3020.dat"
  },
  {
   "parca": "3001",
   "ad": "Tuğla 2x4 (yük)",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#1E5AA8",
   "renk_ldraw": 1,
   "modelde": true,
   "ornek": "yuk_tugla",
   "aracta": false,
   "kaynak": "LDraw.org Parts Library: parts/3001.dat"
  },
  {
   "parca": "i2c-kablo-jst-sh-4p-10cm",
   "ad": "I2C kablosu JST-SH 4 pin 10 cm (modülle gelir)",
   "adet": 2,
   "kume": "kablo",
   "grup": "kablo",
   "renk_hex": "#202020",
   "renk_ldraw": null,
   "modelde": false,
   "ornek": null,
   "aracta": true,
   "kaynak": "https://docs.deneyapkart.org/tr/Moduls/Dual-Channel-Motor-Driver/Technical-Specifications"
  },
  {
   "parca": "y-kablo-usb-dupont",
   "ad": "Y kablo: USB-A → USB-C + iki telli DuPont kolu (el yapımı, araçtaki); kollar ek yerinden fişin ucuna: USB-A 23–28, USB-C ≥ 9, DuPont ≥ 10 cm (erkek DuPont uçla; çıplak tel uçta ≥ 8); kırmızı DuPont teli \"VM\" etiketli (ölçülmedi)",
   "adet": 1,
   "kume": "kablo",
   "grup": "kablo",
   "renk_hex": "#3A3A3A",
   "renk_ldraw": null,
   "modelde": false,
   "ornek": null,
   "aracta": true,
   "kaynak": "yerel: D:/Atolye/legoTasarimlar/arac_prototip/kilavuz-veri.js (parça listesi + adım 15 \"Y kablo\"); reports/F1-ozet.md kısıt 20"
  },
  {
   "parca": "usb-a-usb-c-kablo",
   "ad": "USB-A → USB-C kablo (yalnız kodu yüklerken)",
   "adet": 1,
   "kume": "dis",
   "grup": "kablo",
   "renk_hex": "#3A3A3A",
   "renk_ldraw": null,
   "modelde": false,
   "ornek": null,
   "aracta": true,
   "kaynak": "yerel: D:/Atolye/Deneyap/01_deneyapGiris_dk/malzeme.md (Type-C ↔ USB kablo: sette var)"
  },
  {
   "parca": "jumper-erkek-erkek-30cm",
   "ad": "Erkek-erkek jumper, en az 30 cm (motor kablosu → M20'nin AO ve BO klemensleri)",
   "adet": 4,
   "kume": "kablo",
   "grup": "kablo",
   "renk_hex": "#C0282D",
   "renk_ldraw": null,
   "modelde": false,
   "ornek": null,
   "aracta": false,
   "kaynak": "TASLAK: yel'in 20 cm jumper'ı vinçte yetmez; çizilen yol 439-447 mm (D-vinc-t1 kablo düzeltmesinden sonra; önce 441-454) (PLAN A8, C I7, Ç7)"
  },
  {
   "parca": "ip-1mm",
   "ad": "İnce ip (yaklaşık 1 mm; halat ve yük ipi)",
   "adet": 2,
   "kume": "kablo",
   "grup": "kablo",
   "renk_hex": "#E9E3D3",
   "renk_ldraw": null,
   "modelde": false,
   "ornek": null,
   "aracta": false,
   "kaynak": "kaynak/vinc/vinc.py Y.ip (Ø1 mm; halat + sapan); Kit dışı (EK), O2 Ek B"
  }
 ],
 "ders": {
  "malzemeler": [
   {
    "parca": "39794",
    "ad": "Çerçeve 7x11 (5x9 açık)",
    "adet": 2,
    "not": "Biri taban olur, öbürü kule."
   },
   {
    "parca": "2780",
    "ad": "Sürtünmeli pim 2L",
    "adet": 36,
    "not": "Siyah kısa pim. En çok bundan var; ayrı bir kaba koy, kaybolmasın."
   },
   {
    "parca": "tabla",
    "ad": "Tabla (3B basılı; 7×11 çerçeveye takılır, kart + breadboard taşır)",
    "adet": 1,
    "not": "Araçtaki kırmızı basılı parça. Kart ve breadboard bunun üstünde durur."
   },
   {
    "parca": "breadboard-400",
    "ad": "400'lük breadboard",
    "adet": 1,
    "not": "Kart bunun üstüne takılı kalır."
   },
   {
    "parca": "deneyap-mini-v2",
    "ad": "Deneyap Kart Mini v2",
    "adet": 1,
    "not": "Vincin beyni. Kumanda kolunu okur, motorlara ne yapacaklarını söyler."
   },
   {
    "parca": "41239",
    "ad": "Kalın kiriş 13L",
    "adet": 2,
    "not": "13 delikli uzun kiriş. Elektronik tabanın arkasında kullanılır."
   },
   {
    "parca": "64179",
    "ad": "Kalın çerçeve 5x7 (3x5 açık)",
    "adet": 3,
    "not": "Siyah 5x7 çerçeve. Motor sürücünün, kumanda kolunun ve ön ayağın altında kullanılır."
   },
   {
    "parca": "modul-ara-v5",
    "ad": "Basılı ara parça (3B basılı; Deneyap modülünü 5×7 çerçeveye bağlar)",
    "adet": 2,
    "not": "Kırmızı basılı ara parça. M20 ve M26'yı çerçeveye bağlar."
   },
   {
    "parca": "motor-surucu",
    "ad": "Deneyap M20 çift kanallı motor sürücü",
    "adet": 1,
    "not": "Motorlara gücü bu verir. Kaldırma motoru AO'ya, dönme motoru BO'ya bağlanır."
   },
   {
    "parca": "6558",
    "ad": "Sürtünmeli uzun pim 3L",
    "adet": 4,
    "not": "Uzun mavi pim (3 delik boyu). Dördü de kule başında kullanılır."
   },
   {
    "parca": "kumanda",
    "ad": "Deneyap M26 kumanda kolu (joystick)",
    "adet": 1,
    "not": "Vinci bununla döndürürsün, kancayı bununla kaldırıp indirirsin."
   },
   {
    "parca": "usb-c-fis",
    "ad": "USB-C fişi (Y kablonun USB-C kolunun ucu)",
    "adet": 1,
    "not": "Ayrı bir parça değil: Y kablonun karta takılan ucu."
   },
   {
    "parca": "powerbank",
    "ad": "Powerbank (USB-A çıkışlı; masada, modelin arkasında; LEGO'ya bağlı değil; görsellerde Power Way QC10 boyunda)",
    "adet": 1,
    "not": "Masada, modelin arkasında durur; modele takılmaz. Fişi en son takılır."
   },
   {
    "parca": "40490",
    "ad": "Kalın kiriş 9L",
    "adet": 4,
    "not": "Gri 9 delikli kiriş. Yükselti, gövde ve karşı kol bundan yapılır."
   },
   {
    "parca": "32316",
    "ad": "Kalın kiriş 5L",
    "adet": 1,
    "not": "Gri 5 delikli kiriş. 40 dişliyi taşır."
   },
   {
    "parca": "43093",
    "ad": "Mavi aks-pim (bir ucu pim, bir ucu artı aks)",
    "adet": 2,
    "not": "Kitte 2 tane olup olmadığına bak; eksikse ayrıca bulunur. Pim ucu kirişe girer, artı ucu 40 dişliyi kilitler."
   },
   {
    "parca": "3705",
    "ad": "Aks 4L",
    "adet": 4,
    "not": "EK: kitte 2 tane var, 2 tane daha gerekir. Siyah 4 delik boyunda aks. Durdurucu, dönme aksı ve tambur aksı olur."
   },
   {
    "parca": "32123b",
    "ad": "Yarım burç, düz",
    "adet": 3,
    "not": "EK: kitte 1 tane var, 2 tane daha gerekir. Durdurucu aksları ve tambur aksını yerinde tutar."
   },
   {
    "parca": "geekservo",
    "ad": "Mavi Geekservo blok DC motor (2 telli, çift yanlı çapraz aks yuvası)",
    "adet": 2,
    "not": "Mavi motor. Artı biçimli deliği (artı yuvası) bir ucuna yakındır; öbür ucuna uzun uç diyoruz. Biri vinci döndürür, öbürü kancayı kaldırır."
   },
   {
    "parca": "87083",
    "ad": "Başlıklı aks 4L (durdurmalı aks)",
    "adet": 1,
    "not": "8 dişliyi dönme motoruna bağlar. Bir ucundaki başlık 8 dişliyi alttan tutar."
   },
   {
    "parca": "3649",
    "ad": "Technic dişli 40 diş",
    "adet": 1,
    "not": "Bu dişli dönmez, yerine kilitlenir. Döner kısmın 8 dişlisi onun çevresinde yürür."
   },
   {
    "parca": "3647",
    "ad": "Technic dişli 8 diş",
    "adet": 2,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Küçük dişli. Her motorun aksında bir tane olur."
   },
   {
    "parca": "32525",
    "ad": "Kalın kiriş 11L",
    "adet": 4,
    "not": "Beyaz 11 delikli kiriş. Vincin kolu (bom) bunlardan yapılır."
   },
   {
    "parca": "32073",
    "ad": "Aks 5L",
    "adet": 2,
    "not": "Kitte 2 tane olup olmadığına bak; eksikse ayrıca bulunur. Gri 5 delik boyunda aks. Bom ucunda ve kaldırma motorunda kullanılır."
   },
   {
    "parca": "4185a",
    "ad": "Kasnak (kayış tekeri)",
    "adet": 2,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Gri kasnak. Biri bom ucunda makara, öbürü ipi saran tambur olur."
   },
   {
    "parca": "3713",
    "ad": "Burç",
    "adet": 2,
    "not": "Makarayı bom ucunda ortada tutar."
   },
   {
    "parca": "3648b",
    "ad": "Technic dişli 24 diş",
    "adet": 1,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. 8 dişliyle birlikte tamburu yavaş ve güçlü çevirir."
   },
   {
    "parca": "30395",
    "ad": "Kanca",
    "adet": 1,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. İpin ucuna bağlanan kanca."
   },
   {
    "parca": "3020",
    "ad": "Plaka 2x4 (yük)",
    "adet": 1,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Sarı plaka. Tuğlanın üstüne basılır, ikisi bir yük olur."
   },
   {
    "parca": "3001",
    "ad": "Tuğla 2x4 (yük)",
    "adet": 1,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Mavi tuğla: kancanın kaldırdığı yük."
   },
   {
    "parca": "i2c-kablo-jst-sh-4p-10cm",
    "ad": "I2C kablosu JST-SH 4 pin 10 cm (modülle gelir)",
    "adet": 2,
    "not": "Modüllerle gelir. Biri kart ile M20 arasına, öbürü M20 ile M26 arasına."
   },
   {
    "parca": "y-kablo-usb-dupont",
    "ad": "Y kablo: USB-A → USB-C + iki telli DuPont kolu (el yapımı, araçtaki); kollar ek yerinden fişin ucuna: USB-A 23–28, USB-C ≥ 9, DuPont ≥ 10 cm (erkek DuPont uçla; çıplak tel uçta ≥ 8); kırmızı DuPont teli \"VM\" etiketli (ölçülmedi)",
    "adet": 1,
    "not": "Araçtaki el yapımı kablo. Üç ucu var: USB-A, USB-C ve iki telli DuPont kolu. DuPont kolu kısaysa bir yetişkin uzatır."
   },
   {
    "parca": "usb-a-usb-c-kablo",
    "ad": "USB-A → USB-C kablo (yalnız kodu yüklerken)",
    "adet": 1,
    "not": "Yalnız kodu yüklerken bilgisayar ile kart arasına."
   },
   {
    "parca": "jumper-erkek-erkek-30cm",
    "ad": "Erkek-erkek jumper, en az 30 cm (motor kablosu → M20'nin AO ve BO klemensleri)",
    "adet": 4,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. 20 cm'lik jumper bu vinçte yetmez. Her motorun iki teline birer jumper takılır."
   },
   {
    "parca": "ip-1mm",
    "ad": "İnce ip (yaklaşık 1 mm; halat ve yük ipi)",
    "adet": 2,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Tek ip iki parçaya kesilir: halat en az 43 cm, yük ipi en az 13 cm. Düğümler için birkaç cm fazla kes."
   },
   {
    "parca": null,
    "ad": "Küçük düz tornavida",
    "adet": 1,
    "not": "M20'nin VM/GND, AO ve BO klemenslerindeki vidaları sıkmak için."
   },
   {
    "parca": null,
    "ad": "Cetvel ya da mezura",
    "adet": 1,
    "not": "Adım 18'de ipi ölçmek için."
   },
   {
    "parca": null,
    "ad": "Makas",
    "adet": 1,
    "not": "Adım 18'de ipi kesmek için."
   },
   {
    "parca": null,
    "ad": "Bant",
    "adet": null,
    "not": "Adım 19'da kaldırma motorunun jumper'larını işaretlemek için. Dönme motorunun tellerini kuleye tutturmak için de."
   }
  ]
 },
 "atif_html": "<ul><li>Tasarım: bu vinç LEGO® tema projeleri için tasarlandı.</li><li>Elektronik taban ve kurulumun ilk sekiz adımı ile son adımı yel değirmeni sitesinden alındı.</li><li>Y kablo, tabla, basılı ara parça ve kart yerleşimi Deneyap robot aracından uyarlandı.</li></ul>",
 "atif_ogretmen_html": "<ul><li>Yetişkin için: sahne Blender çiziminden (<code>kaynak/vinc/vinc.blend</code>), adım tablosu ve metinler <code>simulasyon/vinc/</code> klasöründen üretildi; metinler TASLAK. Elektronik taban, 1–8. ve 20. adımların verisi ve metni ile sitenin programı yel değirmeni sitesinden (yelsite-1) alındı; değişen cümlelerin listesi <code>simulasyon/vinc/veri-rapor.json</code> dosyasında.</li><li>LEGO parça biçimleri: LDraw resmî parça kütüphanesi (LDraw.org Parts Library, güncelleme 2026-10, https://library.ldraw.org), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/); 2780, 41239, 32526, 3649 ve 3648b numaralı parçaların dosyaları ayrıca CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/). Değiştirildi: milimetreye ölçeklendi, eksenleri çevrildi, üçgenlere bölündü, normaller hesaplandı; özgün dosyaların değişiklik geçmişi LDraw kütüphanesindedir. LEGO® ve Technic, bu çalışmayı desteklemeyen, yetkilendirmeyen ve onaylamayan LEGO Group şirketlerinin ticari markalarıdır. LDraw™, James Jessiman mirasının sahip olduğu ve lisansladığı ticari markadır.</li><li>Bu çalışma bağımsız bir eğitim çalışmasıdır; Deneyap ya da T3 Vakfı tarafından hazırlanmamış, onaylanmamıştır. &quot;Deneyap&quot; ve &quot;Deneyap Kart&quot; adları üzerindeki haklar sahiplerinindir.</li></ul>",
 "kablo_rehber": {
  "i2c_1": {
   "ad": "I2C kablosu: kart ile motor sürücü",
   "renk": "#2D6FD0",
   "a": {
    "yer": "Kart, USB-C ağzının yanındaki I2C soketi",
    "uc": "Kartın I2C soketi",
    "tip": "jst"
   },
   "b": {
    "yer": "Motor sürücü (M20), karta bakan I2C soketi",
    "uc": "M20'nin ön soketi (altında)",
    "tip": "jst"
   },
   "not": "Dört ince tel tek fişte. Fiş tek yönlü girer, zorlama."
  },
  "i2c_2": {
   "ad": "I2C kablosu: motor sürücü ile kumanda kolu",
   "renk": "#2D6FD0",
   "a": {
    "yer": "Motor sürücü (M20), arkadaki I2C soketi",
    "uc": "M20'nin arka soketi (altında)",
    "tip": "jst"
   },
   "b": {
    "yer": "Kumanda kolu (M26), arkadaki I2C soketi",
    "uc": "M26'nın arka soketi (altında)",
    "tip": "jst"
   },
   "not": "Kolu yerine bastırmadan önce tak."
  },
  "y_kablo_vm": {
   "ad": "Y kablo, kırmızı tel (VM etiketli)",
   "a": {
    "yer": "Motor sürücü (M20), VM vidası",
    "uc": "VM: kırmızı tel. M20'nin üstündeki yazıya bak",
    "tip": "vida",
    "etiketli": true
   },
   "b": {
    "yer": "Y kablonun ek yeri (kollar burada birleşir)",
    "uc": "Y kablonun ek yeri: iki modülün arasında durur",
    "tip": "yok",
    "isaretsiz": true
   },
   "not": "Ters takma: M20'de ters bağlama koruması yok."
  },
  "y_kablo_gnd": {
   "ad": "Y kablo, öbür tel (siyah ya da mavi)",
   "a": {
    "yer": "Motor sürücü (M20), GND vidası",
    "uc": "GND: öbür tel. M20'nin üstündeki yazıya bak",
    "tip": "vida",
    "etiketli": true
   },
   "b": {
    "yer": "Y kablonun ek yeri (kollar burada birleşir)",
    "uc": "Y kablonun ek yeri: iki modülün arasında durur",
    "tip": "yok",
    "isaretsiz": true
   }
  },
  "y_kablo_usbc": {
   "ad": "Y kablo, USB-C kolu",
   "a": {
    "yer": "Kartın USB-C ağzı",
    "uc": "USB-C fişi kartın ağzına",
    "tip": "yok",
    "yakin": 24
   },
   "b": {
    "yer": "Y kablonun ek yeri (kollar burada birleşir)",
    "uc": "Y kablonun ek yeri: iki modülün arasında durur",
    "tip": "ek",
    "isaretsiz": true
   }
  },
  "y_kablo_usba": {
   "ad": "Y kablo, USB-A kolu (en son!)",
   "a": {
    "yer": "Y kablonun ek yeri (kollar burada birleşir)",
    "uc": "Y kablonun ek yeri: iki modülün arasında durur",
    "tip": "yok",
    "isaretsiz": true
   },
   "b": {
    "yer": "Powerbank'ın USB-A ağzı",
    "uc": "USB-A: kod yüklenince, en son takılır",
    "tip": "usb-a",
    "yakin": 30
   },
   "not": "Bu adımda takma. Kod yüklenip bir yetişkin bakınca takılır."
  },
  "kablo_motor_vinc_0": {
   "ad": "Kaldırma motoru, kırmızı jumper",
   "a": {
    "yer": "Kaldırma motorunun kırmızı teli",
    "uc": "Kaldırma motorunun kablosu: jumper'ı kırmızı tele tak",
    "tip": "yok"
   },
   "b": {
    "yer": "Motor sürücü (M20), AO klemensi, + vidası",
    "uc": "AO +: kırmızı tel bu vidaya",
    "tip": "vida"
   }
  },
  "kablo_motor_don_0": {
   "ad": "Dönme motoru, kırmızı jumper",
   "a": {
    "yer": "Dönme motorunun kırmızı teli",
    "uc": "Dönme motorunun kablosu: jumper'ı kırmızı tele tak",
    "tip": "yok"
   },
   "b": {
    "yer": "Motor sürücü (M20), BO klemensi, + vidası",
    "uc": "BO +: kırmızı tel bu vidaya",
    "tip": "vida"
   }
  },
  "kablo_motor_vinc_1": {
   "ad": "Kaldırma motoru, siyah jumper",
   "a": {
    "yer": "Kaldırma motorunun siyah teli",
    "uc": "Kaldırma motorunun kablosu: jumper'ı siyah tele tak",
    "tip": "yok"
   },
   "b": {
    "yer": "Motor sürücü (M20), AO klemensi, − vidası",
    "uc": "AO −: siyah tel bu vidaya",
    "tip": "vida"
   }
  },
  "kablo_motor_don_1": {
   "ad": "Dönme motoru, siyah jumper",
   "a": {
    "yer": "Dönme motorunun siyah teli",
    "uc": "Dönme motorunun kablosu: jumper'ı siyah tele tak",
    "tip": "yok"
   },
   "b": {
    "yer": "Motor sürücü (M20), BO klemensi, − vidası",
    "uc": "BO −: siyah tel bu vidaya",
    "tip": "vida"
   }
  }
 }
};
