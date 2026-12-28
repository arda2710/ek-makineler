/* Yürüyen Bant: site-calisma/uret.mjs (çizim 2026-12-28) — ELLE DÜZENLEME */
window.YEL = {
 "bicim": "yel-veri-1",
 "proje": "yuruyen-bant",
 "taslak": true,
 "taslak_alanlar": [],
 "kaynak": {
  "tasarim": {
   "yol": "site-calisma/dokum.json",
   "md5": "5f95916a55aa4713640062c3e3481c14",
   "bicim": "cizim-dok-1",
   "surum": "1"
  }
 },
 "baslik": "Yürüyen Bant",
 "giris_cumle": "Üstüne koyduğun kutuyu taşıyan bir yürüyen bant kuracaksın. Mesafe sensörü kutunun geldiğini ses dalgasıyla anlar, bant kendiliğinden durur. Kutuyu alınca yeniden yürür.",
 "metin": {
  "hareket_acik": "Hareket açık: adımlar canlandırılır. Kapatmak için bas.",
  "hareket_kapali": "Hareket kapalı: adımlar canlandırılmaz. Açmak için bas.",
  "yazili": "Adımları paneldeki yazıdan izle ve bir yetişkine haber ver.",
  "soluk": "Kod yüklenince takılır",
  "ozet": "Yürüyen bandın"
 },
 "ozet": {
  "boy_mm": [
   184.6,
   120,
   212.8
  ],
  "parca_sayisi": {
   "lego": 57,
   "basili": 35,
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
   "rotor_rpm": 0,
   "yon": [
    -0.42,
    0.55,
    1
   ]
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
   "ad": "Adım 3: Arka kiriş: tabana tak, arkasına 2 pim",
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
   "ad": "Adım 4: Motor sürücü modülünü masada kur",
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
   "ad": "Adım 5: Motor sürücüyü tabana tak; I2C kablosunu karta bağla",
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
   "ad": "Adım 6: Ön ayak",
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
   "ad": "Adım 7: Kule ve iki destek",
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
   "ad": "Adım 8: Arka ray ve motor",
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
   "ad": "Adım 9: İki teker",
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
   "ad": "Adım 10: Ön ray ve iki direk (masada)",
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
   "ad": "Adım 11: Ön parçayı tak",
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
   "ad": "Adım 12: Paleti birleştir ve sar",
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
   "ad": "Adım 13: Sensörün kolu: kulenin tepesine",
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
   "ad": "Adım 14: Mesafe sensörü: banda bakacak",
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
   "ad": "Adım 15: Motorun iki teli",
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
   "ad": "Adım 16: Breadboard: iki direnç ve üç kısa tel",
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
   "ad": "Adım 17: Sensörün dört teli",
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
   "ad": "Adım 18: Karton kutu",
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
   "ad": "Adım 19: Y kablo: önce VM/GND, sonra USB-C; USB-A en son, kod yüklenince",
   "kisa_ad": "19",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 19,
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
   "rotor_rpm": 0,
   "yon": [
    -0.42,
    0.55,
    1
   ]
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
    "adim-19"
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
    "adim": 4,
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
    "adim": 4,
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
    "adim": 4,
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
    "adim": 4,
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
    "adim": 4,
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
    "adim": 4,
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
    "adim": 4,
    "grup": "motor_surucu_modulu",
    "rotor": false
   },
   {
    "ad": "pim_on_ayak1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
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
    "adim": 6,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_on_ayak2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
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
    "adim": 6,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "on_ayak",
    "parca": "64179",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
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
    "adim": 6,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "kule",
    "parca": "39794",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": null,
    "konum": [
     0,
     52,
     56
    ],
    "donus": [
     90,
     0,
     0
    ],
    "adim": 7,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_destek_sag0",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     28,
     4,
     56
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 7,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_destek_sag1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     28,
     4,
     72
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 7,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_destek_sag2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     28,
     20,
     56
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 7,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_destek_sag3",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     28,
     36,
     56
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 7,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_destek_sol0",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     -28,
     4,
     56
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 7,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_destek_sol1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     -28,
     4,
     72
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 7,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_destek_sol2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     -28,
     20,
     56
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 7,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_destek_sol3",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     -28,
     36,
     56
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 7,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "destek_sag",
    "parca": "32526",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": null,
    "konum": [
     32,
     36,
     56
    ],
    "donus": [
     -90,
     0,
     -90
    ],
    "adim": 7,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "destek_sol",
    "parca": "32526",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": null,
    "konum": [
     -32,
     36,
     56
    ],
    "donus": [
     -90,
     0,
     -90
    ],
    "adim": 7,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_arka-24",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     -24,
     44,
     60
    ],
    "donus": [
     -90,
     0,
     -90
    ],
    "adim": 8,
    "grup": "bant",
    "rotor": false
   },
   {
    "ad": "pim_arka24",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     24,
     44,
     60
    ],
    "donus": [
     -90,
     0,
     -90
    ],
    "adim": 8,
    "grup": "bant",
    "rotor": false
   },
   {
    "ad": "pim_motor40",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     40,
     44,
     60
    ],
    "donus": [
     -90,
     0,
     -90
    ],
    "adim": 8,
    "grup": "bant",
    "rotor": false
   },
   {
    "ad": "pim_motor56",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     56,
     44,
     60
    ],
    "donus": [
     -90,
     0,
     -90
    ],
    "adim": 8,
    "grup": "bant",
    "rotor": false
   },
   {
    "ad": "kiris_arka",
    "parca": "32278",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": null,
    "konum": [
     0,
     44,
     64
    ],
    "donus": [
     90,
     90,
     0
    ],
    "adim": 8,
    "grup": "bant",
    "rotor": false
   },
   {
    "ad": "motor",
    "parca": "geekservo",
    "kume": "deneyap",
    "renk_hex": "#62C3E6",
    "renk_ldraw": null,
    "konum": [
     48,
     36,
     47.94
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 8,
    "grup": "bant",
    "rotor": false
   },
   {
    "ad": "aks_motor",
    "parca": "3706",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     48,
     44,
     76
    ],
    "donus": [
     -90,
     0,
     -90
    ],
    "adim": 9,
    "grup": "bant",
    "rotor": false
   },
   {
    "ad": "aks_bos",
    "parca": "32073",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": null,
    "konum": [
     -48,
     44,
     80
    ],
    "donus": [
     -90,
     0,
     -90
    ],
    "adim": 9,
    "grup": "bant",
    "rotor": false
   },
   {
    "ad": "teker_motor",
    "parca": "39367",
    "kume": "lego",
    "renk_hex": "#3FA6DC",
    "renk_ldraw": null,
    "konum": [
     48,
     44,
     76
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 9,
    "grup": "bant",
    "rotor": false
   },
   {
    "ad": "teker_bos",
    "parca": "39367",
    "kume": "lego",
    "renk_hex": "#3FA6DC",
    "renk_ldraw": null,
    "konum": [
     -48,
     44,
     76
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 9,
    "grup": "bant",
    "rotor": false
   },
   {
    "ad": "kiris_on",
    "parca": "32278",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": null,
    "konum": [
     0,
     44,
     88
    ],
    "donus": [
     90,
     90,
     0
    ],
    "adim": 10,
    "grup": "on",
    "rotor": false
   },
   {
    "ad": "pim_direk_ust-16",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     -16,
     44,
     92
    ],
    "donus": [
     -90,
     0,
     -90
    ],
    "adim": 10,
    "grup": "on",
    "rotor": false
   },
   {
    "ad": "pim_direk_ust16",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     16,
     44,
     92
    ],
    "donus": [
     -90,
     0,
     -90
    ],
    "adim": 10,
    "grup": "on",
    "rotor": false
   },
   {
    "ad": "direk-16",
    "parca": "32524",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": null,
    "konum": [
     -16,
     28,
     96
    ],
    "donus": [
     90,
     0,
     0
    ],
    "adim": 10,
    "grup": "on",
    "rotor": false
   },
   {
    "ad": "direk16",
    "parca": "32524",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": null,
    "konum": [
     16,
     28,
     96
    ],
    "donus": [
     90,
     0,
     0
    ],
    "adim": 10,
    "grup": "on",
    "rotor": false
   },
   {
    "ad": "ara_kiris",
    "parca": "32316",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": null,
    "konum": [
     0,
     4,
     88
    ],
    "donus": [
     90,
     90,
     0
    ],
    "adim": 10,
    "grup": "on",
    "rotor": false
   },
   {
    "ad": "pim_direk_alt-16",
    "parca": "6558",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": null,
    "konum": [
     -16,
     4,
     88
    ],
    "donus": [
     -90,
     0,
     -90
    ],
    "adim": 10,
    "grup": "on",
    "rotor": false
   },
   {
    "ad": "pim_direk_alt16",
    "parca": "6558",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": null,
    "konum": [
     16,
     4,
     88
    ],
    "donus": [
     -90,
     0,
     -90
    ],
    "adim": 10,
    "grup": "on",
    "rotor": false
   },
   {
    "ad": "burc_motor",
    "parca": "3713",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": null,
    "konum": [
     48,
     44,
     96
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 11,
    "grup": "on",
    "rotor": false
   },
   {
    "ad": "burc_bos",
    "parca": "3713",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": null,
    "konum": [
     -48,
     44,
     96
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 11,
    "grup": "on",
    "rotor": false
   },
   {
    "ad": "bakla_00",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -42,
     72.755,
     76
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_01",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -30,
     72.755,
     76
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_02",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -18,
     72.755,
     76
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_03",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -6,
     72.755,
     76
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_04",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     6,
     72.755,
     76
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_05",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     18,
     72.755,
     76
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_06",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     30,
     72.755,
     76
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_07",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     42,
     72.755,
     76
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_08",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     53.4945,
     71.6229,
     76
    ],
    "donus": [
     0,
     0,
     -11.25
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_09",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     63.6471,
     67.4175,
     76
    ],
    "donus": [
     0,
     0,
     -33.75
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_10",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     71.4175,
     59.6471,
     76
    ],
    "donus": [
     0,
     0,
     -56.25
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_11",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     75.6229,
     49.4945,
     76
    ],
    "donus": [
     0,
     0,
     -78.75
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_12",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     75.6229,
     38.5055,
     76
    ],
    "donus": [
     0,
     0,
     -101.25
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_13",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     71.4175,
     28.3529,
     76
    ],
    "donus": [
     0,
     0,
     -123.75
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_14",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     63.6471,
     20.5825,
     76
    ],
    "donus": [
     0,
     0,
     -146.25
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_15",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     53.4945,
     16.3771,
     76
    ],
    "donus": [
     0,
     0,
     -168.75
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_16",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     42,
     15.245,
     76
    ],
    "donus": [
     0,
     0,
     180
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_17",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     30,
     15.245,
     76
    ],
    "donus": [
     0,
     0,
     180
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_18",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     18,
     15.245,
     76
    ],
    "donus": [
     0,
     0,
     180
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_19",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     6,
     15.245,
     76
    ],
    "donus": [
     0,
     0,
     180
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_20",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -6,
     15.245,
     76
    ],
    "donus": [
     0,
     0,
     180
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_21",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -18,
     15.245,
     76
    ],
    "donus": [
     0,
     0,
     180
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_22",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -30,
     15.245,
     76
    ],
    "donus": [
     0,
     0,
     180
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_23",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -42,
     15.245,
     76
    ],
    "donus": [
     0,
     0,
     180
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_24",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -53.4945,
     16.3771,
     76
    ],
    "donus": [
     0,
     0,
     168.75
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_25",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -63.6471,
     20.5825,
     76
    ],
    "donus": [
     0,
     0,
     146.25
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_26",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -71.4175,
     28.3529,
     76
    ],
    "donus": [
     0,
     0,
     123.75
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_27",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -75.6229,
     38.5055,
     76
    ],
    "donus": [
     0,
     0,
     101.25
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_28",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -75.6229,
     49.4945,
     76
    ],
    "donus": [
     0,
     0,
     78.75
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_29",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -71.4175,
     59.6471,
     76
    ],
    "donus": [
     0,
     0,
     56.25
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_30",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -63.6471,
     67.4175,
     76
    ],
    "donus": [
     0,
     0,
     33.75
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "bakla_31",
    "parca": "palet-bakla",
    "kume": "basili",
    "renk_hex": "#1F7A4D",
    "renk_ldraw": null,
    "konum": [
     -53.4945,
     71.6229,
     76
    ],
    "donus": [
     0,
     0,
     11.25
    ],
    "adim": 12,
    "grup": "palet",
    "rotor": false
   },
   {
    "ad": "pim_sensor_kiris-16",
    "parca": "6558",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": null,
    "konum": [
     -16,
     100,
     56
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 13,
    "grup": "sensor",
    "rotor": false
   },
   {
    "ad": "pim_sensor_kiris16",
    "parca": "6558",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": null,
    "konum": [
     16,
     100,
     56
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 13,
    "grup": "sensor",
    "rotor": false
   },
   {
    "ad": "sensor_ara",
    "parca": "32316",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": null,
    "konum": [
     0,
     100,
     56
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 13,
    "grup": "sensor",
    "rotor": false
   },
   {
    "ad": "sensor_kiris",
    "parca": "32278",
    "kume": "lego",
    "renk_hex": "#F4F4F4",
    "renk_ldraw": null,
    "konum": [
     -32,
     108,
     56
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 13,
    "grup": "sensor",
    "rotor": false
   },
   {
    "ad": "pim_sensor_l-88",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     -88,
     112,
     56
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 13,
    "grup": "sensor",
    "rotor": false
   },
   {
    "ad": "pim_sensor_l-80",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     -80,
     112,
     56
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 13,
    "grup": "sensor",
    "rotor": false
   },
   {
    "ad": "sensor_l",
    "parca": "32526",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": null,
    "konum": [
     -96,
     116,
     88
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 13,
    "grup": "sensor",
    "rotor": false
   },
   {
    "ad": "tutucu",
    "parca": "hcsr04-tutucu",
    "kume": "basili",
    "renk_hex": "#E2432B",
    "renk_ldraw": null,
    "konum": [
     -100,
     92,
     80
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 14,
    "grup": "sensor",
    "rotor": false
   },
   {
    "ad": "sensor",
    "parca": "hc-sr04",
    "kume": "diger",
    "renk_hex": "#1D4FA3",
    "renk_ldraw": null,
    "konum": [
     -95,
     92,
     80
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 14,
    "grup": "sensor",
    "rotor": false
   },
   {
    "ad": "pim_tutucu72",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     -96,
     112,
     72
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 14,
    "grup": "sensor",
    "rotor": false
   },
   {
    "ad": "pim_tutucu88",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": null,
    "konum": [
     -96,
     112,
     88
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 14,
    "grup": "sensor",
    "rotor": false
   },
   {
    "ad": "direnc_1k",
    "parca": "direnc-1k",
    "kume": "diger",
    "renk_hex": "#D8B98A",
    "renk_ldraw": null,
    "konum": [
     11.43,
     26.5,
     14.15
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 16,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "direnc_2k",
    "parca": "direnc-2k",
    "kume": "diger",
    "renk_hex": "#D8B98A",
    "renk_ldraw": null,
    "konum": [
     13.97,
     26.5,
     21.77
    ],
    "donus": [
     0,
     -9.3639,
     0
    ],
    "adim": 16,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "kablo_bb_5v_u1",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     23.12,
     26.5,
     -30.48
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 16,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "kablo_bb_5v_u2",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     11.43,
     26.5,
     -29.03
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 16,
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
     -22.86
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 16,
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
    "adim": 16,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "kablo_bb_echo_u1",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     6.35,
     26.5,
     21.77
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 16,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "kablo_bb_echo_u2",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     11.43,
     26.5,
     -18.87
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 16,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "soket_vcc",
    "parca": "jumper-soketi",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     -95,
     92,
     83.81
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 17,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "soket_trig",
    "parca": "jumper-soketi",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     -95,
     92,
     81.27
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 17,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "soket_echo",
    "parca": "jumper-soketi",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     -95,
     92,
     78.73
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 17,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "soket_gnd",
    "parca": "jumper-soketi",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     -95,
     92,
     76.19
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 17,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "uc_vcc",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     23.12,
     26.5,
     12.7
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 17,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "uc_trig",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     13.97,
     26.5,
     -21.41
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 17,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "uc_echo",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     6.35,
     26.5,
     14.15
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 17,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "uc_gnd",
    "parca": "jumper-ucu",
    "kume": "diger",
    "renk_hex": "#1A1A1A",
    "renk_ldraw": null,
    "konum": [
     20.58,
     26.5,
     10.16
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 17,
    "grup": "devre",
    "rotor": false
   },
   {
    "ad": "kutu",
    "parca": "karton-kutu",
    "kume": "diger",
    "renk_hex": "#C9A26D",
    "renk_ldraw": null,
    "konum": [
     -30,
     76.755,
     76
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 18,
    "grup": "kutu",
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
    "adim": 19,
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
    "adim": 19,
    "grup": "masada",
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
    "adim": 5,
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
    "ad": "kablo_motor_0",
    "yol": [
     [
      58.717,
      36,
      35.123
     ],
     [
      59.919,
      35.533,
      31.785
     ],
     [
      60.613,
      33.615,
      29.012
     ],
     [
      60.587,
      30.216,
      27.924
     ],
     [
      60.355,
      26.682,
      27.386
     ],
     [
      60.002,
      23.136,
      27.01
     ],
     [
      59.538,
      19.601,
      26.651
     ],
     [
      58.945,
      16.097,
      26.195
     ],
     [
      58.171,
      12.672,
      25.489
     ],
     [
      57.08,
      9.531,
      24.191
     ],
     [
      55.626,
      6.887,
      22.268
     ],
     [
      53.893,
      4.719,
      20.008
     ],
     [
      51.928,
      3.009,
      17.551
     ],
     [
      49.767,
      1.694,
      15.016
     ],
     [
      47.292,
      0.86,
      12.575
     ],
     [
      44.521,
      0.581,
      10.324
     ],
     [
      41.722,
      0.606,
      8.088
     ],
     [
      39.058,
      0.774,
      5.699
     ],
     [
      36.724,
      0.952,
      2.991
     ],
     [
      35.031,
      0.992,
      -0.154
     ],
     [
      34.176,
      0.881,
      -3.626
     ],
     [
      33.851,
      0.725,
      -7.189
     ],
     [
      33.838,
      0.57,
      -10.769
     ],
     [
      34.015,
      0.443,
      -14.346
     ],
     [
      34.309,
      0.373,
      -17.916
     ],
     [
      34.659,
      0.398,
      -21.482
     ],
     [
      34.992,
      0.588,
      -25.045
     ],
     [
      35.158,
      1.129,
      -28.579
     ],
     [
      35.265,
      2.288,
      -31.962
     ],
     [
      35.361,
      3.984,
      -35.115
     ],
     [
      35.368,
      5.922,
      -38.125
     ],
     [
      35.316,
      8.15,
      -40.928
     ],
     [
      34.3,
      9.767,
      -43.899
     ],
     [
      32.049,
      10.145,
      -46.625
     ],
     [
      28.782,
      10.229,
      -47.988
     ],
     [
      25.22,
      10.089,
      -48.327
     ],
     [
      21.647,
      10.001,
      -48.581
     ],
     [
      18.071,
      10.174,
      -48.655
     ],
     [
      14.494,
      10.389,
      -48.655
     ],
     [
      10.991,
      10.257,
      -49.271
     ],
     [
      8.447,
      9.318,
      -51.533
     ],
     [
      6.758,
      7.782,
      -54.287
     ],
     [
      5.479,
      5.373,
      -56.581
     ],
     [
      4.439,
      2.662,
      -58.678
     ],
     [
      2.214,
      0.993,
      -60.753
     ],
     [
      -1.069,
      1.004,
      -62.143
     ],
     [
      -4.629,
      0.8,
      -62.3
     ],
     [
      -8.192,
      1.031,
      -62.156
     ],
     [
      -11.676,
      1.842,
      -62.337
     ],
     [
      -14.895,
      3.353,
      -62.587
     ],
     [
      -16.715,
      6.346,
      -62.827
     ],
     [
      -17.245,
      9.88,
      -63.032
     ],
     [
      -17.677,
      13.433,
      -63.211
     ],
     [
      -17.929,
      17.006,
      -63.297
     ],
     [
      -18.099,
      20.58,
      -63.483
     ],
     [
      -18.375,
      24.122,
      -63.951
     ],
     [
      -18.691,
      27.631,
      -64.597
     ],
     [
      -19.041,
      30.706,
      -66.199
     ],
     [
      -21.939,
      28.723,
      -67.508
     ],
     [
      -24.92,
      26.858,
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
    "adim": 15,
    "boy_mm": 213.1,
    "uc0": {
     "bilesen": "motor",
     "nokta": "tel"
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
      60.383,
      36,
      35.457
     ],
     [
      60.55,
      34.626,
      32.157
     ],
     [
      60.531,
      31.823,
      30.017
     ],
     [
      60.523,
      28.423,
      28.884
     ],
     [
      60.479,
      24.943,
      28.022
     ],
     [
      60.367,
      21.446,
      27.235
     ],
     [
      60.151,
      17.962,
      26.419
     ],
     [
      59.776,
      14.525,
      25.469
     ],
     [
      59.12,
      11.236,
      24.214
     ],
     [
      57.967,
      8.377,
      22.402
     ],
     [
      56.404,
      5.971,
      20.257
     ],
     [
      54.533,
      4.012,
      17.914
     ],
     [
      52.434,
      2.472,
      15.451
     ],
     [
      50.161,
      1.307,
      12.937
     ],
     [
      47.51,
      0.723,
      10.605
     ],
     [
      44.679,
      0.592,
      8.409
     ],
     [
      41.895,
      0.695,
      6.154
     ],
     [
      39.338,
      0.881,
      3.65
     ],
     [
      37.279,
      1.002,
      0.727
     ],
     [
      36.076,
      0.937,
      -2.638
     ],
     [
      35.58,
      0.79,
      -6.183
     ],
     [
      35.476,
      0.63,
      -9.763
     ],
     [
      35.609,
      0.49,
      -13.343
     ],
     [
      35.884,
      0.398,
      -16.917
     ],
     [
      36.236,
      0.387,
      -20.485
     ],
     [
      36.597,
      0.516,
      -24.05
     ],
     [
      36.841,
      0.924,
      -27.602
     ],
     [
      36.934,
      1.907,
      -31.043
     ],
     [
      37.056,
      3.493,
      -34.254
     ],
     [
      37.041,
      5.283,
      -37.36
     ],
     [
      37.056,
      7.372,
      -40.273
     ],
     [
      36.507,
      9.276,
      -43.237
     ],
     [
      34.738,
      10.04,
      -46.23
     ],
     [
      32.103,
      10.187,
      -48.629
     ],
     [
      28.713,
      10.204,
      -49.716
     ],
     [
      25.144,
      10.069,
      -50.025
     ],
     [
      21.57,
      10.005,
      -50.293
     ],
     [
      17.992,
      10.21,
      -50.33
     ],
     [
      14.413,
      10.425,
      -50.334
     ],
     [
      10.995,
      10.111,
      -51.174
     ],
     [
      8.966,
      8.778,
      -53.752
     ],
     [
      7.491,
      6.794,
      -56.333
     ],
     [
      6.424,
      4.185,
      -58.546
     ],
     [
      5.012,
      1.725,
      -60.712
     ],
     [
      2.213,
      0.912,
      -62.682
     ],
     [
      -1.145,
      0.987,
      -63.9
     ],
     [
      -4.715,
      0.787,
      -63.98
     ],
     [
      -8.278,
      1.06,
      -63.86
     ],
     [
      -11.754,
      1.912,
      -64.048
     ],
     [
      -14.922,
      3.524,
      -64.297
     ],
     [
      -16.659,
      6.584,
      -64.537
     ],
     [
      -17.245,
      10.112,
      -64.745
     ],
     [
      -17.723,
      13.662,
      -64.896
     ],
     [
      -17.971,
      17.239,
      -64.886
     ],
     [
      -18.128,
      20.811,
      -65.107
     ],
     [
      -18.365,
      24.152,
      -66.317
     ],
     [
      -18.646,
      27.167,
      -68.237
     ],
     [
      -18.804,
      30.222,
      -70.102
     ],
     [
      -22.016,
      28.827,
      -70.971
     ],
     [
      -24.919,
      26.858,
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
    "adim": 15,
    "boy_mm": 213.3,
    "uc0": {
     "bilesen": "motor",
     "nokta": "tel"
    },
    "uc1": {
     "bilesen": "m20",
     "nokta": "AO"
    },
    "parca": "jumper-erkek-erkek-30cm"
   },
   {
    "ad": "kablo_bb_5v",
    "yol": [
     [
      23.12,
      33.5,
      -30.48
     ],
     [
      22.382,
      36.84,
      -30.389
     ],
     [
      20.195,
      39.631,
      -30.117
     ],
     [
      17.275,
      41.5,
      -29.755
     ],
     [
      14.355,
      39.631,
      -29.393
     ],
     [
      12.168,
      36.84,
      -29.121
     ],
     [
      11.43,
      33.5,
      -29.03
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#C0282D",
    "adim": 16,
    "boy_mm": 20.9,
    "uc0": {
     "bilesen": "kablo_bb_5v_u1",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "kablo_bb_5v_u2",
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
      -22.86
     ],
     [
      20,
      36.816,
      -22.929
     ],
     [
      18.186,
      39.75,
      -23.145
     ],
     [
      15.46,
      41.341,
      -23.47
     ],
     [
      13.162,
      38.808,
      -23.744
     ],
     [
      11.53,
      35.769,
      -23.938
     ],
     [
      11.43,
      33.5,
      -23.95
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#202020",
    "adim": 16,
    "boy_mm": 19.2,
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
    "ad": "kablo_bb_echo",
    "yol": [
     [
      6.35,
      33.5,
      21.77
     ],
     [
      6.46,
      36.743,
      20.892
     ],
     [
      6.764,
      39.345,
      18.459
     ],
     [
      7.093,
      41.744,
      15.826
     ],
     [
      7.439,
      43.98,
      13.056
     ],
     [
      7.803,
      46.028,
      10.147
     ],
     [
      8.187,
      47.814,
      7.073
     ],
     [
      8.598,
      49.139,
      3.782
     ],
     [
      9.037,
      49.397,
      0.272
     ],
     [
      9.459,
      48.326,
      -3.104
     ],
     [
      9.852,
      46.66,
      -6.243
     ],
     [
      10.222,
      44.686,
      -9.202
     ],
     [
      10.573,
      42.508,
      -12.018
     ],
     [
      10.908,
      40.163,
      -14.698
     ],
     [
      11.223,
      37.641,
      -17.214
     ],
     [
      11.453,
      34.675,
      -19.056
     ],
     [
      11.43,
      33.5,
      -18.87
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#2E9B48",
    "adim": 16,
    "boy_mm": 54.5,
    "uc0": {
     "bilesen": "kablo_bb_echo_u1",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "kablo_bb_echo_u2",
     "nokta": "serbest"
    },
    "parca": "jumper-erkek-erkek-20cm"
   },
   {
    "ad": "kablo_hc_vcc",
    "yol": [
     [
      -97.85,
      67,
      83.81
     ],
     [
      -97.921,
      63.518,
      83.127
     ],
     [
      -97.462,
      60.953,
      80.712
     ],
     [
      -96.978,
      58.902,
      77.822
     ],
     [
      -96.427,
      57.027,
      74.826
     ],
     [
      -95.784,
      55.239,
      71.794
     ],
     [
      -95.021,
      53.501,
      68.762
     ],
     [
      -94.101,
      51.788,
      65.76
     ],
     [
      -92.967,
      50.084,
      62.827
     ],
     [
      -91.52,
      48.379,
      60.038
     ],
     [
      -89.583,
      46.677,
      57.567
     ],
     [
      -87.129,
      45.004,
      55.58
     ],
     [
      -84.352,
      43.413,
      53.987
     ],
     [
      -81.373,
      41.935,
      52.67
     ],
     [
      -78.265,
      40.588,
      51.52
     ],
     [
      -75.074,
      39.384,
      50.441
     ],
     [
      -71.832,
      38.345,
      49.343
     ],
     [
      -68.576,
      37.501,
      48.128
     ],
     [
      -65.356,
      36.905,
      46.691
     ],
     [
      -62.145,
      36.639,
      45.139
     ],
     [
      -58.931,
      36.663,
      43.57
     ],
     [
      -55.73,
      36.907,
      41.991
     ],
     [
      -52.549,
      37.306,
      40.404
     ],
     [
      -49.385,
      37.799,
      38.808
     ],
     [
      -46.235,
      38.33,
      37.199
     ],
     [
      -43.09,
      38.84,
      35.57
     ],
     [
      -39.985,
      39.316,
      33.86
     ],
     [
      -37.02,
      39.882,
      31.941
     ],
     [
      -34.129,
      40.519,
      29.932
     ],
     [
      -31.222,
      41.195,
      27.96
     ],
     [
      -28.204,
      41.877,
      26.166
     ],
     [
      -24.988,
      42.52,
      24.746
     ],
     [
      -21.551,
      43.062,
      23.947
     ],
     [
      -18.019,
      43.529,
      24.113
     ],
     [
      -14.574,
      43.946,
      24.97
     ],
     [
      -11.212,
      44.307,
      26.138
     ],
     [
      -7.87,
      44.612,
      27.38
     ],
     [
      -4.476,
      44.849,
      28.482
     ],
     [
      -0.97,
      44.992,
      29.147
     ],
     [
      2.577,
      44.989,
      28.86
     ],
     [
      5.879,
      44.93,
      27.506
     ],
     [
      8.9,
      44.833,
      25.597
     ],
     [
      11.712,
      44.636,
      23.396
     ],
     [
      14.378,
      44.268,
      21.04
     ],
     [
      16.947,
      43.597,
      18.645
     ],
     [
      19.42,
      42.269,
      16.451
     ],
     [
      21.353,
      39.882,
      14.646
     ],
     [
      22.694,
      36.917,
      13.175
     ],
     [
      23.12,
      33.5,
      12.7
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#C0282D",
    "adim": 17,
    "boy_mm": 171.4,
    "uc0": {
     "bilesen": "soket_vcc",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "uc_vcc",
     "nokta": "serbest"
    },
    "parca": "jumper-disi-erkek-uzun"
   },
   {
    "ad": "kablo_hc_trig",
    "yol": [
     [
      -97.85,
      67,
      81.27
     ],
     [
      -97.939,
      63.501,
      80.575
     ],
     [
      -97.271,
      60.937,
      78.174
     ],
     [
      -96.503,
      58.893,
      75.314
     ],
     [
      -95.652,
      57.03,
      72.354
     ],
     [
      -94.709,
      55.259,
      69.366
     ],
     [
      -93.653,
      53.542,
      66.385
     ],
     [
      -92.457,
      51.855,
      63.439
     ],
     [
      -91.074,
      50.183,
      60.568
     ],
     [
      -89.43,
      48.513,
      57.838
     ],
     [
      -87.388,
      46.846,
      55.395
     ],
     [
      -84.897,
      45.193,
      53.397
     ],
     [
      -82.111,
      43.596,
      51.777
     ],
     [
      -79.131,
      42.096,
      50.428
     ],
     [
      -76.023,
      40.717,
      49.247
     ],
     [
      -72.83,
      39.479,
      48.141
     ],
     [
      -69.582,
      38.407,
      47.02
     ],
     [
      -66.315,
      37.536,
      45.79
     ],
     [
      -63.076,
      36.922,
      44.349
     ],
     [
      -59.845,
      36.642,
      42.79
     ],
     [
      -56.61,
      36.658,
      41.216
     ],
     [
      -53.387,
      36.897,
      39.631
     ],
     [
      -50.184,
      37.295,
      38.038
     ],
     [
      -47.001,
      37.79,
      36.433
     ],
     [
      -43.832,
      38.325,
      34.812
     ],
     [
      -40.673,
      38.841,
      33.166
     ],
     [
      -37.503,
      39.336,
      31.534
     ],
     [
      -34.297,
      39.97,
      30.028
     ],
     [
      -31.094,
      40.701,
      28.557
     ],
     [
      -27.94,
      41.451,
      26.994
     ],
     [
      -24.88,
      42.139,
      25.23
     ],
     [
      -21.962,
      42.7,
      23.2
     ],
     [
      -19.224,
      43.108,
      20.902
     ],
     [
      -16.701,
      43.501,
      18.367
     ],
     [
      -14.324,
      43.901,
      15.694
     ],
     [
      -12.046,
      44.294,
      12.936
     ],
     [
      -9.836,
      44.667,
      10.119
     ],
     [
      -7.677,
      45.014,
      7.26
     ],
     [
      -5.556,
      45.325,
      4.369
     ],
     [
      -3.464,
      45.591,
      1.452
     ],
     [
      -1.392,
      45.798,
      -1.484
     ],
     [
      0.667,
      45.931,
      -4.433
     ],
     [
      2.719,
      45.962,
      -7.39
     ],
     [
      4.774,
      45.85,
      -10.343
     ],
     [
      6.84,
      45.515,
      -13.27
     ],
     [
      8.925,
      44.77,
      -16.101
     ],
     [
      10.939,
      43.084,
      -18.518
     ],
     [
      12.502,
      40.285,
      -20.118
     ],
     [
      13.608,
      37.006,
      -21.092
     ],
     [
      13.97,
      33.5,
      -21.41
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#E2B713",
    "adim": 17,
    "boy_mm": 176.2,
    "uc0": {
     "bilesen": "soket_trig",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "uc_trig",
     "nokta": "serbest"
    },
    "parca": "jumper-disi-erkek-uzun"
   },
   {
    "ad": "kablo_hc_echo",
    "yol": [
     [
      -97.85,
      67,
      78.73
     ],
     [
      -97.96,
      63.516,
      78.038
     ],
     [
      -97.103,
      60.972,
      75.701
     ],
     [
      -96.075,
      58.958,
      72.921
     ],
     [
      -94.953,
      57.132,
      70.048
     ],
     [
      -93.741,
      55.403,
      67.151
     ],
     [
      -92.429,
      53.73,
      64.265
     ],
     [
      -90.999,
      52.093,
      61.415
     ],
     [
      -89.417,
      50.474,
      58.635
     ],
     [
      -87.634,
      48.862,
      55.977
     ],
     [
      -85.556,
      47.25,
      53.546
     ],
     [
      -83.096,
      45.635,
      51.504
     ],
     [
      -80.358,
      44.045,
      49.828
     ],
     [
      -77.431,
      42.525,
      48.424
     ],
     [
      -74.375,
      41.108,
      47.201
     ],
     [
      -71.227,
      39.819,
      46.07
     ],
     [
      -68.017,
      38.687,
      44.946
     ],
     [
      -64.774,
      37.75,
      43.742
     ],
     [
      -61.541,
      37.058,
      42.36
     ],
     [
      -58.328,
      36.685,
      40.819
     ],
     [
      -55.102,
      36.627,
      39.257
     ],
     [
      -51.886,
      36.809,
      37.686
     ],
     [
      -48.688,
      37.165,
      36.105
     ],
     [
      -45.511,
      37.635,
      34.513
     ],
     [
      -42.352,
      38.162,
      32.903
     ],
     [
      -39.207,
      38.691,
      31.266
     ],
     [
      -36.081,
      39.171,
      29.579
     ],
     [
      -33.059,
      39.72,
      27.731
     ],
     [
      -30.12,
      40.352,
      25.779
     ],
     [
      -27.194,
      41.035,
      23.823
     ],
     [
      -24.207,
      41.737,
      21.971
     ],
     [
      -21.084,
      42.422,
      20.353
     ],
     [
      -17.772,
      43.04,
      19.138
     ],
     [
      -14.323,
      43.776,
      18.525
     ],
     [
      -10.849,
      44.637,
      18.346
     ],
     [
      -7.362,
      45.47,
      18.386
     ],
     [
      -3.842,
      46.131,
      18.501
     ],
     [
      -0.27,
      46.347,
      18.508
     ],
     [
      2.998,
      45.233,
      17.914
     ],
     [
      4.769,
      42.419,
      16.649
     ],
     [
      5.696,
      39.213,
      15.35
     ],
     [
      6.287,
      35.862,
      14.228
     ],
     [
      6.35,
      33.5,
      14.15
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#2E9B48",
    "adim": 17,
    "boy_mm": 149.1,
    "uc0": {
     "bilesen": "soket_echo",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "uc_echo",
     "nokta": "serbest"
    },
    "parca": "jumper-disi-erkek-uzun"
   },
   {
    "ad": "kablo_hc_gnd",
    "yol": [
     [
      -97.85,
      67,
      76.19
     ],
     [
      -97.979,
      63.52,
      75.495
     ],
     [
      -96.942,
      60.995,
      73.216
     ],
     [
      -95.668,
      59.015,
      70.516
     ],
     [
      -94.291,
      57.228,
      67.733
     ],
     [
      -92.827,
      55.541,
      64.93
     ],
     [
      -91.274,
      53.916,
      62.14
     ],
     [
      -89.621,
      52.328,
      59.386
     ],
     [
      -87.849,
      50.762,
      56.695
     ],
     [
      -85.919,
      49.204,
      54.109
     ],
     [
      -83.771,
      47.645,
      51.704
     ],
     [
      -81.317,
      46.072,
      49.624
     ],
     [
      -78.607,
      44.495,
      47.894
     ],
     [
      -75.717,
      42.961,
      46.435
     ],
     [
      -72.698,
      41.508,
      45.165
     ],
     [
      -69.585,
      40.169,
      44.001
     ],
     [
      -66.403,
      38.977,
      42.864
     ],
     [
      -63.179,
      37.971,
      41.67
     ],
     [
      -59.946,
      37.205,
      40.33
     ],
     [
      -56.736,
      36.747,
      38.809
     ],
     [
      -53.511,
      36.615,
      37.255
     ],
     [
      -50.29,
      36.741,
      35.69
     ],
     [
      -47.087,
      37.058,
      34.117
     ],
     [
      -43.905,
      37.503,
      32.531
     ],
     [
      -40.743,
      38.021,
      30.926
     ],
     [
      -37.599,
      38.556,
      29.293
     ],
     [
      -34.468,
      39.05,
      27.621
     ],
     [
      -31.341,
      39.572,
      25.951
     ],
     [
      -28.224,
      40.181,
      24.292
     ],
     [
      -25.133,
      40.852,
      22.609
     ],
     [
      -22.086,
      41.558,
      20.86
     ],
     [
      -19.108,
      42.268,
      18.999
     ],
     [
      -16.231,
      42.947,
      16.975
     ],
     [
      -13.6,
      43.635,
      14.647
     ],
     [
      -11.261,
      44.374,
      12.036
     ],
     [
      -8.997,
      45.086,
      9.351
     ],
     [
      -6.542,
      45.683,
      6.814
     ],
     [
      -3.614,
      46.019,
      4.797
     ],
     [
      -0.365,
      45.91,
      3.298
     ],
     [
      3.006,
      45.548,
      2.145
     ],
     [
      6.504,
      45.142,
      1.515
     ],
     [
      10.011,
      45.001,
      2.006
     ],
     [
      12.316,
      45.753,
      4.562
     ],
     [
      13.719,
      46.733,
      7.707
     ],
     [
      14.914,
      47.544,
      10.985
     ],
     [
      16.494,
      47.376,
      14.088
     ],
     [
      18.172,
      44.365,
      13.879
     ],
     [
      19.219,
      41.205,
      12.56
     ],
     [
      20.051,
      38.043,
      11.094
     ],
     [
      20.645,
      34.69,
      10.095
     ],
     [
      20.58,
      33.5,
      10.16
     ]
    ],
    "cap_mm": 1.4,
    "renk": "#202020",
    "adim": 17,
    "boy_mm": 176.3,
    "uc0": {
     "bilesen": "soket_gnd",
     "nokta": "serbest"
    },
    "uc1": {
     "bilesen": "uc_gnd",
     "nokta": "serbest"
    },
    "parca": "jumper-disi-erkek-uzun"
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
    "adim": 19,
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
    "adim": 19,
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
    "adim": 19,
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
      -5.641,
      7.834,
      -97.745
     ],
     [
      -4.652,
      3.954,
      -103.611
     ],
     [
      -3.488,
      1.845,
      -110.218
     ],
     [
      -2.465,
      1.742,
      -117.248
     ],
     [
      -1.481,
      1.723,
      -124.285
     ],
     [
      -0.682,
      1.75,
      -131.345
     ],
     [
      0.301,
      1.713,
      -138.372
     ],
     [
      2.538,
      1.768,
      -145.077
     ],
     [
      6.148,
      4.342,
      -150.587
     ],
     [
      11.003,
      7.47,
      -154.686
     ],
     [
      17.537,
      8.91,
      -156.183
     ],
     [
      24.631,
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
    "adim": 19,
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
   }
  ],
  "ayrik": [
   {
    "adimlar": [
     4
    ],
    "takilma_adimi": 5,
    "bilesenler": [
     "m20_cerceve",
     "pim_v5_m20_1",
     "pim_v5_m20_2",
     "pim_v5_m20_3",
     "pim_v5_m20_4",
     "v5_m20",
     "m20"
    ],
    "ofset": [
     0,
     0,
     -60
    ],
    "kaynak": "şablon"
   },
   {
    "adimlar": [
     10
    ],
    "takilma_adimi": 11,
    "bilesenler": [
     "kiris_on",
     "pim_direk_ust-16",
     "pim_direk_ust16",
     "direk-16",
     "direk16",
     "ara_kiris",
     "pim_direk_alt-16",
     "pim_direk_alt16"
    ],
    "ofset": [
     0,
     0,
     80
    ],
    "kaynak": "ön parça önden yaklaşır"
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
   "baslik": "Arka kiriş: tabana tak, arkasına 2 pim",
   "parcalar_satiri": "Siyah kısa pim × 4 (2780) · Kiriş 1 (13L) × 1 (41239)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 4,
     "bilesenler": [
      "pim_arka1",
      "pim_arka2",
      "pim_m20_on1",
      "pim_m20_on2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 4 (2780)"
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
   "talimat_html": "<ol><li>Tabanın arka kısa kenarında, iki köşeden 2. delik yatay delik (arkaya bakar). Bu iki deliğe arkadan birer pim it. Yarıları arkada kalsın.</li><li>13L kirişi (bundan sonra <strong>arka kiriş</strong>) kenarı üstünde tut, delikleri önden arkaya baksın.</li><li>Kirişin bir ucunu seç: bu uç <strong>kısa uç</strong> olacak. Kısa uçtan 4. ve 8. deliği iki pime getir, kirişi tabana bastır.</li><li>Kısa uç <strong>motor sürücü yanına (sol)</strong> gelsin. Kiriş tabandan solda ≈ 1,6 cm, sağda ≈ 3,2 cm taşar.</li><li>Kısa uçtaki 1. ve 2. deliğe ARKADAN birer pim it, yarıları arkada kalsın. Motor sürücü modülü 5. adımda bu iki pime takılır.</li></ol>",
   "kontrol_html": "<p>Kiriş tabana boşluksuz dayanıyor. Kirişin arkasında, kısa uçta yan yana 2 pim var. Tabandan gelen iki pim kirişin arka yüzünden taşmıyor.</p>",
   "yanlis_html": "<p>Kısa uç sağa gelirse motor sürücü modülü kartın I2C soketinden uzak yana düşer, I2C kablosu yetişmez. Kiriş pimlerini önden itersen yarıları öne çıkar, modüller takılamaz.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_arka1",
    "pim_arka2",
    "arka_kiris1",
    "pim_m20_on1",
    "pim_m20_on2"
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
   "baslik": "Motor sürücü modülünü masada kur",
   "parcalar_satiri": "Motor sürücü çerçevesi 5x7 × 1 (64179) · Siyah kısa pim × 4 (2780) · Basılı ara parça × 1 · Motor sürücü M20 × 1. Kablolar: bir I2C kablosu, şimdilik yalnız bir ucu takılır.",
   "parcalar_ek": "Kablo: bir I2C kablosu, şimdilik yalnız bir ucu takılır.",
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
   "talimat_html": "<ol><li>Bu modülü masada kurarsın, 5. adımda tabana takarsın.</li><li>5×7 çerçeveyi (bundan sonra <strong>motor sürücü çerçevesi</strong>) masaya yatık koy.</li><li>Basılı ara parçayı çerçevenin üstüne koy. Ara parçanın dört köşe deliği çerçevenin dört köşe deliğine denk gelsin.</li><li>Dört pimi ara parçanın köşe deliklerinden üstten çerçeveye it (araçtaki gibi).</li><li>M20&#x27;yi bastırmadan ÖNCE I2C kablosunun bir ucunu M20&#x27;nin altındaki, AO klemensine yakın sokete tak. Soketler M20&#x27;nin iki kısa kenarında, alt yüzdedir. Kablonun öbür ucu boşta kalsın.</li><li>M20&#x27;nin yazılarına bak. Bir uzun yanında iki klemens bloğu var (AO ve BO). Öbür uzun yanında tek blok var (VM/GND).</li><li>M20&#x27;yi ara parçaya bastır. M20&#x27;nin uzun yanı çerçevenin uzun yanı boyunca olsun.</li></ol>",
   "kontrol_html": "<p>M20 sonuna kadar oturdu. Her pimin bileziği ara parçanın üstüne değiyor. Ara parça oynamıyor. I2C kablosunun bir ucu M20&#x27;nin altında, öbür ucu boşta.</p>",
   "yanlis_html": "<p>Ara parçayı 90° dönük koyarsan delikler denk gelmez. I2C kablosunu M20&#x27;yi bastırdıktan sonra takmaya çalışırsan soketlere ulaşamazsın, parmak girmez.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> I2C kablosunu M20&#x27;yi basılı ara parçaya bastırmadan önce tak. Bastırdıktan sonra soketlere ulaşamazsın, M20&#x27;yi sökmen gerekir.</p>",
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
   "alt_grup": "masada kurulur, adım 5'te takılır",
   "taslak": false
  },
  {
   "no": 5,
   "kimlik": "adim-5",
   "baslik": "Motor sürücüyü tabana tak; I2C kablosunu karta bağla",
   "parcalar_satiri": "yeni parça yok. Kablo: kart ile M20 arasındaki I2C kablosunun boş ucu.",
   "parcalar_ek": "yeni parça yok. Kablo: kart ile M20 arasındaki I2C kablosunun boş ucu.",
   "parcalar": [],
   "talimat_html": "<ol><li>Motor sürücü modülünü iki elle tut. VM/GND klemensi dışarı, sola baksın.</li><li>Modülü masada öne doğru it: arka kirişin kısa ucundaki 2 pim, motor sürücü çerçevesinin ön kenarına girer. AO/BO tarafındaki köşeden 2. ve 3. delik.</li><li>M20&#x27;nin ön soketinden çıkan I2C kablosunun boş ucunu kartın USB-C yanındaki I2C soketine tak. Fazlası gevşek bir ilmik olsun.</li></ol>",
   "kontrol_html": "<p>Motor sürücü çerçevesi arka kirişe boşluksuz dayanıyor ve masada düz yatıyor. I2C kablosu gergin değil, fişi soketine tam girmiş.</p>",
   "yanlis_html": "<p>Modülü ters tutarsan (VM/GND sağa baksa) kablolar yollarına uymaz. Çıkar, çevirip yeniden tak.</p>",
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
   "baslik": "Ön ayak",
   "parcalar_satiri": "Siyah kısa pim × 2 (2780) · Ön ayak 5x7 × 1 (64179)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_on_ayak1",
      "pim_on_ayak2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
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
    }
   ],
   "talimat_html": "<ol><li>Tabanın ön kısa kenarında, iki köşeden 2. deliğe önden birer pim it. Pimlerin yarısı önde kalsın.</li><li>5×7 çerçeveyi (bundan sonra <strong>ön ayak</strong>) masaya yatık koy. Uzun kenarı (7 delik) sağa-sola uzansın.</li><li>Arka uzun kenarında iki köşeden 2. deliği iki pime getir. Ayağı masada arkaya iterek pimlere bastır.</li></ol>",
   "kontrol_html": "<p>Ön ayak masada düz yatıyor, tabana boşluksuz dayanıyor.</p>",
   "yanlis_html": "<p>Çerçeveyi 90° dönük koyarsan (uzun kenarı öne baksa) kulenin destekleri yerine gelmez.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_on_ayak1",
    "pim_on_ayak2",
    "on_ayak"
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
     24
    ]
   },
   "kamera": {
    "yon": [
     0.9,
     0.9,
     1.2
    ],
    "cerceve": [
     "on_ayak",
     "pim_on_ayak*",
     "taban"
    ]
   },
   "kamera_kaynak": "site-calisma/uret.mjs",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true,
   "no": 6,
   "kimlik": "adim-6"
  },
  {
   "baslik": "Kule ve iki destek",
   "parcalar_satiri": "Kule çerçevesi 7x11 × 1 (39794) · Siyah kısa pim × 8 (2780) · Destek, L kiriş × 2 (32526)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "39794",
     "ad": "Çerçeve 7x11 (5x9 açık)",
     "adet": 1,
     "bilesenler": [
      "kule"
     ],
     "kume": "lego",
     "yazi": "Kule çerçevesi 7x11 × 1 (39794)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 8,
     "bilesenler": [
      "pim_destek_sag0",
      "pim_destek_sag1",
      "pim_destek_sag2",
      "pim_destek_sag3",
      "pim_destek_sol0",
      "pim_destek_sol1",
      "pim_destek_sol2",
      "pim_destek_sol3"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 8 (2780)"
    },
    {
     "parca": "32526",
     "ad": "Kalın L kiriş 3x5",
     "adet": 2,
     "bilesenler": [
      "destek_sag",
      "destek_sol"
     ],
     "kume": "lego",
     "yazi": "Destek, L kiriş × 2 (32526)"
    }
   ],
   "talimat_html": "<ol><li>Her L kirişin (bundan sonra <strong>destek</strong>) aynı yüzüne dört pim it: uzun kolun ucuna ve ucundan 3. deliğe, köşesine ve kısa kolun ucuna. İki destek birbirinin aynadaki görüntüsü olsun.</li><li>7×11 çerçeveyi dik tut, ön ayağın üstüne koy. Kısa kenarı aşağıda, geniş yüzü öne baksın. Arkadan 2. delik sırasının üstünde dursun.</li><li>Bir desteği sağdan it: köşesi ve kısa kolu ön ayağın yan deliklerine, uzun kolunun iki pimi kulenin yan deliklerine girer.</li><li>Öbür desteği soldan aynı biçimde it.</li></ol>",
   "kontrol_html": "<p>Kule dik duruyor, öne arkaya sallanmıyor. Desteklerin kısa kolu masanın üstünde, öne bakıyor.</p>",
   "yanlis_html": "<p>Destekler ters takılırsa kısa kol arkaya bakar ve tabana çarpar. Kısa kol hep öne baksın.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "kule",
    "pim_destek_sag0",
    "pim_destek_sag1",
    "pim_destek_sag2",
    "pim_destek_sag3",
    "pim_destek_sol0",
    "pim_destek_sol1",
    "pim_destek_sol2",
    "pim_destek_sol3",
    "destek_sag",
    "destek_sol"
   ],
   "kablolar": [],
   "giris": {
    "kule": [
     0,
     36,
     0
    ],
    "destek_sag": [
     30,
     0,
     0
    ],
    "destek_sol": [
     -30,
     0,
     0
    ],
    "pim_destek_sag0": [
     24,
     0,
     0
    ],
    "pim_destek_sag1": [
     24,
     0,
     0
    ],
    "pim_destek_sag2": [
     24,
     0,
     0
    ],
    "pim_destek_sag3": [
     24,
     0,
     0
    ],
    "pim_destek_sol0": [
     -24,
     0,
     0
    ],
    "pim_destek_sol1": [
     -24,
     0,
     0
    ],
    "pim_destek_sol2": [
     -24,
     0,
     0
    ],
    "pim_destek_sol3": [
     -24,
     0,
     0
    ]
   },
   "kamera": {
    "yon": [
     1,
     0.5,
     1.1
    ],
    "cerceve": [
     "kule",
     "destek_*",
     "on_ayak"
    ]
   },
   "kamera_kaynak": "site-calisma/uret.mjs",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true,
   "no": 7,
   "kimlik": "adim-7"
  },
  {
   "baslik": "Arka ray ve motor",
   "parcalar_satiri": "Siyah kısa pim × 4 (2780) · Arka ray, 15L kiriş × 1 (32278) · Mavi motor × 1",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 4,
     "bilesenler": [
      "pim_arka-24",
      "pim_arka24",
      "pim_motor40",
      "pim_motor56"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 4 (2780)"
    },
    {
     "parca": "32278",
     "ad": "Kalın kiriş 15L",
     "adet": 1,
     "bilesenler": [
      "kiris_arka"
     ],
     "kume": "lego",
     "yazi": "Arka ray, 15L kiriş × 1 (32278)"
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
    }
   ],
   "talimat_html": "<ol><li>15 delikli kirişi (bundan sonra <strong>arka ray</strong>) kenarı üstünde tut, delikleri önden arkaya baksın.</li><li>Arkasına dört pim it: iki uçtan 5. deliklere birer tane, sağ uçtaki 1. ve 3. deliğe birer tane.</li><li>Mavi motoru sağ uçtaki iki pime arkadan bastır. Motorun artı yuvası, rayın sağdan 2. deliğinin tam arkasında olsun. Motor aşağı sarksın.</li><li>Arka rayı öbür iki pimle kulenin önüne bastır: iki yan direkte, alttan 3. öne bakan delik.</li></ol>",
   "kontrol_html": "<p>Ray yatay duruyor, kulenin iki yanından eşit taşıyor. Sağdan 2. delikten bakınca motorun artı yuvası görünüyor.</p>",
   "yanlis_html": "<p>Artı yuva delikten görünmüyorsa motoru yukarı aşağı çevirip yeniden tak.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_arka-24",
    "pim_arka24",
    "pim_motor40",
    "pim_motor56",
    "kiris_arka",
    "motor"
   ],
   "kablolar": [],
   "giris": {
    "pim_arka-24": [
     0,
     0,
     30
    ],
    "pim_arka24": [
     0,
     0,
     30
    ],
    "kiris_arka": [
     0,
     0,
     30
    ],
    "pim_motor40": [
     0,
     0,
     30
    ],
    "pim_motor56": [
     0,
     0,
     30
    ],
    "motor": [
     0,
     0,
     -30
    ]
   },
   "kamera": {
    "yon": [
     0.9,
     0.5,
     1.1
    ],
    "cerceve": [
     "kiris_arka",
     "motor",
     "kule"
    ]
   },
   "kamera_kaynak": "site-calisma/uret.mjs",
   "ek_kameralar": [
    {
     "ad": "arkadan",
     "yon": [
      0.8,
      0.5,
      -1.1
     ],
     "cerceve": [
      "kiris_arka",
      "motor"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": true,
   "no": 8,
   "kimlik": "adim-8"
  },
  {
   "baslik": "İki teker",
   "parcalar_satiri": "Aks 6L × 1 (3706) · Aks 5L × 1 (32073) · Mavi teker × 2 (39367)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "3706",
     "ad": "Aks 6L",
     "adet": 1,
     "bilesenler": [
      "aks_motor"
     ],
     "kume": "lego",
     "yazi": "Aks 6L × 1 (3706)"
    },
    {
     "parca": "32073",
     "ad": "Aks 5L",
     "adet": 1,
     "bilesenler": [
      "aks_bos"
     ],
     "kume": "lego",
     "yazi": "Aks 5L × 1 (32073)"
    },
    {
     "parca": "39367",
     "ad": "Teker Ø56 (4 kollu)",
     "adet": 2,
     "bilesenler": [
      "teker_motor",
      "teker_bos"
     ],
     "kume": "lego",
     "yazi": "Mavi teker × 2 (39367)"
    }
   ],
   "talimat_html": "<ol><li>Uzun aksı (6L) sağdaki tekerin ortasına geçir. Tekerin arkasından 2 delik boyu aks çıksın.</li><li>Aksı rayın sağdan 2. deliğinden geçir, motorun artı yuvasına sonuna kadar it. Bu <strong>motor tekeri</strong>.</li><li>Kısa aksı (5L) öbür tekere geçir. Arkadan 1 delik boyu çıksın.</li><li>Bu aksı rayın soldan 2. deliğine sok. Bu <strong>boş teker</strong>: onu motor değil, palet döndürür.</li></ol>",
   "kontrol_html": "<p>Boş teker elle rahat dönüyor. Motor tekeri zor dönüyor, bu normal. İki teker de raya sürtmüyor.</p>",
   "yanlis_html": "<p>Teker raya yapışıksa kağıt kalınlığı kadar öne çek.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "aks_motor",
    "aks_bos",
    "teker_motor",
    "teker_bos"
   ],
   "kablolar": [],
   "giris": {
    "aks_motor": [
     0,
     0,
     50
    ],
    "teker_motor": [
     0,
     0,
     50
    ],
    "aks_bos": [
     0,
     0,
     50
    ],
    "teker_bos": [
     0,
     0,
     50
    ]
   },
   "kamera": {
    "yon": [
     0.7,
     0.45,
     1.2
    ],
    "cerceve": [
     "teker_*",
     "kiris_arka",
     "motor"
    ]
   },
   "kamera_kaynak": "site-calisma/uret.mjs",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true,
   "no": 9,
   "kimlik": "adim-9"
  },
  {
   "baslik": "Ön ray ve iki direk (masada)",
   "parcalar_satiri": "Ön ray, 15L kiriş × 1 (32278) · Siyah kısa pim × 2 (2780) · Direk, 7L kiriş × 2 (32524) · Ara kiriş 5L × 1 (32316) · Uzun mavi pim × 2 (6558)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "32278",
     "ad": "Kalın kiriş 15L",
     "adet": 1,
     "bilesenler": [
      "kiris_on"
     ],
     "kume": "lego",
     "yazi": "Ön ray, 15L kiriş × 1 (32278)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_direk_ust-16",
      "pim_direk_ust16"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    },
    {
     "parca": "32524",
     "ad": "Kalın kiriş 7L",
     "adet": 2,
     "bilesenler": [
      "direk-16",
      "direk16"
     ],
     "kume": "lego",
     "yazi": "Direk, 7L kiriş × 2 (32524)"
    },
    {
     "parca": "32316",
     "ad": "Kalın kiriş 5L",
     "adet": 1,
     "bilesenler": [
      "ara_kiris"
     ],
     "kume": "lego",
     "yazi": "Ara kiriş 5L × 1 (32316)"
    },
    {
     "parca": "6558",
     "ad": "Sürtünmeli uzun pim 3L",
     "adet": 2,
     "bilesenler": [
      "pim_direk_alt-16",
      "pim_direk_alt16"
     ],
     "kume": "lego",
     "yazi": "Uzun mavi pim × 2 (6558)"
    }
   ],
   "talimat_html": "<ol><li>İkinci 15 delikli kirişin (<strong>ön ray</strong>) önüne, iki uçtan 6. deliklere birer siyah pim it.</li><li>İki 7 delikli kirişi (<strong>direk</strong>) dik tut. Üstten 2. deliklerini bu pimlere bastır.</li><li>Her direğin en alt deliğine önden bir uzun mavi pim it, arkadan 2 delik boyu çıksın.</li><li>5 delikli kirişin iki uç deliğini bu mavi pimlere arkadan geçir.</li></ol>",
   "kontrol_html": "<p>Ön ray iki direğin arkasında, yatay. Altta 5 delikli kirişin arkasından iki mavi pim birer delik boyu çıkıyor.</p>",
   "yanlis_html": "<p>5 delikli kirişi unutursan direkler palete sürter.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "kiris_on",
    "pim_direk_ust-16",
    "pim_direk_ust16",
    "direk-16",
    "direk16",
    "ara_kiris",
    "pim_direk_alt-16",
    "pim_direk_alt16"
   ],
   "kablolar": [],
   "giris": {
    "pim_direk_ust-16": [
     0,
     0,
     20
    ],
    "pim_direk_ust16": [
     0,
     0,
     20
    ],
    "direk-16": [
     0,
     0,
     34
    ],
    "direk16": [
     0,
     0,
     34
    ],
    "pim_direk_alt-16": [
     0,
     0,
     50
    ],
    "pim_direk_alt16": [
     0,
     0,
     50
    ],
    "ara_kiris": [
     0,
     0,
     -30
    ]
   },
   "kamera": {
    "yon": [
     -0.7,
     0.45,
     1.2
    ],
    "cerceve": [
     "kiris_on",
     "direk*",
     "ara_kiris",
     "pim_direk_*"
    ]
   },
   "kamera_kaynak": "site-calisma/uret.mjs",
   "ek_kameralar": [
    {
     "ad": "yandan",
     "yon": [
      -1.3,
      0.35,
      0.25
     ],
     "cerceve": [
      "direk*",
      "ara_kiris",
      "pim_direk_*"
     ]
    }
   ],
   "alt_grup": "masada kurulur, adım 11'de takılır",
   "taslak": true,
   "no": 10,
   "kimlik": "adim-10"
  },
  {
   "baslik": "Ön parçayı tak",
   "parcalar_satiri": "Burç × 2 (3713)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "3713",
     "ad": "Burç",
     "adet": 2,
     "bilesenler": [
      "burc_motor",
      "burc_bos"
     ],
     "kume": "lego",
     "yazi": "Burç × 2 (3713)"
    }
   ],
   "talimat_html": "<ol><li>Ön parçayı önden yaklaştır. İki aksın ucunu ön rayın iki uçtan 2. deliklerine geçir.</li><li>Aynı anda alttaki iki mavi pimi ön ayağın ön kenarına bastır: iki köşeden 2. delikler.</li><li>Aksların önden çıkan uçlarına birer burç tak. Burç aksın kaymasını önler.</li></ol>",
   "kontrol_html": "<p>Tekerler iki rayın arasında, ikisine de sürtmeden dönüyor. Makine öne arkaya sallanmıyor.</p>",
   "yanlis_html": "<p>Tekerler sıkışıyorsa burçları çok bastırmışsındır. Birazcık geri çek.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "burc_motor",
    "burc_bos"
   ],
   "kablolar": [],
   "giris": {
    "burc_motor": [
     0,
     0,
     30
    ],
    "burc_bos": [
     0,
     0,
     30
    ]
   },
   "kamera": {
    "yon": [
     -0.5,
     0.5,
     1.2
    ],
    "cerceve": [
     "kiris_on",
     "direk*",
     "teker_*",
     "burc_*"
    ]
   },
   "kamera_kaynak": "site-calisma/uret.mjs",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true,
   "no": 11,
   "kimlik": "adim-11"
  },
  {
   "baslik": "Paleti birleştir ve sar",
   "parcalar_satiri": "Palet baklası × 32 (3B baskı). Filament: 1,75 mm, 2 cm uzunluğunda 32 parça (parça sayımına girmez).",
   "parcalar_ek": "Filament: 1,75 mm, 2 cm uzunluğunda 32 parça (parça sayımına girmez).",
   "parcalar": [
    {
     "parca": "palet-bakla",
     "ad": "Palet baklası (3B basılı)",
     "adet": 32,
     "bilesenler": [
      "bakla_00",
      "bakla_01",
      "bakla_02",
      "bakla_03",
      "bakla_04",
      "bakla_05",
      "bakla_06",
      "bakla_07",
      "bakla_08",
      "bakla_09",
      "bakla_10",
      "bakla_11",
      "bakla_12",
      "bakla_13",
      "bakla_14",
      "bakla_15",
      "bakla_16",
      "bakla_17",
      "bakla_18",
      "bakla_19",
      "bakla_20",
      "bakla_21",
      "bakla_22",
      "bakla_23",
      "bakla_24",
      "bakla_25",
      "bakla_26",
      "bakla_27",
      "bakla_28",
      "bakla_29",
      "bakla_30",
      "bakla_31"
     ],
     "kume": "basili",
     "yazi": "Palet baklası × 32 (3B baskı)"
    }
   ],
   "talimat_html": "<ol><li>1,75 mm filamentten 2 cm&#x27;lik 32 parça kes. Bunlar baklaların <strong>mili</strong> olacak.</li><li>Bir baklanın ortadaki dilini öbür baklanın iki kulağının arasına sok. Delikler üst üste gelince mili it.</li><li>32 baklayı böyle birleştir: uzun bir zincir olur. Tırnaklı yüzlerin hepsi aynı yana baksın.</li><li>Zinciri iki tekerin çevresine sar. Tırnaklar <strong>içe</strong> baksın, her tekeri iki yanından kavrasın.</li><li>İki ucu üstte, iki tekerin ortasında buluştur. Son mili önden it.</li></ol>",
   "kontrol_html": "<p>Boş tekeri elinle çevir: palet takılmadan dönüyor. Miller yanlardan taşmıyor.</p>",
   "yanlis_html": "<p>Palet bol gelip sarkıyorsa bir baklayı kısa ayar baklasıyla değiştir. Çok gerginse ayar baklasını çıkar, normalini tak.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Filamenti yan keskiyle bir yetişkinin yanında kes. Kesilen parça sıçrayabilir.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "bakla_00",
    "bakla_01",
    "bakla_02",
    "bakla_03",
    "bakla_04",
    "bakla_05",
    "bakla_06",
    "bakla_07",
    "bakla_08",
    "bakla_09",
    "bakla_10",
    "bakla_11",
    "bakla_12",
    "bakla_13",
    "bakla_14",
    "bakla_15",
    "bakla_16",
    "bakla_17",
    "bakla_18",
    "bakla_19",
    "bakla_20",
    "bakla_21",
    "bakla_22",
    "bakla_23",
    "bakla_24",
    "bakla_25",
    "bakla_26",
    "bakla_27",
    "bakla_28",
    "bakla_29",
    "bakla_30",
    "bakla_31"
   ],
   "kablolar": [],
   "giris": {
    "bakla_00": [
     0,
     46,
     0
    ],
    "bakla_01": [
     0,
     46,
     0
    ],
    "bakla_02": [
     0,
     46,
     0
    ],
    "bakla_03": [
     0,
     46,
     0
    ],
    "bakla_04": [
     0,
     46,
     0
    ],
    "bakla_05": [
     0,
     46,
     0
    ],
    "bakla_06": [
     0,
     46,
     0
    ],
    "bakla_07": [
     0,
     46,
     0
    ],
    "bakla_08": [
     0,
     46,
     0
    ],
    "bakla_09": [
     0,
     46,
     0
    ],
    "bakla_10": [
     0,
     46,
     0
    ],
    "bakla_11": [
     0,
     46,
     0
    ],
    "bakla_12": [
     0,
     46,
     0
    ],
    "bakla_13": [
     0,
     46,
     0
    ],
    "bakla_14": [
     0,
     46,
     0
    ],
    "bakla_15": [
     0,
     46,
     0
    ],
    "bakla_16": [
     0,
     46,
     0
    ],
    "bakla_17": [
     0,
     46,
     0
    ],
    "bakla_18": [
     0,
     46,
     0
    ],
    "bakla_19": [
     0,
     46,
     0
    ],
    "bakla_20": [
     0,
     46,
     0
    ],
    "bakla_21": [
     0,
     46,
     0
    ],
    "bakla_22": [
     0,
     46,
     0
    ],
    "bakla_23": [
     0,
     46,
     0
    ],
    "bakla_24": [
     0,
     46,
     0
    ],
    "bakla_25": [
     0,
     46,
     0
    ],
    "bakla_26": [
     0,
     46,
     0
    ],
    "bakla_27": [
     0,
     46,
     0
    ],
    "bakla_28": [
     0,
     46,
     0
    ],
    "bakla_29": [
     0,
     46,
     0
    ],
    "bakla_30": [
     0,
     46,
     0
    ],
    "bakla_31": [
     0,
     46,
     0
    ]
   },
   "kamera": {
    "yon": [
     -0.42,
     0.55,
     1
    ],
    "cerceve": [
     "bakla_*",
     "teker_*"
    ]
   },
   "kamera_kaynak": "site-calisma/uret.mjs",
   "ek_kameralar": [
    {
     "ad": "yakın: tırnaklar tekeri kavrar",
     "yon": [
      1,
      0.35,
      0.5
     ],
     "cerceve": [
      "teker_motor",
      "burc_motor"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": true,
   "no": 12,
   "kimlik": "adim-12"
  },
  {
   "baslik": "Sensörün kolu: kulenin tepesine",
   "parcalar_satiri": "Uzun mavi pim × 2 (6558) · Ara kiriş 5L × 1 (32316) · Beyaz kol, 15L kiriş × 1 (32278) · Siyah kısa pim × 2 (2780) · L kiriş × 1 (32526)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "6558",
     "ad": "Sürtünmeli uzun pim 3L",
     "adet": 2,
     "bilesenler": [
      "pim_sensor_kiris-16",
      "pim_sensor_kiris16"
     ],
     "kume": "lego",
     "yazi": "Uzun mavi pim × 2 (6558)"
    },
    {
     "parca": "32316",
     "ad": "Kalın kiriş 5L",
     "adet": 1,
     "bilesenler": [
      "sensor_ara"
     ],
     "kume": "lego",
     "yazi": "Ara kiriş 5L × 1 (32316)"
    },
    {
     "parca": "32278",
     "ad": "Kalın kiriş 15L",
     "adet": 1,
     "bilesenler": [
      "sensor_kiris"
     ],
     "kume": "lego",
     "yazi": "Beyaz kol, 15L kiriş × 1 (32278)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_sensor_l-88",
      "pim_sensor_l-80"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    },
    {
     "parca": "32526",
     "ad": "Kalın L kiriş 3x5",
     "adet": 1,
     "bilesenler": [
      "sensor_l"
     ],
     "kume": "lego",
     "yazi": "L kiriş × 1 (32526)"
    }
   ],
   "talimat_html": "<ol><li>Kulenin üst kenarında 2. ve 6. deliğe üstten birer uzun mavi pim it. İki delik boyu yukarıda kalsın.</li><li>5 delikli kirişin iki uç deliğini bu pimlere geçir.</li><li>15 delikli beyaz kirişi (<strong>kol</strong>) üstüne bastır: sağdan 2. ve 6. deliği pimlere gelsin. Kolun uzun yanı sola taşar.</li><li>Kolun sol ucundaki 1. ve 2. deliğe üstten birer siyah pim it.</li><li>L kirişin kısa kolunu bu pimlere bastır. Uzun kolu öne baksın.</li></ol>",
   "kontrol_html": "<p>Kol yatay, sola uzanıyor. L kirişin uzun kolu boş tekerin solunda, öne bakıyor.</p>",
   "yanlis_html": "<p>Alttaki 5 delikli kirişi unutursan sensör alçakta kalır, kutu yerine paleti görür ve bant hiç yürümez.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_sensor_kiris-16",
    "pim_sensor_kiris16",
    "sensor_ara",
    "sensor_kiris",
    "pim_sensor_l-88",
    "pim_sensor_l-80",
    "sensor_l"
   ],
   "kablolar": [],
   "giris": {
    "pim_sensor_kiris-16": [
     0,
     20,
     0
    ],
    "pim_sensor_kiris16": [
     0,
     20,
     0
    ],
    "sensor_ara": [
     0,
     30,
     0
    ],
    "sensor_kiris": [
     0,
     40,
     0
    ],
    "pim_sensor_l-88": [
     0,
     50,
     0
    ],
    "pim_sensor_l-80": [
     0,
     50,
     0
    ],
    "sensor_l": [
     0,
     60,
     0
    ]
   },
   "kamera": {
    "yon": [
     -0.7,
     0.6,
     1.1
    ],
    "cerceve": [
     "sensor_kiris",
     "sensor_l",
     "kule"
    ]
   },
   "kamera_kaynak": "site-calisma/uret.mjs",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true,
   "no": 13,
   "kimlik": "adim-13"
  },
  {
   "baslik": "Mesafe sensörü: banda bakacak",
   "parcalar_satiri": "Sensör tutucusu × 1 (3B baskı) · HC-SR04 mesafe sensörü × 1 · Siyah kısa pim × 2 (2780)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "hcsr04-tutucu",
     "ad": "Sensör tutucusu (3B basılı)",
     "adet": 1,
     "bilesenler": [
      "tutucu"
     ],
     "kume": "basili",
     "yazi": "Sensör tutucusu × 1 (3B baskı)"
    },
    {
     "parca": "hc-sr04",
     "ad": "HC-SR04 ses dalgası mesafe sensörü",
     "adet": 1,
     "bilesenler": [
      "sensor"
     ],
     "kume": "diger",
     "yazi": "HC-SR04 mesafe sensörü × 1"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_tutucu72",
      "pim_tutucu88"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    }
   ],
   "talimat_html": "<ol><li>Sensörün iki yuvarlak gözünü tutucunun iki deliğinden arkadan geçir. Kartı iki tırnağa oturana dek bastır.</li><li>L kirişin uzun kolunda, uçtaki deliğe ve uçtan 3. deliğe ALTTAN birer pim it.</li><li>Tutucuyu bu pimlere alttan bastır. Gözler <strong>sağa</strong>, bandın üstüne baksın. Metal pinler aşağı baksın.</li><li>Sensör ses gönderir, sesin dönüşünü duyar. Kutu yaklaşınca ses daha çabuk döner.</li></ol>",
   "kontrol_html": "<p>Sensörün gözleri paletin üstünden bakıyor, palete değmiyor.</p>",
   "yanlis_html": "<p>Gözler aşağı eğikse sensör kutu yerine paleti görür. Tutucuyu düz bastır.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "tutucu",
    "sensor",
    "pim_tutucu72",
    "pim_tutucu88"
   ],
   "kablolar": [],
   "giris": {
    "tutucu": [
     0,
     -30,
     0
    ],
    "sensor": [
     -30,
     -30,
     0
    ],
    "pim_tutucu72": [
     0,
     -16,
     0
    ],
    "pim_tutucu88": [
     0,
     -16,
     0
    ]
   },
   "kamera": {
    "yon": [
     0.6,
     0.35,
     1.2
    ],
    "cerceve": [
     "sensor",
     "tutucu",
     "sensor_l",
     "pim_tutucu*"
    ]
   },
   "kamera_kaynak": "site-calisma/uret.mjs",
   "ek_kameralar": [
    {
     "ad": "arkadan",
     "yon": [
      -1,
      0.3,
      0.6
     ],
     "cerceve": [
      "sensor",
      "tutucu",
      "sensor_l"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": true,
   "no": 14,
   "kimlik": "adim-14"
  },
  {
   "baslik": "Motorun iki teli",
   "parcalar_satiri": "Yeni parça yok. Kablo: iki uzun erkek-erkek jumper (kablolar parça sayımına girmez).",
   "parcalar_ek": "Yeni parça yok. Kablo: iki uzun erkek-erkek jumper (kablolar parça sayımına girmez).",
   "parcalar": [],
   "talimat_html": "<ol><li>Motorun kırmızı teline bir jumper, siyah teline bir jumper tak. Kısa gelirse iki jumper&#x27;ı uç uca ekle.</li><li>Telleri masaya indir, tabanın sağından arkaya götür. Palete değmesinler.</li><li>Kırmızı jumper&#x27;ı M20&#x27;nin <strong>AO +</strong> vidasına, siyahı <strong>AO −</strong> vidasına sok. M20&#x27;nin üstündeki yazıya bak. Vidaları tornavidayla sık.</li></ol>",
   "kontrol_html": "<p>AO’da iki jumper sıkı. Paleti elle çevir: tellere değmiyor.</p>",
   "yanlis_html": "<p>Güç verince palet sola değil sağa yürüyorsa gücü kes ve AO&#x27;daki iki jumper&#x27;ın yerini değiştir.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [],
   "kablolar": [
    "kablo_motor_0",
    "kablo_motor_1"
   ],
   "giris": {},
   "kamera": {
    "yon": [
     1.1,
     0.6,
     -0.4
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "site-calisma/uret.mjs",
   "ek_kameralar": [
    {
     "ad": "yakın: AO vidaları",
     "yon": [
      0.9,
      1,
      0.6
     ],
     "cerceve": [
      "m20",
      "v5_m20"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": true,
   "no": 15,
   "kimlik": "adim-15"
  },
  {
   "baslik": "Breadboard: iki direnç ve üç kısa tel",
   "parcalar_satiri": "Direnç 1k × 1 · Direnç 2k × 1 · Jumper ucu × 6. Kablo: üç kısa erkek-erkek jumper (kablolar parça sayımına girmez).",
   "parcalar_ek": "Kablo: üç kısa erkek-erkek jumper (kablolar parça sayımına girmez).",
   "parcalar": [
    {
     "parca": "direnc-1k",
     "ad": "Direnç 1k",
     "adet": 1,
     "bilesenler": [
      "direnc_1k"
     ],
     "kume": "diger",
     "yazi": "Direnç 1k × 1"
    },
    {
     "parca": "direnc-2k",
     "ad": "Direnç 2k",
     "adet": 1,
     "bilesenler": [
      "direnc_2k"
     ],
     "kume": "diger",
     "yazi": "Direnç 2k × 1"
    },
    {
     "parca": "jumper-ucu",
     "ad": "Jumper ucu (kablonun breadboard'a giren ucu)",
     "adet": 6,
     "bilesenler": [
      "kablo_bb_5v_u1",
      "kablo_bb_5v_u2",
      "kablo_bb_gnd_u1",
      "kablo_bb_gnd_u2",
      "kablo_bb_echo_u1",
      "kablo_bb_echo_u2"
     ],
     "kume": "diger",
     "yazi": "Jumper ucu × 6"
    }
   ],
   "talimat_html": "<ol><li>Kırmızı jumper: breadboard&#x27;ın kırmızı çizgili (+) sırasından kartın <strong>5V</strong> pinine.</li><li>Siyah jumper: mavi çizgili (−) sıradan kartın <strong>GND</strong> pinine.</li><li>Kartın ön ucundan sonra boş bir satır seç. Bu <strong>ECHO satırı</strong> olsun. Üç satır ilerisi de <strong>D10 satırı</strong> olsun.</li><li>1k direnci (kahverengi, siyah, kırmızı çizgili) ECHO satırı ile D10 satırı arasına tak.</li><li>2k direnci (kırmızı, siyah, kırmızı çizgili) D10 satırı ile − sırası arasına tak.</li><li>Yeşil jumper: D10 satırından kartın <strong>D10</strong> pinine.</li><li>Neden iki direnç? Sensör 5 volt gönderir, kart en çok 3,3 volt ister. İki direnç gerilimi 3,3 volta indirir.</li></ol>",
   "kontrol_html": "<p>D10 satırında üç şey var: 1k direnç, 2k direnç ve yeşil tel. ECHO satırında şimdilik yalnız 1k direnç var. + sırası 5V&#x27;a, − sırası GND&#x27;ye gidiyor.</p>",
   "yanlis_html": "<p>İki direncin yerini değiştirirsen gerilim yarı bile kalmaz, sensör okunmaz. Yeşil teli ECHO satırına takarsan karta 5 volt gider.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Sensörün ECHO pinini karta doğrudan bağlama. Dirençler olmadan 5 volt kartın pinine zarar verebilir.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "direnc_1k",
    "direnc_2k",
    "kablo_bb_5v_u1",
    "kablo_bb_5v_u2",
    "kablo_bb_gnd_u1",
    "kablo_bb_gnd_u2",
    "kablo_bb_echo_u1",
    "kablo_bb_echo_u2"
   ],
   "kablolar": [
    "kablo_bb_5v",
    "kablo_bb_gnd",
    "kablo_bb_echo"
   ],
   "giris": {
    "direnc_1k": [
     0,
     22,
     0
    ],
    "direnc_2k": [
     0,
     22,
     0
    ],
    "kablo_bb_5v_u1": [
     0,
     22,
     0
    ],
    "kablo_bb_5v_u2": [
     0,
     22,
     0
    ],
    "kablo_bb_gnd_u1": [
     0,
     22,
     0
    ],
    "kablo_bb_gnd_u2": [
     0,
     22,
     0
    ],
    "kablo_bb_echo_u1": [
     0,
     22,
     0
    ],
    "kablo_bb_echo_u2": [
     0,
     22,
     0
    ]
   },
   "kamera": {
    "yon": [
     -0.75,
     1.5,
     -0.2
    ],
    "cerceve": [
     "kart",
     "direnc_*",
     "kablo_bb_*"
    ]
   },
   "kamera_kaynak": "site-calisma/uret.mjs",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true,
   "no": 16,
   "kimlik": "adim-16"
  },
  {
   "baslik": "Sensörün dört teli",
   "parcalar_satiri": "Jumper soketi × 4 · Jumper ucu × 4. Kablo: dört dişi-erkek jumper (kablolar parça sayımına girmez).",
   "parcalar_ek": "Kablo: dört dişi-erkek jumper (kablolar parça sayımına girmez).",
   "parcalar": [
    {
     "parca": "jumper-soketi",
     "ad": "Jumper soketi (kablonun sensöre giren ucu)",
     "adet": 4,
     "bilesenler": [
      "soket_vcc",
      "soket_trig",
      "soket_echo",
      "soket_gnd"
     ],
     "kume": "diger",
     "yazi": "Jumper soketi × 4"
    },
    {
     "parca": "jumper-ucu",
     "ad": "Jumper ucu (kablonun breadboard'a giren ucu)",
     "adet": 4,
     "bilesenler": [
      "uc_vcc",
      "uc_trig",
      "uc_echo",
      "uc_gnd"
     ],
     "kume": "diger",
     "yazi": "Jumper ucu × 4"
    }
   ],
   "talimat_html": "<ol><li>Dört dişi-erkek jumper al. Dişi uçlarını sensörün dört pinine tak. Pinin adı sensörün üstünde yazar.</li><li><strong>VCC</strong> (kırmızı): breadboard&#x27;ın + sırasına.</li><li><strong>TRIG</strong> (sarı): kartın <strong>D9</strong> pininin satırına.</li><li><strong>ECHO</strong> (yeşil): ECHO satırına, 1k direncin boştaki bacağının yanına.</li><li><strong>GND</strong> (siyah): − sırasına.</li><li>Telleri kulenin solundan breadboard&#x27;a götür. Palete değmesinler.</li></ol>",
   "kontrol_html": "<p>Dört tel de sensörde sıkı. VCC + sırasında, GND − sırasında, TRIG D9&#x27;da, ECHO direncin satırında.</p>",
   "yanlis_html": "<p>VCC ile GND yer değiştirirse sensör ısınır ve bozulur: güç vermeden önce ikisini bir daha kontrol et. Mesafe hep 0 ise TRIG ile ECHO yer değiştirmiştir.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "soket_vcc",
    "soket_trig",
    "soket_echo",
    "soket_gnd",
    "uc_vcc",
    "uc_trig",
    "uc_echo",
    "uc_gnd"
   ],
   "kablolar": [
    "kablo_hc_vcc",
    "kablo_hc_trig",
    "kablo_hc_echo",
    "kablo_hc_gnd"
   ],
   "giris": {
    "soket_vcc": [
     0,
     0,
     26
    ],
    "soket_trig": [
     0,
     0,
     26
    ],
    "soket_echo": [
     0,
     0,
     26
    ],
    "soket_gnd": [
     0,
     0,
     26
    ],
    "uc_vcc": [
     0,
     22,
     0
    ],
    "uc_trig": [
     0,
     22,
     0
    ],
    "uc_echo": [
     0,
     22,
     0
    ],
    "uc_gnd": [
     0,
     22,
     0
    ]
   },
   "kamera": {
    "yon": [
     -0.9,
     0.9,
     0.7
    ],
    "cerceve": [
     "sensor",
     "breadboard",
     "kart",
     "kablo_hc_*"
    ]
   },
   "kamera_kaynak": "site-calisma/uret.mjs",
   "ek_kameralar": [
    {
     "ad": "yakın: sensör pinleri",
     "yon": [
      -0.5,
      0.7,
      1.2
     ],
     "cerceve": [
      "sensor",
      "soket_*"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": true,
   "no": 17,
   "kimlik": "adim-17"
  },
  {
   "baslik": "Karton kutu",
   "parcalar_satiri": "Karton kutu × 1. Karton: küçük bir parça yeter. Ayrıca makas ve bant.",
   "parcalar_ek": "Karton: küçük bir parça yeter. Ayrıca makas ve bant.",
   "parcalar": [
    {
     "parca": "karton-kutu",
     "ad": "Karton kutu",
     "adet": 1,
     "bilesenler": [
      "kutu"
     ],
     "kume": "diger",
     "yazi": "Karton kutu × 1"
    }
   ],
   "talimat_html": "<ol><li>Kartondan küçük bir kutu yap: tabanı 2,2 x 2,2 cm, yüksekliği 3 cm. Bantla kapat.</li><li>Bant çalışınca kutuyu paletin <strong>sağ</strong> ucuna koyacaksın, düz bir yüzü sensöre baksın. Resimde kutu yolun sonunda, sensörün önünde durmuş hâlde.</li></ol>",
   "kontrol_html": "<p>Kutu paletin üstünde devrilmeden duruyor.</p>",
   "yanlis_html": "<p>Kutu 3 cm’den alçaksa ses üstünden geçer, sensör onu göremez.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "kutu"
   ],
   "kablolar": [],
   "giris": {
    "kutu": [
     0,
     40,
     0
    ]
   },
   "kamera": {
    "yon": [
     -0.42,
     0.55,
     1
    ],
    "cerceve": [
     "kutu",
     "bakla_*",
     "sensor"
    ]
   },
   "kamera_kaynak": "site-calisma/uret.mjs",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": true,
   "no": 18,
   "kimlik": "adim-18"
  },
  {
   "no": 19,
   "kimlik": "adim-19",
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
   "talimat_html": "<ol><li>Powerbank&#x27;ı masaya, modelin arkasına yatır. Motor sürücünün arkasında dursun. USB-A ağzı sola, modele baksın. Gövdesi sağa doğru uzanır. Powerbank LEGO&#x27;ya takılmaz.</li><li>Y kablonun ek yerini (makaron) motor sürücünün sağına koy.</li><li>USB-A kolunu arkaya uzat: masaya iner, powerbank&#x27;a gider. USB-A fişini powerbank&#x27;ın yanına bırak, <strong>takma</strong>. Görselde fiş powerbank&#x27;a takılı çizildi: o, kod yüklendikten sonraki son hâl.</li><li><strong>(1) Önce VM/GND:</strong> DuPont kolunu motor sürücünün üstünden geçir. Kol, iç yandaki iki klemensin (AO ile BO) arasından dış yana geçer.</li><li>Kırmızı (VM etiketli) teli M20&#x27;nin <strong>VM</strong> vidasına dıştan sok. Öbür teli (mavi ya da siyah) <strong>GND</strong> vidasına sok. M20&#x27;nin üstündeki yazıya bak. DuPont ucu klemensten dümdüz dışarı çıkar, tel arkasında küçük bir U yapıp geri döner. Vidaları tornavidayla sık. Her teli hafifçe çek, çıkmamalı. Kol gergin kalıyorsa zorlama, bir yetişkine söyle.</li><li><strong>(2) Sonra USB-C:</strong> USB-C kolunun fişini kartın USB-C ağzına arkadan tak. Kolun fazlası gevşek bir ilmik olsun. Kodu yüklerken bu fişi bir süre çıkaracaksın; kurulumun son hâlinde fiş takılıdır.</li><li><strong>(3) Yetişkin kontrolü — USB-A henüz takılmaz:</strong> bir yetişkin kırmızı telin VM&#x27;de, öbür telin GND&#x27;de olduğunu kontrol etsin. Adım burada biter. USB-A fişini şimdi takma: önce kodu yüklersin. USB-A&#x27;yı powerbank&#x27;a takmak kod yüklendikten sonraki ilk iş. Güç o anda gelir.</li></ol>",
   "kontrol_html": "<p>Kırmızı tel VM&#x27;de, öbür tel GND&#x27;de, vidalar sıkı. İki telin metal ucu birbirine değmiyor. Y kablonun ek yeri motor sürücünün sağında. USB-A fişi powerbank&#x27;a takılı DEĞİL. Hiçbir kol gergin değil. Powerbank LEGO&#x27;ya değmeden masada duruyor. Bir yetişkin bağlantıyı kontrol etti.</p>",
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
      "y_kablo_*"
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
   "adet": 32,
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
   "adet": 1,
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
   "adet": 2,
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
   "adet": 1,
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
   "parca": "32526",
   "ad": "Kalın L kiriş 3x5",
   "adet": 3,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "destek_sag",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32526"
  },
  {
   "parca": "32278",
   "ad": "Kalın kiriş 15L",
   "adet": 3,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#646464",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "kiris_arka",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32278"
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
   "parca": "3706",
   "ad": "Aks 6L",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#1B2A34",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "aks_motor",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/3706"
  },
  {
   "parca": "32073",
   "ad": "Aks 5L",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "aks_bos",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32073"
  },
  {
   "parca": "39367",
   "ad": "Teker Ø56 (4 kollu)",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#3FA6DC",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "teker_motor",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/39367"
  },
  {
   "parca": "32524",
   "ad": "Kalın kiriş 7L",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "direk-16",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32524"
  },
  {
   "parca": "32316",
   "ad": "Kalın kiriş 5L",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#646464",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "ara_kiris",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32316"
  },
  {
   "parca": "6558",
   "ad": "Sürtünmeli uzun pim 3L",
   "adet": 4,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#1E5AA8",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "pim_direk_alt-16",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/6558"
  },
  {
   "parca": "3713",
   "ad": "Burç",
   "adet": 2,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "burc_motor",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/3713"
  },
  {
   "parca": "palet-bakla",
   "ad": "Palet baklası (3B basılı)",
   "adet": 32,
   "kume": "basili",
   "grup": "diger",
   "renk_hex": "#1F7A4D",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "bakla_00",
   "aracta": false,
   "kaynak": "yerel: onaylı çizim (cizim/)"
  },
  {
   "parca": "hcsr04-tutucu",
   "ad": "Sensör tutucusu (3B basılı)",
   "adet": 1,
   "kume": "basili",
   "grup": "elektronik",
   "renk_hex": "#E2432B",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "tutucu",
   "aracta": false,
   "kaynak": "yerel: onaylı çizim (cizim/)"
  },
  {
   "parca": "hc-sr04",
   "ad": "HC-SR04 ses dalgası mesafe sensörü",
   "adet": 1,
   "kume": "diger",
   "grup": "elektronik",
   "renk_hex": "#1D4FA3",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "sensor",
   "aracta": false,
   "kaynak": "yerel: onaylı çizim (cizim/)"
  },
  {
   "parca": "direnc-1k",
   "ad": "Direnç 1k",
   "adet": 1,
   "kume": "diger",
   "grup": "elektronik",
   "renk_hex": "#D8B98A",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "direnc_1k",
   "aracta": false,
   "kaynak": "yerel: onaylı çizim (cizim/)"
  },
  {
   "parca": "direnc-2k",
   "ad": "Direnç 2k",
   "adet": 1,
   "kume": "diger",
   "grup": "elektronik",
   "renk_hex": "#D8B98A",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "direnc_2k",
   "aracta": false,
   "kaynak": "yerel: onaylı çizim (cizim/)"
  },
  {
   "parca": "jumper-ucu",
   "ad": "Jumper ucu (kablonun breadboard'a giren ucu)",
   "adet": 10,
   "kume": "diger",
   "grup": "elektronik",
   "renk_hex": "#1A1A1A",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "kablo_bb_5v_u1",
   "aracta": true,
   "kaynak": "Jumper telinin ucu (ayrı parça değil). Ağ: cizim/gunes.py (pin_ucu)"
  },
  {
   "parca": "jumper-soketi",
   "ad": "Jumper soketi (kablonun sensöre giren ucu)",
   "adet": 4,
   "kume": "diger",
   "grup": "elektronik",
   "renk_hex": "#1A1A1A",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "soket_vcc",
   "aracta": false,
   "kaynak": "yerel: onaylı çizim (cizim/)"
  },
  {
   "parca": "karton-kutu",
   "ad": "Karton kutu",
   "adet": 1,
   "kume": "diger",
   "grup": "diger",
   "renk_hex": "#C9A26D",
   "renk_ldraw": null,
   "modelde": true,
   "ornek": "kutu",
   "aracta": false,
   "kaynak": "yerel: onaylı çizim (cizim/)"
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
   "parca": "i2c-kablo-jst-sh-4p-10cm",
   "ad": "I2C kablosu JST-SH 4 pin 10 cm (modülle gelir)",
   "adet": 1,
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
   "ad": "Erkek-erkek jumper, 30 cm (motor → M20)",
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
   "ad": "Dişi-erkek jumper, 20 cm (sensör → breadboard)",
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
   "adet": 3,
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
    "adet": 2,
    "not": "İki çerçeve de kullanılır: biri taban, biri kule olur."
   },
   {
    "parca": "2780",
    "ad": "Sürtünmeli pim 2L",
    "adet": 32,
    "not": "Kısa pim. En çok bundan var; ayrı bir kaba koy, kaybolmasın."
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
    "not": "Sistemin beyni. Sensörü okur, motora yürü ya da dur der."
   },
   {
    "parca": "41239",
    "ad": "Kalın kiriş 13L",
    "adet": 1,
    "not": "13 delikli uzun kiriş. Elektronik tabanın arkasında kullanılır."
   },
   {
    "parca": "64179",
    "ad": "Kalın çerçeve 5x7 (3x5 açık)",
    "adet": 2,
    "not": "Siyah 5x7 çerçeve. Biri motor sürücünün altında, biri ön ayakta."
   },
   {
    "parca": "modul-ara-v5",
    "ad": "Basılı ara parça (3B basılı; Deneyap modülünü 5×7 çerçeveye bağlar)",
    "adet": 1,
    "not": "Kırmızı basılı ara parça. M20'yi çerçeveye bağlar."
   },
   {
    "parca": "motor-surucu",
    "ad": "Deneyap M20 çift kanallı motor sürücü",
    "adet": 1,
    "not": "Motora gücü bu verir. Motor AO klemenslerine bağlanır."
   },
   {
    "parca": "32526",
    "ad": "Kalın L kiriş 3x5",
    "adet": 3,
    "not": "L biçimli kiriş. İkisi kuleyi dik tutar, biri sensörü taşır."
   },
   {
    "parca": "32278",
    "ad": "Kalın kiriş 15L",
    "adet": 3,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. 15 delikli kiriş. İkisi bandın rayı, biri sensörün kolu olur."
   },
   {
    "parca": "geekservo",
    "ad": "Mavi Geekservo blok DC motor (2 telli, çift yanlı çapraz aks yuvası)",
    "adet": 1,
    "not": "Mavi motor. Sağdaki tekeri doğrudan döndürür."
   },
   {
    "parca": "3706",
    "ad": "Aks 6L",
    "adet": 1,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. 6 delik boyu aks. Motorun dönüşünü tekere taşır."
   },
   {
    "parca": "32073",
    "ad": "Aks 5L",
    "adet": 1,
    "not": "5 delik boyu aks. Boş teker bunun üstünde döner."
   },
   {
    "parca": "39367",
    "ad": "Teker Ø56 (4 kollu)",
    "adet": 2,
    "not": "Ø56 mavi teker. Araçtakinin aynısı: araç kuruluyken bant kurulamaz."
   },
   {
    "parca": "32524",
    "ad": "Kalın kiriş 7L",
    "adet": 2,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. 7 delikli kiriş. Ön rayı taşıyan iki direk."
   },
   {
    "parca": "32316",
    "ad": "Kalın kiriş 5L",
    "adet": 2,
    "not": "5 delikli kiriş. Ara parça olarak kullanılır: biri direklerin arkasında, biri sensör kolunun altında."
   },
   {
    "parca": "6558",
    "ad": "Sürtünmeli uzun pim 3L",
    "adet": 4,
    "not": "Uzun mavi pim (3 delik boyu). Üç kirişi üst üste tutar."
   },
   {
    "parca": "3713",
    "ad": "Burç",
    "adet": 2,
    "not": "Aksların ucuna takılır, kaymalarını önler."
   },
   {
    "parca": "palet-bakla",
    "ad": "Palet baklası (3B basılı)",
    "adet": 32,
    "not": "3B yazıcıyla basılır. 32 bakla birbirine geçer, bandı oluşturur. Yedek olarak 4 kısa ayar baklası da basılır."
   },
   {
    "parca": "hcsr04-tutucu",
    "ad": "Sensör tutucusu (3B basılı)",
    "adet": 1,
    "not": "3B yazıcıyla basılır. Sensörü L kirişe bağlar."
   },
   {
    "parca": "hc-sr04",
    "ad": "HC-SR04 ses dalgası mesafe sensörü",
    "adet": 1,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Ses gönderir, sesin geri dönmesini bekler. Böylece kutunun ne kadar yakında olduğunu bulur."
   },
   {
    "parca": "direnc-1k",
    "ad": "Direnç 1k",
    "adet": 1,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Çizgileri: kahverengi, siyah, kırmızı."
   },
   {
    "parca": "direnc-2k",
    "ad": "Direnç 2k",
    "adet": 1,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Çizgileri: kırmızı, siyah, kırmızı."
   },
   {
    "parca": "jumper-ucu",
    "ad": "Jumper ucu (kablonun breadboard'a giren ucu)",
    "adet": 10,
    "not": "Ayrı bir parça değil: jumper telinin ucu."
   },
   {
    "parca": "jumper-soketi",
    "ad": "Jumper soketi (kablonun sensöre giren ucu)",
    "adet": 4,
    "not": "Ayrı bir parça değil: jumper telinin sensöre takılan ucu."
   },
   {
    "parca": "karton-kutu",
    "ad": "Karton kutu",
    "adet": 1,
    "not": "Taşınacak yük. 2,2 x 2,2 cm, 3 cm yüksek."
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
    "parca": "i2c-kablo-jst-sh-4p-10cm",
    "ad": "I2C kablosu JST-SH 4 pin 10 cm (modülle gelir)",
    "adet": 1,
    "not": "Modülle gelir. Kart ile M20 arasına."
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
    "ad": "Erkek-erkek jumper, 30 cm (motor → M20)",
    "adet": 2,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Kısa ise iki jumper uç uca eklenir."
   },
   {
    "parca": "jumper-disi-erkek-uzun",
    "ad": "Dişi-erkek jumper, 20 cm (sensör → breadboard)",
    "adet": 4,
    "not": "Kit dışı (EK): kitte yok, ayrıca bulunur. Dişi ucu sensörün pinine, erkek ucu breadboard'a takılır."
   },
   {
    "parca": "jumper-erkek-erkek-20cm",
    "ad": "Erkek-erkek jumper, 20 cm",
    "adet": 3,
    "not": "Breadboard'dan karta kısa atlamalar için."
   },
   {
    "parca": null,
    "ad": "1,75 mm filament",
    "adet": 1,
    "not": "Yaklaşık 70 cm. 2 cm parçalara kesilir, baklaları birbirine bağlar."
   },
   {
    "parca": null,
    "ad": "Makas ve bant",
    "adet": 1,
    "not": "Karton kutu için."
   },
   {
    "parca": null,
    "ad": "Yan keski",
    "adet": 1,
    "not": "Filamenti kesmek için. Bir yetişkinle birlikte kullan."
   },
   {
    "parca": null,
    "ad": "Küçük düz tornavida",
    "adet": 1,
    "not": "M20'nin VM/GND ve AO klemenslerindeki vidaları sıkmak için."
   }
  ]
 },
 "atif_html": "<ul><li>Tasarım: bu yürüyen bant LEGO® tema projeleri için tasarlandı.</li><li>Elektronik taban öbür tema projeleriyle ortaktır.</li></ul>",
 "atif_ogretmen_html": "<ul><li>Yetişkin için: sahne Blender çiziminden (<code>Yürüyen Bant/cizim/bant.blend</code>) üretildi; metinler TASLAK, gerçek parçayla denenmedi.</li><li>LEGO parça biçimleri: LDraw resmî parça kütüphanesi (LDraw.org Parts Library, güncelleme 2026-10, https://library.ldraw.org), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/); 2780, 41239, 32526 ve 3649 numaralı parçaların dosyaları ayrıca CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/). Değiştirildi: milimetreye ölçeklendi, eksenleri çevrildi, üçgenlere bölündü, normaller hesaplandı; özgün dosyaların değişiklik geçmişi LDraw kütüphanesindedir. LEGO® ve Technic, bu çalışmayı desteklemeyen, yetkilendirmeyen ve onaylamayan LEGO Group şirketlerinin ticari markalarıdır. LDraw™, James Jessiman mirasının sahip olduğu ve lisansladığı ticari markadır.</li><li>Bu çalışma bağımsız bir eğitim çalışmasıdır; Deneyap ya da T3 Vakfı tarafından hazırlanmamış, onaylanmamıştır. &quot;Deneyap&quot; ve &quot;Deneyap Kart&quot; adları üzerindeki haklar sahiplerinindir.</li></ul>",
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
  "kablo_bb_5v": {
   "ad": "Artı jumper'ı (kırmızı)",
   "a": {
    "yer": "Breadboard, kırmızı çizgili + sırası",
    "uc": "+ sırası (5V)",
    "tip": "yok"
   },
   "b": {
    "yer": "Kartın 5V pini",
    "uc": "Kart: 5V",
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
  },
  "kablo_bb_echo": {
   "ad": "D10 jumper'ı (yeşil)",
   "a": {
    "yer": "Breadboard, D10 satırı (iki direncin birleştiği yer)",
    "uc": "D10 satırı: iki direncin arası",
    "tip": "yok"
   },
   "b": {
    "yer": "Kartın D10 pini",
    "uc": "Kart: D10",
    "tip": "yok"
   },
   "not": "Karta giden tek ECHO teli budur: dirençlerden sonra çıkar."
  },
  "kablo_hc_vcc": {
   "ad": "VCC teli (kırmızı)",
   "a": {
    "yer": "Sensörün VCC pini",
    "uc": "Sensör: VCC",
    "tip": "yok"
   },
   "b": {
    "yer": "Breadboard, kırmızı çizgili + sırası",
    "uc": "+ sırası (5V)",
    "tip": "yok"
   }
  },
  "kablo_hc_trig": {
   "ad": "TRIG teli (sarı)",
   "a": {
    "yer": "Sensörün TRIG pini",
    "uc": "Sensör: TRIG",
    "tip": "yok"
   },
   "b": {
    "yer": "Breadboard, kartın D9 pininin satırı",
    "uc": "Kart: D9 satırı",
    "tip": "yok"
   }
  },
  "kablo_hc_echo": {
   "ad": "ECHO teli (yeşil)",
   "a": {
    "yer": "Sensörün ECHO pini",
    "uc": "Sensör: ECHO",
    "tip": "yok"
   },
   "b": {
    "yer": "Breadboard, ECHO satırı (1k direncin yanı)",
    "uc": "ECHO satırı: 1k direnç",
    "tip": "yok"
   },
   "not": "Doğrudan karta takma: önce dirençlerden geçer."
  },
  "kablo_hc_gnd": {
   "ad": "GND teli (siyah)",
   "a": {
    "yer": "Sensörün GND pini",
    "uc": "Sensör: GND",
    "tip": "yok"
   },
   "b": {
    "yer": "Breadboard, mavi çizgili − sırası",
    "uc": "− sırası (GND)",
    "tip": "yok"
   }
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
    "uc": "Y kablonun ek yeri: motor sürücünün sağında durur",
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
    "uc": "Y kablonun ek yeri: motor sürücünün sağında durur",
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
    "uc": "Y kablonun ek yeri: motor sürücünün sağında durur",
    "tip": "ek",
    "isaretsiz": true
   }
  },
  "y_kablo_usba": {
   "ad": "Y kablo, USB-A kolu (en son!)",
   "a": {
    "yer": "Y kablonun ek yeri (kollar burada birleşir)",
    "uc": "Y kablonun ek yeri: motor sürücünün sağında durur",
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
  }
 }
};
