/* Üretildi: simulasyon/uretim/veri_uret.py 2 (D-vinc-t3, 2026-11-02) — ELLE DÜZENLEME; kaynak değişince yeniden koş:
 *   python -I -X utf8 -B uretim/veri_uret.py <model>  →  python -I -X utf8 -B uretim/model_paketle.py <model>
 * Biçim: yel-veri-1 montaj alt kümesi (yelsite-1 SOZLESME.md §3 + SOZLESME-ONERI P1/P2). Tasarım: tasarim.json md5 6dfebc9124dfd26284b2d92896cafc8d. */
/* + ortak-duzen/duzenle.mjs (kol yanda, L kirişsiz, kablo rehberi) */
window.YEL = {
 "bicim": "yel-veri-1",
 "proje": "donme-dolap",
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
  "adimlar[14].baslik",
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
  "adimlar[18].talimat_html",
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
  "ders.malzemeler[32278].not",
  "ders.malzemeler[32523].not",
  "ders.malzemeler[32525].not",
  "ders.malzemeler[32526].not",
  "ders.malzemeler[3647].not",
  "ders.malzemeler[3649].not",
  "ders.malzemeler[3705].not",
  "ders.malzemeler[3713].not",
  "ders.malzemeler[39794].not",
  "ders.malzemeler[40490].not",
  "ders.malzemeler[41239].not",
  "ders.malzemeler[64179].not",
  "ders.malzemeler[6558].not",
  "ders.malzemeler[87083].not",
  "ders.malzemeler[Küçük düz tornavida]",
  "ders.malzemeler[aks-basili].not",
  "ders.malzemeler[breadboard-400].not",
  "ders.malzemeler[deneyap-mini-v2].not",
  "ders.malzemeler[geekservo].not",
  "ders.malzemeler[i2c-kablo-jst-sh-4p-10cm].not",
  "ders.malzemeler[jumper-erkek-erkek-20cm].not",
  "ders.malzemeler[kabin-basili-b].not",
  "ders.malzemeler[kabin-basili].not",
  "ders.malzemeler[kumanda].not",
  "ders.malzemeler[modul-ara-v5].not",
  "ders.malzemeler[motor-surucu].not",
  "ders.malzemeler[powerbank].not",
  "ders.malzemeler[tabla].not",
  "ders.malzemeler[usb-c-fis].not",
  "ders.malzemeler[y-kablo-usb-dupont].not",
  "envanter[32278].ad",
  "envanter[32523].ad",
  "envanter[3647].ad",
  "envanter[3705].ad",
  "envanter[3713].ad",
  "envanter[40490].ad",
  "envanter[aks-basili].ad",
  "envanter[kabin-basili-b].ad",
  "envanter[kabin-basili].ad"
 ],
 "kaynak": {
  "tasarim": {
   "yol": "tasarim.json",
   "md5": "6dfebc9124dfd26284b2d92896cafc8d",
   "bicim": "vdd-tasarim-1",
   "surum": "1"
  }
 },
 "baslik": "Dönme dolap",
 "giris_cumle": "LEGO® Technic parçalarıyla bir dönme dolap kuracaksın. Çarkı bir motor döndürür. Dört kabin çarkla birlikte döner ama hep dik kalır.",
 "metin": {
  "hareket_acik": "Hareket açık: adımlar canlandırılır. Kapatmak için bas.",
  "hareket_kapali": "Hareket kapalı: adımlar canlandırılmaz. Açmak için bas.",
  "yazili": "Adımları paneldeki yazıdan izle ve bir yetişkine haber ver.",
  "soluk": "Kod yüklenince takılır",
  "ozet": "Dönme dolabın"
 },
 "ozet": {
  "boy_mm": [
   174.2,
   186.7,
   280.9
  ],
  "parca_sayisi": {
   "lego": 85,
   "basili": 11,
   "elektronik": 7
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
   "ad": "Adım 9: Ara çerçeveyi tabanın önüne tak; 2 uzun pim",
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
   "ad": "Adım 10: Dolap tabanı (masada): 7x11 çerçeve + 4 pim",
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
   "ad": "Adım 11: Arka A ayak (masada): iki bacak, L-kiriş, beyaz 11'lik",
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
   "ad": "Adım 12: Motor ve 8 dişli (masada): L-kirişe tak",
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
   "ad": "Adım 13: Dolap tabanını uzun pimlere geri it",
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
   "ad": "Adım 14: Arka göbek (masada): dişliye 4 kol",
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
   "ad": "Adım 15: Kabinler (masada): 4 kabini arka göbeğin kollarına yerleştir",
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
   "ad": "Adım 16: Ön göbek (masada): ayna kur, aksları tak",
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
   "ad": "Adım 17: Çarkı tak: arka aks ve burç",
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
   "ad": "Adım 18: Ön A ayak ve ön aks",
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
   "ad": "Adım 19: Motor kablosu: M20'nin AO klemensi; son kontrol",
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
    "ad": "dd_taban",
    "parca": "39794",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     0,
     4,
     120
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 10,
    "grup": "dd_taban",
    "rotor": false
   },
   {
    "ad": "dd_bag",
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
    "grup": "bag",
    "rotor": false
   },
   {
    "ad": "pim_bag_on_sol",
    "parca": "6558",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": 1,
    "konum": [
     -16,
     4,
     88
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 9,
    "grup": "bag",
    "rotor": false
   },
   {
    "ad": "pim_bag_arka_sol",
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
    "grup": "bag",
    "rotor": false
   },
   {
    "ad": "pim_bag_on_sag",
    "parca": "6558",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": 1,
    "konum": [
     16,
     4,
     88
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 9,
    "grup": "bag",
    "rotor": false
   },
   {
    "ad": "pim_bag_arka_sag",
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
    "grup": "bag",
    "rotor": false
   },
   {
    "ad": "bacak_on_sol",
    "parca": "32278",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     -20,
     58.6992,
     152
    ],
    "donus": [
     -90,
     12.3736,
     180
    ],
    "adim": 18,
    "grup": "on_a_ayak",
    "rotor": false
   },
   {
    "ad": "pim_ayak_on_sol",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -32,
     4,
     148
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 10,
    "grup": "dd_taban",
    "rotor": false
   },
   {
    "ad": "pim_tepe_on_sol",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -8,
     113.3984,
     156
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 18,
    "grup": "on_a_ayak",
    "rotor": false
   },
   {
    "ad": "bacak_on_sag",
    "parca": "32278",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     20,
     58.6992,
     152
    ],
    "donus": [
     -90,
     -12.3736,
     180
    ],
    "adim": 18,
    "grup": "on_a_ayak",
    "rotor": false
   },
   {
    "ad": "pim_ayak_on_sag",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     32,
     4,
     148
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 10,
    "grup": "dd_taban",
    "rotor": false
   },
   {
    "ad": "pim_tepe_on_sag",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     8,
     113.3984,
     156
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 18,
    "grup": "on_a_ayak",
    "rotor": false
   },
   {
    "ad": "bacak_arka_sol",
    "parca": "32278",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     -20,
     58.6992,
     88
    ],
    "donus": [
     -90,
     12.3736,
     180
    ],
    "adim": 11,
    "grup": "arka_a_ayak",
    "rotor": false
   },
   {
    "ad": "pim_ayak_arka_sol",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -32,
     4,
     92
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 10,
    "grup": "dd_taban",
    "rotor": false
   },
   {
    "ad": "pim_tepe_arka_sol",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -8,
     113.3984,
     84
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 11,
    "grup": "arka_a_ayak",
    "rotor": false
   },
   {
    "ad": "bacak_arka_sag",
    "parca": "32278",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     20,
     58.6992,
     88
    ],
    "donus": [
     -90,
     -12.3736,
     180
    ],
    "adim": 11,
    "grup": "arka_a_ayak",
    "rotor": false
   },
   {
    "ad": "pim_ayak_arka_sag",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     32,
     4,
     92
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 10,
    "grup": "dd_taban",
    "rotor": false
   },
   {
    "ad": "pim_tepe_arka_sag",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     8,
     113.3984,
     84
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 11,
    "grup": "arka_a_ayak",
    "rotor": false
   },
   {
    "ad": "baslik_on",
    "parca": "32523",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     0,
     113.3984,
     160
    ],
    "donus": [
     90,
     90,
     0
    ],
    "adim": 18,
    "grup": "on_a_ayak",
    "rotor": false
   },
   {
    "ad": "baslik_arka",
    "parca": "32526",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     8,
     113.3984,
     80
    ],
    "donus": [
     -90,
     90,
     0
    ],
    "adim": 11,
    "grup": "arka_a_ayak",
    "rotor": false
   },
   {
    "ad": "capraz_on",
    "parca": "32525",
    "kume": "lego",
    "renk_hex": "#F4F4F4",
    "renk_ldraw": 15,
    "konum": [
     -7.7143,
     62.6063,
     160
    ],
    "donus": [
     -90,
     28.5635,
     180
    ],
    "adim": 18,
    "grup": "on_a_ayak",
    "rotor": false
   },
   {
    "ad": "pim_capraz_on_a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -26.8571,
     27.4425,
     156
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 18,
    "grup": "on_a_ayak",
    "rotor": false
   },
   {
    "ad": "pim_capraz_on_b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     11.4286,
     97.77,
     156
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 18,
    "grup": "on_a_ayak",
    "rotor": false
   },
   {
    "ad": "capraz_arka",
    "parca": "32525",
    "kume": "lego",
    "renk_hex": "#F4F4F4",
    "renk_ldraw": 15,
    "konum": [
     -7.7143,
     62.6063,
     80
    ],
    "donus": [
     -90,
     28.5635,
     180
    ],
    "adim": 11,
    "grup": "arka_a_ayak",
    "rotor": false
   },
   {
    "ad": "pim_capraz_arka_a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -26.8571,
     27.4425,
     84
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 11,
    "grup": "arka_a_ayak",
    "rotor": false
   },
   {
    "ad": "pim_capraz_arka_b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     11.4286,
     97.77,
     84
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 11,
    "grup": "arka_a_ayak",
    "rotor": false
   },
   {
    "ad": "disli40_on",
    "parca": "3649",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     0,
     113.3984,
     144
    ],
    "donus": [
     0,
     0,
     -3.3665
    ],
    "adim": 16,
    "grup": "on_gobek",
    "rotor": false
   },
   {
    "ad": "kol_on_0",
    "parca": "40490",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     36.1728,
     115.2775,
     136
    ],
    "donus": [
     89.9966,
     86.6336,
     0.0034
    ],
    "adim": 16,
    "grup": "on_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_on_0a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     4.228,
     117.1566,
     140
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 16,
    "grup": "on_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_on_0b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     12.2142,
     116.6868,
     140
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 16,
    "grup": "on_gobek",
    "rotor": false
   },
   {
    "ad": "kol_on_1",
    "parca": "40490",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -1.8791,
     149.5711,
     136
    ],
    "donus": [
     -90,
     3.3665,
     180
    ],
    "adim": 16,
    "grup": "on_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_on_1a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -3.7582,
     117.6263,
     140
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 16,
    "grup": "on_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_on_1b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -3.2884,
     125.6125,
     140
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 16,
    "grup": "on_gobek",
    "rotor": false
   },
   {
    "ad": "kol_on_2",
    "parca": "40490",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -36.1728,
     111.5192,
     136
    ],
    "donus": [
     -89.9993,
     -86.6336,
     -179.9993
    ],
    "adim": 16,
    "grup": "on_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_on_2a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -4.228,
     109.6401,
     140
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 16,
    "grup": "on_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_on_2b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -12.2142,
     110.1099,
     140
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 16,
    "grup": "on_gobek",
    "rotor": false
   },
   {
    "ad": "kol_on_3",
    "parca": "40490",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     1.8791,
     77.2256,
     136
    ],
    "donus": [
     90,
     -3.3665,
     0
    ],
    "adim": 16,
    "grup": "on_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_on_3a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     3.7582,
     109.1704,
     140
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 16,
    "grup": "on_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_on_3b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     3.2884,
     101.1842,
     140
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 16,
    "grup": "on_gobek",
    "rotor": false
   },
   {
    "ad": "disli40_arka",
    "parca": "3649",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     0,
     113.3984,
     96
    ],
    "donus": [
     0,
     0,
     -3.3665
    ],
    "adim": 14,
    "grup": "arka_gobek",
    "rotor": false
   },
   {
    "ad": "kol_arka_0",
    "parca": "40490",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     36.1728,
     115.2775,
     104
    ],
    "donus": [
     89.9966,
     86.6336,
     0.0034
    ],
    "adim": 14,
    "grup": "arka_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_arka_0a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     4.228,
     117.1566,
     100
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 14,
    "grup": "arka_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_arka_0b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     12.2142,
     116.6868,
     100
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 14,
    "grup": "arka_gobek",
    "rotor": false
   },
   {
    "ad": "kol_arka_1",
    "parca": "40490",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -1.8791,
     149.5711,
     104
    ],
    "donus": [
     -90,
     3.3665,
     180
    ],
    "adim": 14,
    "grup": "arka_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_arka_1a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -3.7582,
     117.6263,
     100
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 14,
    "grup": "arka_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_arka_1b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -3.2884,
     125.6125,
     100
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 14,
    "grup": "arka_gobek",
    "rotor": false
   },
   {
    "ad": "kol_arka_2",
    "parca": "40490",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -36.1728,
     111.5192,
     104
    ],
    "donus": [
     -89.9993,
     -86.6336,
     -179.9993
    ],
    "adim": 14,
    "grup": "arka_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_arka_2a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -4.228,
     109.6401,
     100
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 14,
    "grup": "arka_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_arka_2b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -12.2142,
     110.1099,
     100
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 14,
    "grup": "arka_gobek",
    "rotor": false
   },
   {
    "ad": "kol_arka_3",
    "parca": "40490",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     1.8791,
     77.2256,
     104
    ],
    "donus": [
     90,
     -3.3665,
     0
    ],
    "adim": 14,
    "grup": "arka_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_arka_3a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     3.7582,
     109.1704,
     100
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 14,
    "grup": "arka_gobek",
    "rotor": false
   },
   {
    "ad": "pim_kol_arka_3b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     3.2884,
     101.1842,
     100
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 14,
    "grup": "arka_gobek",
    "rotor": false
   },
   {
    "ad": "aks_on",
    "parca": "87083",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     0,
     113.3984,
     148.9
    ],
    "donus": [
     -89.9999,
     -86.6336,
     -89.9999
    ],
    "adim": 18,
    "grup": "gobek_akslari",
    "rotor": false
   },
   {
    "ad": "aks_arka",
    "parca": "3705",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     0,
     113.3984,
     84.2
    ],
    "donus": [
     -89.9999,
     -86.6336,
     -89.9999
    ],
    "adim": 17,
    "grup": "gobek_akslari",
    "rotor": false
   },
   {
    "ad": "burc_arka",
    "parca": "3713",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     0,
     113.3984,
     72
    ],
    "donus": [
     0,
     0,
     -3.3665
    ],
    "adim": 17,
    "grup": "gobek_akslari",
    "rotor": false
   },
   {
    "ad": "kabin_aks_0",
    "parca": "aks-basili",
    "kume": "basili",
    "renk_hex": "#2F8F5B",
    "renk_ldraw": null,
    "konum": [
     68.1175,
     113.3984,
     120
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 16,
    "grup": "kabinler",
    "rotor": false
   },
   {
    "ad": "kabin_0",
    "parca": "kabin-basili",
    "kume": "basili",
    "renk_hex": "#F2CD37",
    "renk_ldraw": null,
    "konum": [
     68.1175,
     113.3984,
     120
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 15,
    "grup": "kabinler",
    "rotor": false
   },
   {
    "ad": "kabin_aks_1",
    "parca": "aks-basili",
    "kume": "basili",
    "renk_hex": "#2F8F5B",
    "renk_ldraw": null,
    "konum": [
     0,
     181.5159,
     120
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 16,
    "grup": "kabinler",
    "rotor": false
   },
   {
    "ad": "kabin_1",
    "parca": "kabin-basili-b",
    "kume": "basili",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": null,
    "konum": [
     0,
     181.5159,
     120
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 15,
    "grup": "kabinler",
    "rotor": false
   },
   {
    "ad": "kabin_aks_2",
    "parca": "aks-basili",
    "kume": "basili",
    "renk_hex": "#2F8F5B",
    "renk_ldraw": null,
    "konum": [
     -68.1175,
     113.3984,
     120
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 16,
    "grup": "kabinler",
    "rotor": false
   },
   {
    "ad": "kabin_2",
    "parca": "kabin-basili",
    "kume": "basili",
    "renk_hex": "#F2CD37",
    "renk_ldraw": null,
    "konum": [
     -68.1175,
     113.3984,
     120
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 15,
    "grup": "kabinler",
    "rotor": false
   },
   {
    "ad": "kabin_aks_3",
    "parca": "aks-basili",
    "kume": "basili",
    "renk_hex": "#2F8F5B",
    "renk_ldraw": null,
    "konum": [
     0,
     45.2808,
     120
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 16,
    "grup": "kabinler",
    "rotor": false
   },
   {
    "ad": "kabin_3",
    "parca": "kabin-basili-b",
    "kume": "basili",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": null,
    "konum": [
     0,
     45.2808,
     120
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 15,
    "grup": "kabinler",
    "rotor": false
   },
   {
    "ad": "pinyon",
    "parca": "3647",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -24,
     113.3984,
     96
    ],
    "donus": [
     0,
     0,
     -140.6677
    ],
    "adim": 12,
    "grup": "tahrik",
    "rotor": false
   },
   {
    "ad": "pinyon_aks",
    "parca": "3705",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -24,
     113.3984,
     84
    ],
    "donus": [
     -90,
     50.6677,
     -90
    ],
    "adim": 12,
    "grup": "tahrik",
    "rotor": false
   },
   {
    "ad": "burc_pinyon",
    "parca": "3713",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -24,
     113.3984,
     88
    ],
    "donus": [
     0,
     0,
     -140.6677
    ],
    "adim": 12,
    "grup": "tahrik",
    "rotor": false
   },
   {
    "ad": "motor",
    "parca": "geekservo",
    "kume": "deneyap",
    "renk_hex": "#62C3E6",
    "renk_ldraw": null,
    "konum": [
     -32,
     113.3984,
     63.94
    ],
    "donus": [
     90,
     0,
     -90
    ],
    "adim": 12,
    "grup": "tahrik",
    "rotor": false
   },
   {
    "ad": "pim_motor_1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -24,
     105.3984,
     76
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 12,
    "grup": "tahrik",
    "rotor": false
   },
   {
    "ad": "pim_motor_2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -16,
     113.3984,
     76
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 12,
    "grup": "tahrik",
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
    "ad": "motor_kablosu_kirmizi",
    "yol": [
     [
      -32,
      101.8484,
      51.29
     ],
     [
      -32.4554,
      98.2917,
      51.2317
     ],
     [
      -32.9613,
      91.2524,
      49.9216
     ],
     [
      -33.024,
      86.6226,
      48.6997
     ],
     [
      -32.9152,
      80.8828,
      47.0059
     ],
     [
      -32.5555,
      72.1197,
      43.2027
     ],
     [
      -31.9562,
      63.3216,
      37.0379
     ],
     [
      -31.2418,
      56.8324,
      30.0606
     ],
     [
      -30.2691,
      51.6376,
      20.6917
     ],
     [
      -29.3109,
      48.2302,
      11.795
     ],
     [
      -28.1054,
      45.7318,
      1.3916
     ],
     [
      -27.041,
      44.258,
      -8.0122
     ],
     [
      -26.2811,
      43.5594,
      -15.1185
     ],
     [
      -25.9168,
      43.3433,
      -18.6853
     ],
     [
      -25.5041,
      42.8756,
      -23.4322
     ],
     [
      -25.2686,
      41.9486,
      -28.1235
     ],
     [
      -25.2432,
      41.6752,
      -29.2889
     ],
     [
      -25.2008,
      39.4675,
      -34.8245
     ],
     [
      -25.2828,
      35.9796,
      -38.0579
     ],
     [
      -25.335,
      34.0157,
      -39.4268
     ],
     [
      -25.2621,
      31.4251,
      -41.8832
     ],
     [
      -24.9572,
      30.7079,
      -44.1214
     ],
     [
      -24.4936,
      30.8067,
      -46.4635
     ],
     [
      -23.7385,
      31.3395,
      -49.9339
     ],
     [
      -22.5704,
      31.5828,
      -55.7995
     ],
     [
      -21.8696,
      31.7144,
      -59.3198
     ],
     [
      -20.6476,
      32.2759,
      -63.9148
     ],
     [
      -20.3751,
      32.3729,
      -65.0763
     ],
     [
      -20.1973,
      32.3472,
      -66.2578
     ],
     [
      -20.3261,
      31.9551,
      -67.3522
     ],
     [
      -20.8981,
      31.0132,
      -67.7639
     ],
     [
      -23.8403,
      27.2966,
      -67.3327
     ],
     [
      -24.919,
      26.8176,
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
    "adim": 19,
    "boy_mm": 173.3,
    "uc0": {
     "bilesen": "motor",
     "nokta": "kablo_cikisi"
    },
    "uc1": {
     "bilesen": "m20",
     "nokta": "AO"
    },
    "parca": "jumper-erkek-erkek-20cm"
   },
   {
    "ad": "motor_kablosu_siyah",
    "yol": [
     [
      -32,
      101.8484,
      51.29
     ],
     [
      -31.5467,
      98.2981,
      51.2324
     ],
     [
      -31.0619,
      91.2694,
      49.9258
     ],
     [
      -30.8929,
      86.6504,
      48.7072
     ],
     [
      -30.8036,
      80.9201,
      47.0181
     ],
     [
      -30.6916,
      75.346,
      44.8768
     ],
     [
      -30.5028,
      71.1364,
      42.6255
     ],
     [
      -29.8812,
      62.4812,
      36.2989
     ],
     [
      -29.0462,
      55.5541,
      28.1601
     ],
     [
      -28.0483,
      50.7497,
      18.6041
     ],
     [
      -26.9365,
      47.2641,
      8.4976
     ],
     [
      -25.7135,
      45.1669,
      -1.976
     ],
     [
      -24.5657,
      43.7365,
      -12.5714
     ],
     [
      -23.5442,
      42.903,
      -23.2434
     ],
     [
      -22.963,
      41.0734,
      -31.3777
     ],
     [
      -22.8524,
      40.1671,
      -33.5845
     ],
     [
      -22.7953,
      38.0547,
      -36.4485
     ],
     [
      -22.9057,
      35.183,
      -38.5875
     ],
     [
      -22.9477,
      32.3467,
      -40.7717
     ],
     [
      -22.5725,
      30.7153,
      -43.8577
     ],
     [
      -20.902,
      31.3154,
      -50.7782
     ],
     [
      -20.3591,
      31.4376,
      -53.1018
     ],
     [
      -18.4946,
      31.6966,
      -61.2529
     ],
     [
      -16.1333,
      32.1483,
      -70.4053
     ],
     [
      -17.7169,
      30.9376,
      -71.4547
     ],
     [
      -23.7698,
      27.1895,
      -70.8254
     ],
     [
      -24.918,
      26.8757,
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
    "boy_mm": 166.4,
    "uc0": {
     "bilesen": "motor",
     "nokta": "kablo_cikisi"
    },
    "uc1": {
     "bilesen": "m20",
     "nokta": "AO"
    },
    "parca": "jumper-erkek-erkek-20cm"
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
     10,
     11,
     12
    ],
    "takilma_adimi": 13,
    "bilesenler": [
     "dd_taban",
     "pim_ayak_on_sol",
     "pim_ayak_on_sag",
     "pim_ayak_arka_sol",
     "pim_ayak_arka_sag",
     "bacak_arka_sol",
     "bacak_arka_sag",
     "pim_tepe_arka_sol",
     "pim_tepe_arka_sag",
     "baslik_arka",
     "pim_capraz_arka_a",
     "pim_capraz_arka_b",
     "capraz_arka",
     "pim_motor_1",
     "pim_motor_2",
     "motor",
     "pinyon_aks",
     "burc_pinyon",
     "pinyon"
    ],
    "ofset": [
     0,
     0,
     70
    ],
    "kaynak": "PLAN §2.2 (D7): dolap tabanı + arka A ayak + motor önde durur, 13. adımda geri itilir; masadayken kutu çakışması 0 (Ek P)"
   },
   {
    "adimlar": [
     14,
     15,
     16
    ],
    "takilma_adimi": 17,
    "bilesenler": [
     "disli40_arka",
     "pim_kol_arka_0a",
     "pim_kol_arka_0b",
     "kol_arka_0",
     "pim_kol_arka_1a",
     "pim_kol_arka_1b",
     "kol_arka_1",
     "pim_kol_arka_2a",
     "pim_kol_arka_2b",
     "kol_arka_2",
     "pim_kol_arka_3a",
     "pim_kol_arka_3b",
     "kol_arka_3",
     "kabin_0",
     "kabin_1",
     "kabin_2",
     "kabin_3",
     "disli40_on",
     "pim_kol_on_0a",
     "pim_kol_on_0b",
     "kol_on_0",
     "pim_kol_on_1a",
     "pim_kol_on_1b",
     "kol_on_1",
     "pim_kol_on_2a",
     "pim_kol_on_2b",
     "kol_on_2",
     "pim_kol_on_3a",
     "pim_kol_on_3b",
     "kol_on_3",
     "kabin_aks_0",
     "kabin_aks_1",
     "kabin_aks_2",
     "kabin_aks_3"
    ],
    "ofset": [
     0,
     0,
     110
    ],
    "kaynak": "PLAN §2.2 (D7): çark önde kurulur, 17. adımda yerine gider; masadayken kutu çakışması 0 (Ek P)"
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
   "baslik": "Ara çerçeveyi tabanın önüne tak; 2 uzun pim",
   "parcalar_satiri": "Siyah kısa pim × 2 (2780) · Ara çerçeve 5x7 × 1 (64179) · Uzun mavi pim × 2 (6558)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_bag_arka_sol",
      "pim_bag_arka_sag"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    },
    {
     "parca": "64179",
     "ad": "Kalın çerçeve 5x7 (3x5 açık)",
     "adet": 1,
     "bilesenler": [
      "dd_bag"
     ],
     "kume": "lego",
     "yazi": "Ara çerçeve 5x7 × 1 (64179)"
    },
    {
     "parca": "6558",
     "ad": "Sürtünmeli uzun pim 3L",
     "adet": 2,
     "bilesenler": [
      "pim_bag_on_sol",
      "pim_bag_on_sag"
     ],
     "kume": "lego",
     "yazi": "Uzun mavi pim × 2 (6558)"
    }
   ],
   "talimat_html": "<ol><li>Tabanın ön kısa kenarında, iki köşeden 2. deliğe önden birer pim it. Bu delikler yatay deliktir, öne bakar. Pimlerin yarısı önde kalsın. (3. adımda arka kenarda kullandığın deliklerin aynısı, bu kez önde.)</li><li>5×7 çerçeveyi (bundan sonra <strong>ara çerçeve</strong>) masaya yatık koy. Uzun kenarı (7 delik) sağa-sola uzansın.</li><li>Çerçevenin arka uzun kenarında iki köşeden 2. deliği iki pime getir. Çerçeveyi masada arkaya iterek pimlere bastır.</li><li>Ara çerçevenin ön uzun kenarında da iki köşeden 2. deliği bul. Bunlar da yatay deliktir, öne bakar.</li><li>Bu iki deliğe uzun mavi pimin <strong>kısa ucunu</strong> it. Kısa uç, bileziğe yakın 8 mm&#x27;lik uçtur.</li><li>Uzun uçlar öne uzansın. Dolap tabanı 13. adımda bu iki pime takılır.</li></ol>",
   "kontrol_html": "<p>Ara çerçeve masada düz yatıyor, tabana boşluksuz dayanıyor, tabanla aynı genişlikte. İki uzun mavi pim öne uzanıyor. Bilezikleri ara çerçeveye dayanıyor.</p>",
   "yanlis_html": "<p>Uzun pimi ters takarsan (uzun ucu ara çerçevede) dolap tabanı 13. adımda ona tutunamaz.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_bag_arka_sol",
    "pim_bag_arka_sag",
    "dd_bag",
    "pim_bag_on_sol",
    "pim_bag_on_sag"
   ],
   "kablolar": [],
   "giris": {
    "pim_bag_arka_sol": [
     0,
     0,
     20
    ],
    "pim_bag_arka_sag": [
     0,
     0,
     20
    ],
    "dd_bag": [
     0,
     0,
     20
    ],
    "pim_bag_on_sol": [
     0,
     0,
     20
    ],
    "pim_bag_on_sag": [
     0,
     0,
     20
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
   "kamera_kaynak": "PLAN §2.2 önerisi = yel 9 kamerası (T4 2026-10-31: kareyle doğrulandı)",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 10,
   "kimlik": "adim-10",
   "baslik": "Dolap tabanı (masada): 7x11 çerçeve + 4 pim",
   "parcalar_satiri": "Dolap tabanı 7x11 × 1 (39794) · Siyah kısa pim × 4 (2780)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "39794",
     "ad": "Çerçeve 7x11 (5x9 açık)",
     "adet": 1,
     "bilesenler": [
      "dd_taban"
     ],
     "kume": "lego",
     "yazi": "Dolap tabanı 7x11 × 1 (39794)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 4,
     "bilesenler": [
      "pim_ayak_on_sol",
      "pim_ayak_on_sag",
      "pim_ayak_arka_sol",
      "pim_ayak_arka_sag"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 4 (2780)"
    }
   ],
   "talimat_html": "<ol><li>Dolap tabanını, arka A ayağı ve motoru masada kurarsın. 13. adımda hepsini birlikte takarsın.</li><li>İkinci 7×11 çerçeveyi (bundan sonra <strong>dolap tabanı</strong>) masaya yatık koy. Uzun kenarı (11 delik) sağa-sola uzansın.</li><li>Bir uzun kenarını ön, öbürünü arka seç.</li><li>Ön kenarda, iki köşeden 2. deliğe önden birer pim it. Bu delikler yatay deliktir. Pimlerin yarısı önde kalsın.</li><li>Arka kenarda da aynı iki deliğe arkadan birer pim it. Pimlerin yarısı arkada kalsın.</li></ol>",
   "kontrol_html": "<p>Dolap tabanının önünde iki, arkasında iki pim var. Hepsi köşeye en yakın yatay delikte, yarıları dışarıda.</p>",
   "yanlis_html": "",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "dd_taban",
    "pim_ayak_on_sol",
    "pim_ayak_on_sag",
    "pim_ayak_arka_sol",
    "pim_ayak_arka_sag"
   ],
   "kablolar": [],
   "giris": {
    "dd_taban": [
     0,
     20,
     0
    ],
    "pim_ayak_on_sol": [
     0,
     0,
     20
    ],
    "pim_ayak_on_sag": [
     0,
     0,
     20
    ],
    "pim_ayak_arka_sol": [
     0,
     0,
     -20
    ],
    "pim_ayak_arka_sag": [
     0,
     0,
     -20
    ]
   },
   "kamera": {
    "yon": [
     1,
     0.8,
     1.2
    ],
    "cerceve": [
     "dd_taban",
     "pim_ayak_*"
    ]
   },
   "kamera_kaynak": "PLAN §2.2 önerisi (T4 2026-10-31: kareyle doğrulandı)",
   "ek_kameralar": [],
   "alt_grup": "masada kurulur, adım 13'te takılır",
   "taslak": true
  },
  {
   "no": 11,
   "kimlik": "adim-11",
   "baslik": "Arka A ayak (masada): iki bacak, L-kiriş, beyaz 11'lik",
   "parcalar_satiri": "Bacak 15L × 2 (32278) · Siyah kısa pim × 4 (2780) · L-kiriş 3x5 × 1 (32526) · Beyaz kiriş 11L × 1 (32525)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "32278",
     "ad": "Kalın kiriş 15L",
     "adet": 2,
     "bilesenler": [
      "bacak_arka_sol",
      "bacak_arka_sag"
     ],
     "kume": "lego",
     "yazi": "Bacak 15L × 2 (32278)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 4,
     "bilesenler": [
      "pim_tepe_arka_sol",
      "pim_tepe_arka_sag",
      "pim_capraz_arka_a",
      "pim_capraz_arka_b"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 4 (2780)"
    },
    {
     "parca": "32526",
     "ad": "Kalın L kiriş 3x5",
     "adet": 1,
     "bilesenler": [
      "baslik_arka"
     ],
     "kume": "lego",
     "yazi": "L-kiriş 3x5 × 1 (32526)"
    },
    {
     "parca": "32525",
     "ad": "Kalın kiriş 11L",
     "adet": 1,
     "bilesenler": [
      "capraz_arka"
     ],
     "kume": "lego",
     "yazi": "Beyaz kiriş 11L × 1 (32525)"
    }
   ],
   "talimat_html": "<ol><li>İki 15&#x27;lik kirişi (bundan sonra <strong>bacak</strong>) masaya A harfi gibi yatır. A&#x27;nın tepesi sana baksın. Tepede iki uç 16 mm (2 delik), ayakta 64 mm (8 delik) aralıklı dursun.</li><li>İki bacağın tepedeki deliğine birer pim it. Pimlerin yarısı yukarıda kalsın.</li><li>L-kirişin uzun kolunu A&#x27;nın tepesine koy. Uzun kolun ucundaki 1. delik sağdaki pime, 3. delik soldaki pime gelsin.</li><li>L-kirişi bu iki pime bas. L&#x27;nin köşesi <strong>soldaki</strong> bacağın dışında kalır, kısa kolu bu bacak boyunca ayaklara doğru uzanır.</li><li>Soldaki bacakta ayak ucundan 4. deliğe bir pim it. Sağdaki bacakta ayak ucundan 13. deliğe de bir pim it.</li><li>Beyaz 11&#x27;liği bu iki pime bas. 11&#x27;lik bacakların üstünde eğik durur.</li><li>A ayağı tepesinden tutup kaldır. L&#x27;li yüz senden uzağa baksın.</li><li>Dolap tabanını A ayakla senin arana koy, arka kenarı A ayağa baksın. Bacakların alt deliklerini dolap tabanının arkadaki iki pimine arkadan bas.</li><li>Şimdi A ayak senden uzakta: bu, modelin önden görünüşüdür. Model 13. adımda böyle takılır.</li><li>Resimde A ayak, yerinde dik kurulur gibi görünür. Sen onu masada yatık kur, sonra kaldır.</li></ol>",
   "kontrol_html": "<p>A ayak dolap tabanında dik duruyor. L-kiriş ve beyaz 11&#x27;lik dış yüzde, senden uzak yanda. Önden bakınca L&#x27;nin köşesi solda. L&#x27;nin uzun kolu sağdaki pimde biter: pimin sağında boş delik yok.</p>",
   "yanlis_html": "<p>Önden bakınca L&#x27;nin köşesi sağda kalıyorsa ayağı ayna kurmuşsundur: motor 12. adımda yanlış yana düşer. L-kirişi ve beyaz 11&#x27;liği sök. L&#x27;yi köşesi öbür bacağın dışında kalacak biçimde yeniden tak, 11&#x27;liği de 5. maddeye göre yeniden tak.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "bacak_arka_sol",
    "bacak_arka_sag",
    "pim_tepe_arka_sol",
    "pim_tepe_arka_sag",
    "baslik_arka",
    "pim_capraz_arka_a",
    "pim_capraz_arka_b",
    "capraz_arka"
   ],
   "kablolar": [],
   "giris": {
    "bacak_arka_sol": [
     0,
     0,
     -20
    ],
    "bacak_arka_sag": [
     0,
     0,
     -20
    ],
    "pim_tepe_arka_sol": [
     0,
     0,
     -20
    ],
    "pim_tepe_arka_sag": [
     0,
     0,
     -20
    ],
    "baslik_arka": [
     0,
     0,
     -20
    ],
    "pim_capraz_arka_a": [
     0,
     0,
     -20
    ],
    "pim_capraz_arka_b": [
     0,
     0,
     -20
    ],
    "capraz_arka": [
     0,
     0,
     -20
    ]
   },
   "kamera": {
    "yon": [
     0.9,
     0.6,
     1.1
    ],
    "cerceve": [
     "dd_taban",
     "bacak_arka_*",
     "baslik_arka",
     "capraz_arka",
     "pim_tepe_arka_*",
     "pim_capraz_arka_*"
    ]
   },
   "kamera_kaynak": "PLAN §2.2 önerisi (T4 2026-10-31: kareyle doğrulandı)",
   "ek_kameralar": [
    {
     "ad": "arkadan",
     "yon": [
      -0.6,
      0.6,
      -1
     ],
     "cerceve": [
      "dd_taban",
      "bacak_arka_*",
      "baslik_arka",
      "capraz_arka"
     ]
    }
   ],
   "alt_grup": "masada kurulur, adım 13'te takılır",
   "taslak": true
  },
  {
   "no": 12,
   "kimlik": "adim-12",
   "baslik": "Motor ve 8 dişli (masada): L-kirişe tak",
   "parcalar_satiri": "Siyah kısa pim × 2 (2780) · Mavi motor × 1 · Siyah aks 4L × 1 (3705) · Burç × 1 (3713) · Siyah 8 dişli × 1 (3647)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_motor_1",
      "pim_motor_2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    },
    {
     "parca": "geekservo",
     "ad": "Mavi Geekservo blok DC motor (2 telli, çift yanlı çapraz aks yuvası)",
     "adet": 1,
     "bilesenler": [
      "motor"
     ],
     "kume": "deneyap",
     "yazi": "Mavi motor × 1"
    },
    {
     "parca": "3705",
     "ad": "Aks 4L",
     "adet": 1,
     "bilesenler": [
      "pinyon_aks"
     ],
     "kume": "lego",
     "yazi": "Siyah aks 4L × 1 (3705)"
    },
    {
     "parca": "3713",
     "ad": "Burç",
     "adet": 1,
     "bilesenler": [
      "burc_pinyon"
     ],
     "kume": "lego",
     "yazi": "Burç × 1 (3713)"
    },
    {
     "parca": "3647",
     "ad": "Technic dişli 8 diş",
     "adet": 1,
     "bilesenler": [
      "pinyon"
     ],
     "kume": "lego",
     "yazi": "Siyah 8 dişli × 1 (3647)"
    }
   ],
   "talimat_html": "<ol><li>L-kirişin köşe deliğini bul. Bu delik boş kalır: motorun aksı buradan geçecek.</li><li>Köşe deliğinin hemen altındaki (kısa kolda) ve hemen yanındaki (uzun kolda) deliğe arkadan (L&#x27;li yüzden) birer pim it. Pimlerin yarısı arkada kalsın.</li><li>Motoru bu iki pime bas. Motorun artı yuvası köşe deliğinin hizasına gelsin.</li><li>Motorun gövdesi L&#x27;nin köşesinin dışına doğru (önden bakınca sola) uzansın. Kablosu aşağı baksın.</li><li>Motor takılınca bu kısım arkaya ağır gelir, kendi başına dik durmaz. 13. adıma dek onu bir elinle motorun arkasından tut.</li><li>Öbür elinle 4&#x27;lük siyah aksı içten (dolap tabanı yanından) L&#x27;nin köşe deliğine it. Aks motorun artı yuvasına girer.</li><li>Aksın içte kalan ucuna önce burcu, sonra siyah 8 dişliyi geçir.</li></ol>",
   "kontrol_html": "<p>Motor L-kirişe boşluksuz dayanıyor, kablosu aşağı bakıyor. İçte burç L&#x27;ye, 8 dişli de burca dayanıyor.</p>",
   "yanlis_html": "",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_motor_1",
    "pim_motor_2",
    "motor",
    "pinyon_aks",
    "burc_pinyon",
    "pinyon"
   ],
   "kablolar": [],
   "giris": {
    "pim_motor_1": [
     0,
     0,
     -20
    ],
    "pim_motor_2": [
     0,
     0,
     -20
    ],
    "motor": [
     0,
     0,
     -20
    ],
    "pinyon_aks": [
     0,
     0,
     20
    ],
    "burc_pinyon": [
     0,
     0,
     20
    ],
    "pinyon": [
     0,
     0,
     20
    ]
   },
   "kamera": {
    "yon": [
     -0.8,
     0.6,
     1
    ],
    "cerceve": [
     "baslik_arka",
     "motor",
     "pim_motor_*",
     "pinyon*",
     "burc_pinyon"
    ]
   },
   "kamera_kaynak": "R2-görsel I-1 önerisi (sol-önden; ışın ölçümü: ortalama görünürlük 0,256 -> 0,522, gizli parça 0, 390×844'te de; calisma\\R2-gorsel-donme-dolap\\cikti2) — D-donme-dolap-t1 2026-11-01, T4 karesiyle doğrulandı",
   "ek_kameralar": [
    {
     "ad": "arkadan: motor yüzü",
     "yon": [
      -1,
      0.7,
      -1
     ],
     "cerceve": [
      "baslik_arka",
      "motor",
      "pim_motor_*",
      "pinyon*",
      "burc_pinyon"
     ]
    }
   ],
   "alt_grup": "masada kurulur, adım 13'te takılır",
   "taslak": true
  },
  {
   "no": 13,
   "kimlik": "adim-13",
   "baslik": "Dolap tabanını uzun pimlere geri it",
   "parcalar_satiri": "yeni parça yok. 10–12. adımlarda masada kurduğun kısım takılır.",
   "parcalar_ek": "yeni parça yok. 10–12. adımlarda masada kurduğun kısım takılır.",
   "parcalar": [],
   "talimat_html": "<ol><li>Dolap tabanını arka A ayak ve motorla birlikte iki elle tut. A ayak arkaya, kartın durduğu tabana doğru baksın.</li><li>Dolap tabanının arka kenarında iki köşeden 4. deliği bul. Bu iki delik boştur ve yataydır.</li><li>Bu iki deliği ara çerçevedeki iki uzun mavi pime getir.</li><li>Dolap tabanını masada geri it. Artık kaymayana dek it, zorlama.</li></ol>",
   "kontrol_html": "<p>Uzun pimler dolap tabanının deliklerinde. Dolap tabanı ile ara çerçeve arasında ≈ 8 mm boşluk kalır. Arka bacakların alt uçları bu boşlukta, ara çerçevenin iki köşesinin yanında durur. Hiçbir parçayı zorlamadın.</p>",
   "yanlis_html": "",
   "dikkat_html": "<p><strong>Dikkat:</strong> Bu sırayı değiştirme. Dolap tabanını önce takıp arka A ayağı sonra takarsan bacaklar ara çerçeveye sürter.</p>",
   "kurarken_dene_html": "",
   "yeni": [],
   "kablolar": [],
   "giris": {},
   "kamera": {
    "yon": [
     1,
     0.5,
     0.4
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "PLAN §2.2 önerisi (T4 2026-10-31: kareyle doğrulandı); ek 'üstten' R2-görsel-t2 M-F önerisi [0.35,1,0.5] (dolap tabanı 128 -> 207 px, ortalama görünürlük 0,651 -> 0,713: Kontrol'deki boşluk ve bacak uçları; D-donme-dolap-t2)",
   "ek_kameralar": [
    {
     "ad": "üstten",
     "yon": [
      0.35,
      1,
      0.5
     ],
     "cerceve": [
      "dd_taban",
      "dd_bag",
      "pim_bag_on_*",
      "bacak_arka_*"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 14,
   "kimlik": "adim-14",
   "baslik": "Arka göbek (masada): dişliye 4 kol",
   "parcalar_satiri": "Göbek dişlisi 40 diş × 1 (3649) · Siyah kısa pim × 8 (2780) · Kol 9L × 4 (40490)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "3649",
     "ad": "Technic dişli 40 diş",
     "adet": 1,
     "bilesenler": [
      "disli40_arka"
     ],
     "kume": "lego",
     "yazi": "Göbek dişlisi 40 diş × 1 (3649)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 8,
     "bilesenler": [
      "pim_kol_arka_0a",
      "pim_kol_arka_0b",
      "pim_kol_arka_1a",
      "pim_kol_arka_1b",
      "pim_kol_arka_2a",
      "pim_kol_arka_2b",
      "pim_kol_arka_3a",
      "pim_kol_arka_3b"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 8 (2780)"
    },
    {
     "parca": "40490",
     "ad": "Kalın kiriş 9L",
     "adet": 4,
     "bilesenler": [
      "kol_arka_0",
      "kol_arka_1",
      "kol_arka_2",
      "kol_arka_3"
     ],
     "kume": "lego",
     "yazi": "Kol 9L × 4 (40490)"
    }
   ],
   "talimat_html": "<ol><li>Çarkı 14–16. adımlarda masada kurarsın, 17. adımda takarsın.</li><li>40 dişliyi masaya yatır ve yukarıdan bak. Ortadaki artı (+) delik bir artı işareti gibi dursun. Üstte kalan yüz kolların yüzü olur, modelde öne bakar.</li><li>Artı deliğin hemen çevresinde 4 küçük yuvarlak delik var. Bunlara <strong>çapraz delikler</strong> diyoruz. Sol üstteki (senden uzak, solda) çapraz deliğe bir pim it.</li><li>Bu deliğin hemen ilerisindeki, <strong>senden uzak yöndeki</strong> yuvarlak deliğe (8 mm ötede) ikinci pimi it. Pimlerin yarısı yukarıda kalsın.</li><li>Gri 9&#x27;luğun (bundan sonra <strong>kol</strong>) uçtaki iki deliğini bu iki pime bas. Kol senden uzağa uzanır, artı deliğin solundan geçer.</li><li>Dişliyi çeyrek tur çevir ve aynısını yap. Dört kol olana dek sürdür.</li><li>Resimde göbek, modelde duracağı gibi dik görünür.</li></ol>",
   "kontrol_html": "<p>Dört kol dört ayrı yöne uzanıyor, fırıldak gibi. Ortadaki artı delik açık. Her kol iki pimde ve dişliye düz. Yukarıdan bak: senden uzağa giden kol artı deliğin solundan, sana doğru gelen kol sağından geçer.</p>",
   "yanlis_html": "<p>İki kol aynı yöne giderse ya da bir kol artı deliği kapatırsa o kolu sök. Kuralı yeniden uygula: her kol için &quot;sol üst çapraz delik + hemen ilerisindeki, senden uzak delik&quot;.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "disli40_arka",
    "pim_kol_arka_0a",
    "pim_kol_arka_0b",
    "kol_arka_0",
    "pim_kol_arka_1a",
    "pim_kol_arka_1b",
    "kol_arka_1",
    "pim_kol_arka_2a",
    "pim_kol_arka_2b",
    "kol_arka_2",
    "pim_kol_arka_3a",
    "pim_kol_arka_3b",
    "kol_arka_3"
   ],
   "kablolar": [],
   "giris": {
    "disli40_arka": [
     0,
     0,
     20
    ],
    "pim_kol_arka_0a": [
     0,
     0,
     20
    ],
    "pim_kol_arka_0b": [
     0,
     0,
     20
    ],
    "kol_arka_0": [
     0,
     0,
     20
    ],
    "pim_kol_arka_1a": [
     0,
     0,
     20
    ],
    "pim_kol_arka_1b": [
     0,
     0,
     20
    ],
    "kol_arka_1": [
     0,
     0,
     20
    ],
    "pim_kol_arka_2a": [
     0,
     0,
     20
    ],
    "pim_kol_arka_2b": [
     0,
     0,
     20
    ],
    "kol_arka_2": [
     0,
     0,
     20
    ],
    "pim_kol_arka_3a": [
     0,
     0,
     20
    ],
    "pim_kol_arka_3b": [
     0,
     0,
     20
    ],
    "kol_arka_3": [
     0,
     0,
     20
    ]
   },
   "kamera": {
    "yon": [
     0.25,
     0.35,
     1
    ],
    "cerceve": [
     "disli40_arka",
     "kol_arka_*",
     "pim_kol_arka_*"
    ]
   },
   "kamera_kaynak": "PLAN §2.2 önerisi (T4 2026-10-31: kareyle doğrulandı); ek 'yandan' R2-görsel M-3 (Q-14-yandan, gizli 0; D-donme-dolap-t1)",
   "ek_kameralar": [
    {
     "ad": "yandan",
     "yon": [
      1,
      0.3,
      0.2
     ],
     "cerceve": [
      "disli40_arka",
      "kol_arka_*",
      "pim_kol_arka_*",
      "bacak_arka_*",
      "baslik_arka"
     ]
    }
   ],
   "alt_grup": "masada kurulur, adım 17'de takılır",
   "taslak": true
  },
  {
   "no": 15,
   "kimlik": "adim-15",
   "baslik": "Kabinler (masada): 4 kabini arka göbeğin kollarına yerleştir",
   "parcalar_satiri": "Kabin A (sarı) × 2 · Kabin B (mavi) × 2",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "kabin-basili",
     "ad": "Kabin A (3B basılı)",
     "adet": 2,
     "bilesenler": [
      "kabin_0",
      "kabin_2"
     ],
     "kume": "basili",
     "yazi": "Kabin A (sarı) × 2"
    },
    {
     "parca": "kabin-basili-b",
     "ad": "Kabin B (3B basılı)",
     "adet": 2,
     "bilesenler": [
      "kabin_1",
      "kabin_3"
     ],
     "kume": "basili",
     "yazi": "Kabin B (mavi) × 2"
    }
   ],
   "talimat_html": "<ol><li>Arka göbeği kollu yüzü yukarı bakacak biçimde masaya yatır.</li><li>İki farklı kabin var: <strong>ayakta duran yetişkin ve el sallayan çocuk</strong> olan sarı kabin, <strong>yan yana oturan iki yetişkin</strong> olan mavi kabin. Her birinden iki tane al.</li><li>Bir kabini bir kolun en dış deliğinin üstüne koy. Kabinin üstündeki yuvarlak delik, kolun deliğiyle aynı eksende dursun. Kabinin yüzü, figürler, sana baksın.</li><li>Öbür üç kabini de öbür üç kola böyle koy. Sarı ve mavi kabinler sırayla gelsin.</li><li>Resimde göbek dik durur, kabinler kolların ucunda asılı görünür. Sen göbeği masada yatık bırak. Aksları bir sonraki adımda takacaksın, o yüzden kabinleri henüz oynatma.</li></ol>",
   "kontrol_html": "<p>Dört kabin dört kolun ucunda. Her kabinin yuvarlak deliği kolun deliğiyle aynı hizada, figürler sana bakıyor. Sarı ve mavi kabinler sırayla dizili.</p>",
   "yanlis_html": "<p>Kabinin deliği kolun deliğinden kayıksa aks girmez. Kabini oynatıp iki deliğe birden bakarak hizala. Delik girişi dar gelirse kabin 3B yazıcıda yeniden basılmalı.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "kabin_0",
    "kabin_1",
    "kabin_2",
    "kabin_3"
   ],
   "kablolar": [],
   "giris": {
    "kabin_0": [
     0,
     0,
     20
    ],
    "kabin_1": [
     0,
     0,
     20
    ],
    "kabin_2": [
     0,
     0,
     20
    ],
    "kabin_3": [
     0,
     0,
     20
    ]
   },
   "kamera": {
    "yon": [
     0.6,
     0.5,
     1
    ],
    "cerceve": [
     "disli40_arka",
     "kol_arka_*",
     "kabin_*"
    ]
   },
   "kamera_kaynak": "PLAN §2.2 önerisi (T4 2026-10-31: kareyle doğrulandı); ek 'yandan' R2-görsel M-3 (Q-15-yandan, gizli 0; D-donme-dolap-t1)",
   "ek_kameralar": [
    {
     "ad": "yandan",
     "yon": [
      1,
      0.3,
      0.2
     ],
     "cerceve": [
      "disli40_arka",
      "kol_arka_*",
      "kabin_*",
      "bacak_arka_*",
      "baslik_arka"
     ]
    }
   ],
   "alt_grup": "masada kurulur, adım 17'de takılır",
   "taslak": true
  },
  {
   "no": 16,
   "kimlik": "adim-16",
   "baslik": "Ön göbek (masada): ayna kur, aksları tak",
   "parcalar_satiri": "Göbek dişlisi 40 diş × 1 (3649) · Siyah kısa pim × 8 (2780) · Kol 9L × 4 (40490) · Kabin aksı (3B basılı) × 4",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "3649",
     "ad": "Technic dişli 40 diş",
     "adet": 1,
     "bilesenler": [
      "disli40_on"
     ],
     "kume": "lego",
     "yazi": "Göbek dişlisi 40 diş × 1 (3649)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 8,
     "bilesenler": [
      "pim_kol_on_0a",
      "pim_kol_on_0b",
      "pim_kol_on_1a",
      "pim_kol_on_1b",
      "pim_kol_on_2a",
      "pim_kol_on_2b",
      "pim_kol_on_3a",
      "pim_kol_on_3b"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 8 (2780)"
    },
    {
     "parca": "40490",
     "ad": "Kalın kiriş 9L",
     "adet": 4,
     "bilesenler": [
      "kol_on_0",
      "kol_on_1",
      "kol_on_2",
      "kol_on_3"
     ],
     "kume": "lego",
     "yazi": "Kol 9L × 4 (40490)"
    },
    {
     "parca": "aks-basili",
     "ad": "Kabin aksı (3B basılı)",
     "adet": 4,
     "bilesenler": [
      "kabin_aks_0",
      "kabin_aks_1",
      "kabin_aks_2",
      "kabin_aks_3"
     ],
     "kume": "basili",
     "yazi": "Kabin aksı (3B basılı) × 4"
    }
   ],
   "talimat_html": "<ol><li>İkinci 40 dişliyi masaya yatır. Artı delik yine bir artı işareti gibi dursun.</li><li>Bu kez <strong>sağ üstteki</strong> (senden uzak, sağda) çapraz deliğe bir pim it. Hemen ilerisindeki, <strong>senden uzak yöndeki</strong> deliğe ikinci pimi it.</li><li>Bir kolu bu iki pime bas. Kol senden uzağa uzanır, artı deliğin sağından geçer.</li><li>Dişliyi çeyrek tur çevir ve aynısını yap. Dört kol olana dek sürdür.</li><li>Yukarıdan bak: senden uzağa giden kol artı deliğin sağından, sana doğru gelen kol solundan geçer. Arka göbekte bunun tersiydi.</li><li>Ön göbeği ters çevir: kollu yüzü aşağı baksın. Kollarını arka göbeğin kollarıyla, kabinlerin üstünde, üst üste getir. Her kolun deliği kabinin deliğiyle ve arkadaki kolun deliğiyle aynı eksende dursun.</li><li>Ön göbeği tek parça olarak kabinlerin üstüne indir.</li><li>Basılı aksı <strong>başlıklı ucu üstte</strong> tut ve yarıklı tırnaklı ucuyla ön kolun deliğine sok. Aks ön kolun deliğinden, kabinin yuvarlak deliğinden ve arka kolun deliğinden geçer. Başlık ön kolun dışına dayanana dek it. Tırnağın iki dili geçerken birbirine yaklaşır, arka kolun dışına çıkınca açılır ve aksı tutar.</li><li>Aynısını öbür üç aksla yap.</li><li>Resimde ön göbek kabinlerin üstüne tek parça olarak gelir, dört aks sırayla girer ve göbek dik görünür. Sen onu masada yatık kurar, ters çevirip indirirsin.</li></ol>",
   "kontrol_html": "<p>Üstten (modelin önünden) bakınca iki göbeğin kolları üst üste duruyor. Dört aksın başlığı ön kolların dışında, tırnağı arka kolların dışında. Kabinler akslarının çevresinde serbestçe sallanıyor, kollara değmiyor.</p>",
   "yanlis_html": "<p>Üstten bakınca kollar üst üste değilse (ince bir X yapıyorsa) iki göbek birbirinin aynası değildir. 14. adımın Kontrol&#x27;ündeki ve bu adımın 5. maddesindeki yön cümlesine bak. Uymayan göbeği sök ve yeniden kur. Aks sıkışıyorsa kabinin deliği kolun deliğiyle hizasızdır: aksı geri çek, hizala, yeniden it. Aksı sökmek için arka kolun dışındaki tırnağın iki dilini parmaklarınla sıkıp aksı çek.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Ön göbek, arka göbeğin aynasıdır. Pimleri bu kez sağ üstteki çapraz deliğe tak.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "disli40_on",
    "pim_kol_on_0a",
    "pim_kol_on_0b",
    "kol_on_0",
    "pim_kol_on_1a",
    "pim_kol_on_1b",
    "kol_on_1",
    "pim_kol_on_2a",
    "pim_kol_on_2b",
    "kol_on_2",
    "pim_kol_on_3a",
    "pim_kol_on_3b",
    "kol_on_3",
    "kabin_aks_0",
    "kabin_aks_1",
    "kabin_aks_2",
    "kabin_aks_3"
   ],
   "kablolar": [],
   "giris": {
    "disli40_on": [
     0,
     0,
     40
    ],
    "pim_kol_on_0a": [
     0,
     0,
     40
    ],
    "pim_kol_on_0b": [
     0,
     0,
     40
    ],
    "kol_on_0": [
     0,
     0,
     40
    ],
    "pim_kol_on_1a": [
     0,
     0,
     40
    ],
    "pim_kol_on_1b": [
     0,
     0,
     40
    ],
    "kol_on_1": [
     0,
     0,
     40
    ],
    "pim_kol_on_2a": [
     0,
     0,
     40
    ],
    "pim_kol_on_2b": [
     0,
     0,
     40
    ],
    "kol_on_2": [
     0,
     0,
     40
    ],
    "pim_kol_on_3a": [
     0,
     0,
     40
    ],
    "pim_kol_on_3b": [
     0,
     0,
     40
    ],
    "kol_on_3": [
     0,
     0,
     40
    ],
    "kabin_aks_0": [
     0,
     0,
     30
    ],
    "kabin_aks_1": [
     0,
     0,
     30
    ],
    "kabin_aks_2": [
     0,
     0,
     30
    ],
    "kabin_aks_3": [
     0,
     0,
     30
    ]
   },
   "kamera": {
    "yon": [
     0.15,
     0.25,
     1
    ],
    "cerceve": [
     "disli40_*",
     "kol_*",
     "pim_kol_*",
     "kabin_*"
    ]
   },
   "kamera_kaynak": "PLAN §2.2 önerisi: önden, kollar üst üste mi (D8; T4 2026-10-31: kareyle doğrulandı)",
   "ek_kameralar": [
    {
     "ad": "yandan",
     "yon": [
      1,
      0.3,
      0.2
     ],
     "cerceve": [
      "disli40_*",
      "kol_*",
      "pim_kol_*",
      "kabin_*"
     ]
    }
   ],
   "alt_grup": "masada kurulur, adım 17'de takılır",
   "taslak": true,
   "blok": [
    "disli40_on",
    "pim_kol_on_0a",
    "pim_kol_on_0b",
    "kol_on_0",
    "pim_kol_on_1a",
    "pim_kol_on_1b",
    "kol_on_1",
    "pim_kol_on_2a",
    "pim_kol_on_2b",
    "kol_on_2",
    "pim_kol_on_3a",
    "pim_kol_on_3b",
    "kol_on_3"
   ]
  },
  {
   "no": 17,
   "kimlik": "adim-17",
   "baslik": "Çarkı tak: arka aks ve burç",
   "parcalar_satiri": "Siyah aks 4L × 1 (3705) · Burç × 1 (3713)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "3705",
     "ad": "Aks 4L",
     "adet": 1,
     "bilesenler": [
      "aks_arka"
     ],
     "kume": "lego",
     "yazi": "Siyah aks 4L × 1 (3705)"
    },
    {
     "parca": "3713",
     "ad": "Burç",
     "adet": 1,
     "bilesenler": [
      "burc_arka"
     ],
     "kume": "lego",
     "yazi": "Burç × 1 (3713)"
    }
   ],
   "talimat_html": "<ol><li>Çarkı masadan alttan kaldır. İki göbeği ikisinden birden, iki elle tut: aksların tırnakları ve başlıkları göbekleri bağlıyor.</li><li>Çarkı dik tut: arka göbek arkada, ön göbek önde olsun. Çarkı arka A ayağın önüne getir.</li><li>Arka dişlinin dişleri 8 dişlinin dişlerine geçsin.</li><li>Arka dişlinin artı deliğini L-kirişin bir deliğinin tam önüne getir: L&#x27;nin uzun kolunda uçtan 2. delik. Bu delik, bacakları tutan iki pimin arasındadır. Bu deliği ve aksı resimde görmek için &quot;arkadan&quot; düğmesine bas.</li><li>Çarkı bir elinle alttan, bu yerde tut. Öbür elinle 4&#x27;lük siyah aksı arkadan bu delikten arka dişliye it. Aks girmezse aksı biraz çevir.</li><li>Aksı, arkada bir burç boyu (8 mm) kalana dek it. Çark artık aksta asılı durur.</li><li>Çarkı bırakmadan aksın arkada kalan ucuna burç geçir.</li></ol>",
   "kontrol_html": "<p>Arka dişlinin dişleri 8 dişliyle birbirine geçti. Burç aksı arkadan tutuyor. Çark arkadan aksta asılı duruyor.</p>",
   "yanlis_html": "<p>Çark öne sarkıyorsa aks arka dişliye tam girmemiştir. Burcu çıkar, aksı 6. maddedeki gibi yeniden it, burcu geçir.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Çarkı taşırken iki göbeği birbirine doğru bastır, aksların tırnakları gevşemesin. Çark, 18. adımda ön aks takılana dek yalnız arkadan tutunur: onu sallama, öne çekme.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "aks_arka",
    "burc_arka"
   ],
   "kablolar": [],
   "giris": {
    "aks_arka": [
     0,
     0,
     -20
    ],
    "burc_arka": [
     0,
     0,
     -20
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
   "kamera_kaynak": "PLAN §2.2 önerisi; ek 'arkadan' R2-görsel M-1 önerisi [0.25,0.4,-1] (aks 5×6 -> 22×27 px; D-donme-dolap-t1, T4 karesiyle doğrulandı)",
   "ek_kameralar": [
    {
     "ad": "arkadan",
     "yon": [
      0.25,
      0.4,
      -1
     ],
     "cerceve": [
      "baslik_arka",
      "aks_arka",
      "burc_arka",
      "motor",
      "pinyon"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 18,
   "kimlik": "adim-18",
   "baslik": "Ön A ayak ve ön aks",
   "parcalar_satiri": "Bacak 15L × 2 (32278) · Siyah kısa pim × 4 (2780) · Kiriş 3L × 1 (32523) · Durdurmalı aks 4L × 1 (87083) · Beyaz kiriş 11L × 1 (32525)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "32278",
     "ad": "Kalın kiriş 15L",
     "adet": 2,
     "bilesenler": [
      "bacak_on_sol",
      "bacak_on_sag"
     ],
     "kume": "lego",
     "yazi": "Bacak 15L × 2 (32278)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 4,
     "bilesenler": [
      "pim_tepe_on_sol",
      "pim_tepe_on_sag",
      "pim_capraz_on_a",
      "pim_capraz_on_b"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 4 (2780)"
    },
    {
     "parca": "32523",
     "ad": "Kalın kiriş 3L",
     "adet": 1,
     "bilesenler": [
      "baslik_on"
     ],
     "kume": "lego",
     "yazi": "Kiriş 3L × 1 (32523)"
    },
    {
     "parca": "87083",
     "ad": "Durdurmalı aks 4L (başlıklı aks)",
     "adet": 1,
     "bilesenler": [
      "aks_on"
     ],
     "kume": "lego",
     "yazi": "Durdurmalı aks 4L × 1 (87083)"
    },
    {
     "parca": "32525",
     "ad": "Kalın kiriş 11L",
     "adet": 1,
     "bilesenler": [
      "capraz_on"
     ],
     "kume": "lego",
     "yazi": "Beyaz kiriş 11L × 1 (32525)"
    }
   ],
   "talimat_html": "<ol><li>İki 15&#x27;lik bacağın alt deliklerini dolap tabanının öndeki iki pimine önden tak. Üst uçlarını ön dişlinin önünde birbirine yaklaştır.</li><li>İki bacağın en üst deliğine önden birer pim it.</li><li>3&#x27;lük kirişi bu iki pime bas. Kirişin ortadaki deliği ön dişlinin artı deliğinin tam önüne gelir.</li><li>Durdurmalı aksı (başlıklı aks) önden, 3&#x27;lüğün ortadaki deliğinden ön dişliye it. Başlığı 3&#x27;lüğe dayanır. Aks girmezse aksı biraz çevir ya da çarkı tutan elinle hafifçe kaldır.</li><li>Sol bacakta (motor sürücü yanı) alttan 4. deliğe önden bir pim it. Sağ bacakta alttan 13. deliğe de bir pim it.</li><li>Beyaz 11&#x27;liği bu iki pime bas.</li></ol>",
   "kontrol_html": "<p>Çark iki A ayağın arasında, kendi kendine duruyor. Önden bakınca iki beyaz 11&#x27;lik aynı yöne eğik.</p>",
   "yanlis_html": "",
   "dikkat_html": "<p><strong>Dikkat:</strong> Bu adımda önden bastırdığın her parça çarkı geriye iter. Her bastırışta öbür elinle çarkı ön göbeğin bir kolundan tut, geriye kaçmasın. Bacakların tepesi ön dişliye dayanır, onları ayrıca tutman gerekmez.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "bacak_on_sol",
    "bacak_on_sag",
    "pim_tepe_on_sol",
    "pim_tepe_on_sag",
    "baslik_on",
    "aks_on",
    "pim_capraz_on_a",
    "pim_capraz_on_b",
    "capraz_on"
   ],
   "kablolar": [],
   "giris": {
    "bacak_on_sol": [
     0,
     0,
     20
    ],
    "bacak_on_sag": [
     0,
     0,
     20
    ],
    "pim_tepe_on_sol": [
     0,
     0,
     20
    ],
    "pim_tepe_on_sag": [
     0,
     0,
     20
    ],
    "baslik_on": [
     0,
     0,
     20
    ],
    "aks_on": [
     0,
     0,
     20
    ],
    "pim_capraz_on_a": [
     0,
     0,
     20
    ],
    "pim_capraz_on_b": [
     0,
     0,
     20
    ],
    "capraz_on": [
     0,
     0,
     20
    ]
   },
   "kamera": {
    "yon": [
     0.8,
     0.6,
     1.2
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "PLAN §2.2 önerisi (T4 2026-10-31: kareyle doğrulandı); ek 'yakın: ön aks' R2-görsel M-2 (aks 9×10 -> 23×24 px, gizli 0; D-donme-dolap-t1)",
   "ek_kameralar": [
    {
     "ad": "yakın: ön aks",
     "yon": [
      0.3,
      0.3,
      1
     ],
     "cerceve": [
      "baslik_on",
      "aks_on",
      "pim_tepe_on_*",
      "disli40_on",
      "bacak_on_*",
      "capraz_on",
      "pim_capraz_on_*"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": true
  },
  {
   "no": 19,
   "kimlik": "adim-19",
   "baslik": "Motor kablosu: M20'nin AO klemensi; son kontrol",
   "parcalar_satiri": "yeni parça yok. Kablo: motor kablosu ve 2 erkek-erkek jumper (kablolar parça sayımına girmez).",
   "parcalar_ek": "yeni parça yok. Kablo: motor kablosu ve 2 erkek-erkek jumper (kablolar parça sayımına girmez).",
   "parcalar": [],
   "talimat_html": "<ol><li>Motorun kablosunun dişi ucuna 2 erkek-erkek jumper tak.</li><li>Kırmızı jumper&#x27;ı M20&#x27;nin AO klemensinin + vidasına, siyahı − vidasına sok. İki tel iki ayrı vidada olsun, metal uçları birbirine değmesin. Vidaları sık.</li><li>Kablo motordan aşağı iner ve tabanın üstünden arkaya gider. Kartla motor sürücünün arasından, içten AO&#x27;ya gelir.</li><li>Kablonun fazlasını AO&#x27;nun önünde topla.</li><li>Güç yok: Y kablo henüz hiçbir yere takılı değil (20. adımda takılacak).</li><li>Bir elinle tabanı masaya bastır. Öbür elinle çarkı ön göbeğin bir kolundan iterek yavaşça bir tur çevir. Kabinler dik kalmalı, hiçbir yere sürtmemeli.</li></ol>",
   "kontrol_html": "<p>Jumper&#x27;lar AO&#x27;nun iki ayrı vidasında sıkı, hafifçe çekince çıkmıyor. Hiçbir kablo gergin değil. Çark elle bir tur dönüyor, kabinler hep dik kalıyor. Motorun dişlileri de döndüğü için çarkın biraz dirençli dönmesi normal.</p>",
   "yanlis_html": "<p>Jumper tam girmeden vidayı sıkarsan çıkar. Çark bir yerde takılıyorsa zorlama, neye değdiğine bak. Çark sonra istediğin yönün tersine dönerse önce USB-A&#x27;yı çek, sonra AO&#x27;daki kırmızı ile siyahı yer değiştir.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Çarkı elle yalnız güç yokken çevir.</p>",
   "kurarken_dene_html": "",
   "yeni": [],
   "kablolar": [
    "motor_kablosu_kirmizi",
    "motor_kablosu_siyah"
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
   "kamera_kaynak": "PLAN §2.2 önerisi = yel 17 kamerası (T4 2026-10-31: kareyle doğrulandı)",
   "ek_kameralar": [
    {
     "ad": "yakın: M20",
     "yon": [
      0.8,
      1.1,
      -1
     ],
     "cerceve": [
      "m20",
      "v5_m20",
      "motor_kablosu_*"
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
   "adet": 52,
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
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#1E5AA8",
   "renk_ldraw": 1,
   "modelde": true,
   "ornek": "pim_bag_on_sol",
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
   "parca": "32526",
   "ad": "Kalın L kiriş 3x5",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "baslik_arka",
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
   "parca": "32278",
   "ad": "Kalın kiriş 15L",
   "adet": 4,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#646464",
   "renk_ldraw": 72,
   "modelde": true,
   "ornek": "bacak_on_sol",
   "aracta": false,
   "kaynak": "LDraw.org Parts Library: parts/32278.dat"
  },
  {
   "parca": "32523",
   "ad": "Kalın kiriş 3L",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "baslik_on",
   "aracta": true,
   "kaynak": "LDraw.org Parts Library: parts/32523.dat"
  },
  {
   "parca": "32525",
   "ad": "Kalın kiriş 11L",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#F4F4F4",
   "renk_ldraw": 15,
   "modelde": true,
   "ornek": "capraz_on",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32525"
  },
  {
   "parca": "3649",
   "ad": "Technic dişli 40 diş",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "disli40_on",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/3649"
  },
  {
   "parca": "40490",
   "ad": "Kalın kiriş 9L",
   "adet": 8,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "kol_on_0",
   "aracta": true,
   "kaynak": "LDraw.org Parts Library: parts/40490.dat"
  },
  {
   "parca": "87083",
   "ad": "Durdurmalı aks 4L (başlıklı aks)",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#646464",
   "renk_ldraw": 72,
   "modelde": true,
   "ornek": "aks_on",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/87083"
  },
  {
   "parca": "3705",
   "ad": "Aks 4L",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#1B2A34",
   "renk_ldraw": 0,
   "modelde": true,
   "ornek": "aks_arka",
   "aracta": true,
   "kaynak": "LDraw.org Parts Library: parts/3705.dat"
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
   "ornek": "burc_arka",
   "aracta": true,
   "kaynak": "LDraw.org Parts Library: parts/3713.dat"
  },
  {
   "parca": "aks-basili",
   "ad": "Kabin aksı (3B basılı)",
   "adet": 4,
   "kume": "basili",
   "grup": "elektronik",
   "renk_hex": "#2F8F5B",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "kabin_aks_0",
   "aracta": false,
   "kaynak": "yerel: baski/aks.py (başlıklı, yarıklı tırnaklı kabin aksı); 3B basılır (LEGO 5L aksın yerine)"
  },
  {
   "parca": "kabin-basili",
   "ad": "Kabin A (3B basılı)",
   "adet": 2,
   "kume": "basili",
   "grup": "elektronik",
   "renk_hex": "#F2CD37",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "kabin_0",
   "aracta": false,
   "kaynak": "yerel: baski/kabin_hafif.py v8 (kabin A: ayakta yetişkin + el sallayan çocuk); 3B basılır (O2 Ek B2: EK)"
  },
  {
   "parca": "kabin-basili-b",
   "ad": "Kabin B (3B basılı)",
   "adet": 2,
   "kume": "basili",
   "grup": "elektronik",
   "renk_hex": "#1E5AA8",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "kabin_1",
   "aracta": false,
   "kaynak": "yerel: baski/kabin_hafif.py v8 (kabin B: oturan iki yetişkin); 3B basılır"
  },
  {
   "parca": "3647",
   "ad": "Technic dişli 8 diş",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#1B2A34",
   "renk_ldraw": 0,
   "modelde": true,
   "ornek": "pinyon",
   "aracta": false,
   "kaynak": "LDraw.org Parts Library: parts/3647.dat"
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
   "ornek": "motor",
   "aracta": true,
   "kaynak": "https://thepihut.com/products/geekservo-lego-compatible-block-motor"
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
   "parca": "jumper-erkek-erkek-20cm",
   "ad": "Erkek-erkek jumper (motorun dişi DuPont ucu → AO klemensi); boyu tahmini",
   "adet": 2,
   "kume": "kablo",
   "grup": "kablo",
   "renk_hex": "#C0282D",
   "renk_ldraw": null,
   "modelde": false,
   "ornek": null,
   "aracta": true,
   "kaynak": "yerel: D:/Atolye/Deneyap/01_deneyapGiris_dk/malzeme.md (Jumper kablo: sette var)"
  }
 ],
 "ders": {
  "malzemeler": [
   {
    "parca": "39794",
    "ad": "Çerçeve 7x11 (5x9 açık)",
    "adet": 2,
    "not": "Biri taban, biri dolap tabanı olur."
   },
   {
    "parca": "2780",
    "ad": "Sürtünmeli pim 2L",
    "adet": 52,
    "not": "EK: kitte 47 tane var, 7 tane daha gerekir. Siyah kısa pim. En çok bundan var; ayrı bir kaba koy, kaybolmasın."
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
    "not": "Dönme dolabın beyni. Kumanda kolunu okur, motora ne yapacağını söyler."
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
    "not": "Siyah 5x7 çerçeve. Motor sürücünün ve kumanda kolunun altında, bir de ara çerçevede kullanılır."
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
    "not": "Motora gücü bu verir. Motor AO'ya bağlanır."
   },
   {
    "parca": "6558",
    "ad": "Sürtünmeli uzun pim 3L",
    "adet": 2,
    "not": "Mavi uzun pim (3 delik boyu)."
   },
   {
    "parca": "kumanda",
    "ad": "Deneyap M26 kumanda kolu (joystick)",
    "adet": 1,
    "not": "Çarkın hızını ve yönünü bununla seçersin."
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
    "not": "L biçimli kiriş. Arka A ayağın başında kullanılır."
   },
   {
    "parca": "powerbank",
    "ad": "Powerbank (USB-A çıkışlı; masada, modelin arkasında; LEGO'ya bağlı değil; görsellerde Power Way QC10 boyunda)",
    "adet": 1,
    "not": "Masada, modelin arkasında durur; modele takılmaz. Fişi en son takılır."
   },
   {
    "parca": "32278",
    "ad": "Kalın kiriş 15L",
    "adet": 4,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. A ayakların bacakları."
   },
   {
    "parca": "32523",
    "ad": "Kalın kiriş 3L",
    "adet": 1,
    "not": "Ön A ayağın başı."
   },
   {
    "parca": "32525",
    "ad": "Kalın kiriş 11L",
    "adet": 2,
    "not": "Beyaz kiriş. A ayakları eğik durarak sağlamlaştırır."
   },
   {
    "parca": "3649",
    "ad": "Technic dişli 40 diş",
    "adet": 2,
    "not": "EK: kitte 1 tane var, 1 tane daha gerekir. Çarkın iki göbeği. Arkadakinin dişleri 8 dişliye geçer."
   },
   {
    "parca": "40490",
    "ad": "Kalın kiriş 9L",
    "adet": 8,
    "not": "EK: kitte 4 tane var, 4 tane daha gerekir. Çarkın kolları."
   },
   {
    "parca": "87083",
    "ad": "Durdurmalı aks 4L (başlıklı aks)",
    "adet": 1,
    "not": "Başlıklı aks. Ön göbeği ön A ayağa bağlar."
   },
   {
    "parca": "3705",
    "ad": "Aks 4L",
    "adet": 2,
    "not": "Siyah aks. Biri motoru 8 dişliye, biri çarkı arka A ayağa bağlar."
   },
   {
    "parca": "3713",
    "ad": "Burç",
    "adet": 2,
    "not": "Gri burç. Aksın kaymasını önler."
   },
   {
    "parca": "aks-basili",
    "ad": "Kabin aksı (3B basılı)",
    "adet": 4,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. 3B yazıcıyla basılır. Bir ucu başlıklı, öbür ucu yarıklı tırnaklı yuvarlak aks. Kabin aksın üstünde serbestçe sallanır."
   },
   {
    "parca": "kabin-basili",
    "ad": "Kabin A (3B basılı)",
    "adet": 2,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. 3B yazıcıyla basılır. Sarı kabinde ayakta bir yetişkin ve el sallayan bir çocuk var. İki tane gerekir."
   },
   {
    "parca": "kabin-basili-b",
    "ad": "Kabin B (3B basılı)",
    "adet": 2,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. 3B yazıcıyla basılır. Mavi kabinde yan yana oturan iki yetişkin var. İki tane gerekir. Sarı ve mavi kabinler sırayla dizilir."
   },
   {
    "parca": "3647",
    "ad": "Technic dişli 8 diş",
    "adet": 1,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Siyah 8 dişli. Motorun dönüşünü çarka aktarır."
   },
   {
    "parca": "geekservo",
    "ad": "Mavi Geekservo blok DC motor (2 telli, çift yanlı çapraz aks yuvası)",
    "adet": 1,
    "not": "Mavi motor. Çarkı döndürür."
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
    "parca": "jumper-erkek-erkek-20cm",
    "ad": "Erkek-erkek jumper (motorun dişi DuPont ucu → AO klemensi); boyu tahmini",
    "adet": 2,
    "not": "Motorun kablosunu M20'ye kadar uzatır."
   },
   {
    "parca": null,
    "ad": "Küçük düz tornavida",
    "adet": 1,
    "not": "M20'nin vidalı girişlerini (VM/GND ve AO) sıkmak için."
   }
  ]
 },
 "atif_html": "<ul><li>Tasarım: bu dönme dolap, LEGO® tema projeleri için tasarlandı.</li><li>Elektronik tabanın kurulumu (1–8. adım, 9. adımın başı ve 20. adım) yel değirmeni sitesinden alındı.</li><li>Y kablo, tabla, basılı ara parça ve kart yerleşimi Deneyap robot aracından uyarlandı.</li></ul>",
 "atif_ogretmen_html": "<ul><li>Yetişkin için: 3B sahne, dönme dolabın Blender çiziminden alındı. Adım sırası ve kurulum metinleri TASLAKTIR; gerçek parçalarla henüz denenmedi. Elektronik tabanın verisi ve metni ile sitenin programı yel değirmeni sitesinden (yelsite-1) alındı; değişen cümleler ayrıca kayıt altında.</li><li>LEGO parça biçimleri: LDraw resmî parça kütüphanesi (LDraw.org Parts Library, güncelleme 2026-10, https://library.ldraw.org), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/); 2780, 41239, 32526, 3649 ve 32278 numaralı parçaların dosyaları ayrıca CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/). Değiştirildi: milimetreye ölçeklendi, eksenleri çevrildi, üçgenlere bölündü, normaller hesaplandı; özgün dosyaların değişiklik geçmişi LDraw kütüphanesindedir. LEGO® ve Technic, bu çalışmayı desteklemeyen, yetkilendirmeyen ve onaylamayan LEGO Group şirketlerinin ticari markalarıdır. LDraw™, James Jessiman mirasının sahip olduğu ve lisansladığı ticari markadır.</li><li>Bu çalışma bağımsız bir eğitim çalışmasıdır; Deneyap ya da T3 Vakfı tarafından hazırlanmamış, onaylanmamıştır. &quot;Deneyap&quot; ve &quot;Deneyap Kart&quot; adları üzerindeki haklar sahiplerinindir.</li></ul>",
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
  "motor_kablosu_kirmizi": {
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
  "motor_kablosu_siyah": {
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
  }
 }
};
