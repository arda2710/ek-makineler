/* Üretildi: simulasyon/uretim/veri_uret.py 2 (D-vinc-t3, 2026-11-02) — ELLE DÜZENLEME; kaynak değişince yeniden koş:
 *   python -I -X utf8 -B uretim/veri_uret.py <model>  →  python -I -X utf8 -B uretim/model_paketle.py <model>
 * Biçim: yel-veri-1 montaj alt kümesi (yelsite-1 SOZLESME.md §3 + SOZLESME-ONERI P1/P2). Tasarım: tasarim.json md5 644479d12e9071627d3d4776cb49c834. */
/* + ortak-duzen/duzenle.mjs (kol yanda, L kirişsiz, kablo rehberi) */
window.YEL = {
 "bicim": "yel-veri-1",
 "proje": "gunes-takipcisi",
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
  "adimlar[15].kontrol_html",
  "adimlar[15].parcalar[].yazi",
  "adimlar[15].talimat_html",
  "adimlar[15].yanlis_html",
  "adimlar[16].baslik",
  "adimlar[16].kontrol_html",
  "adimlar[16].parcalar[].yazi",
  "adimlar[16].talimat_html",
  "adimlar[16].yanlis_html",
  "adimlar[17].baslik",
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
  "adimlar[19].kontrol_html",
  "adimlar[19].parcalar[].yazi",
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
  "ders.malzemeler[32123b].not",
  "ders.malzemeler[32316].not",
  "ders.malzemeler[32526].not",
  "ders.malzemeler[3647].not",
  "ders.malzemeler[3649].not",
  "ders.malzemeler[3705].not",
  "ders.malzemeler[39794].not",
  "ders.malzemeler[40490].not",
  "ders.malzemeler[41239].not",
  "ders.malzemeler[43093].not",
  "ders.malzemeler[64179].not",
  "ders.malzemeler[6558].not",
  "ders.malzemeler[87083].not",
  "ders.malzemeler[Küçük düz tornavida]",
  "ders.malzemeler[breadboard-400].not",
  "ders.malzemeler[deneyap-mini-v2].not",
  "ders.malzemeler[direnc-10k].not",
  "ders.malzemeler[geekservo].not",
  "ders.malzemeler[gunes-paneli].not",
  "ders.malzemeler[i2c-kablo-jst-sh-4p-10cm].not",
  "ders.malzemeler[jumper-disi-erkek-uzun].not",
  "ders.malzemeler[jumper-erkek-erkek-20cm].not",
  "ders.malzemeler[jumper-erkek-erkek-30cm].not",
  "ders.malzemeler[jumper-ucu].not",
  "ders.malzemeler[kumanda].not",
  "ders.malzemeler[ldr].not",
  "ders.malzemeler[modul-ara-v5].not",
  "ders.malzemeler[motor-surucu].not",
  "ders.malzemeler[powerbank].not",
  "ders.malzemeler[tabla].not",
  "ders.malzemeler[usb-a-usb-c-kablo].not",
  "ders.malzemeler[usb-c-fis].not",
  "ders.malzemeler[y-kablo-usb-dupont].not",
  "ders.malzemeler[Çift taraflı bant]",
  "envanter[32316].ad",
  "envanter[3647].ad",
  "envanter[3705].ad",
  "envanter[40490].ad",
  "envanter[43093].ad",
  "envanter[87083].ad",
  "envanter[direnc-10k].ad",
  "envanter[gunes-paneli].ad",
  "envanter[jumper-disi-erkek-uzun].ad",
  "envanter[jumper-erkek-erkek-20cm].ad",
  "envanter[jumper-erkek-erkek-30cm].ad",
  "envanter[jumper-ucu].ad",
  "envanter[ldr].ad"
 ],
 "kaynak": {
  "tasarim": {
   "yol": "tasarim.json",
   "md5": "644479d12e9071627d3d4776cb49c834",
   "bicim": "vdd-tasarim-1",
   "surum": "1"
  }
 },
 "baslik": "Güneş takipçisi",
 "giris_cumle": "LEGO® Technic parçalarıyla ışığı arayan bir güneş paneli kuracaksın. İki ışık sensörü hangi yan daha aydınlık diye bakar, motor paneli o yana çevirir.",
 "metin": {
  "hareket_acik": "Hareket açık: adımlar canlandırılır. Kapatmak için bas.",
  "hareket_kapali": "Hareket kapalı: adımlar canlandırılmaz. Açmak için bas.",
  "yazili": "Adımları paneldeki yazıdan izle ve bir yetişkine haber ver.",
  "soluk": "Kod yüklenince takılır",
  "ozet": "Güneş takipçisinin"
 },
 "ozet": {
  "boy_mm": [
   119.8,
   129.8,
   238.3
  ],
  "parca_sayisi": {
   "lego": 56,
   "basili": 3,
   "elektronik": 24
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
   "ad": "Adım 14: Panel çerçevesi",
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
   "ad": "Adım 15: Güneş paneli",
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
   "ad": "Adım 16: Gölge çubuğu",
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
   "ad": "Adım 17: İki ışık sensörü (LDR)",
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
   "ad": "Adım 18: Motor ve sensör kabloları",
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
   "ad": "Adım 19: Direnç ve atlama jumper'ları",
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
    "grup": "doner_govde_motor",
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
     -16.7846,
     52.06,
     98.9282
    ],
    "donus": [
     0,
     -60,
     90
    ],
    "adim": 11,
    "grup": "doner_govde_motor",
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
    "grup": "doner_govde_motor",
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
    "grup": "doner_govde_motor",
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
    "grup": "doner_govde_motor",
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
    "grup": "doner_govde_motor",
    "rotor": false
   },
   {
    "ad": "tasiyici",
    "parca": "39794",
    "kume": "lego",
    "renk_hex": "#F4F4F4",
    "renk_ldraw": 15,
    "konum": [
     -10.9282,
     92,
     77.0718
    ],
    "donus": [
     180,
     -30,
     90
    ],
    "adim": 14,
    "grup": "panel_tasiyici",
    "rotor": false
   },
   {
    "ad": "pim_tasiyici_kule1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -3.4641,
     68,
     82
    ],
    "donus": [
     -180,
     -30,
     -180
    ],
    "adim": 14,
    "grup": "panel_tasiyici",
    "rotor": false
   },
   {
    "ad": "pim_tasiyici_kule2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -3.4641,
     116,
     82
    ],
    "donus": [
     -180,
     -30,
     -180
    ],
    "adim": 14,
    "grup": "panel_tasiyici",
    "rotor": false
   },
   {
    "ad": "golge_cubugu",
    "parca": "32526",
    "kume": "lego",
    "renk_hex": "#FAC80A",
    "renk_ldraw": null,
    "konum": [
     -38.641,
     124,
     93.0718
    ],
    "donus": [
     0,
     -60,
     0
    ],
    "adim": 16,
    "grup": "golge_cubugu",
    "rotor": false
   },
   {
    "ad": "pim_golge1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -10.9282,
     120,
     77.0718
    ],
    "donus": [
     -180,
     -30,
     -90
    ],
    "adim": 16,
    "grup": "golge_cubugu",
    "rotor": false
   },
   {
    "ad": "pim_golge2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -2.9282,
     120,
     90.9282
    ],
    "donus": [
     -180,
     -30,
     -90
    ],
    "adim": 16,
    "grup": "golge_cubugu",
    "rotor": false
   },
   {
    "ad": "gunes_paneli",
    "parca": "gunes-paneli",
    "kume": "diger",
    "renk_hex": "#1C2A52",
    "renk_ldraw": null,
    "konum": [
     -15.4748,
     93,
     79.6968
    ],
    "donus": [
     -180,
     -30,
     -180
    ],
    "adim": 15,
    "grup": "panel",
    "rotor": false
   },
   {
    "ad": "ldr_sol",
    "parca": "ldr",
    "kume": "diger",
    "renk_hex": "#C8562E",
    "renk_ldraw": null,
    "konum": [
     -9.4904,
     122.65,
     93.5622
    ],
    "donus": [
     -180,
     -30,
     -180
    ],
    "adim": 17,
    "grup": "sensorler",
    "rotor": false
   },
   {
    "ad": "ldr_sag",
    "parca": "ldr",
    "kume": "diger",
    "renk_hex": "#C8562E",
    "renk_ldraw": null,
    "konum": [
     -24.4904,
     122.65,
     67.5814
    ],
    "donus": [
     -180,
     -30,
     -180
    ],
    "adim": 17,
    "grup": "sensorler",
    "rotor": false
   },
   {
    "ad": "direnc_sol",
    "parca": "direnc-10k",
    "kume": "diger",
    "renk_hex": "#D8B98A",
    "renk_ldraw": null,
    "konum": [
     13.97,
     26.5,
     14.15
    ],
    "donus": [
     0,
     -9.3639,
     0
    ],
    "adim": 19,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "direnc_sag",
    "parca": "direnc-10k",
    "kume": "diger",
    "renk_hex": "#D8B98A",
    "renk_ldraw": null,
    "konum": [
     13.97,
     26.5,
     24.31
    ],
    "donus": [
     0,
     -9.3639,
     0
    ],
    "adim": 19,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "kablo_bb_a0_u1",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     11.43,
     26.5,
     14.15
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 19,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "kablo_bb_a0_u2",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     11.43,
     26.5,
     6.53
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 19,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "kablo_bb_a1_u1",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     11.43,
     26.5,
     24.31
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 19,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "kablo_bb_a1_u2",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     13.97,
     26.5,
     3.99
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 19,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "kablo_bb_3v3_u1",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     23.12,
     26.5,
     -25.4
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 19,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "kablo_bb_3v3_u2",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     11.43,
     26.5,
     -26.49
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 19,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "kablo_bb_gnd_u1",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     20.58,
     26.5,
     -20.32
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 19,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "kablo_bb_gnd_u2",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     11.43,
     26.5,
     -23.95
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 19,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "uc_motor_ldr_sol_3v3",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     23.12,
     26.5,
     10.16
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 18,
    "grup": "sensorler",
    "rotor": false
   },
   {
    "ad": "uc_motor_ldr_sol_sinyal",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     8.89,
     26.5,
     14.15
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 18,
    "grup": "sensorler",
    "rotor": false
   },
   {
    "ad": "uc_motor_ldr_sag_3v3",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     23.12,
     26.5,
     20.32
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 18,
    "grup": "sensorler",
    "rotor": false
   },
   {
    "ad": "uc_motor_ldr_sag_sinyal",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     8.89,
     26.5,
     24.31
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 18,
    "grup": "sensorler",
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
    "ad": "kablo_bb_a0",
    "yol": [
     [
      11.43,
      33.5,
      14.15
     ],
     [
      11.43,
      34.6816,
      14.3055
     ],
     [
      11.43,
      35.6977,
      13.8814
     ],
     [
      11.43,
      36,
      10.34
     ],
     [
      11.43,
      35.6977,
      6.7986
     ],
     [
      11.43,
      34.6816,
      6.3745
     ],
     [
      11.43,
      33.5,
      6.53
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#E2B713",
    "adim": 19,
    "boy_mm": 11.9,
    "uc0": {
     "bilesen": "kablo_bb_a0_u1",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "kablo_bb_a0_u2",
     "nokta": "serbest"
    },
    "parca": "jumper-erkek-erkek-20cm"
   },
   {
    "ad": "kablo_bb_a1",
    "yol": [
     [
      11.43,
      33.5,
      24.31
     ],
     [
      11.407,
      34.6485,
      24.4937
     ],
     [
      11.4529,
      35.6959,
      24.127
     ],
     [
      12.7,
      38.2,
      14.15
     ],
     [
      13.9471,
      35.6959,
      4.173
     ],
     [
      13.993,
      34.6485,
      3.8063
     ],
     [
      13.97,
      33.5,
      3.99
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#2E9B48",
    "adim": 19,
    "boy_mm": 25.6,
    "uc0": {
     "bilesen": "kablo_bb_a1_u1",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "kablo_bb_a1_u2",
     "nokta": "serbest"
    },
    "parca": "jumper-erkek-erkek-20cm"
   },
   {
    "ad": "kablo_bb_3v3",
    "yol": [
     [
      23.12,
      33.5,
      -25.4
     ],
     [
      23.2642,
      34.655,
      -25.3866
     ],
     [
      22.9811,
      35.7632,
      -25.4129
     ],
     [
      19.8592,
      39.1814,
      -25.704
     ],
     [
      17.8469,
      40.3135,
      -25.8917
     ],
     [
      16.7031,
      40.3135,
      -25.9983
     ],
     [
      14.6908,
      39.1814,
      -26.186
     ],
     [
      11.5689,
      35.7632,
      -26.4771
     ],
     [
      11.2858,
      34.655,
      -26.5034
     ],
     [
      11.43,
      33.5,
      -26.49
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#C0282D",
    "adim": 19,
    "boy_mm": 19.8,
    "uc0": {
     "bilesen": "kablo_bb_3v3_u1",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "kablo_bb_3v3_u2",
     "nokta": "serbest"
    },
    "parca": "jumper-erkek-erkek-20cm"
   },
   {
    "ad": "kablo_bb_gnd",
    "yol": [
     [
      20.58,
      33.5,
      -20.32
     ],
     [
      20.6832,
      34.6408,
      -20.279
     ],
     [
      20.0904,
      36.821,
      -20.5142
     ],
     [
      16.5097,
      42.4348,
      -21.9348
     ],
     [
      15.5003,
      42.4348,
      -22.3352
     ],
     [
      14.0199,
      40.8058,
      -22.9225
     ],
     [
      11.5125,
      35.7613,
      -23.9173
     ],
     [
      11.43,
      33.5,
      -23.95
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#202020",
    "adim": 19,
    "boy_mm": 21.8,
    "uc0": {
     "bilesen": "kablo_bb_gnd_u1",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "kablo_bb_gnd_u2",
     "nokta": "serbest"
    },
    "parca": "jumper-erkek-erkek-20cm"
   },
   {
    "ad": "kablo_motor_0",
    "yol": [
     [
      -27.212,
      65.4,
      103.967
     ],
     [
      -28.509,
      64.984,
      105.936
     ],
     [
      -29.165,
      64.543,
      106.822
     ],
     [
      -29.644,
      63.547,
      107.209
     ],
     [
      -29.969,
      60.008,
      106.819
     ],
     [
      -29.995,
      58.848,
      106.524
     ],
     [
      -30.372,
      53.31,
      104.319
     ],
     [
      -30.987,
      51.421,
      102.996
     ],
     [
      -32.995,
      48.78,
      99.563
     ],
     [
      -34.69,
      47.349,
      96.736
     ],
     [
      -36.381,
      46.12,
      93.812
     ],
     [
      -38.023,
      44.975,
      90.83
     ],
     [
      -39.587,
      44.207,
      87.71
     ],
     [
      -39.421,
      43.931,
      86.579
     ],
     [
      -37.576,
      43.536,
      85.164
     ],
     [
      -34.313,
      43.235,
      83.688
     ],
     [
      -33.273,
      43.167,
      83.098
     ],
     [
      -28.149,
      43.077,
      79.996
     ],
     [
      -27.123,
      43.083,
      79.378
     ],
     [
      -21.921,
      43.154,
      76.408
     ],
     [
      -20.859,
      43.17,
      75.854
     ],
     [
      -15.334,
      43.2,
      73.564
     ],
     [
      -14.174,
      43.2,
      73.267
     ],
     [
      -7.125,
      43.2,
      71.868
     ],
     [
      -0.431,
      43.2,
      69.269
     ],
     [
      5.999,
      43.2,
      66.056
     ],
     [
      12.367,
      43.2,
      62.72
     ],
     [
      18.747,
      43.401,
      59.415
     ],
     [
      25.082,
      43.573,
      56.024
     ],
     [
      28.217,
      43.311,
      54.29
     ],
     [
      31.219,
      42.678,
      52.421
     ],
     [
      34.896,
      40.801,
      50.138
     ],
     [
      36.41,
      37.633,
      50.258
     ],
     [
      36.626,
      36.492,
      50.551
     ],
     [
      37.144,
      30.867,
      52.535
     ],
     [
      37.497,
      27.544,
      53.858
     ],
     [
      38.21,
      24.262,
      55.133
     ],
     [
      40.022,
      17.823,
      57.765
     ],
     [
      42.009,
      11.697,
      60.946
     ],
     [
      43.964,
      6.106,
      65.011
     ],
     [
      45.001,
      3.739,
      67.501
     ],
     [
      46.128,
      2.103,
      70.48
     ],
     [
      48.214,
      1.146,
      77.266
     ],
     [
      49.44,
      1.074,
      80.643
     ],
     [
      51.005,
      0.927,
      83.874
     ],
     [
      54.705,
      0.947,
      90.025
     ],
     [
      57.264,
      1,
      92.529
     ],
     [
      60.458,
      1,
      94.161
     ],
     [
      63.924,
      1,
      95.085
     ],
     [
      67.498,
      1,
      95.036
     ],
     [
      69.662,
      1,
      94.045
     ],
     [
      72.933,
      1,
      90.576
     ],
     [
      75.855,
      1,
      84.055
     ],
     [
      75.729,
      1,
      76.909
     ],
     [
      73.775,
      1,
      70.002
     ],
     [
      70.362,
      1,
      63.705
     ],
     [
      65.576,
      1,
      58.349
     ],
     [
      60.368,
      1,
      53.399
     ],
     [
      54.629,
      1,
      49.071
     ],
     [
      51.894,
      1,
      46.741
     ],
     [
      48.726,
      1,
      43.149
     ],
     [
      44.648,
      1,
      37.235
     ],
     [
      41.428,
      1,
      30.816
     ],
     [
      39.328,
      1,
      23.947
     ],
     [
      37.999,
      1,
      16.884
     ],
     [
      37.194,
      1,
      9.743
     ],
     [
      36.923,
      1,
      2.56
     ],
     [
      36.761,
      0.909,
      -4.626
     ],
     [
      36.74,
      0.681,
      -10.612
     ],
     [
      36.744,
      0.636,
      -11.81
     ],
     [
      36.781,
      0.476,
      -17.798
     ],
     [
      36.791,
      0.466,
      -18.996
     ],
     [
      36.839,
      0.643,
      -24.983
     ],
     [
      36.845,
      0.751,
      -26.176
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
      -9.242,
      1.252,
      -63.898
     ],
     [
      -12.694,
      2.212,
      -64.105
     ],
     [
      -14.767,
      3.382,
      -64.281
     ],
     [
      -15.601,
      4.234,
      -64.366
     ],
     [
      -16.605,
      6.389,
      -64.524
     ],
     [
      -17.221,
      9.92,
      -64.734
     ],
     [
      -17.374,
      11.107,
      -64.801
     ],
     [
      -17.934,
      17.06,
      -65.08
     ],
     [
      -17.982,
      18.256,
      -65.133
     ],
     [
      -18.473,
      24.212,
      -65.504
     ],
     [
      -18.64,
      25.395,
      -65.594
     ],
     [
      -19.029,
      28.886,
      -66.279
     ],
     [
      -19.256,
      30.981,
      -67.278
     ],
     [
      -20.271,
      30.492,
      -67.452
     ],
     [
      -23.795,
      27.258,
      -67.31
     ],
     [
      -24.913,
      26.859,
      -67.3
     ],
     [
      -27.3,
      27,
      -67.3
     ]
    ],
    "cap_mm": 1.6,
    "renk": "#C0282D",
    "adim": 18,
    "boy_mm": 466.7,
    "uc0": {
     "bilesen": "motor_don",
     "nokta": "kablo_cikisi"
    },
    "uc1": {
     "bilesen": "m20",
     "nokta": "AO"
    },
    "parca": "jumper-erkek-erkek-30cm"
   },
   {
    "ad": "kablo_motor_1",
    "yol": [
     [
      -26.362,
      65.4,
      105.439
     ],
     [
      -28.681,
      64.808,
      105.418
     ],
     [
      -29.584,
      64.043,
      105.37
     ],
     [
      -30.761,
      59.429,
      105.518
     ],
     [
      -30.91,
      58.238,
      105.525
     ],
     [
      -31.978,
      52.456,
      104.622
     ],
     [
      -33.453,
      49.975,
      102.522
     ],
     [
      -35.106,
      48.277,
      99.818
     ],
     [
      -37.289,
      46.567,
      95.904
     ],
     [
      -38.32,
      45.807,
      93.876
     ],
     [
      -39.876,
      44.821,
      90.789
     ],
     [
      -40.896,
      44.411,
      88.658
     ],
     [
      -41.159,
      44.02,
      86.346
     ],
     [
      -39.657,
      43.638,
      84.581
     ],
     [
      -36.481,
      43.32,
      82.925
     ],
     [
      -35.417,
      43.246,
      82.375
     ],
     [
      -30.297,
      43.088,
      79.257
     ],
     [
      -24.085,
      43.138,
      75.622
     ],
     [
      -17.597,
      43.2,
      72.517
     ],
     [
      -12.958,
      43.2,
      71.317
     ],
     [
      -10.595,
      43.2,
      70.902
     ],
     [
      -7.088,
      43.2,
      70.101
     ],
     [
      -3.711,
      43.2,
      68.862
     ],
     [
      2.801,
      43.2,
      65.797
     ],
     [
      9.181,
      43.2,
      62.464
     ],
     [
      15.569,
      43.296,
      59.149
     ],
     [
      21.913,
      43.606,
      55.764
     ],
     [
      28.213,
      43.154,
      52.343
     ],
     [
      31.194,
      42.371,
      50.488
     ],
     [
      34.025,
      40.971,
      48.801
     ],
     [
      35.657,
      39.296,
      48.392
     ],
     [
      37.325,
      34.996,
      49.545
     ],
     [
      37.569,
      33.908,
      49.989
     ],
     [
      38.599,
      28.522,
      52.419
     ],
     [
      40.341,
      22.095,
      55.145
     ],
     [
      42.213,
      15.726,
      57.924
     ],
     [
      44.18,
      9.778,
      61.45
     ],
     [
      46.188,
      4.516,
      65.906
     ],
     [
      47.304,
      2.588,
      68.722
     ],
     [
      48.387,
      1.571,
      71.988
     ],
     [
      50.555,
      1.099,
      78.826
     ],
     [
      53.678,
      0.895,
      85.301
     ],
     [
      58.029,
      0.998,
      90.974
     ],
     [
      63.479,
      1,
      93.37
     ],
     [
      64.664,
      1,
      93.55
     ],
     [
      68.163,
      1,
      92.983
     ],
     [
      71.562,
      1,
      89.654
     ],
     [
      72.791,
      1,
      87.595
     ],
     [
      74.299,
      1,
      83.063
     ],
     [
      73.795,
      1,
      75.918
     ],
     [
      71.562,
      1,
      69.087
     ],
     [
      67.676,
      1,
      63.061
     ],
     [
      62.687,
      1,
      57.875
     ],
     [
      57.279,
      1,
      53.139
     ],
     [
      51.577,
      1,
      48.749
     ],
     [
      46.776,
      1,
      43.404
     ],
     [
      42.788,
      1,
      37.416
     ],
     [
      39.653,
      1,
      30.945
     ],
     [
      37.355,
      1,
      22.877
     ],
     [
      36.108,
      1,
      15.788
     ],
     [
      35.429,
      1,
      8.625
     ],
     [
      35.257,
      1,
      3.83
     ],
     [
      35.192,
      1,
      1.431
     ],
     [
      35.061,
      0.91,
      -4.565
     ],
     [
      35.05,
      0.868,
      -5.764
     ],
     [
      35.043,
      0.637,
      -11.758
     ],
     [
      35.047,
      0.594,
      -12.957
     ],
     [
      35.09,
      0.464,
      -18.953
     ],
     [
      35.1,
      0.466,
      -20.153
     ],
     [
      35.145,
      0.746,
      -26.142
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
      -10.496,
      1.509,
      -62.259
     ],
     [
      -11.655,
      1.81,
      -62.328
     ],
     [
      -14.883,
      3.328,
      -62.584
     ],
     [
      -16.712,
      6.336,
      -62.827
     ],
     [
      -17.532,
      12.264,
      -63.162
     ],
     [
      -17.676,
      13.454,
      -63.187
     ],
     [
      -18.026,
      19.44,
      -63.193
     ],
     [
      -18.09,
      20.63,
      -63.326
     ],
     [
      -18.295,
      22.921,
      -63.983
     ],
     [
      -18.715,
      25.968,
      -65.836
     ],
     [
      -18.853,
      26.901,
      -66.576
     ],
     [
      -19.024,
      28.719,
      -68.13
     ],
     [
      -18.971,
      29.59,
      -68.952
     ],
     [
      -19.273,
      30.997,
      -70.774
     ],
     [
      -21.11,
      29.632,
      -71.102
     ],
     [
      -23.79,
      27.256,
      -70.821
     ],
     [
      -24.91,
      26.859,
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
    "adim": 18,
    "boy_mm": 468.5,
    "uc0": {
     "bilesen": "motor_don",
     "nokta": "kablo_cikisi"
    },
    "uc1": {
     "bilesen": "m20",
     "nokta": "AO"
    },
    "parca": "jumper-erkek-erkek-30cm"
   },
   {
    "ad": "kablo_motor_ldr_sol_3v3",
    "yol": [
     [
      1.8733,
      105.15,
      88.4447
     ],
     [
      2.2189,
      93.1947,
      88.2452
     ],
     [
      2.3314,
      82.4296,
      88.1802
     ],
     [
      2.3808,
      71.6638,
      88.1517
     ],
     [
      2.4325,
      66.8801,
      88.1218
     ],
     [
      2.6219,
      62.1257,
      88.0125
     ],
     [
      2.1291,
      61.0987,
      88.3261
     ],
     [
      1.3571,
      60.4396,
      88.9494
     ],
     [
      -1.5032,
      59.0006,
      90.3948
     ],
     [
      -6.5797,
      55.5124,
      84.9168
     ],
     [
      -8.5364,
      54.4542,
      82.1025
     ],
     [
      -9.7961,
      53.0462,
      79.0909
     ],
     [
      -9.1495,
      50.598,
      76.6219
     ],
     [
      -7.1023,
      48.736,
      74.3885
     ],
     [
      -1.4139,
      47.4946,
      70.2318
     ],
     [
      2.6304,
      47.1686,
      67.6963
     ],
     [
      7.7554,
      46.8765,
      64.627
     ],
     [
      17.0874,
      46.236,
      59.3058
     ],
     [
      25.6688,
      46.0851,
      55.0738
     ],
     [
      26.7354,
      46.0343,
      54.5346
     ],
     [
      29.8833,
      45.7329,
      52.8408
     ],
     [
      32.8032,
      44.9642,
      50.9193
     ],
     [
      34.2203,
      43.8697,
      49.3648
     ],
     [
      34.5699,
      43.1609,
      48.4696
     ],
     [
      34.8776,
      40.5925,
      46.0048
     ],
     [
      35.409,
      38.4557,
      45.1677
     ],
     [
      36.4531,
      36.3463,
      45.4988
     ],
     [
      38.0787,
      33.4937,
      46.9341
     ],
     [
      40.6341,
      28.9868,
      49.9208
     ],
     [
      42.4134,
      25.1283,
      52.1095
     ],
     [
      45.3021,
      15.659,
      56.3279
     ],
     [
      46.5286,
      11.6199,
      58.5734
     ],
     [
      47.8841,
      7.9373,
      61.3092
     ],
     [
      48.223,
      7.0582,
      62.0462
     ],
     [
      49.2689,
      4.6244,
      64.4625
     ],
     [
      50.3892,
      2.7079,
      67.2726
     ],
     [
      51.8283,
      1.4516,
      71.636
     ],
     [
      53.6343,
      1.1042,
      77.323
     ],
     [
      55.595,
      0.9265,
      81.6793
     ],
     [
      56.1481,
      0.907,
      82.7397
     ],
     [
      59.4823,
      0.9878,
      87.6813
     ],
     [
      62.4375,
      1,
      89.6802
     ],
     [
      63.5588,
      1,
      90.0941
     ],
     [
      65.9199,
      1,
      90.2369
     ],
     [
      68.6613,
      1,
      88.0228
     ],
     [
      70.923,
      1,
      82.5556
     ],
     [
      70.4551,
      1,
      76.6174
     ],
     [
      69.5027,
      1,
      73.1595
     ],
     [
      69.1011,
      1,
      72.0327
     ],
     [
      66.9858,
      1,
      67.7523
     ],
     [
      63.1816,
      1,
      63.1485
     ],
     [
      62.3431,
      1,
      62.2954
     ],
     [
      58.0583,
      1,
      58.1229
     ],
     [
      55.2777,
      1,
      55.856
     ],
     [
      54.3208,
      1,
      55.1381
     ],
     [
      49.5811,
      1,
      51.492
     ],
     [
      46.9921,
      1,
      49.0108
     ],
     [
      46.205,
      1,
      48.1101
     ],
     [
      43.2509,
      1,
      44.3476
     ],
     [
      40.5972,
      1,
      40.3675
     ],
     [
      39.9827,
      1,
      39.3412
     ],
     [
      37.746,
      1,
      35.1131
     ],
     [
      35.9424,
      1,
      30.6841
     ],
     [
      35.5693,
      1,
      29.5476
     ],
     [
      34.3305,
      1,
      24.9272
     ],
     [
      33.3923,
      1,
      20.2357
     ],
     [
      33.1893,
      1,
      19.0568
     ],
     [
      31.9397,
      0.8837,
      9.5725
     ],
     [
      31.8302,
      0.8578,
      8.3816
     ],
     [
      31.4971,
      0.822,
      1.2175
     ],
     [
      31.7491,
      0.9987,
      0.098
     ],
     [
      33.4277,
      1.3635,
      3.1699
     ],
     [
      34.2662,
      1.9952,
      5.3079
     ],
     [
      34.5657,
      2.7641,
      6.1559
     ],
     [
      34.7115,
      4.966,
      7.0349
     ],
     [
      34.5889,
      7.3218,
      7.4227
     ],
     [
      34.2531,
      10.8829,
      7.7071
     ],
     [
      33.8219,
      15.6301,
      8.1066
     ],
     [
      33.8667,
      21.538,
      9.0202
     ],
     [
      33.7324,
      27.448,
      9.8756
     ],
     [
      33.122,
      29.7391,
      10.1365
     ],
     [
      31.8049,
      31.7206,
      10.2487
     ],
     [
      27.9982,
      34.5773,
      10.1714
     ],
     [
      24.6067,
      35.685,
      10.16
     ],
     [
      23.418,
      35.6496,
      10.16
     ],
     [
      22.9667,
      34.6853,
      10.16
     ],
     [
      23.12,
      33.5,
      10.16
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#C0282D",
    "adim": 18,
    "boy_mm": 357.7,
    "uc0": {
     "bilesen": "ldr_sol",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "uc_motor_ldr_sol_3v3",
     "nokta": "serbest"
    },
    "parca": "jumper-disi-erkek-uzun"
   },
   {
    "ad": "kablo_motor_ldr_sol_sinyal",
    "yol": [
     [
      0.6233,
      105.15,
      86.2796
     ],
     [
      0.9459,
      94.3738,
      86.0934
     ],
     [
      1.0817,
      82.3942,
      86.015
     ],
     [
      1.1268,
      72.8097,
      85.989
     ],
     [
      1.135,
      70.4136,
      85.9843
     ],
     [
      1.1864,
      66.8207,
      85.9546
     ],
     [
      1.3554,
      62.0614,
      85.857
     ],
     [
      0.8394,
      61.051,
      86.1912
     ],
     [
      -0.823,
      59.9517,
      87.495
     ],
     [
      -2.8159,
      58.9587,
      88.2179
     ],
     [
      -4.5258,
      57.7918,
      87.0711
     ],
     [
      -7.2041,
      55.8953,
      83.5829
     ],
     [
      -8.5571,
      55.122,
      81.7639
     ],
     [
      -10.3868,
      54.0375,
      78.8712
     ],
     [
      -11.054,
      52.9909,
      76.8422
     ],
     [
      -10.3829,
      50.538,
      74.3706
     ],
     [
      -9.0819,
      49.1592,
      72.9219
     ],
     [
      -7.3397,
      48.3621,
      71.495
     ],
     [
      -3.3096,
      47.596,
      69.0294
     ],
     [
      0.9086,
      47.2266,
      66.7864
     ],
     [
      5.1749,
      46.9852,
      64.617
     ],
     [
      11.5428,
      46.5587,
      61.3106
     ],
     [
      16.8045,
      46.2432,
      58.4685
     ],
     [
      22.1059,
      46.1921,
      55.6799
     ],
     [
      30.4974,
      45.5722,
      51.1168
     ],
     [
      32.457,
      44.922,
      49.9097
     ],
     [
      33.9778,
      43.6154,
      48.6406
     ],
     [
      34.897,
      40.5908,
      47.0042
     ],
     [
      35.6747,
      38.3502,
      46.844
     ],
     [
      37.0021,
      35.1734,
      47.8408
     ],
     [
      38.657,
      31.1695,
      49.8857
     ],
     [
      40.9436,
      25.1166,
      53.0102
     ],
     [
      43.7894,
      15.5891,
      57.1762
     ],
     [
      45.054,
      11.5539,
      59.4242
     ],
     [
      46.7283,
      6.9477,
      62.864
     ],
     [
      47.0668,
      6.0882,
      63.6268
     ],
     [
      48.886,
      2.5961,
      68.1004
     ],
     [
      50.6532,
      1.2897,
      73.6394
     ],
     [
      52.5745,
      1.0707,
      79.3054
     ],
     [
      55.2594,
      0.9,
      84.6537
     ],
     [
      57.9757,
      0.9773,
      88.5886
     ],
     [
      59.7974,
      1,
      90.1334
     ],
     [
      64.228,
      1,
      91.8738
     ],
     [
      67.6879,
      1,
      91.2935
     ],
     [
      70.1851,
      1,
      88.7388
     ],
     [
      72.2689,
      1,
      84.4457
     ],
     [
      72.5206,
      1,
      78.5053
     ],
     [
      71.136,
      1,
      72.6863
     ],
     [
      68.6753,
      1,
      67.2397
     ],
     [
      64.9533,
      1,
      62.5582
     ],
     [
      57.1317,
      1,
      55.1498
     ],
     [
      56.1795,
      1,
      54.4226
     ],
     [
      49.5956,
      1,
      49.2363
     ],
     [
      47.155,
      1,
      46.6011
     ],
     [
      43.5501,
      1,
      41.82
     ],
     [
      41.0242,
      1,
      37.749
     ],
     [
      40.4472,
      1,
      36.699
     ],
     [
      38.3905,
      1,
      32.3727
     ],
     [
      36.8304,
      1,
      27.844
     ],
     [
      36.5116,
      1,
      26.6891
     ],
     [
      34.4385,
      0.9995,
      16.1129
     ],
     [
      34.2796,
      0.9924,
      14.9254
     ],
     [
      33.5113,
      0.8312,
      4.1741
     ],
     [
      33.4692,
      0.8271,
      2.9767
     ],
     [
      33.4238,
      0.8859,
      0.5823
     ],
     [
      33.572,
      1.0838,
      0.6764
     ],
     [
      34.0384,
      1.1897,
      4.2379
     ],
     [
      34.4976,
      2.4657,
      8.7597
     ],
     [
      34.3275,
      7.9108,
      10.9978
     ],
     [
      33.9312,
      13.833,
      11.8019
     ],
     [
      33.7844,
      17.371,
      12.4067
     ],
     [
      33.9368,
      19.728,
      12.8073
     ],
     [
      34.3032,
      24.4549,
      13.4971
     ],
     [
      33.5145,
      29.1058,
      14.0567
     ],
     [
      32.1272,
      31.036,
      14.2391
     ],
     [
      28.3036,
      33.9021,
      14.3517
     ],
     [
      20.7134,
      37.4373,
      14.2814
     ],
     [
      17.2796,
      38.4925,
      14.2148
     ],
     [
      13.7365,
      39.0465,
      14.1551
     ],
     [
      11.4528,
      38.4549,
      14.15
     ],
     [
      9.0545,
      35.8293,
      14.15
     ],
     [
      8.7558,
      34.6895,
      14.15
     ],
     [
      8.89,
      33.5,
      14.15
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#E2B713",
    "adim": 18,
    "boy_mm": 378.6,
    "uc0": {
     "bilesen": "ldr_sol",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "uc_motor_ldr_sol_sinyal",
     "nokta": "serbest"
    },
    "parca": "jumper-disi-erkek-uzun"
   },
   {
    "ad": "kablo_motor_ldr_sag_3v3",
    "yol": [
     [
      -13.1267,
      105.15,
      62.4639
     ],
     [
      -12.7805,
      93.1578,
      62.2639
     ],
     [
      -12.5642,
      82.3611,
      62.3794
     ],
     [
      -12.334,
      72.7693,
      62.674
     ],
     [
      -12.2905,
      71.5719,
      62.7397
     ],
     [
      -11.9977,
      66.7999,
      63.1467
     ],
     [
      -11.3685,
      62.1351,
      63.9279
     ],
     [
      -11.5684,
      60.5817,
      65.6556
     ],
     [
      -12.0488,
      59.8831,
      67.8996
     ],
     [
      -12.7168,
      58.0216,
      72.2698
     ],
     [
      -12.5982,
      56.6223,
      74.1726
     ],
     [
      -11.675,
      54.5462,
      74.8624
     ],
     [
      -10.4526,
      52.4888,
      74.811
     ],
     [
      -8.053,
      49.976,
      73.9727
     ],
     [
      -3.2727,
      48.1456,
      70.9293
     ],
     [
      4.3398,
      47.1835,
      65.1682
     ],
     [
      5.3028,
      47.106,
      64.4565
     ],
     [
      10.236,
      46.6708,
      61.0725
     ],
     [
      14.3881,
      46.2493,
      58.7048
     ],
     [
      15.4436,
      46.1925,
      58.1368
     ],
     [
      25.1051,
      45.967,
      53.3207
     ],
     [
      26.1974,
      45.924,
      52.8258
     ],
     [
      31.7302,
      45.2768,
      50.6293
     ],
     [
      32.8327,
      44.9167,
      50.3281
     ],
     [
      33.8513,
      44.3097,
      50.2025
     ],
     [
      34.5929,
      43.4179,
      50.4528
     ],
     [
      35.2148,
      41.3297,
      51.441
     ],
     [
      35.7237,
      37.9014,
      52.3818
     ],
     [
      35.9167,
      30.885,
      53.982
     ],
     [
      35.9699,
      29.7231,
      54.2769
     ],
     [
      36.3137,
      26.2883,
      55.2904
     ],
     [
      37.5763,
      20.7923,
      57.3305
     ],
     [
      37.8843,
      19.7182,
      57.7678
     ],
     [
      39.5567,
      14.486,
      60.1766
     ],
     [
      40.9115,
      10.5229,
      62.5154
     ],
     [
      41.2327,
      9.5609,
      63.1568
     ],
     [
      42.8417,
      5.0132,
      66.7102
     ],
     [
      44.3014,
      2.3648,
      70.404
     ],
     [
      44.6681,
      1.9688,
      71.475
     ],
     [
      45.6994,
      1.324,
      74.8573
     ],
     [
      47.5657,
      1.0903,
      80.5508
     ],
     [
      48.021,
      1.0654,
      81.6607
     ],
     [
      50.7461,
      0.8861,
      87.0002
     ],
     [
      53.3307,
      0.94,
      91.0386
     ],
     [
      54.0959,
      0.9626,
      91.9623
     ],
     [
      57.891,
      1,
      94.8451
     ],
     [
      63.5843,
      1,
      96.6661
     ],
     [
      64.7753,
      1,
      96.8098
     ],
     [
      69.4689,
      1,
      96.1327
     ],
     [
      73.8594,
      1,
      92.1226
     ],
     [
      74.5461,
      1,
      91.1387
     ],
     [
      77.1505,
      1,
      85.7539
     ],
     [
      77.8427,
      1,
      81.026
     ],
     [
      77.8028,
      1,
      79.8269
     ],
     [
      77.0985,
      1,
      75.0843
     ],
     [
      75.7596,
      1,
      70.478
     ],
     [
      75.3434,
      1,
      69.3526
     ],
     [
      73.2958,
      1,
      65.0182
     ],
     [
      69.6964,
      1,
      60.229
     ],
     [
      68.8893,
      1,
      59.3411
     ],
     [
      62.0596,
      1,
      52.6
     ],
     [
      61.1307,
      1,
      51.8405
     ],
     [
      55.3747,
      1,
      47.5165
     ],
     [
      52.6798,
      1,
      45.1332
     ],
     [
      51.8618,
      1,
      44.2556
     ],
     [
      48.1571,
      1,
      39.5402
     ],
     [
      45.5918,
      1,
      35.4856
     ],
     [
      45.0112,
      1,
      34.4355
     ],
     [
      42.9705,
      1,
      30.0939
     ],
     [
      41.4744,
      1,
      25.536
     ],
     [
      41.175,
      1,
      24.3741
     ],
     [
      39.3084,
      0.9917,
      13.7448
     ],
     [
      39.2247,
      0.981,
      12.5479
     ],
     [
      39.0052,
      0.8859,
      2.952
     ],
     [
      38.8274,
      0.9199,
      0.5609
     ],
     [
      38.2319,
      1.0318,
      0.2831
     ],
     [
      37.4278,
      0.9363,
      2.5389
     ],
     [
      35.3918,
      1.1664,
      10.6719
     ],
     [
      34.607,
      2.1947,
      14.0077
     ],
     [
      34.3833,
      2.9586,
      14.8994
     ],
     [
      34.037,
      6.1139,
      16.5353
     ],
     [
      33.9408,
      9.6233,
      17.3173
     ],
     [
      33.8939,
      13.1849,
      17.8375
     ],
     [
      33.8211,
      20.2676,
      19.1064
     ],
     [
      33.7403,
      27.3932,
      20.0617
     ],
     [
      33.139,
      29.6978,
      20.2933
     ],
     [
      31.83,
      31.693,
      20.4083
     ],
     [
      28.0181,
      34.567,
      20.3319
     ],
     [
      24.6178,
      35.6837,
      20.32
     ],
     [
      23.4252,
      35.6516,
      20.32
     ],
     [
      22.9663,
      34.689,
      20.32
     ],
     [
      23.12,
      33.5,
      20.32
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#C0282D",
    "adim": 18,
    "boy_mm": 373.2,
    "uc0": {
     "bilesen": "ldr_sag",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "uc_motor_ldr_sag_3v3",
     "nokta": "serbest"
    },
    "parca": "jumper-disi-erkek-uzun"
   },
   {
    "ad": "kablo_motor_ldr_sag_sinyal",
    "yol": [
     [
      -14.3767,
      105.15,
      60.2989
     ],
     [
      -14.167,
      97.9637,
      60.1301
     ],
     [
      -13.9999,
      91.9735,
      60.107
     ],
     [
      -13.7685,
      79.9912,
      60.2617
     ],
     [
      -13.4921,
      70.4157,
      60.6496
     ],
     [
      -13.3592,
      68.0318,
      60.8615
     ],
     [
      -12.6213,
      62.1797,
      61.7406
     ],
     [
      -12.6313,
      61.2133,
      62.4348
     ],
     [
      -13.2888,
      59.8999,
      65.6826
     ],
     [
      -13.6347,
      58.9805,
      67.8669
     ],
     [
      -13.8648,
      56.6714,
      71.9702
     ],
     [
      -11.7584,
      52.5327,
      72.6123
     ],
     [
      -9.3537,
      50.0104,
      71.8298
     ],
     [
      -8.3868,
      49.445,
      71.4069
     ],
     [
      -4.3834,
      48.1587,
      69.1335
     ],
     [
      0.6223,
      47.4471,
      65.9203
     ],
     [
      5.6523,
      47.03,
      62.6896
     ],
     [
      10.7989,
      46.5524,
      59.6598
     ],
     [
      14.9987,
      46.1577,
      57.3833
     ],
     [
      21.3024,
      45.884,
      53.9335
     ],
     [
      28.8523,
      45.4555,
      50.3137
     ],
     [
      31.1082,
      45.1294,
      49.5792
     ],
     [
      32.2553,
      44.8493,
      49.3837
     ],
     [
      33.3515,
      44.398,
      49.4837
     ],
     [
      34.1877,
      43.8566,
      50.1246
     ],
     [
      35.2164,
      41.8653,
      52.8864
     ],
     [
      35.5166,
      39.734,
      53.8949
     ],
     [
      35.2408,
      35.0331,
      54.7566
     ],
     [
      35.1298,
      33.8491,
      54.9059
     ],
     [
      34.8092,
      27.9385,
      55.8078
     ],
     [
      35.6273,
      22.2918,
      57.5891
     ],
     [
      38.9526,
      11.8759,
      62.4527
     ],
     [
      40.8496,
      6.1565,
      66.3698
     ],
     [
      42.2255,
      3.0555,
      69.7304
     ],
     [
      42.9772,
      2.063,
      71.7724
     ],
     [
      44.0114,
      1.3514,
      75.1347
     ],
     [
      45.8487,
      1.0953,
      80.8291
     ],
     [
      46.7738,
      1.0437,
      83.0392
     ],
     [
      51.4676,
      0.9189,
      91.3861
     ],
     [
      54.7115,
      0.9957,
      94.8913
     ],
     [
      56.7502,
      1,
      96.1456
     ],
     [
      62.3994,
      1,
      98.0931
     ],
     [
      68.3511,
      1,
      98.279
     ],
     [
      70.5933,
      1,
      97.4617
     ],
     [
      74.2045,
      1,
      94.3459
     ],
     [
      77.9862,
      1,
      88.2583
     ],
     [
      79.3764,
      1,
      83.6848
     ],
     [
      79.3077,
      1,
      77.712
     ],
     [
      77.6391,
      1,
      70.7275
     ],
     [
      75.3496,
      1,
      65.1957
     ],
     [
      71.9611,
      1,
      60.2659
     ],
     [
      67.8904,
      1,
      55.8705
     ],
     [
      62.6833,
      1,
      50.9163
     ],
     [
      56.9326,
      1,
      46.5994
     ],
     [
      54.2067,
      1,
      44.2576
     ],
     [
      53.3741,
      1,
      43.3957
     ],
     [
      49.6454,
      1,
      38.7087
     ],
     [
      47.0759,
      1,
      34.6633
     ],
     [
      46.4968,
      1,
      33.614
     ],
     [
      44.473,
      1,
      29.2709
     ],
     [
      42.7199,
      1,
      23.5452
     ],
     [
      42.4531,
      1,
      22.3767
     ],
     [
      41.1925,
      1,
      15.298
     ],
     [
      40.8954,
      0.9781,
      11.7164
     ],
     [
      40.8572,
      0.9661,
      10.5185
     ],
     [
      40.6417,
      0.9189,
      0.9362
     ],
     [
      40.206,
      1.0071,
      -0.0895
     ],
     [
      39.0604,
      0.9277,
      1.9633
     ],
     [
      38.2654,
      0.8136,
      4.2216
     ],
     [
      35.5645,
      1.1311,
      13.4008
     ],
     [
      34.6563,
      2.1334,
      16.7153
     ],
     [
      34.0715,
      4.6978,
      19.0978
     ],
     [
      33.9336,
      6.8774,
      20.0779
     ],
     [
      33.889,
      10.3335,
      21.0606
     ],
     [
      33.871,
      13.8488,
      21.8163
     ],
     [
      33.7847,
      17.3499,
      22.6269
     ],
     [
      34.1612,
      22.0577,
      23.4387
     ],
     [
      34.2872,
      25.6221,
      23.8706
     ],
     [
      33.9321,
      27.9754,
      24.1108
     ],
     [
      32.9113,
      30.1191,
      24.3214
     ],
     [
      29.3268,
      33.2599,
      24.5011
     ],
     [
      20.7193,
      37.4352,
      24.4415
     ],
     [
      18.4406,
      38.1768,
      24.3978
     ],
     [
      13.7399,
      39.0464,
      24.3152
     ],
     [
      11.4549,
      38.4561,
      24.31
     ],
     [
      9.0549,
      35.8301,
      24.31
     ],
     [
      8.7558,
      34.69,
      24.31
     ],
     [
      8.89,
      33.5,
      24.31
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#2E9B48",
    "adim": 18,
    "boy_mm": 399.1,
    "uc0": {
     "bilesen": "ldr_sag",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "uc_motor_ldr_sag_sinyal",
     "nokta": "serbest"
    },
    "parca": "jumper-disi-erkek-uzun"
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
  ],
  "rotor": {
   "bilesenler": [
    "govde",
    "pim_motor_don1",
    "pim_motor_don2",
    "motor_don",
    "pinyon_don",
    "aks_don",
    "pim_kule1",
    "pim_kule2",
    "kule",
    "tasiyici",
    "pim_tasiyici_kule1",
    "pim_tasiyici_kule2",
    "gunes_paneli",
    "golge_cubugu",
    "pim_golge1",
    "pim_golge2",
    "ldr_sol",
    "ldr_sag"
   ],
   "merkez": [
    0,
    60,
    80
   ],
   "eksen": [
    0,
    1,
    0
   ]
  }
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
   "yanlis_html": "<p>Motorlu uç arkaya bakarsa panel sonra kartın üstüne bakar. Döner kısmı kaldır, motorlu ucu öne çevirip yeniden indir. Döner kısım durdurucuya takılmadan tam tur dönüyorsa durdurucu akslar aşağı kaymıştır. Aksları yukarı çek, alt uçları yükseltinin altıyla bir hizada olsun. Motorun ya da kulenin altı aksların ucuna sürtüyorsa aksları 1–2 mm aşağı it. Gövde yine onlara dayanır. Aksların alt ucu o zaman yükseltinin altından biraz çıkar, bu sorun değil: yalnız masaya değmesinler.</p>",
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
   "baslik": "Panel çerçevesi",
   "parcalar_satiri": "Siyah kısa pim × 2 (2780) · Panel çerçevesi 7x11 × 1 (39794)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_tasiyici_kule1",
      "pim_tasiyici_kule2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    },
    {
     "parca": "39794",
     "ad": "Çerçeve 7x11 (5x9 açık)",
     "adet": 1,
     "bilesenler": [
      "tasiyici"
     ],
     "kume": "lego",
     "yazi": "Panel çerçevesi 7x11 × 1 (39794)"
    }
   ],
   "talimat_html": "<ol><li>Kulenin motor tarafına bakan uzun kenarında, alt ve üst yarıda birer delik seç. Her birine yan taraftan bir pim it. Pimlerin yarısı dışarıda kalsın.</li><li>Beyaz 7×11 çerçeveyi (bundan sonra <strong>panel çerçevesi</strong>) uzun kenarı dikey tutarak bu iki pime bastır.</li><li>Çerçeve kuleden yukarıya doğru yaklaşık bir delik boyu taşar. Bu taşan yer ışık sensörlerine yer açar.</li></ol>",
   "kontrol_html": "<p>Panel çerçevesi kuleye boşluksuz dayanıyor ve dik duruyor. Döner kısmı elle çevir: çerçeve kulenin yanında sallanmıyor.</p>",
   "yanlis_html": "<p>Pimleri çok içeri itersen çerçeve oturmaz. Pimlerin yarısı dışarıda kalmalı. Çerçeve sallanıyorsa pimleri çıkarıp yeniden it.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Döner kısım aksın üstünde yalnız ağırlığıyla durur. Onu yukarı çekme, bastırırken arkasından destekle: öbür elinle karşı yüzden tut.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_tasiyici_kule1",
    "pim_tasiyici_kule2",
    "tasiyici"
   ],
   "kablolar": [],
   "giris": {
    "pim_tasiyici_kule1": [
     -17.32,
     0,
     10
    ],
    "pim_tasiyici_kule2": [
     -17.32,
     0,
     10
    ],
    "tasiyici": [
     -17.32,
     0,
     10
    ]
   },
   "kamera": {
    "yon": [
     -1.266,
     0.45,
     -0.1928
    ],
    "cerceve": [
     "kule",
     "tasiyici",
     "pim_tasiyici_kule*",
     "govde",
     "motor_don"
    ]
   },
   "kamera_kaynak": "gunes: kamera değeri ilk öneri (D-gunes, 2026-12-14); s çerçevesi -> dünya, teta -150; kareyle doğrulanır",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 15,
   "kimlik": "adim-15",
   "baslik": "Güneş paneli",
   "parcalar_satiri": "Mini güneş paneli × 1",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "gunes-paneli",
     "ad": "Mini güneş paneli (yaklaşık 80 x 52 mm, 5-6 V)",
     "adet": 1,
     "bilesenler": [
      "gunes_paneli"
     ],
     "kume": "diger",
     "yazi": "Mini güneş paneli × 1"
    }
   ],
   "talimat_html": "<ol><li>Panelin arkasına çift taraflı bandı iki ince şerit hâlinde yapıştır.</li><li>Paneli koyu mavi hücreli yüzü motor tarafına bakacak biçimde panel çerçevesinin ortasına yapıştır. Uzun kenarı yatay olsun.</li><li>Panel çerçeveden iki yana eşit taşsın. Üst kenarı çerçevenin üst kenarından aşağıda kalsın: üstte sensörlere yer var.</li><li>Bastırıp biraz bekle.</li></ol>",
   "kontrol_html": "<p>Panel çerçevenin ortasında ve iki yana eşit taşıyor. Sıkı yapıştı, oynamıyor. Üst kenarında sensörler için boş yer var.</p>",
   "yanlis_html": "<p>Panel yamuk yapıştıysa yavaşça sök ve yeniden yapıştır. Bant yapışmazsa yüzeyi sil, yeni bant kullan.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "gunes_paneli"
   ],
   "kablolar": [],
   "giris": {
    "gunes_paneli": [
     -17.32,
     0,
     10
    ]
   },
   "kamera": {
    "yon": [
     -1.091,
     0.3,
     0.1103
    ],
    "cerceve": [
     "tasiyici",
     "gunes_paneli",
     "kule",
     "golge_cubugu"
    ]
   },
   "kamera_kaynak": "gunes: kamera değeri ilk öneri (D-gunes, 2026-12-14); s çerçevesi -> dünya, teta -150; kareyle doğrulanır",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 16,
   "kimlik": "adim-16",
   "baslik": "Gölge çubuğu",
   "parcalar_satiri": "Siyah kısa pim × 2 (2780) · Gölge çubuğu (L kiriş) × 1 (32526)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_golge1",
      "pim_golge2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    },
    {
     "parca": "32526",
     "ad": "Kalın L kiriş 3x5",
     "adet": 1,
     "bilesenler": [
      "golge_cubugu"
     ],
     "kume": "lego",
     "yazi": "Gölge çubuğu (L kiriş) × 1 (32526)"
    }
   ],
   "talimat_html": "<ol><li>Panel çerçevesinin üst kenarında, ortada yan yana iki delik var. Her birine yukarıdan bir pim it.</li><li>L kirişi (bundan sonra <strong>gölge çubuğu</strong>) yatay tut. Uzun kolu öne, panelin baktığı yöne uzansın.</li><li>Çubuğun köşesindeki deliği ve kısa koldaki uç deliği iki pime yukarıdan bastır.</li></ol>",
   "kontrol_html": "<p>Gölge çubuğu yatay duruyor. Uzun kolu panelin önüne doğru uzanıyor. Pimlerde sallanmıyor.</p>",
   "yanlis_html": "<p>Uzun kol arkaya bakarsa çubuk işe yaramaz: ışık yandan gelince gölgesi sensöre düşmez. Çubuğu çıkarıp çevir.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_golge1",
    "pim_golge2",
    "golge_cubugu"
   ],
   "kablolar": [],
   "giris": {
    "pim_golge1": [
     0,
     20,
     0
    ],
    "pim_golge2": [
     0,
     20,
     0
    ],
    "golge_cubugu": [
     0,
     20,
     0
    ]
   },
   "kamera": {
    "yon": [
     -1.141,
     0.8,
     0.0237
    ],
    "cerceve": [
     "tasiyici",
     "golge_cubugu",
     "pim_golge*",
     "gunes_paneli"
    ]
   },
   "kamera_kaynak": "gunes: kamera değeri ilk öneri (D-gunes, 2026-12-14); s çerçevesi -> dünya, teta -150; kareyle doğrulanır",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 17,
   "kimlik": "adim-17",
   "baslik": "İki ışık sensörü (LDR)",
   "parcalar_satiri": "LDR ışık sensörü × 2",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "ldr",
     "ad": "LDR ışık sensörü (5 mm)",
     "adet": 2,
     "bilesenler": [
      "ldr_sol",
      "ldr_sag"
     ],
     "kume": "diger",
     "yazi": "LDR ışık sensörü × 2"
    }
   ],
   "talimat_html": "<ol><li>İki küçük çift taraflı bant parçası kes.</li><li>İlk LDR&#x27;yi (bundan sonra <strong>sol LDR</strong>) panel çerçevesinin üst kenarına, gölge çubuğunun bir yanına yapıştır. Çizgili yüzü öne, panelin baktığı yöne baksın.</li><li>İkinci LDR&#x27;yi (<strong>sağ LDR</strong>) çubuğun öbür yanına yapıştır. Çubuk ikisinin tam ortasında kalsın.</li><li>Sol ve sağ, panelin arkasında durup ışığa bakan birinin soluna ve sağına göredir.</li><li>Bacakları yukarı çıkıp geriye kıvrılsın. İki bacak birbirine değmesin.</li></ol>",
   "kontrol_html": "<p>İki LDR de aynı yöne bakıyor. Gölge çubuğundan eşit uzaklıktalar. Panelin önünü kapatmıyorlar. Bacaklar birbirine değmiyor.</p>",
   "yanlis_html": "<p>LDR arkaya bakarsa ışığı görmez. Yavaşça sök, çevirip yeniden yapıştır. Bacaklar birbirine değerse okuma bozulur: aralarını aç.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "ldr_sol",
    "ldr_sag"
   ],
   "kablolar": [],
   "giris": {
    "ldr_sol": [
     -17.32,
     0,
     10
    ],
    "ldr_sag": [
     -17.32,
     0,
     10
    ]
   },
   "kamera": {
    "yon": [
     -1.016,
     0.5,
     0.2402
    ],
    "cerceve": [
     "tasiyici",
     "ldr_*",
     "golge_cubugu",
     "gunes_paneli"
    ]
   },
   "kamera_kaynak": "gunes: kamera değeri ilk öneri (D-gunes, 2026-12-14); s çerçevesi -> dünya, teta -150; kareyle doğrulanır",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 18,
   "kimlik": "adim-18",
   "baslik": "Motor ve sensör kabloları",
   "parcalar_satiri": "Jumper ucu × 4. Kablo: motor jumper'ları ve LDR jumper'ları (kablolar parça sayımına girmez).",
   "parcalar_ek": "Kablo: motor jumper'ları ve LDR jumper'ları (kablolar parça sayımına girmez).",
   "parcalar": [
    {
     "parca": "jumper-ucu",
     "ad": "Jumper ucu (kablonun breadboard'a giren ucu)",
     "adet": 4,
     "bilesenler": [
      "uc_motor_ldr_sol_3v3",
      "uc_motor_ldr_sol_sinyal",
      "uc_motor_ldr_sag_3v3",
      "uc_motor_ldr_sag_sinyal"
     ],
     "kume": "diger",
     "yazi": "Jumper ucu × 4"
    }
   ],
   "talimat_html": "<ol><li>Motorun iki teline birer uzun erkek-erkek jumper tak.</li><li>Her LDR&#x27;nin iki bacağına birer dişi-erkek jumper&#x27;ın dişi ucunu tak. Toplam dört jumper.</li><li>Altı teli panel çerçevesinin arkasından, kulenin yanından aşağı indir. Tellerin hepsi dönen kısımla birlikte hareket eder.</li><li>Telleri kulenin alt kenarında bir parça bantla tuttur. Gövdenin hizasına sarkmasınlar: sarkan tel, döner kısım dönünce durdurucu aksa takılır.</li><li>Telleri tabanın yanındaki halkadan geçirip breadboard ile M20&#x27;nin yanına getir.</li><li>Motorun kırmızı tele takılı jumper&#x27;ını M20&#x27;nin <strong>AO</strong> klemensindeki + vidaya, siyah tele takılı jumper&#x27;ını − vidaya sok. Vidaları tornavidayla sık.</li><li>Sol LDR&#x27;nin kırmızı jumper&#x27;ını breadboard&#x27;ın kırmızı çizgili (+) rayına tak. Sarı jumper&#x27;ını, kartın ön ucunun önündeki bir satıra tak. Bu satır <strong>sol sinyal</strong> olur.</li><li>Sağ LDR&#x27;nin kırmızı jumper&#x27;ını da + rayına tak. Yeşil jumper&#x27;ını sol sinyal satırından dört delik ileri tak. Bu satır <strong>sağ sinyal</strong> olur.</li></ol>",
   "kontrol_html": "<p>AO&#x27;da iki jumper sıkı. Her LDR&#x27;den iki tel çıkıyor: biri + rayında, öbürü kendi satırında. Güç yokken döner kısmı iki yana, durdurucuya dayanana dek yavaşça çevir: hiçbir tel gerilmiyor, durdurucu aksa değmiyor.</p>",
   "yanlis_html": "<p>Teller kısa gelirse döner kısım dönünce jumper çıkar: en az 30 cm&#x27;lik motor jumper&#x27;ı kullan. Güç verince panel ışıktan kaçıyorsa gücü kes ve AO&#x27;daki iki jumper&#x27;ın yerini değiştir.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Döner kısmı çevirirken motorun üstüne hafifçe bastır. Çok zorlanıyorsa zorlama, motorun dişlileri zarar görebilir.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "uc_motor_ldr_sol_3v3",
    "uc_motor_ldr_sol_sinyal",
    "uc_motor_ldr_sag_3v3",
    "uc_motor_ldr_sag_sinyal"
   ],
   "kablolar": [
    "kablo_motor_0",
    "kablo_motor_1",
    "kablo_motor_ldr_sol_3v3",
    "kablo_motor_ldr_sol_sinyal",
    "kablo_motor_ldr_sag_3v3",
    "kablo_motor_ldr_sag_sinyal"
   ],
   "giris": {
    "uc_motor_ldr_sol_3v3": [
     0,
     20,
     0
    ],
    "uc_motor_ldr_sol_sinyal": [
     0,
     20,
     0
    ],
    "uc_motor_ldr_sag_3v3": [
     0,
     20,
     0
    ],
    "uc_motor_ldr_sag_sinyal": [
     0,
     20,
     0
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
   "kamera_kaynak": "gunes: kamera değeri ilk öneri (D-gunes, 2026-12-14); s çerçevesi -> dünya, teta -150; kareyle doğrulanır",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 19,
   "kimlik": "adim-19",
   "baslik": "Direnç ve atlama jumper'ları",
   "parcalar_satiri": "Direnç 10k × 2 · Jumper ucu × 8. Kablo: breadboard'dan karta giden kısa jumper'lar (kablolar parça sayımına girmez).",
   "parcalar_ek": "Kablo: breadboard'dan karta giden kısa jumper'lar (kablolar parça sayımına girmez).",
   "parcalar": [
    {
     "parca": "direnc-10k",
     "ad": "Direnç 10k",
     "adet": 2,
     "bilesenler": [
      "direnc_sol",
      "direnc_sag"
     ],
     "kume": "diger",
     "yazi": "Direnç 10k × 2"
    },
    {
     "parca": "jumper-ucu",
     "ad": "Jumper ucu (kablonun breadboard'a giren ucu)",
     "adet": 8,
     "bilesenler": [
      "kablo_bb_a0_u1",
      "kablo_bb_a0_u2",
      "kablo_bb_a1_u1",
      "kablo_bb_a1_u2",
      "kablo_bb_3v3_u1",
      "kablo_bb_3v3_u2",
      "kablo_bb_gnd_u1",
      "kablo_bb_gnd_u2"
     ],
     "kume": "diger",
     "yazi": "Jumper ucu × 8"
    }
   ],
   "talimat_html": "<ol><li>10k direncin (kahverengi, siyah, turuncu çizgili) bir bacağını sol sinyal satırına, öbür bacağını breadboard&#x27;ın mavi çizgili (GND) rayına tak.</li><li>İkinci 10k direnci aynı biçimde sağ sinyal satırı ile GND rayı arasına tak.</li><li>Kısa bir jumper ile sol sinyal satırını kartın <strong>A0</strong> pinine bağla.</li><li>Başka bir jumper ile sağ sinyal satırını kartın <strong>A1</strong> pinine bağla.</li><li>Bir jumper ile + rayını kartın <strong>3V3</strong> pinine bağla.</li><li>Son jumper ile GND rayını kartın <strong>GND</strong> pinine bağla.</li></ol>",
   "kontrol_html": "<p>Her sinyal satırında üç şey var: LDR&#x27;nin teli, direnç ve karta giden jumper. + rayı 3V3&#x27;e, GND rayı GND&#x27;ye gidiyor. Kartın A0 ve A1 pinlerinde birer jumper var.</p>",
   "yanlis_html": "<p>Direnç GND rayı yerine + rayına girerse okuma hep aynı çıkar. Direncin bir bacağı satırın dışında kalırsa sensör okunmaz. Jumper&#x27;ları ve bacakları yeniden kontrol et.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "direnc_sol",
    "direnc_sag",
    "kablo_bb_a0_u1",
    "kablo_bb_a0_u2",
    "kablo_bb_a1_u1",
    "kablo_bb_a1_u2",
    "kablo_bb_3v3_u1",
    "kablo_bb_3v3_u2",
    "kablo_bb_gnd_u1",
    "kablo_bb_gnd_u2"
   ],
   "kablolar": [
    "kablo_bb_a0",
    "kablo_bb_a1",
    "kablo_bb_3v3",
    "kablo_bb_gnd"
   ],
   "giris": {
    "direnc_sol": [
     0,
     20,
     0
    ],
    "direnc_sag": [
     0,
     20,
     0
    ],
    "kablo_bb_a0_u1": [
     0,
     20,
     0
    ],
    "kablo_bb_a0_u2": [
     0,
     20,
     0
    ],
    "kablo_bb_a1_u1": [
     0,
     20,
     0
    ],
    "kablo_bb_a1_u2": [
     0,
     20,
     0
    ],
    "kablo_bb_3v3_u1": [
     0,
     20,
     0
    ],
    "kablo_bb_3v3_u2": [
     0,
     20,
     0
    ],
    "kablo_bb_gnd_u1": [
     0,
     20,
     0
    ],
    "kablo_bb_gnd_u2": [
     0,
     20,
     0
    ]
   },
   "kamera": {
    "yon": [
     0.45,
     1.6,
     0.3
    ],
    "cerceve": [
     "breadboard",
     "kart",
     "direnc_*",
     "kablo_bb_*",
     "uc_motor_ldr_*"
    ]
   },
   "kamera_kaynak": "gunes: kamera değeri ilk öneri (D-gunes, 2026-12-14); s çerçevesi -> dünya, teta -150; kareyle doğrulanır",
   "ek_kameralar": [],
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
   "talimat_html": "<ol><li>Powerbank&#x27;ı masaya, modelin arkasına yatır. Kiriş 2&#x27;nin ≈ 1 cm arkasında, kumanda kolunun arkasında dursun. USB-A ağzı sola, modele baksın. Gövdesi sağa doğru uzanır. Powerbank LEGO&#x27;ya takılmaz.</li><li>Y kablonun ek yerini (makaron) motor sürücü ile kumanda kolunun arasındaki boşluğa koy.</li><li>USB-A kolunu arkaya uzat: kiriş 2&#x27;nin üstünden geçer, masaya iner, powerbank&#x27;a gider. USB-A fişini powerbank&#x27;ın yanına bırak, <strong>takma</strong>. Görselde fiş powerbank&#x27;a takılı çizildi: o, kod yüklendikten sonraki son hâl.</li><li><strong>(1) Önce VM/GND:</strong> DuPont kolunu motor sürücünün üstünden geçir. Kol, iç yandaki iki klemensin (AO ile BO) arasından dış yana geçer.</li><li>Kırmızı (VM etiketli) teli M20&#x27;nin <strong>VM</strong> vidasına dıştan sok. Öbür teli (mavi ya da siyah) <strong>GND</strong> vidasına sok. M20&#x27;nin üstündeki yazıya bak. DuPont ucu klemensten dümdüz dışarı çıkar, tel arkasında küçük bir U yapıp geri döner. Vidaları tornavidayla sık. Her teli hafifçe çek, çıkmamalı. Kol gergin kalıyorsa zorlama, bir yetişkine söyle.</li><li><strong>(2) Sonra USB-C:</strong> USB-C kolunun fişini kartın USB-C ağzına arkadan tak. Kolun fazlası çerçevelerin arasındaki boşlukta gevşek bir ilmik olsun. Kodu yüklerken bu fişi bir süre çıkaracaksın; kurulumun son hâlinde fiş takılıdır.</li><li><strong>(3) Yetişkin kontrolü — USB-A henüz takılmaz:</strong> bir yetişkin kırmızı telin VM&#x27;de, öbür telin GND&#x27;de olduğunu kontrol etsin. Adım burada biter. USB-A fişini şimdi takma: önce kodu yüklersin. USB-A&#x27;yı powerbank&#x27;a takmak kod yüklendikten sonraki ilk iş. Güç o anda gelir.</li></ol>",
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
   "adet": 3,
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
   "adet": 34,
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
   "parca": "32526",
   "ad": "Kalın L kiriş 3x5",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "golge_cubugu",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32526"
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
   "adet": 2,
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
   "adet": 3,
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
   "adet": 2,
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
   "adet": 1,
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
   "adet": 1,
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
   "parca": "gunes-paneli",
   "ad": "Mini güneş paneli (yaklaşık 80 x 52 mm, 5-6 V)",
   "adet": 1,
   "kume": "diger",
   "grup": "elektronik",
   "renk_hex": "#1C2A52",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "gunes_paneli",
   "aracta": false,
   "kaynak": "EK: hazır mini güneş paneli (satın alınır; ~80x52 mm, 5-6 V). Ağ: cizim/gunes.py (gunes_paneli)"
  },
  {
   "parca": "ldr",
   "ad": "LDR ışık sensörü (5 mm)",
   "adet": 2,
   "kume": "diger",
   "grup": "elektronik",
   "renk_hex": "#C8562E",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "ldr_sol",
   "aracta": false,
   "kaynak": "EK: 5 mm LDR (satın alınır). Ağ: cizim/gunes.py (ldr)"
  },
  {
   "parca": "direnc-10k",
   "ad": "Direnç 10k",
   "adet": 2,
   "kume": "diger",
   "grup": "elektronik",
   "renk_hex": "#D8B98A",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "direnc_sol",
   "aracta": false,
   "kaynak": "EK: 10k direnç (satın alınır). Ağ: cizim/gunes.py (direnc)"
  },
  {
   "parca": "jumper-ucu",
   "ad": "Jumper ucu (kablonun breadboard'a giren ucu)",
   "adet": 12,
   "kume": "diger",
   "grup": "elektronik",
   "renk_hex": "#1A1A1A",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "kablo_bb_a0_u1",
   "aracta": true,
   "kaynak": "Jumper telinin ucu (ayrı parça değil). Ağ: cizim/gunes.py (pin_ucu)"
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
   "ad": "Erkek-erkek jumper, en az 30 cm (motor kablosu → M20'nin AO klemensleri)",
   "adet": 2,
   "kume": "kablo",
   "grup": "kablo",
   "renk_hex": "#C0282D",
   "renk_ldraw": null,
   "modelde": false,
   "ornek": null,
   "aracta": false,
   "kaynak": "TASLAK: motor kablosu 30 cm'lik erkek-erkek jumper (vinçle aynı yol)"
  },
  {
   "parca": "jumper-disi-erkek-uzun",
   "ad": "Dişi-erkek jumper, en az 40 cm (LDR → breadboard)",
   "adet": 4,
   "kume": "kablo",
   "grup": "kablo",
   "renk_hex": "#C0282D",
   "renk_ldraw": null,
   "modelde": false,
   "ornek": null,
   "aracta": false,
   "kaynak": "TASLAK: LDR'lerin dişi uçlu jumper'ı; uzunluk çizilen yola göre (en az 40 cm)"
  },
  {
   "parca": "jumper-erkek-erkek-20cm",
   "ad": "Erkek-erkek jumper, 20 cm",
   "adet": 4,
   "kume": "kablo",
   "grup": "kablo",
   "renk_hex": "#E2B713",
   "renk_ldraw": null,
   "modelde": false,
   "ornek": null,
   "aracta": true,
   "kaynak": "kitteki jumper takımı (breadboard atlamaları)"
  }
 ],
 "ders": {
  "malzemeler": [
   {
    "parca": "39794",
    "ad": "Çerçeve 7x11 (5x9 açık)",
    "adet": 3,
    "not": "EK: kitte 2 tane var, 1 tane daha gerekir. Biri taban, biri kule, biri panel taşıyıcısı olur."
   },
   {
    "parca": "2780",
    "ad": "Sürtünmeli pim 2L",
    "adet": 34,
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
    "not": "Sistemin beyni. İki ışık sensörünü okur, motora ne yapacağını söyler."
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
    "not": "Motora gücü bu verir. Motor AO klemenslerine bağlanır."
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
    "parca": "32526",
    "ad": "Kalın L kiriş 3x5",
    "adet": 1,
    "not": "L biçimli kiriş. Gölge çubuğu olur."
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
    "adet": 2,
    "not": "Gri 9 delikli kiriş. Yükselti ve gövde bundan yapılır."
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
    "adet": 3,
    "not": "EK: kitte 2 tane var, 1 tane daha gerekir. Siyah 4 delik boyunda aks. Durdurucu ve dönme aksı olur."
   },
   {
    "parca": "32123b",
    "ad": "Yarım burç, düz",
    "adet": 2,
    "not": "EK: kitte 1 tane var, 1 tane daha gerekir. Durdurucu aksları yerinde tutar."
   },
   {
    "parca": "geekservo",
    "ad": "Mavi Geekservo blok DC motor (2 telli, çift yanlı çapraz aks yuvası)",
    "adet": 1,
    "not": "Mavi motor. Güneş panelini sağa sola çevirir. Artı biçimli deliği (artı yuvası) bir ucuna yakındır; öbür ucuna uzun uç diyoruz."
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
    "adet": 1,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Küçük dişli. Her motorun aksında bir tane olur."
   },
   {
    "parca": "gunes-paneli",
    "ad": "Mini güneş paneli (yaklaşık 80 x 52 mm, 5-6 V)",
    "adet": 1,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Işığı toplayan panel. Çift taraflı bantla taşıyıcıya yapışır."
   },
   {
    "parca": "ldr",
    "ad": "LDR ışık sensörü (5 mm)",
    "adet": 2,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Üstüne ışık düştükçe elektriği daha kolay geçirir. Biri sol, biri sağ görür."
   },
   {
    "parca": "direnc-10k",
    "ad": "Direnç 10k",
    "adet": 2,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Sensörün okuması için gerekir. Kahverengi, siyah, turuncu çizgili."
   },
   {
    "parca": "jumper-ucu",
    "ad": "Jumper ucu (kablonun breadboard'a giren ucu)",
    "adet": 12,
    "not": "Ayrı bir parça değil: jumper telinin ucu."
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
    "ad": "Erkek-erkek jumper, en az 30 cm (motor kablosu → M20'nin AO klemensleri)",
    "adet": 2,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Motorun iki teline birer jumper takılır."
   },
   {
    "parca": "jumper-disi-erkek-uzun",
    "ad": "Dişi-erkek jumper, en az 40 cm (LDR → breadboard)",
    "adet": 4,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Dişi ucu LDR'nin bacağına, erkek ucu breadboard'a takılır. Dört tane gerekir."
   },
   {
    "parca": "jumper-erkek-erkek-20cm",
    "ad": "Erkek-erkek jumper, 20 cm",
    "adet": 4,
    "not": "Breadboard'dan karta kısa atlamalar için. Kitte vardır."
   },
   {
    "parca": null,
    "ad": "Çift taraflı bant",
    "adet": 1,
    "not": "Güneş panelini ve LDR'leri taşıyıcıya yapıştırmak için. Dönen kısmın tellerini kule dibine tutturmak için de bir parça bant."
   },
   {
    "parca": null,
    "ad": "Küçük düz tornavida",
    "adet": 1,
    "not": "M20'nin VM/GND ve AO klemenslerindeki vidaları sıkmak için."
   }
  ]
 },
 "atif_html": "<ul><li>Tasarım: bu güneş takipçisi LEGO® tema projeleri için tasarlandı.</li><li>Elektronik taban, kurulumun ilk sekiz adımı ve son adım yel değirmeni sitesinden alındı.</li><li>Dönen taban ve gövde vinç projesinden alındı.</li></ul>",
 "atif_ogretmen_html": "<ul><li>Yetişkin için: sahne Blender çiziminden (<code>Güneş Takipçisi/cizim/gunes.blend</code>), adım tablosu ve metinler <code>Güneş Takipçisi/site-calisma/</code> klasöründen üretildi; metinler TASLAK. Elektronik taban, 1–8. ve 20. adımların verisi ve metni ile sitenin programı yel değirmeni sitesinden (yelsite-1) alındı; değişen cümlelerin listesi <code>veri-rapor.json</code> dosyasında.</li><li>LEGO parça biçimleri: LDraw resmî parça kütüphanesi (LDraw.org Parts Library, güncelleme 2026-10, https://library.ldraw.org), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/); 2780, 41239, 32526 ve 3649 numaralı parçaların dosyaları ayrıca CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/). Değiştirildi: milimetreye ölçeklendi, eksenleri çevrildi, üçgenlere bölündü, normaller hesaplandı; özgün dosyaların değişiklik geçmişi LDraw kütüphanesindedir. LEGO® ve Technic, bu çalışmayı desteklemeyen, yetkilendirmeyen ve onaylamayan LEGO Group şirketlerinin ticari markalarıdır. LDraw™, James Jessiman mirasının sahip olduğu ve lisansladığı ticari markadır.</li><li>Bu çalışma bağımsız bir eğitim çalışmasıdır; Deneyap ya da T3 Vakfı tarafından hazırlanmamış, onaylanmamıştır. &quot;Deneyap&quot; ve &quot;Deneyap Kart&quot; adları üzerindeki haklar sahiplerinindir.</li></ul>",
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
  "kablo_motor_0": {
   "ad": "Motor, kırmızı jumper",
   "a": {
    "yer": "Motorun kırmızı teli",
    "uc": "Motorun kablosu: jumper'ı kırmızı tele tak",
    "tip": "yok"
   },
   "b": {
    "yer": "Motor sürücü (M20), AO klemensi, + vidası",
    "uc": "AO +: kırmızı tel bu vidaya",
    "tip": "vida"
   }
  },
  "kablo_motor_1": {
   "ad": "Motor, siyah jumper",
   "a": {
    "yer": "Motorun siyah teli",
    "uc": "Motorun kablosu: jumper'ı siyah tele tak",
    "tip": "yok"
   },
   "b": {
    "yer": "Motor sürücü (M20), AO klemensi, − vidası",
    "uc": "AO −: siyah tel bu vidaya",
    "tip": "vida"
   }
  },
  "kablo_motor_ldr_sol_3v3": {
   "ad": "Sol LDR, kırmızı jumper",
   "a": {
    "yer": "Sol LDR'nin bir bacağı",
    "uc": "Sol LDR: birinci bacak",
    "tip": "yok"
   },
   "b": {
    "yer": "Breadboard, kırmızı çizgili + sırası",
    "uc": "+ sırası (3V3)",
    "tip": "yok"
   }
  },
  "kablo_motor_ldr_sol_sinyal": {
   "ad": "Sol LDR, sarı jumper",
   "a": {
    "yer": "Sol LDR'nin öbür bacağı",
    "uc": "Sol LDR: ikinci bacak",
    "tip": "yok"
   },
   "b": {
    "yer": "Breadboard, sol sinyal satırı",
    "uc": "Sol sinyal satırı (A0'a gider)",
    "tip": "yok"
   }
  },
  "kablo_motor_ldr_sag_3v3": {
   "ad": "Sağ LDR, kırmızı jumper",
   "a": {
    "yer": "Sağ LDR'nin bir bacağı",
    "uc": "Sağ LDR: birinci bacak",
    "tip": "yok"
   },
   "b": {
    "yer": "Breadboard, kırmızı çizgili + sırası",
    "uc": "+ sırası (3V3)",
    "tip": "yok"
   }
  },
  "kablo_motor_ldr_sag_sinyal": {
   "ad": "Sağ LDR, yeşil jumper",
   "a": {
    "yer": "Sağ LDR'nin öbür bacağı",
    "uc": "Sağ LDR: ikinci bacak",
    "tip": "yok"
   },
   "b": {
    "yer": "Breadboard, sağ sinyal satırı",
    "uc": "Sağ sinyal satırı (A1'e gider)",
    "tip": "yok"
   }
  },
  "kablo_bb_a0": {
   "ad": "Sol sinyal jumper'ı (sarı)",
   "a": {
    "yer": "Breadboard, sol sinyal satırı",
    "uc": "Sol sinyal satırı",
    "tip": "yok"
   },
   "b": {
    "yer": "Kartın A0 pini",
    "uc": "Kart: A0",
    "tip": "yok"
   }
  },
  "kablo_bb_a1": {
   "ad": "Sağ sinyal jumper'ı (yeşil)",
   "a": {
    "yer": "Breadboard, sağ sinyal satırı",
    "uc": "Sağ sinyal satırı",
    "tip": "yok"
   },
   "b": {
    "yer": "Kartın A1 pini",
    "uc": "Kart: A1",
    "tip": "yok"
   }
  },
  "kablo_bb_3v3": {
   "ad": "Artı jumper'ı (kırmızı)",
   "a": {
    "yer": "Breadboard, kırmızı çizgili + sırası",
    "uc": "+ sırası (3V3)",
    "tip": "yok"
   },
   "b": {
    "yer": "Kartın 3V3 pini",
    "uc": "Kart: 3V3",
    "tip": "yok"
   }
  },
  "kablo_bb_gnd": {
   "ad": "Eksi jumper'ı (siyah)",
   "a": {
    "yer": "Breadboard, mavi çizgili − sırası",
    "uc": "− sırası (GND)",
    "tip": "yok"
   },
   "b": {
    "yer": "Kartın GND pini",
    "uc": "Kart: GND",
    "tip": "yok"
   }
  }
 }
};
