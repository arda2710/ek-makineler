/* Üretildi: araclar/site/veri_uret.py (4 (S11: öğretmen kutuları K, atıf A, 2026-10-28)) — ELLE DÜZENLEME; kaynak değişince yeniden koş:
 *   python -X utf8 -I -B araclar/site/veri_uret.py  →  python -X utf8 -I -B araclar/site/metin_denetle.py
 * Biçim: yel-veri-1 (site/SOZLESME.md §3). Metinler KILAVUZ.md / ders.json / .ino / tasarim.json'dan birebir. */
window.YEL = {
 "bicim": "yel-veri-1",
 "taslak": false,
 "taslak_alanlar": [],
 "kaynak": {
  "uretici": "araclar/site/veri_uret.py",
  "uretici_surum": "4 (S11: öğretmen kutuları K, atıf A, 2026-10-28)",
  "tasarim": {
   "yol": "tasarim/tasarim.json",
   "var": true,
   "md5": "6239b57f9b651103f7483899c76d1b2c",
   "bicim": "yel-tasarim-1",
   "surum": "11",
   "sha256": "15a847b7f1bc8e1c171692c23860df4e3f7285ff9f4b5efd85b043a9ab1a0275"
  },
  "sabitler": {
   "yol": "sabitler.json",
   "var": true,
   "md5": "a178244afd994d1d0308c78aaf563f55"
  },
  "kilavuz": {
   "yol": "tasarim/KILAVUZ.md",
   "var": true,
   "md5": "cf8d5828fc3438410b3f7f976366e250",
   "adim_bolumu": 19,
   "tasarim_surumu": "11",
   "ayristirma": "birebir (F5b): bölüm/blok ayrıştırıcı; Markdown yalnız biçim olarak çevrildi",
   "kullanilmayan_bolumler": [
    "Bitmiş yel değirmeni",
    "Çalıştırma",
    "Öğretmen için: varsayımlar ve ölçülmeyenler"
   ],
   "atlanan_gorsel_satiri": 21
  },
  "ders": {
   "yol": "tasarim/ders.json",
   "var": true,
   "md5": "d3b67234f360a79bdca43aeefbcdfd74",
   "bicim": "yel-ders-1"
  },
  "kod": {
   "yol": "kod/yelDegirmeni/yelDegirmeni.ino",
   "var": true,
   "md5": "bdf20e3b4427dcccd2d0df6d0d57f9e1"
  },
  "hiz_tablosu": {
   "yol": "araclar/kod/hiz_tablosu.json",
   "var": true,
   "md5": "f6f5d1fdb1c5278d7309e1566b962c79",
   "denetlenen_satir": 1024,
   "denetim": ".ino sabitleriyle kurulan formül y = 0..1023 birebir"
  },
  "ldconfig": {
   "yol": "varlik/ldraw/kutuphane/ldraw/LDConfig.ldr"
  }
 },
 "baslik": "Yel değirmeni",
 "giris_cumle": "LEGO yel değirmeninin kanatlarını kumanda koluyla döndüreceksin: kolu ileri itince kanat bir yöne, geri çekince öbür yöne döner, bırakınca durur. Topuza basınca kanat rüzgâr varmış gibi kendi kendine hızlanıp yavaşlar; esinti hafifken durabilir.",
 "ozet": {
  "boy_mm": [
   175.2,
   195.6,
   264.1
  ],
  "kanat_capi_mm": 175,
  "gobek_yuksekligi_mm": 108,
  "parca_sayisi": {
   "lego": 70,
   "basili": 3,
   "elektronik": 7
  },
  "kutle_g": 177.4,
  "agirlik_merkezi_mm": [
   -8,
   38,
   -11.2
  ],
  "devrilme_acisi_derece": 48.4
 },
 "ekranlar": [
  {
   "kimlik": "giris",
   "adres": "",
   "ad": "Giriş",
   "kisa_ad": "Giriş",
   "tur": "giris",
   "sahne": "rotor",
   "asama": null,
   "sahip": "site",
   "no": null,
   "rotor_rpm": 12
  },
  {
   "kimlik": "hedef",
   "adres": "#hedef",
   "ad": "Hedef",
   "kisa_ad": "Hedef",
   "tur": "ders",
   "sahne": "rotor",
   "asama": "hedef",
   "sahip": "ders",
   "no": null,
   "rotor_rpm": 12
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
   "ad": "Adım 4: Bağ çerçevesi: pime tak, arkasına 1 pim",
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
   "ad": "Adım 6: Kumanda modülünü kiriş 2 ile masada kur",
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
   "ad": "Adım 8: Kablo tutucu: L-kirişle çatal kur",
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
   "ad": "Adım 9: Kule ayağını tabanın önüne tak",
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
   "ad": "Adım 10: Kuleyi ayağa koy, iki L-kirişle sabitle",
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
   "ad": "Adım 11: Kule başına arka destek tak",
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
   "ad": "Adım 12: Kanat göbeği (masada): dişliye ilk kanadı tak",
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
   "ad": "Adım 13: Öbür üç kanat (masada): aynısını üç kez",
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
   "ad": "Adım 14: Rotor (masada): durdurmalı aks + yarım burç",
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
   "ad": "Adım 15: Kule başı (masada): motora pim tak, rotoru motora tak",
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
   "ad": "Adım 16: Kule başını kuleye bastır; arkadan 5'lik kiriş",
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
   "ad": "Adım 17: Motor kablosunu motor sürücünün AO klemensine bağla",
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
   "ad": "Adım 18: Son kontrol (güç yok, yeni parça yok)",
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
   "ad": "Adım 19: Y kablo: önce VM/GND, sonra USB-C; USB-A en son, Dene'de",
   "kisa_ad": "19",
   "tur": "adim",
   "sahne": "model",
   "asama": "kur",
   "sahip": "site",
   "no": 19,
   "rotor_rpm": 0
  },
  {
   "kimlik": "baglanti",
   "adres": "#baglanti",
   "ad": "Bağlantılar",
   "kisa_ad": "Bağla",
   "tur": "ders",
   "sahne": "model",
   "asama": "baglanti",
   "sahip": "ders",
   "no": null,
   "rotor_rpm": 0
  },
  {
   "kimlik": "kodu-yukle",
   "adres": "#kodu-yukle",
   "ad": "Kodu yükle",
   "kisa_ad": "Yükle",
   "tur": "ders",
   "sahne": "gizli",
   "asama": "kodu-yukle",
   "sahip": "ders",
   "no": null,
   "rotor_rpm": 0
  },
  {
   "kimlik": "dene",
   "adres": "#dene",
   "ad": "Dene",
   "kisa_ad": "Dene",
   "tur": "ders",
   "sahne": "rotor",
   "asama": "dene",
   "sahip": "kol",
   "no": null,
   "rotor_rpm": 0
  },
  {
   "kimlik": "kodu-kesfet",
   "adres": "#kodu-kesfet",
   "ad": "Kodu keşfet",
   "kisa_ad": "Keşfet",
   "tur": "ders",
   "sahne": "gizli",
   "asama": "kodu-kesfet",
   "sahip": "ders",
   "no": null,
   "rotor_rpm": 0
  },
  {
   "kimlik": "sen-yap",
   "adres": "#sen-yap",
   "ad": "Sen yap",
   "kisa_ad": "Sen yap",
   "tur": "ders",
   "sahne": "gizli",
   "asama": "sen-yap",
   "sahip": "ders",
   "no": null,
   "rotor_rpm": 0
  },
  {
   "kimlik": "sinav",
   "adres": "#sinav",
   "ad": "Mini sınav",
   "kisa_ad": "Sınav",
   "tur": "ders",
   "sahne": "gizli",
   "asama": "sinav",
   "sahip": "ders",
   "no": null,
   "rotor_rpm": 0
  },
  {
   "kimlik": "bitti",
   "adres": "#bitti",
   "ad": "Bitti",
   "kisa_ad": "✓",
   "tur": "bitti",
   "sahne": "rotor",
   "asama": "bitti",
   "sahip": "ders",
   "no": null,
   "rotor_rpm": 12
  }
 ],
 "asamalar": [
  {
   "kimlik": "hedef",
   "ad": "Hedef",
   "kisa_ad": "Hedef",
   "ekranlar": [
    "hedef"
   ]
  },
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
   "kimlik": "baglanti",
   "ad": "Bağlantılar",
   "kisa_ad": "Bağla",
   "ekranlar": [
    "baglanti"
   ]
  },
  {
   "kimlik": "kodu-yukle",
   "ad": "Kodu yükle",
   "kisa_ad": "Yükle",
   "ekranlar": [
    "kodu-yukle"
   ]
  },
  {
   "kimlik": "dene",
   "ad": "Dene",
   "kisa_ad": "Dene",
   "ekranlar": [
    "dene"
   ]
  },
  {
   "kimlik": "kodu-kesfet",
   "ad": "Kodu keşfet",
   "kisa_ad": "Keşfet",
   "ekranlar": [
    "kodu-kesfet"
   ]
  },
  {
   "kimlik": "sen-yap",
   "ad": "Sen yap",
   "kisa_ad": "Sen yap",
   "ekranlar": [
    "sen-yap"
   ]
  },
  {
   "kimlik": "sinav",
   "ad": "Mini sınav",
   "kisa_ad": "Sınav",
   "ekranlar": [
    "sinav"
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
     40,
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
    "ad": "uzun_pim_arka1",
    "parca": "6558",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": 1,
    "konum": [
     -40,
     4,
     -112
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
    "ad": "uzun_pim_arka2",
    "parca": "6558",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": 1,
    "konum": [
     -32,
     4,
     -112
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
    "ad": "m26_cerceve",
    "parca": "64179",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -40,
     4,
     -144
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 6,
    "grup": "kumanda_modulu",
    "rotor": false
   },
   {
    "ad": "pim_v5_m26_1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -56,
     11.3,
     -168
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 6,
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
     -24,
     11.3,
     -168
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 6,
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
     -56,
     11.3,
     -120
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 6,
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
     -24,
     11.3,
     -120
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 6,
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
     -40,
     8,
     -144
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 6,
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
     -40,
     22.5,
     -144
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 6,
    "grup": "kumanda_modulu",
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
    "ad": "bag_cercevesi",
    "parca": "64179",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     40,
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
     48,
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
    "ad": "pim_tutucu_arka",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -20,
     4,
     -96
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 8,
    "grup": "kablo_tutucu",
    "rotor": false
   },
   {
    "ad": "pim_tutucu_on",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -20,
     4,
     -80
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 8,
    "grup": "kablo_tutucu",
    "rotor": false
   },
   {
    "ad": "tutucu",
    "parca": "32526",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -16,
     36,
     -96
    ],
    "donus": [
     -90,
     0,
     -90
    ],
    "adim": 8,
    "grup": "kablo_tutucu",
    "rotor": false
   },
   {
    "ad": "pim_catal_alt",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -12,
     20,
     -96
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 8,
    "grup": "kablo_tutucu",
    "rotor": false
   },
   {
    "ad": "pim_catal_ust",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -12,
     28,
     -96
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 8,
    "grup": "kablo_tutucu",
    "rotor": false
   },
   {
    "ad": "pim_ayak1",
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
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_ayak2",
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
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "kule_ayagi",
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
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_destek_sag1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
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
    "adim": 9,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_destek_sag2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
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
    "adim": 9,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "destek_sag",
    "parca": "32526",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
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
    "adim": 10,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_destek_sol1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -28,
     4,
     56
    ],
    "donus": [
     0,
     0,
     180
    ],
    "adim": 9,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_destek_sol2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -28,
     4,
     72
    ],
    "donus": [
     0,
     0,
     180
    ],
    "adim": 9,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "destek_sol",
    "parca": "32526",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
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
    "adim": 10,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "kule",
    "parca": "39794",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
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
    "adim": 10,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_kule_sag1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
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
    "adim": 10,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_kule_sag2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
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
    "adim": 10,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_kule_sol1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -28,
     20,
     56
    ],
    "donus": [
     0,
     0,
     180
    ],
    "adim": 10,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_kule_sol2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -28,
     36,
     56
    ],
    "donus": [
     0,
     0,
     180
    ],
    "adim": 10,
    "grup": "kule",
    "rotor": false
   },
   {
    "ad": "pim_bas_arka1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -24,
     92,
     52
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 11,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "pim_bas_arka2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -24,
     60,
     52
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 11,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "bas_destek_arka",
    "parca": "32526",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -24,
     60,
     48
    ],
    "donus": [
     90,
     0,
     0
    ],
    "adim": 11,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "pim_bas_uzun",
    "parca": "6558",
    "kume": "lego",
    "renk_hex": "#1E5AA8",
    "renk_ldraw": 1,
    "konum": [
     -8,
     92,
     48
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 11,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "pim_motor1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -16,
     96,
     56
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 15,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "pim_motor2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     0,
     96,
     56
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 15,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "pim_motor3",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     16,
     96,
     56
    ],
    "donus": [
     0,
     0,
     90
    ],
    "adim": 15,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "motor",
    "parca": "geekservo",
    "kume": "deneyap",
    "renk_hex": "#62C3E6",
    "renk_ldraw": null,
    "konum": [
     0,
     108,
     56
    ],
    "donus": [
     -90,
     0,
     90
    ],
    "adim": 15,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "pim_motor_arka1",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -8,
     100,
     43
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 15,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "pim_motor_arka2",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -8,
     116,
     43
    ],
    "donus": [
     0,
     90,
     0
    ],
    "adim": 15,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "bas_destek_motor",
    "parca": "32316",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -8,
     100,
     39
    ],
    "donus": [
     -90,
     0,
     -180
    ],
    "adim": 16,
    "grup": "kule_basi",
    "rotor": false
   },
   {
    "ad": "aks",
    "parca": "87083",
    "kume": "lego",
    "renk_hex": "#646464",
    "renk_ldraw": 72,
    "konum": [
     -8,
     108,
     76
    ],
    "donus": [
     90,
     -45,
     90
    ],
    "adim": 14,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "burc",
    "parca": "32123b",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -8,
     108,
     73.2
    ],
    "donus": [
     0,
     0,
     0
    ],
    "adim": 14,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "gobek",
    "parca": "3649",
    "kume": "lego",
    "renk_hex": "#969696",
    "renk_ldraw": 71,
    "konum": [
     -8,
     108,
     79.2
    ],
    "donus": [
     180,
     0,
     135
    ],
    "adim": 12,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "pim_kanat1a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -13.6569,
     108,
     83.6
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 12,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "pim_kanat1b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -19.3137,
     113.6569,
     83.6
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 12,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "kanat1",
    "parca": "32525",
    "kume": "lego",
    "renk_hex": "#F4F4F4",
    "renk_ldraw": 15,
    "konum": [
     -41.9411,
     136.2843,
     87.3
    ],
    "donus": [
     -90,
     -45,
     -180
    ],
    "adim": 12,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "pim_kanat2a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -8,
     102.3431,
     83.6
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 13,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "pim_kanat2b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -13.6569,
     96.6863,
     83.6
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 13,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "kanat2",
    "parca": "32525",
    "kume": "lego",
    "renk_hex": "#F4F4F4",
    "renk_ldraw": 15,
    "konum": [
     -36.2843,
     74.0589,
     87.3
    ],
    "donus": [
     90,
     -45,
     0
    ],
    "adim": 13,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "pim_kanat3a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -2.3431,
     108,
     83.6
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 13,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "pim_kanat3b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     3.3137,
     102.3431,
     83.6
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 13,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "kanat3",
    "parca": "32525",
    "kume": "lego",
    "renk_hex": "#F4F4F4",
    "renk_ldraw": 15,
    "konum": [
     25.9411,
     79.7157,
     87.3
    ],
    "donus": [
     90,
     45,
     0
    ],
    "adim": 13,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "pim_kanat4a",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -8,
     113.6569,
     83.6
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 13,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "pim_kanat4b",
    "parca": "2780",
    "kume": "lego",
    "renk_hex": "#1B2A34",
    "renk_ldraw": 0,
    "konum": [
     -2.3431,
     119.3137,
     83.6
    ],
    "donus": [
     0,
     -90,
     0
    ],
    "adim": 13,
    "grup": "rotor",
    "rotor": true
   },
   {
    "ad": "kanat4",
    "parca": "32525",
    "kume": "lego",
    "renk_hex": "#F4F4F4",
    "renk_ldraw": 15,
    "konum": [
     20.2843,
     141.9411,
     87.3
    ],
    "donus": [
     -90,
     45,
     -180
    ],
    "adim": 13,
    "grup": "rotor",
    "rotor": true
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
      -40,
      21.015,
      -101.565
     ],
     [
      -40,
      21.015,
      -110
     ],
     [
      -46.075,
      17.008,
      -110
     ],
     [
      -52.15,
      13,
      -110
     ],
     [
      -55.15,
      12.5,
      -112
     ],
     [
      -52.15,
      12,
      -114
     ],
     [
      -43.717,
      12,
      -114
     ],
     [
      -35.283,
      12,
      -114
     ],
     [
      -26.85,
      12,
      -114
     ],
     [
      -23.85,
      13,
      -112
     ],
     [
      -26.85,
      16,
      -111
     ],
     [
      -33.425,
      18.508,
      -112
     ],
     [
      -40,
      21.015,
      -113
     ],
     [
      -40,
      21.015,
      -122.451
     ],
     [
      -40,
      21.015,
      -125.451
     ]
    ],
    "cap_mm": 1.5,
    "renk": "#202020",
    "adim": 7,
    "boy_mm": 100,
    "uc0": {
     "bilesen": "m20",
     "nokta": "jst-sh-soket-1"
    },
    "uc1": {
     "bilesen": "m26",
     "nokta": "jst-sh-soket-2"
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
      -14,
      25.2,
      -86.7
     ],
     [
      -8,
      24,
      -88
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
      -8,
      24,
      -88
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
      -14,
      25.2,
      -84.3
     ],
     [
      -8,
      24,
      -88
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
      -8,
      24,
      -88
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
      3.05,
      26.642,
      -83.487
     ],
     [
      5.05,
      19,
      -89
     ],
     [
      1.05,
      15,
      -91
     ],
     [
      -4,
      18,
      -88.5
     ],
     [
      -8,
      24,
      -88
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
      -8,
      24,
      -88
     ]
    },
    "parca": "y-kablo-usb-dupont"
   },
   {
    "ad": "y_kablo_usba",
    "yol": [
     [
      -8,
      24,
      -88
     ],
     [
      -8,
      24,
      -96
     ],
     [
      -8,
      24,
      -102
     ],
     [
      -8,
      18.05,
      -105.5
     ],
     [
      -8,
      12.1,
      -109
     ],
     [
      -8,
      10.55,
      -112
     ],
     [
      -8,
      10.55,
      -117.5
     ],
     [
      -8,
      6.6,
      -122
     ],
     [
      -8,
      1.75,
      -130
     ],
     [
      -8,
      1.75,
      -138
     ],
     [
      -8,
      1.75,
      -146
     ],
     [
      -5.071,
      5.25,
      -153.071
     ],
     [
      2,
      8.75,
      -156
     ],
     [
      10.333,
      8.75,
      -156
     ],
     [
      18.667,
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
      -8,
      24,
      -88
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
      0,
      119.55,
      43.35
     ],
     [
      0,
      122.55,
      43.35
     ],
     [
      -8.4,
      122.567,
      42.547
     ],
     [
      -16.8,
      122.583,
      41.743
     ],
     [
      -25.2,
      122.6,
      40.94
     ],
     [
      -25.2,
      114.282,
      33.356
     ],
     [
      -25.2,
      105.964,
      25.771
     ],
     [
      -25.2,
      97.645,
      18.187
     ],
     [
      -25.2,
      89.327,
      10.603
     ],
     [
      -25.2,
      81.009,
      3.019
     ],
     [
      -25.2,
      72.691,
      -4.566
     ],
     [
      -25.2,
      64.373,
      -12.15
     ],
     [
      -25.2,
      56.055,
      -19.734
     ],
     [
      -25.2,
      47.736,
      -27.318
     ],
     [
      -25.2,
      39.418,
      -34.903
     ],
     [
      -25.2,
      31.1,
      -42.487
     ],
     [
      -23.567,
      31.4,
      -50.758
     ],
     [
      -21.933,
      31.7,
      -59.029
     ],
     [
      -20.3,
      32,
      -67.3
     ],
     [
      -24.3,
      27,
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
    "adim": 17,
    "boy_mm": 400,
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
      0,
      119.55,
      43.35
     ],
     [
      0,
      122.55,
      43.35
     ],
     [
      -11.4,
      122.575,
      42.145
     ],
     [
      -22.8,
      122.6,
      40.94
     ],
     [
      -22.8,
      114.282,
      33.356
     ],
     [
      -22.8,
      105.964,
      25.771
     ],
     [
      -22.8,
      97.645,
      18.187
     ],
     [
      -22.8,
      89.327,
      10.603
     ],
     [
      -22.8,
      81.009,
      3.019
     ],
     [
      -22.8,
      72.691,
      -4.566
     ],
     [
      -22.8,
      64.373,
      -12.15
     ],
     [
      -22.8,
      56.055,
      -19.734
     ],
     [
      -22.8,
      47.736,
      -27.318
     ],
     [
      -22.8,
      39.418,
      -34.903
     ],
     [
      -22.8,
      31.1,
      -42.487
     ],
     [
      -20.633,
      31.4,
      -51.925
     ],
     [
      -18.467,
      31.7,
      -61.362
     ],
     [
      -16.3,
      32,
      -70.8
     ],
     [
      -24.3,
      27,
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
    "adim": 17,
    "boy_mm": 400,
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
  "rotor": {
   "bilesenler": [
    "aks",
    "burc",
    "gobek",
    "pim_kanat1a",
    "pim_kanat1b",
    "pim_kanat2a",
    "pim_kanat2b",
    "pim_kanat3a",
    "pim_kanat3b",
    "pim_kanat4a",
    "pim_kanat4b",
    "kanat1",
    "kanat2",
    "kanat3",
    "kanat4"
   ],
   "merkez": [
    -8,
    108,
    76.1
   ],
   "eksen": [
    0,
    0,
    1
   ],
   "yaricap_mm": 87.69
  },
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
     "uzun_pim_arka1",
     "uzun_pim_arka2",
     "arka_kiris2",
     "m26_cerceve",
     "pim_v5_m26_1",
     "pim_v5_m26_2",
     "pim_v5_m26_3",
     "pim_v5_m26_4",
     "v5_m26",
     "m26"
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
     12,
     13,
     14,
     15
    ],
    "takilma_adimi": 16,
    "bilesenler": [
     "gobek",
     "pim_kanat1a",
     "pim_kanat1b",
     "kanat1",
     "pim_kanat2a",
     "pim_kanat2b",
     "kanat2",
     "pim_kanat3a",
     "pim_kanat3b",
     "kanat3",
     "pim_kanat4a",
     "pim_kanat4b",
     "kanat4",
     "aks",
     "burc",
     "pim_motor1",
     "pim_motor2",
     "pim_motor3",
     "motor",
     "pim_motor_arka1",
     "pim_motor_arka2"
    ],
    "ofset": [
     0,
     0,
     100
    ],
    "kaynak": "veri_uret.py AYRIK_OFSET (F5a önerisi; tasarim.json alt_grup metninden)"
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
   "talimat_html": "<ol><li>Tabanın arka kısa kenarında, iki köşeden 2. delik yatay delik (arkaya bakar). Bu iki deliğe arkadan birer pim it. Yarıları arkada kalsın.</li><li>13L kirişi (bundan sonra <strong>kiriş 1</strong>) kenarı üstünde tut, delikleri önden arkaya baksın.</li><li>Kirişin bir ucunu seç: bu uç <strong>kısa uç</strong> olacak. Kısa uçtan 4. ve 8. deliği iki pime getir, kirişi tabana bastır.</li><li>Kısa uç <strong>motor sürücü yanına (sol)</strong> gelsin. Kiriş tabandan solda ≈ 1,6 cm, sağda ≈ 3,2 cm taşar.</li><li>Kısa uçtaki 1. ve 2. deliğe ARKADAN birer pim it, yarıları arkada kalsın. Motor sürücü modülü 7. adımda bu iki pime takılır.</li><li>Uzun uçtan 3. deliğe ARKADAN bir pim it, yarısı arkada kalsın. Bağ çerçevesi 4. adımda bu pime takılır.</li></ol>",
   "kontrol_html": "<p>Kiriş tabana boşluksuz dayanıyor. Kirişin arkasında 3 pim var: kısa uçta yan yana 2, uzun uçtan 3. delikte 1. Tabandan gelen iki pim kirişin arka yüzünden taşmıyor.</p>",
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
   "baslik": "Bağ çerçevesi: pime tak, arkasına 1 pim",
   "parcalar_satiri": "Bağ çerçevesi 5x7 × 1 (64179) · Siyah kısa pim × 1 (2780)",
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
     "yazi": "Bağ çerçevesi 5x7 × 1 (64179)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 1,
     "bilesenler": [
      "pim_bag_arka"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 1 (2780)"
    }
   ],
   "talimat_html": "<ol><li>5×7 çerçeveyi (bundan sonra <strong>bağ çerçevesi</strong>) masaya yatık koy. Kiriş 1&#x27;in uzun ucunun arkasına koy (bağ çerçevesi yanı, sağ). Kısa kenarı (5 delik) kirişe baksın.</li><li>Ön kısa kenarın ortadaki (3.) deliğini kiriş 1&#x27;in uzun ucundaki pime getir. Çerçeveyi masada öne kaydırarak pime it.</li><li>Arka kısa kenarda, kiriş 1&#x27;in uzun ucu tarafındaki köşeden (sağ köşe) 2. deliğe ARKADAN bir pim it. Köşedeki dik delik 1. sayılır. Pimin yarısı arkada kalsın. Kiriş 2, 7. adımda bu pime oturur.</li></ol>",
   "kontrol_html": "<p>Çerçeve masada düz yatıyor, ön kenarı kiriş 1&#x27;e boşluksuz dayanıyor. Uzun kenarları önden arkaya uzanıyor. Arka pim sağ köşeden 2. delikte.</p>",
   "yanlis_html": "<p>Arka pimi sol köşeye yakın deliğe takarsan kiriş 2 7. adımda bu pime denk gelmez. Çerçeveyi 90° dönük koyarsan (uzun kenarı kirişe baksa) arka pim de kiriş 2&#x27;ye denk gelmez.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "<table class=\"kart\"><thead><tr><th scope=\"col\">Deneme</th><th scope=\"col\">Ne zaman</th><th scope=\"col\">Nasıl</th><th scope=\"col\">Beklenen</th></tr></thead><tbody><tr><td data-etiket=\"Deneme\">Bağ çerçevesi</td><td data-etiket=\"Ne zaman\">Adım 4</td><td data-etiket=\"Nasıl\">çerçeveyi masada öne kaydırıp pime it</td><td data-etiket=\"Beklenen\">rahat kayar, pime girer</td></tr></tbody></table>",
   "yeni": [
    "bag_cercevesi",
    "pim_bag_arka"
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
   "baslik": "Kumanda modülünü kiriş 2 ile masada kur",
   "parcalar_satiri": "Uzun mavi pim × 2 (6558) · Kiriş 2 (13L) × 1 (41239) · Kumanda çerçevesi 5x7 × 1 (64179) · Siyah kısa pim × 4 (2780) · Basılı ara parça × 1 · Kumanda kolu M26 × 1",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "6558",
     "ad": "Sürtünmeli uzun pim 3L",
     "adet": 2,
     "bilesenler": [
      "uzun_pim_arka1",
      "uzun_pim_arka2"
     ],
     "kume": "lego",
     "yazi": "Uzun mavi pim × 2 (6558)"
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
    },
    {
     "parca": "64179",
     "ad": "Kalın çerçeve 5x7 (3x5 açık)",
     "adet": 1,
     "bilesenler": [
      "m26_cerceve"
     ],
     "kume": "lego",
     "yazi": "Kumanda çerçevesi 5x7 × 1 (64179)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 4,
     "bilesenler": [
      "pim_v5_m26_1",
      "pim_v5_m26_2",
      "pim_v5_m26_3",
      "pim_v5_m26_4"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 4 (2780)"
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
    },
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
   "talimat_html": "<ol><li>Motor sürücü modülünü masada, M20&#x27;nin BO klemensi sana yakın olacak biçimde tut. BO&#x27;nun yanındaki kısa kenar modülün <strong>arka kenarı</strong>dır. Öbür kısa kenarın yanında AO ve VM/GND klemensleri var.</li><li>İki uzun mavi pimin KISA ucunu (bileziğe yakın 8 mm&#x27;lik uç) arka kenarın iki deliğine it. Bu iki delik, AO/BO tarafındaki köşeden sayınca 2. ve 3. delik. 3. delik kenarın ortasıdır. Uzun uçlar arkaya uzansın.</li><li>13L kirişi (bundan sonra <strong>kiriş 2</strong>) kenarı üstünde tut. Bir ucundaki 1. deliği ortadaki pime, 2. deliğini öbür pime geçir. Kirişi bileziklere kadar it. Kiriş AO/BO tarafına doğru uzanır.</li><li>5×7 çerçeveyi (bundan sonra <strong>kumanda çerçevesi</strong>) yatık tut. Bir kısa kenarının ortadaki deliğini ve AO/BO tarafındaki komşu deliğini iki pimin uzun ucuna geçir. Çerçeveyi kiriş 2&#x27;ye dayanana dek it. Kumanda çerçevesi motor sürücü çerçevesinin tam arkasında, onunla aynı hizada durur.</li><li>İkinci basılı ara parçayı kumanda çerçevesine koy. Dört pimi köşe deliklerinden üstten it (5. adımdaki gibi).</li><li>M20&#x27;nin arka kenarındaki soketten çıkan I2C kablosunu al. Boş ucunu M26&#x27;nın altındaki iki soketten M20&#x27;ye bakan kısa kenardakine tak. SONRA M26&#x27;yı ara parçaya bastır.</li><li>Kablonun fazlasını iki modülün arasındaki aralığa, kiriş 2&#x27;nin üstüne S biçiminde yatır. Kablo modülün dışına taşmasın.</li></ol>",
   "kontrol_html": "<p>Motor sürücü çerçevesi, kiriş 2 ve kumanda çerçevesi arka arkaya boşluksuz dayanıyor. Uzun pimlerin bilezikleri motor sürücü çerçevesinde. Uzun uçlar kumanda çerçevesinden taşmıyor. Kiriş 2 AO/BO tarafına uzanıyor. I2C kablosu gergin değil.</p>",
   "yanlis_html": "<p>Uzun pimi ters takarsan (uzun ucu motor sürücü çerçevesinde) kiriş 2 ve kumanda çerçevesi tutunmaz. Pimleri VM/GND tarafındaki deliklere takarsan kiriş 2&#x27;nin öbür ucu 7. adımda bağ çerçevesinin pimine denk gelmez.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> M26&#x27;yı basılı ara parçaya bastırmadan önce I2C kablosunu tak. Bastırdıktan sonra sokete ulaşamazsın, parmak girmez.</p>",
   "kurarken_dene_html": "",
   "yeni": [
    "uzun_pim_arka1",
    "uzun_pim_arka2",
    "arka_kiris2",
    "m26_cerceve",
    "pim_v5_m26_1",
    "pim_v5_m26_2",
    "pim_v5_m26_3",
    "pim_v5_m26_4",
    "v5_m26",
    "m26"
   ],
   "kablolar": [],
   "giris": {
    "uzun_pim_arka1": [
     0,
     0,
     -20
    ],
    "uzun_pim_arka2": [
     0,
     0,
     -20
    ],
    "arka_kiris2": [
     0,
     0,
     -20
    ],
    "m26_cerceve": [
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
    ],
    "m26": [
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
   "talimat_html": "<ol><li>İki modülü ve kiriş 2&#x27;yi tek parça gibi iki elle tut. Motor sürücü öne (kiriş 1&#x27;e) baksın. VM/GND klemensi dışarı, motor sürücü yanına (sol) baksın.</li><li>Grubu üç pime birden, masada öne doğru it:<ul><li>kiriş 1&#x27;in kısa ucundaki 2 pim, motor sürücü çerçevesinin ön kenarına girer. Delikler arka kenardaki uzun pimlerin tam karşısıdır: AO/BO tarafındaki köşeden 2. ve 3. delik.</li><li>bağ çerçevesinin arkasındaki pim, kiriş 2&#x27;nin modüllerden uzak ucundan 2. deliğe girer.</li></ul></li><li>M20&#x27;nin ön soketinden çıkan I2C kablosunu al. Boş ucunu kartın USB-C yanındaki I2C soketine tak. Fazlası tablanın motor sürücü yanındaki arka köşesinde gevşek bir ilmik olsun.</li></ol>",
   "kontrol_html": "<p>Motor sürücü çerçevesi kiriş 1&#x27;e, kiriş 2 bağ çerçevesine boşluksuz dayanıyor. Bütün arka kısım masada düz yatıyor. I2C kablosu gergin değil, fişi soketine tam girmiş.</p>",
   "yanlis_html": "<p>Grubu ters tutarsan (VM/GND bağ çerçevesine baksa) kiriş 2 bağ çerçevesinin pimine denk gelmez. Kablolar da yollarına uymaz.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [],
   "kablolar": [
    "i2c_1",
    "i2c_2"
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
   "baslik": "Kablo tutucu: L-kirişle çatal kur",
   "parcalar_satiri": "Siyah kısa pim × 4 (2780) · L-kiriş 3x5 (kablo tutucu) × 1 (32526)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 4,
     "bilesenler": [
      "pim_tutucu_arka",
      "pim_tutucu_on",
      "pim_catal_alt",
      "pim_catal_ust"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 4 (2780)"
    },
    {
     "parca": "32526",
     "ad": "Kalın L kiriş 3x5",
     "adet": 1,
     "bilesenler": [
      "tutucu"
     ],
     "kume": "lego",
     "yazi": "L-kiriş 3x5 (kablo tutucu) × 1 (32526)"
    }
   ],
   "talimat_html": "<ol><li>Motor sürücü çerçevesinin iç uzun kenarını bul. Bu kenar karta ve bağ çerçevesine bakar (sağ yan). Bu kenarda 7 delik var, 3&#x27;ü yana açılan yatay delik.</li><li>Arka köşeden (kiriş 2 tarafı) sayınca 2. ve 4. deliğe sağdan birer pim it. 4. delik kenarın ortasıdır. Pimlerin yarısı dışarıda kalsın. Öne yakın üçüncü yatay delik boş kalır.</li><li>L-kirişin köşesi arkada (kiriş 2 tarafında), kısa kolu masada öne doğru, uzun kolu dik yukarı dursun. L&#x27;yi bu iki pime sağdan bastır: köşe deliği arka pime, kısa kolun ucu öndeki pime girer.</li><li>Uzun kolun alttan 3. ve 4. deliğine sağdan birer pim it, yarıları dışarıda kalsın. Üst üste duran bu iki pim bir <strong>çatal</strong> olur. Y kablonun powerbank&#x27;a giden kolu 19. adımda bu iki pimin arasından geçecek.</li></ol>",
   "kontrol_html": "<p>L-kiriş motor sürücü çerçevesine boşluksuz dayanıyor, dik duruyor, kısa kolu masada. Çatalın iki pimi aynı yöne (sağa) bakıyor, aralarında ≈ 3 mm boşluk var. Uzun kolun en üstteki (5.) ve alttan 2. deliği boş.</p>",
   "yanlis_html": "<p>L&#x27;nin köşesi önde kalırsa çatal ek yerinin önüne düşer, Y kablo tasarımdaki yoldan geçmez. Çatal pimlerini motor sürücü tarafından (soldan) itemezsin, oraya sığmazlar. Çatal pimlerini yan yana değil, üst üste (alttan 3. ve 4. delik) tak.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_tutucu_arka",
    "pim_tutucu_on",
    "tutucu",
    "pim_catal_alt",
    "pim_catal_ust"
   ],
   "kablolar": [],
   "giris": {
    "pim_tutucu_arka": [
     20,
     0,
     0
    ],
    "pim_tutucu_on": [
     20,
     0,
     0
    ],
    "tutucu": [
     20,
     0,
     0
    ],
    "pim_catal_alt": [
     20,
     0,
     0
    ],
    "pim_catal_ust": [
     20,
     0,
     0
    ]
   },
   "kamera": {
    "yon": [
     1,
     1,
     -0.6
    ],
    "cerceve": [
     "tutucu",
     "pim_tutucu_*",
     "pim_catal_*",
     "m20",
     "v5_m20",
     "m20_cerceve",
     "arka_kiris2"
    ]
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": false
  },
  {
   "no": 9,
   "kimlik": "adim-9",
   "baslik": "Kule ayağını tabanın önüne tak",
   "parcalar_satiri": "Siyah kısa pim × 6 (2780) · Kule ayağı 5x7 × 1 (64179)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 6,
     "bilesenler": [
      "pim_ayak1",
      "pim_ayak2",
      "pim_destek_sag1",
      "pim_destek_sag2",
      "pim_destek_sol1",
      "pim_destek_sol2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 6 (2780)"
    },
    {
     "parca": "64179",
     "ad": "Kalın çerçeve 5x7 (3x5 açık)",
     "adet": 1,
     "bilesenler": [
      "kule_ayagi"
     ],
     "kume": "lego",
     "yazi": "Kule ayağı 5x7 × 1 (64179)"
    }
   ],
   "talimat_html": "<ol><li>Tabanın ön kısa kenarında, iki köşeden 2. deliğe önden birer pim it. Bu delikler yatay deliktir, öne bakar. Pimlerin yarısı önde kalsın. (3. adımda arka kenarda kullandığın deliklerin aynısı, bu kez önde.)</li><li>5×7 çerçeveyi (bundan sonra <strong>kule ayağı</strong>) masaya yatık koy. Uzun kenarı (7 delik) sağa-sola uzansın.</li><li>Ayağın arka uzun kenarında iki köşeden 2. deliği iki pime getir. Ayağı masada arkaya iterek pimlere bastır.</li><li>Ayağın iki yan kenarı kısadır (5 delik). Her yan kenarda 3 yatay delik var. Arkadaki (tabana yakın) ve öndeki yatay deliğe dışarıdan birer pim it, ortadaki boş kalsın. Yarıları dışarıda kalsın. İki yanda toplam 4 pim olur.</li></ol>",
   "kontrol_html": "<p>Ayak masada düz yatıyor, tabana boşluksuz dayanıyor, tabanla aynı genişlikte. İki yanda ikişer pim dışarı bakıyor. Yan kenarların ortadaki deliği boş.</p>",
   "yanlis_html": "<p>Ayağı uzun kenarı önden arkaya gelecek biçimde koyarsan kule ve L-kirişler 10. adımda oturmaz. Yan pimi ortadaki deliğe takarsan L-kiriş denk gelmez.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_ayak1",
    "pim_ayak2",
    "kule_ayagi",
    "pim_destek_sag1",
    "pim_destek_sag2",
    "pim_destek_sol1",
    "pim_destek_sol2"
   ],
   "kablolar": [],
   "giris": {
    "pim_ayak1": [
     0,
     0,
     20
    ],
    "pim_ayak2": [
     0,
     0,
     20
    ],
    "kule_ayagi": [
     0,
     0,
     20
    ],
    "pim_destek_sag1": [
     20,
     0,
     0
    ],
    "pim_destek_sag2": [
     20,
     0,
     0
    ],
    "pim_destek_sol1": [
     -20,
     0,
     0
    ],
    "pim_destek_sol2": [
     -20,
     0,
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
   "no": 10,
   "kimlik": "adim-10",
   "baslik": "Kuleyi ayağa koy, iki L-kirişle sabitle",
   "parcalar_satiri": "L-kiriş 3x5 × 2 (32526) · Kule çerçevesi 7x11 × 1 (39794) · Siyah kısa pim × 4 (2780)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "32526",
     "ad": "Kalın L kiriş 3x5",
     "adet": 2,
     "bilesenler": [
      "destek_sag",
      "destek_sol"
     ],
     "kume": "lego",
     "yazi": "L-kiriş 3x5 × 2 (32526)"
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
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 4,
     "bilesenler": [
      "pim_kule_sag1",
      "pim_kule_sag2",
      "pim_kule_sol1",
      "pim_kule_sol2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 4 (2780)"
    }
   ],
   "talimat_html": "<ol><li>7×11 çerçeveyi (bundan sonra <strong>kule</strong>) masaya yatır. Bir kısa kenarını alt uç seç.</li><li>İki uzun kenarda, alt köşeden sayınca 2. ve 4. deliğe dışarıdan birer pim it. Bunlar yana açılan yatay deliklerdir. Yarıları dışarıda kalsın. İki yanda toplam 4 pim olur.</li><li>Kuleyi dik tut, alt ucu aşağıda olsun, ayağın üstüne koy. Kulenin alt kenarı ayağın arkadaki yan pimlerinin tam üstüne gelir. Kule ayağın iki yan kenarına basar, delikleri önden arkaya bakar.</li><li>Her L-kirişin uzun kolu yukarı, kısa kolu öne baksın. L-kirişi dışarıdan 4 pime birden bastır:<ul><li>L&#x27;nin köşe deliği ayağın arkadaki yan pimine girer.</li><li>Kısa kolun ucu ayağın öndeki yan pimine girer.</li><li>Uzun kolun köşeden 3. ve 5. (en üst) deliği kulenin iki pimine girer.</li></ul></li><li>Öbür yanda da aynısını yap.</li></ol>",
   "kontrol_html": "<p>Kule dik duruyor, öne-arkaya ve yana sallanmıyor. İki L-kiriş de 4 pimde, kuleye ve ayağa boşluksuz dayanıyor. Kule sağdan ve soldan aynı uzaklıkta, ortada.</p>",
   "yanlis_html": "<p>Kulenin pimlerini L&#x27;nin içinden itmeye çalışma, pimin bileziği kirişin deliğinden geçmez. Önce 4 pim kuleye ve ayağa takılır, L-kirişler en son gelir. L&#x27;yi kısa kolu arkaya bakacak biçimde tutarsan pimlere denk gelmez.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "<table class=\"kart\"><thead><tr><th scope=\"col\">Deneme</th><th scope=\"col\">Ne zaman</th><th scope=\"col\">Nasıl</th><th scope=\"col\">Beklenen</th></tr></thead><tbody><tr><td data-etiket=\"Deneme\">Kule</td><td data-etiket=\"Ne zaman\">Adım 10</td><td data-etiket=\"Nasıl\">kulenin tepesini parmakla hafifçe öne-arkaya ve yana it</td><td data-etiket=\"Beklenen\">kule sallanmaz, pimler çıkmaz</td></tr></tbody></table>",
   "yeni": [
    "destek_sag",
    "destek_sol",
    "kule",
    "pim_kule_sag1",
    "pim_kule_sag2",
    "pim_kule_sol1",
    "pim_kule_sol2"
   ],
   "kablolar": [],
   "giris": {
    "destek_sag": [
     20,
     0,
     0
    ],
    "destek_sol": [
     -20,
     0,
     0
    ],
    "kule": [
     0,
     40,
     0
    ],
    "pim_kule_sag1": [
     20,
     0,
     0
    ],
    "pim_kule_sag2": [
     20,
     0,
     0
    ],
    "pim_kule_sol1": [
     -20,
     0,
     0
    ],
    "pim_kule_sol2": [
     -20,
     0,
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
   "no": 11,
   "kimlik": "adim-11",
   "baslik": "Kule başına arka destek tak",
   "parcalar_satiri": "Siyah kısa pim × 2 (2780) · L-kiriş 3x5 × 1 (32526) · Uzun mavi pim × 1 (6558)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_bas_arka1",
      "pim_bas_arka2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    },
    {
     "parca": "32526",
     "ad": "Kalın L kiriş 3x5",
     "adet": 1,
     "bilesenler": [
      "bas_destek_arka"
     ],
     "kume": "lego",
     "yazi": "L-kiriş 3x5 × 1 (32526)"
    },
    {
     "parca": "6558",
     "ad": "Sürtünmeli uzun pim 3L",
     "adet": 1,
     "bilesenler": [
      "pim_bas_uzun"
     ],
     "kume": "lego",
     "yazi": "Uzun mavi pim × 1 (6558)"
    }
   ],
   "talimat_html": "<ol><li>Kulenin motor sürücü yanındaki direğini bul. Önden bakınca sol, arkadan bakınca sağ direktir.</li><li>Bu direkte delikleri üst köşeden aşağı say. 1. (köşe) ve 5. deliğe ARKADAN birer pim it. Bunlar önden arkaya geçen deliklerdir. Yarıları arkada kalsın.</li><li>L-kirişi kulenin arka yüzüne koy. Köşesi kulenin üst köşesinde (motor sürücü yanı) olsun. Uzun kolu direk boyunca aşağı, kısa kolu üst kenar boyunca kulenin ortasına doğru uzansın. Köşe deliğini üstteki pime, uzun kolun ucundaki deliği alttaki pime getir ve arkadan bastır.</li><li>Uzun mavi pimin UZUN ucunu L&#x27;nin kısa kolunun ucundaki delikten kuleye it. Pim, kulenin üst kenarında motor sürücü yanındaki köşeden 3. deliğe girer. Bilezik L&#x27;ye dayanır, kısa ucu arkada kalır.</li></ol>",
   "kontrol_html": "<p>L kuleye boşluksuz dayanıyor. Uzun mavi pimin kısa ucu (≈ 8 mm) L&#x27;nin arkasından çıkıyor. L&#x27;nin kısa kolu kulenin üst kenarından yukarı taşmıyor, motor 16. adımda bu kenara oturacak.</p>",
   "yanlis_html": "<p>L&#x27;yi öbür direğe (bağ çerçevesi yanı) takarsan 5&#x27;lik kiriş 16. adımda uzun pime denk gelmez. Uzun pimi ters itersen (kısa ucu kulede) 5&#x27;lik kiriş ona tutunamaz.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_bas_arka1",
    "pim_bas_arka2",
    "bas_destek_arka",
    "pim_bas_uzun"
   ],
   "kablolar": [],
   "giris": {
    "pim_bas_arka1": [
     0,
     0,
     -20
    ],
    "pim_bas_arka2": [
     0,
     0,
     -20
    ],
    "bas_destek_arka": [
     0,
     0,
     -20
    ],
    "pim_bas_uzun": [
     0,
     0,
     -28
    ]
   },
   "kamera": {
    "yon": [
     -1,
     0.9,
     -1.1
    ],
    "cerceve": [
     "kule",
     "bas_destek_arka",
     "pim_bas_*",
     "destek_sol"
    ]
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": false
  },
  {
   "no": 12,
   "kimlik": "adim-12",
   "baslik": "Kanat göbeği (masada): dişliye ilk kanadı tak",
   "parcalar_satiri": "Göbek dişlisi 40 diş × 1 (3649) · Siyah kısa pim × 2 (2780) · Kanat 11L × 1 (32525)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "3649",
     "ad": "Technic dişli 40 diş",
     "adet": 1,
     "bilesenler": [
      "gobek"
     ],
     "kume": "lego",
     "yazi": "Göbek dişlisi 40 diş × 1 (3649)"
    },
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 2,
     "bilesenler": [
      "pim_kanat1a",
      "pim_kanat1b"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 2 (2780)"
    },
    {
     "parca": "32525",
     "ad": "Kalın kiriş 11L",
     "adet": 1,
     "bilesenler": [
      "kanat1"
     ],
     "kume": "lego",
     "yazi": "Kanat 11L × 1 (32525)"
    }
   ],
   "talimat_html": "<ol><li>Dişliyi masaya yatır ve yukarıdan bak. Ortadaki artı (+) delik bir artı işareti gibi dursun: kolları senden ileri-geri ve sağa-sola baksın. Dişlinin iki yüzü aynıdır. Üstte kalan yüz kanatların yüzü olur, modelde öne bakar.</li><li>Artı deliğin hemen çevresinde, kolların arasında 4 küçük yuvarlak delik var. Bunlara <strong>çapraz delikler</strong> diyoruz. Sol üstteki (senden uzak, solda) çapraz deliğe bir pim it.</li><li>Bu deliğin hemen ilerisindeki (senden uzağa doğru, dişlinin kenarına doğru) yuvarlak deliğe ikinci pimi it. Pimlerin yarısı yukarıda kalsın.</li><li>Kanadın uçtaki iki deliğini bu iki pime bastır. Kanat dişlinin ortasından senden uzağa uzanır ve artı deliğin solundan geçer.</li><li>Resimde dişli, modelde duracağı gibi 45° dönük görünür. Bu yüzden kanat çapraz görünür.</li></ol>",
   "kontrol_html": "<p>Kanat dişliye düz yatıyor, iki pimde. Ortadaki artı delik açık, kanat onu kapatmıyor.</p>",
   "yanlis_html": "<p>İkinci pimi öbür çapraz deliklerden birine takarsan kanat artı deliğin üstünden geçer. O zaman aks 14. adımda geçemez. Kanadı ortadaki deliklerinden takarsan rotor dengesiz döner.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "gobek",
    "pim_kanat1a",
    "pim_kanat1b",
    "kanat1"
   ],
   "kablolar": [],
   "giris": {
    "gobek": [
     0,
     0,
     20
    ],
    "pim_kanat1a": [
     0,
     0,
     18.8
    ],
    "pim_kanat1b": [
     0,
     0,
     18.8
    ],
    "kanat1": [
     0,
     0,
     20
    ]
   },
   "kamera": {
    "yon": [
     0.4,
     0.5,
     1
    ],
    "cerceve": [
     "gobek",
     "kanat1",
     "pim_kanat1a",
     "pim_kanat1b"
    ]
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": "masada kurulur, adım 16'da takılır",
   "taslak": false
  },
  {
   "no": 13,
   "kimlik": "adim-13",
   "baslik": "Öbür üç kanat (masada): aynısını üç kez",
   "parcalar_satiri": "Siyah kısa pim × 6 (2780) · Kanat 11L × 3 (32525)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 6,
     "bilesenler": [
      "pim_kanat2a",
      "pim_kanat2b",
      "pim_kanat3a",
      "pim_kanat3b",
      "pim_kanat4a",
      "pim_kanat4b"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 6 (2780)"
    },
    {
     "parca": "32525",
     "ad": "Kalın kiriş 11L",
     "adet": 3,
     "bilesenler": [
      "kanat2",
      "kanat3",
      "kanat4"
     ],
     "kume": "lego",
     "yazi": "Kanat 11L × 3 (32525)"
    }
   ],
   "talimat_html": "<ol><li>Dişliyi saat yönünde çeyrek tur çevir. İlk kanat artık sağa uzanır. Artı deliğin kolları yine ileri-geri ve sağa-sola bakar.</li><li>Yine sol üstteki (senden uzak, solda) çapraz deliğe bir pim, onun hemen ilerisindeki deliğe ikinci pimi it. Sonra kanadı tak (12. adımdaki gibi).</li><li>Bunu üç kez yap. Dört kanat fırıldak gibi olur, her biri artı deliğin bir yanından geçer.</li></ol>",
   "kontrol_html": "<p>Dört kanat dört ayrı yöne uzanıyor, artı biçiminde (modelde × olur). Ortadaki artı delik boş, aks 14. adımda oradan geçecek. Her kanat iki pimde ve dişliye düz.</p>",
   "yanlis_html": "<p>İki kanat aynı yöne giderse ya da bir kanat artı deliği kapatırsa o kanadı sök. Kuralı yeniden uygula: her kanat için &quot;sol üst çapraz delik + hemen ilerisindeki delik&quot;.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "pim_kanat2a",
    "pim_kanat2b",
    "kanat2",
    "pim_kanat3a",
    "pim_kanat3b",
    "kanat3",
    "pim_kanat4a",
    "pim_kanat4b",
    "kanat4"
   ],
   "kablolar": [],
   "giris": {
    "pim_kanat2a": [
     0,
     0,
     18.8
    ],
    "pim_kanat2b": [
     0,
     0,
     18.8
    ],
    "kanat2": [
     0,
     0,
     20
    ],
    "pim_kanat3a": [
     0,
     0,
     18.8
    ],
    "pim_kanat3b": [
     0,
     0,
     18.8
    ],
    "kanat3": [
     0,
     0,
     20
    ],
    "pim_kanat4a": [
     0,
     0,
     18.8
    ],
    "pim_kanat4b": [
     0,
     0,
     18.8
    ],
    "kanat4": [
     0,
     0,
     20
    ]
   },
   "kamera": {
    "yon": [
     0.4,
     0.5,
     1
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": "masada kurulur, adım 16'da takılır",
   "taslak": false
  },
  {
   "no": 14,
   "kimlik": "adim-14",
   "baslik": "Rotor (masada): durdurmalı aks + yarım burç",
   "parcalar_satiri": "Durdurmalı aks 4L × 1 (87083) · Yarım burç × 1 (32123b)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "87083",
     "ad": "Durdurmalı aks 4L (başlıklı aks)",
     "adet": 1,
     "bilesenler": [
      "aks"
     ],
     "kume": "lego",
     "yazi": "Durdurmalı aks 4L × 1 (87083)"
    },
    {
     "parca": "32123b",
     "ad": "Yarım burç, düz",
     "adet": 1,
     "bilesenler": [
      "burc"
     ],
     "kume": "lego",
     "yazi": "Yarım burç × 1 (32123b)"
    }
   ],
   "talimat_html": "<ol><li>Durdurmalı aksı, kanatların olduğu yüzden dişlinin ortasındaki artı deliğe it. Aks, kanat uçlarının arasından dik ve döndürmeden geçer. Başlığı kanat pimlerinin uçlarına dayanır.</li><li>Dişliyi ters çevir. Yarım burcu aksın öbür yüzden çıkan ucuna geçir. Burcu dişliye dayanana dek it.</li><li>Dişli, kanatlar, aks ve burç birlikte <strong>rotor</strong> olur.</li></ol>",
   "kontrol_html": "<p>Aks dişliden dik çıkıyor. Burç dişliye dayalı. Aksın burçtan sonra ≈ 11 mm&#x27;si boşta. Bu kısım motora girecek.</p>",
   "yanlis_html": "<p>Aksı burç tarafından itersen başlık dişlinin arkasında kalır, göbek öne kayıp çıkar. Aks dönerek zorla girerse kanatlar dönük kalır. Aksı çıkar, artı kolları denk getirip düz it.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "",
   "yeni": [
    "aks",
    "burc"
   ],
   "kablolar": [],
   "giris": {
    "aks": [
     0,
     0,
     40
    ],
    "burc": [
     0,
     0,
     -20
    ]
   },
   "kamera": {
    "yon": [
     1,
     0.25,
     -0.5
    ],
    "cerceve": [
     "aks",
     "burc",
     "gobek"
    ]
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": "masada kurulur, adım 16'da takılır",
   "taslak": false
  },
  {
   "no": 15,
   "kimlik": "adim-15",
   "baslik": "Kule başı (masada): motora pim tak, rotoru motora tak",
   "parcalar_satiri": "Siyah kısa pim × 5 (2780) · Mavi motor × 1",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "2780",
     "ad": "Sürtünmeli pim 2L",
     "adet": 5,
     "bilesenler": [
      "pim_motor1",
      "pim_motor2",
      "pim_motor3",
      "pim_motor_arka1",
      "pim_motor_arka2"
     ],
     "kume": "lego",
     "yazi": "Siyah kısa pim × 5 (2780)"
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
   "talimat_html": "<ol><li>Motoru, yazılı yüzü arkaya ve göbek ucu motor sürücü yanına (sol) bakacak biçimde tut. Bu durumda motorun kablosu üst-arka kenardan çıkar.</li><li>Motorun <strong>alt yüzü</strong>, 5 delikli uzun yüzdür; yazılı yüzün yanındadır ve kablo çıkışından uzaktır. Alt yüzün 5 deliğinden ortadakine (3.) ve iki uçtakine (1. ve 5.) birer pim it. Pimleri dibine kadar it: bilezik motora değmeli, yarısı aşağıda kalmalı.</li><li>Yazılı yüzde artı yuvanın hemen üstündeki ve hemen altındaki deliğe birer pim it. Pimler dibe değer, yarısından çoğu dışarıda kalır.</li><li>Rotoru al. Aksın burçtan çıkan ucunu motorun YAZISIZ yüzündeki artı yuvaya dibine kadar it (8 mm girer). Kanatlar önde kalır. Burç motora değmez, arada ≈ 3 mm boşluk kalır.</li></ol>",
   "kontrol_html": "<p>Alttaki 3 pim ve arkadaki 2 pim dik ve dibe kadar girmiş. Alttaki pimlerin bileziği motora değiyor. Rotor elle dönüyor, burç motora sürtmüyor.</p>",
   "yanlis_html": "<p>Rotoru yazılı yüze takarsan kanatlar arkada kalır ve kuleye çarpar. Alt pimlerin bileziği motora değmiyorsa (pim tam girmiyorsa) B planını uygula. B planı: bu 3 alt pimi çıkar, motor 16. adımda doğrudan kuleye konur.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Alt pimleri motora zorla çakma. Motorun alt deliklerinin derinliği ve ağız çapı ölçülmedi. Zorlarsan motorun gövdesi zarar görebilir. Pim girmiyorsa B planını uygula.</p>",
   "kurarken_dene_html": "<table class=\"kart\"><thead><tr><th scope=\"col\">Deneme</th><th scope=\"col\">Ne zaman</th><th scope=\"col\">Nasıl</th><th scope=\"col\">Beklenen</th></tr></thead><tbody><tr><td data-etiket=\"Deneme\">Alt pim</td><td data-etiket=\"Ne zaman\">Adım 15</td><td data-etiket=\"Nasıl\">alt yüzün 1. deliğine 2780&#x27;i it</td><td data-etiket=\"Beklenen\">bilezik motora değer. Değmiyorsa B planı</td></tr><tr><td data-etiket=\"Deneme\">Rotor</td><td data-etiket=\"Ne zaman\">Adım 15, 16, 18 (USB-A takılı değil)</td><td data-etiket=\"Nasıl\">kanadı yan kenarından iterek elle bir tur çevir</td><td data-etiket=\"Beklenen\">serbest döner. Kanat hiçbir yere sürtmez, burç motora değmez</td></tr></tbody></table>",
   "yeni": [
    "pim_motor1",
    "pim_motor2",
    "pim_motor3",
    "motor",
    "pim_motor_arka1",
    "pim_motor_arka2"
   ],
   "kablolar": [],
   "giris": {
    "pim_motor1": [
     0,
     -20,
     0
    ],
    "pim_motor2": [
     0,
     -20,
     0
    ],
    "pim_motor3": [
     0,
     -20,
     0
    ],
    "motor": [
     0,
     0,
     -30
    ],
    "pim_motor_arka1": [
     0,
     0,
     -19
    ],
    "pim_motor_arka2": [
     0,
     0,
     -19
    ]
   },
   "kamera": {
    "yon": [
     1,
     0.2,
     -0.8
    ],
    "cerceve": [
     "motor",
     "pim_motor*",
     "aks",
     "burc"
    ]
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": "masada kurulur, adım 16'da takılır",
   "taslak": false
  },
  {
   "no": 16,
   "kimlik": "adim-16",
   "baslik": "Kule başını kuleye bastır; arkadan 5'lik kiriş",
   "parcalar_satiri": "Kiriş 5L × 1 (32316)",
   "parcalar_ek": "",
   "parcalar": [
    {
     "parca": "32316",
     "ad": "Kalın kiriş 5L (motorun arka desteği)",
     "adet": 1,
     "bilesenler": [
      "bas_destek_motor"
     ],
     "kume": "lego",
     "yazi": "Kiriş 5L × 1 (32316)"
    }
   ],
   "talimat_html": "<ol><li>Kule başını (motor + rotor) motorun gövdesinden tut. Kanatlar önde, göbek ucu motor sürücü yanında (sol) olsun.</li><li>Motorun altındaki 3 pimi kulenin üst kenarında yukarı bakan 3 deliğe getir. Bunlar üst kenarda köşeden 2., 4. ve 6. deliklerdir. Motoru kuleye bastır. Motor kuleye boşluksuz oturmalı, arada kâğıt geçmemeli.</li><li>5&#x27;lik kirişi dik tut ve arkadan 3 pime birden bastır:<ul><li>alttan 2. deliği uzun mavi pime,</li><li>3. ve 5. deliği motorun arkasındaki iki pime.</li><li>Alttan 1. ve 4. delik boş kalır.</li></ul></li><li>Kanatları elle yavaşça bir tur çevir: hiçbir yere sürtmemeli.</li></ol>",
   "kontrol_html": "<p>Motorla kule arasına kâğıt girmiyor. 5&#x27;lik kiriş üç pimde, dik duruyor. Kanat dönerken kuleye, ayağa ve kablolara değmiyor. Burç motora sürtmüyor.</p>",
   "yanlis_html": "<p>Motor kuleye boşluksuz oturmuyorsa ya da 5&#x27;lik kiriş üç pime birden girmiyorsa B planını uygula. Motoru kaldır, alttaki 3 pimi çıkar, motoru doğrudan kulenin üst kenarına koy, 5&#x27;lik kirişi yine tak. Motor o zaman araçtaki gibi yalnız arkadaki 2 pimle tutulur.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "<table class=\"kart\"><thead><tr><th scope=\"col\">Deneme</th><th scope=\"col\">Ne zaman</th><th scope=\"col\">Nasıl</th><th scope=\"col\">Beklenen</th></tr></thead><tbody><tr><td data-etiket=\"Deneme\">Motor oturması</td><td data-etiket=\"Ne zaman\">Adım 16</td><td data-etiket=\"Nasıl\">motorla kulenin arasına kâğıt sokmayı dene</td><td data-etiket=\"Beklenen\">kâğıt girmez</td></tr><tr><td data-etiket=\"Deneme\">Rotor</td><td data-etiket=\"Ne zaman\">Adım 15, 16, 18 (USB-A takılı değil)</td><td data-etiket=\"Nasıl\">kanadı yan kenarından iterek elle bir tur çevir</td><td data-etiket=\"Beklenen\">serbest döner. Kanat hiçbir yere sürtmez, burç motora değmez</td></tr></tbody></table>",
   "yeni": [
    "bas_destek_motor"
   ],
   "kablolar": [],
   "giris": {
    "bas_destek_motor": [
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
    "cerceve": [
     "kule",
     "motor",
     "bas_destek_*",
     "pim_bas_uzun",
     "pim_motor_arka*"
    ]
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": false
  },
  {
   "no": 17,
   "kimlik": "adim-17",
   "baslik": "Motor kablosunu motor sürücünün AO klemensine bağla",
   "parcalar_satiri": "yeni parça yok. Kablo: motor kablosu ve 2 erkek-erkek jumper (kablolar parça sayımına girmez).",
   "parcalar_ek": "yeni parça yok. Kablo: motor kablosu ve 2 erkek-erkek jumper (kablolar parça sayımına girmez).",
   "parcalar": [],
   "talimat_html": "<ol><li>Motorun kablosunun dişi ucuna 2 erkek-erkek jumper tak.</li><li>Kırmızı jumper&#x27;ı M20&#x27;nin AO klemensinin + vidasına, siyahı − vidasına sok. İki tel iki ayrı vidada olsun, metal uçları birbirine değmesin. Kablolar kartla motor sürücünün arasından, içten gelir. Vidaları sık.</li><li>Motor kablosunun yolu şöyle:<ul><li>kablo 5&#x27;lik kirişin üstünden kulenin arkasına geçer,</li><li>kulenin arkasından aşağı iner,</li><li>kartla motor sürücünün arasından AO&#x27;ya gider.</li></ul></li><li>Kablonun fazlasını AO&#x27;nun önünde topla. Motorla kule arasındaki kısım gergin kalsın, kanada sarkmasın.</li></ol>",
   "kontrol_html": "<p>Motor kablosu kulenin en az ≈ 3 cm arkasından iniyor, kanadın döndüğü daireye girmiyor. Jumper&#x27;lar AO&#x27;nun iki ayrı vidasında sıkı, hafifçe çekince çıkmıyor. Hiçbir kablo gergin değil.</p>",
   "yanlis_html": "<p>Motor kablosu kulenin önünden geçerse kanada takılır. Jumper tam girmeden vidayı sıkarsan çıkar. Kanat sonra istediğin yönün tersine dönerse önce USB-A&#x27;yı çek, sonra AO&#x27;daki kırmızı ile siyahı yer değiştir.</p>",
   "dikkat_html": "",
   "kurarken_dene_html": "<table class=\"kart\"><thead><tr><th scope=\"col\">Deneme</th><th scope=\"col\">Ne zaman</th><th scope=\"col\">Nasıl</th><th scope=\"col\">Beklenen</th></tr></thead><tbody><tr><td data-etiket=\"Deneme\">Kablolar</td><td data-etiket=\"Ne zaman\">Adım 17, 18</td><td data-etiket=\"Nasıl\">kablolara ve kanadın yoluna bak</td><td data-etiket=\"Beklenen\">hiçbir kablo gergin değil, kanadın döndüğü daireye giren kablo yok</td></tr></tbody></table>",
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
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": false
  },
  {
   "no": 18,
   "kimlik": "adim-18",
   "baslik": "Son kontrol (güç yok, yeni parça yok)",
   "parcalar_satiri": "yeni parça yok.",
   "parcalar_ek": "yeni parça yok.",
   "parcalar": [],
   "talimat_html": "<ol><li>Güç yok: Y kablo henüz hiçbir yere takılı değil (19. adımda takılacak).</li><li>Kanadı yan kenarından, dönme yönünde iterek elle yavaşça bir tur çevir. Kanat hiçbir parçaya ve kabloya değmemeli, burç motora sürtmemeli. Çevirirken öbür elinle tabanı masaya bastır; kanat en tepedeyken onu yana itme, model devrilebilir.</li><li>Burç motora sürtüyorsa burcu dişliye doğru geri çek.</li><li>Bütün kablolara bak: gergin olan ya da kanadın yoluna sarkan kablo olmamalı.</li></ol>",
   "kontrol_html": "<p>Kanat elle bir tur serbest dönüyor, hiçbir yerde takılmıyor. Kanat ucu masadan ≈ 2 cm yukarıda.</p>",
   "yanlis_html": "<p>Kanat bir yerde takılıyorsa zorlama. Neye değdiğine bak. Kabloya değiyorsa kablonun yolunu düzelt. Burç motora sürtüyorsa burcu geri çek.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> Kanadı elle yalnız güç yokken çevir. Kanadı öne ya da arkaya itme, çekme: burç kayar, motora sürter.</p>",
   "kurarken_dene_html": "<table class=\"kart\"><thead><tr><th scope=\"col\">Deneme</th><th scope=\"col\">Ne zaman</th><th scope=\"col\">Nasıl</th><th scope=\"col\">Beklenen</th></tr></thead><tbody><tr><td data-etiket=\"Deneme\">Rotor</td><td data-etiket=\"Ne zaman\">Adım 15, 16, 18 (USB-A takılı değil)</td><td data-etiket=\"Nasıl\">kanadı yan kenarından iterek elle bir tur çevir</td><td data-etiket=\"Beklenen\">serbest döner. Kanat hiçbir yere sürtmez, burç motora değmez</td></tr><tr><td data-etiket=\"Deneme\">Kablolar</td><td data-etiket=\"Ne zaman\">Adım 17, 18</td><td data-etiket=\"Nasıl\">kablolara ve kanadın yoluna bak</td><td data-etiket=\"Beklenen\">hiçbir kablo gergin değil, kanadın döndüğü daireye giren kablo yok</td></tr></tbody></table>",
   "yeni": [],
   "kablolar": [],
   "giris": {},
   "kamera": {
    "yon": [
     0.6,
     0.6,
     1
    ],
    "cerceve": "gorunen"
   },
   "kamera_kaynak": "tasarim.json",
   "ek_kameralar": [],
   "alt_grup": null,
   "taslak": false
  },
  {
   "no": 19,
   "kimlik": "adim-19",
   "baslik": "Y kablo: önce VM/GND, sonra USB-C; USB-A en son, Dene'de",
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
   "talimat_html": "<ol><li>Powerbank&#x27;ı masaya, modelin arkasına yatır. Kiriş 2&#x27;nin ≈ 1 cm arkasında, bağ çerçevesinin arkasında dursun. USB-A ağzı sola, modele baksın. Gövdesi sağa doğru uzanır. Powerbank LEGO&#x27;ya takılmaz.</li><li>Y kablonun ek yerini (makaron) kablo tutucunun önüne koy. Ek yeri motor sürücü ile bağ çerçevesinin arasında durur.</li><li>USB-A kolunu çatalın iki piminin arasına uçlarından bastır. Kol pimlerin arasında sıkı durur, ek yeri çatalın önünde kalır. Kol çataldan arkaya, kiriş 2&#x27;nin üstünden masaya iner, powerbank&#x27;a uzanır. USB-A fişini powerbank&#x27;ın yanına bırak, <strong>takma</strong>. Görselde fiş powerbank&#x27;a takılı çizildi: o, kod yüklendikten sonra <strong>Dene</strong>&#x27;deki son hâl.</li><li><strong>(1) Önce VM/GND:</strong> DuPont kolunu motor sürücünün üstünden geçir. Kol, iç yandaki iki klemensin (AO ile BO) arasından dış yana geçer.</li><li>Kırmızı (VM etiketli) teli M20&#x27;nin <strong>VM</strong> vidasına dıştan sok. Öbür teli (mavi ya da siyah) <strong>GND</strong> vidasına sok. M20&#x27;nin üstündeki yazıya bak. DuPont ucu klemensten dümdüz dışarı çıkar, tel arkasında küçük bir U yapıp geri döner. Vidaları tornavidayla sık. Her teli hafifçe çek, çıkmamalı. Kol gergin kalıyorsa zorlama, öğretmenine söyle.</li><li><strong>(2) Sonra USB-C:</strong> USB-C kolunun fişini kartın USB-C ağzına arkadan tak. Kolun fazlası çerçevelerin arasındaki boşlukta gevşek bir ilmik olsun. Kodu yüklerken bu fişi bir süre çıkaracaksın (<strong>Kodu yükle</strong>); kurulumun son hâlinde fiş takılıdır.</li><li><strong>(3) Öğretmen kontrolü — USB-A henüz takılmaz:</strong> öğretmenin kırmızı telin VM&#x27;de, öbür telin GND&#x27;de olduğunu kontrol etsin. Adım burada biter. USB-A fişini şimdi takma: önce kodu yüklersin (<strong>Kodu yükle</strong>). USB-A&#x27;yı powerbank&#x27;a takmak <strong>Dene</strong>&#x27;nin ilk işi. Güç o anda gelir. Kılavuzda ikisi de &quot;Çalıştırma&quot; bölümünde, sitede ayrı ekranlarda.</li></ol>",
   "kontrol_html": "<p>Kırmızı tel VM&#x27;de, öbür tel GND&#x27;de, vidalar sıkı. İki telin metal ucu birbirine değmiyor. USB-A kolu çatalın iki pimi arasında, ek yeri çatalın önünde. USB-A fişi powerbank&#x27;a takılı DEĞİL. Hiçbir kol gergin değil. Powerbank LEGO&#x27;ya değmeden masada duruyor. Öğretmen bağlantıyı kontrol etti.</p>",
   "yanlis_html": "<p>Telleri ters takarsan (kırmızı GND&#x27;de) USB-A takıldığı anda kısa devre olur: motor sürücü, I2C kablosu ve kart bozulabilir. Bu yüzden USB-A&#x27;dan önce öğretmen kontrol eder. USB-A kolu çatala girmezse, powerbank çekildiğinde yük doğrudan USB-C fişine ve VM/GND vidalarına biner.</p>",
   "dikkat_html": "<p><strong>Dikkat:</strong> M20&#x27;nin güç girişinde TERS KUTUP KORUMASI YOK. Kırmızı (VM etiketli) tel VM&#x27;ye, öbür tel GND&#x27;ye gider. Ters bağlarsan USB-A takıldığı anda motor sürücü, I2C kablosu ve kart bozulabilir. Sıra: önce VM/GND, sonra USB-C, en son USB-A. Bu adım öğretmen kontrolüyle biter; USB-A fişini kod yüklenmeden ve öğretmen kontrol etmeden powerbank&#x27;a takma.</p>",
   "kurarken_dene_html": "<table class=\"kart\"><thead><tr><th scope=\"col\">Deneme</th><th scope=\"col\">Ne zaman</th><th scope=\"col\">Nasıl</th><th scope=\"col\">Beklenen</th></tr></thead><tbody><tr><td data-etiket=\"Deneme\">Çatal</td><td data-etiket=\"Ne zaman\">Adım 19 (USB-A takılı değil)</td><td data-etiket=\"Nasıl\">USB-A kolunu çatalın arkasından hafifçe çek</td><td data-etiket=\"Beklenen\">kol çataldan çıkmaz. Ek yeri yerinde kalır, USB-C fişi ve VM/GND telleri gerilmez</td></tr></tbody></table>",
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
      "tutucu",
      "pim_catal_*",
      "usb_fis",
      "kart",
      "powerbank",
      "arka_kiris2",
      "y_kablo_*"
     ]
    }
   ],
   "alt_grup": null,
   "taslak": false,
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
   "adet": 47,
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
   "adet": 4,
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
   "adet": 3,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#1E5AA8",
   "renk_ldraw": 1,
   "modelde": true,
   "ornek": "uzun_pim_arka1",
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
   "adet": 4,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "tutucu",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32526"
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
   "parca": "32316",
   "ad": "Kalın kiriş 5L (motorun arka desteği)",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "bas_destek_motor",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32316"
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
   "ornek": "aks",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/87083"
  },
  {
   "parca": "32123b",
   "ad": "Yarım burç, düz",
   "adet": 1,
   "kume": "lego",
   "grup": "lego",
   "renk_hex": "#969696",
   "renk_ldraw": 71,
   "modelde": true,
   "ornek": "burc",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32123"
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
   "ornek": "gobek",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/3649"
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
   "ornek": "kanat1",
   "aracta": false,
   "kaynak": "https://brickarchitect.com/parts/32525"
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
  "taslak": false,
  "taslak_alanlar": [],
  "hedef": {
   "baslik": "Kumanda Koluyla Yel Değirmeni",
   "cumle": "LEGO yel değirmeninin kanatlarını kumanda koluyla döndüreceksin: kolu ileri itince kanat bir yöne, geri çekince öbür yöne döner, bırakınca durur. Topuza basınca kanat rüzgâr varmış gibi kendi kendine hızlanıp yavaşlar; esinti hafifken durabilir.",
   "ne_ogrenecegiz": [
    "Kolun sayısını okuyup iki eşikle yön seçmeyi (ileri, geri, dur)",
    "map ile kolun ne kadar itildiğini hıza çevirmeyi",
    "constrain ile hızı güvenlik sınırında (%20) tutmayı",
    "Topuza bir basışı bir kez saymayı (titreşim süzme)",
    "random ile rastgele bir esinti yapmayı",
    "Motor sürücüye gücü doğru sırayla vermeyi"
   ]
  },
  "malzemeler": [
   {
    "parca": "39794",
    "ad": "Çerçeve 7x11 (5x9 açık)",
    "adet": 2,
    "not": "Biri taban, biri kule olur."
   },
   {
    "parca": "2780",
    "ad": "Sürtünmeli pim 2L",
    "adet": 47,
    "not": "Siyah kısa pim. En çok bundan var (47 tane); ayrı bir kaba koy, kaybolmasın."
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
    "not": "Beyin: yazdığın kodu bu çalıştırır."
   },
   {
    "parca": "41239",
    "ad": "Kalın kiriş 13L",
    "adet": 2,
    "not": "13 delikli uzun kiriş."
   },
   {
    "parca": "64179",
    "ad": "Kalın çerçeve 5x7 (3x5 açık)",
    "adet": 4,
    "not": "Siyah 5x7 çerçeve. İki modül, bağ çerçevesi ve kule ayağı."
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
    "not": "Motora gücü bu verir. I2C adresi 0x16."
   },
   {
    "parca": "6558",
    "ad": "Sürtünmeli uzun pim 3L",
    "adet": 3,
    "not": "Mavi uzun pim (3 delik boyu)."
   },
   {
    "parca": "kumanda",
    "ad": "Deneyap M26 kumanda kolu (joystick)",
    "adet": 1,
    "not": "Kanadın hızını ve yönünü bununla seçersin. I2C adresi 0x1A."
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
    "adet": 4,
    "not": "L biçimli kiriş. Kulede, kule başında ve kablo tutucuda (çatal) kullanılır."
   },
   {
    "parca": "geekservo",
    "ad": "Mavi Geekservo blok DC motor (2 telli, çift yanlı çapraz aks yuvası)",
    "adet": 1,
    "not": "Mavi motor. Kanatları döndürür."
   },
   {
    "parca": "32316",
    "ad": "Kalın kiriş 5L (motorun arka desteği)",
    "adet": 1,
    "not": "Motoru arkadan tutar."
   },
   {
    "parca": "87083",
    "ad": "Durdurmalı aks 4L (başlıklı aks)",
    "adet": 1,
    "not": "Başlıklı aks. Kanat göbeği buna takılır."
   },
   {
    "parca": "32123b",
    "ad": "Yarım burç, düz",
    "adet": 1,
    "not": "Yarım burç. Kanat göbeğini aksın üstünde tutar."
   },
   {
    "parca": "3649",
    "ad": "Technic dişli 40 diş",
    "adet": 1,
    "not": "Burada dişli gibi değil, kanat göbeği olarak kullanılır."
   },
   {
    "parca": "32525",
    "ad": "Kalın kiriş 11L",
    "adet": 4,
    "not": "Dört kanadın her biri bir 11'lik kiriş."
   },
   {
    "parca": "i2c-kablo-jst-sh-4p-10cm",
    "ad": "I2C kablosu JST-SH 4 pin 10 cm (modülle gelir)",
    "adet": 2,
    "not": "Modüllerle gelir. Biri kart ile M20 arasına, biri M20 ile M26 arasına."
   },
   {
    "parca": "y-kablo-usb-dupont",
    "ad": "Y kablo: USB-A → USB-C + iki telli DuPont kolu (el yapımı, araçtaki); kollar ek yerinden fişin ucuna: USB-A 23–28, USB-C ≥ 9, DuPont ≥ 10 cm (erkek DuPont uçla; çıplak tel uçta ≥ 8); kırmızı DuPont teli \"VM\" etiketli (ölçülmedi)",
    "adet": 1,
    "not": "Araçtaki el yapımı kablo. Üç ucu var: USB-A, USB-C ve iki telli DuPont kolu. DuPont kolu kısaysa öğretmenin uzatır."
   },
   {
    "parca": "powerbank",
    "ad": "Powerbank (USB-A çıkışlı; masada, modelin arkasında; LEGO'ya bağlı değil; görsellerde Power Way QC10 boyunda)",
    "adet": 1,
    "not": "Masada, modelin arkasında durur; LEGO'ya takılmaz. Fişi en son takılır."
   },
   {
    "parca": "usb-a-usb-c-kablo",
    "ad": "USB-A → USB-C kablo (yalnız kodu yüklerken)",
    "adet": 1,
    "not": "Yalnız kodu yüklerken bilgisayar ile kart arasına."
   },
   {
    "parca": "jumper-erkek-erkek-20cm",
    "ad": "Erkek-erkek jumper (motorun dişi DuPont ucu → AO klemensi); boyu tahmini",
    "adet": 2,
    "not": "Motorun kablosunu M20'ye kadar uzatır."
   },
   {
    "parca": null,
    "ad": "Bilgisayar (Arduino IDE kurulu)",
    "adet": 1,
    "not": "Kodu karta yüklemek için."
   },
   {
    "parca": null,
    "ad": "Küçük düz tornavida",
    "adet": 1,
    "not": "M20'nin vidalı girişlerini (VM/GND ve AO) sıkmak için."
   }
  ],
  "baglanti_adimlari": [
   {
    "baslik": "1. I2C: kart → motor sürücü (M20)",
    "aciklama": "Kısa siyah I2C kablosunun bir ucunu M20'nin soketine, öbür ucunu kartın I2C soketine tak. Fiş tek yönde girer; zorlama. M20 ucu kılavuzun 5. adımında, kart ucu 7. adımında takılır.",
    "kablo": [
     "i2c_1"
    ],
    "kablo_metni": ""
   },
   {
    "baslik": "2. I2C: motor sürücü (M20) → kumanda kolu (M26)",
    "aciklama": "İkinci I2C kablosu M20'nin öbür soketinden M26'ya gider. Kart, M20 ve M26 aynı hatta sıralanır: kart → M20 → M26. Kod ikisini adresinden tanır (M20: 0x16, M26: 0x1A).",
    "kablo": [
     "i2c_2"
    ],
    "kablo_metni": ""
   },
   {
    "baslik": "3. Motor → M20'nin AO çıkışı",
    "aciklama": "Mavi motorun iki telini jumper ile uzatıp M20'nin AO vidalı girişine tak: kırmızı AO+, siyah AO-. Kablo kulenin arkasından iner, kanada değmemeli. Kanat ters yöne dönerse önce USB-A fişini powerbank'tan çek, sonra bu iki teli yer değiştir. Kodda bu çıkışın adı MOTOR1. Kılavuzda 17. adım.",
    "kablo": [
     "motor_kablosu_kirmizi",
     "motor_kablosu_siyah"
    ],
    "kablo_metni": ""
   },
   {
    "baslik": "4. Y kablonun DuPont kolu → M20 VM/GND (önce bu)",
    "aciklama": "Y kablonun iki telli kolunu M20'nin VM/GND vidalarına sık: kırmızı (VM etiketli) tel VM'ye, öbür tel GND'ye. M20'nin üstündeki yazıya bak. Dikkat: M20'de ters kutup koruması YOK; teller ters takılırsa motor sürücü, I2C kablosu ve kart bozulabilir. Bu sırada powerbank'a hiçbir şey takılı değil. Kılavuzda 19. adım.",
    "kablo": [
     "y_kablo_vm",
     "y_kablo_gnd"
    ],
    "kablo_metni": ""
   },
   {
    "baslik": "5. Y kablonun USB-C kolu → kart (sonra bu)",
    "aciklama": "Y kablonun USB-C fişini kartın USB-C ağzına tak. Sonra öğretmenin kırmızı telin VM'de olduğunu kontrol etsin. Kod yüklerken bu fişi bir süre çıkarıp yerine bilgisayar kablosunu takacaksın.",
    "kablo": [
     "y_kablo_usbc"
    ],
    "kablo_metni": ""
   },
   {
    "baslik": "6. Y kablonun USB-A kolu → çatal → powerbank (EN SON)",
    "aciklama": "USB-A kolunu kablo tutucunun çatalına, iki pimin arasına bastır. Ek yeri çatalın önünde kalsın. Kol çataldan arkaya, masaya iner ve modelin arkasındaki powerbank'a uzanır. Çatal, powerbank çekilirse yükü alır; fişler zorlanmaz. Fişi şimdi TAKMA: önce kodu yükle. USB-A'yı Dene ekranında EN SON takacaksın, güç o anda gelir. Sıra hep aynı: önce VM/GND, sonra USB-C, en son USB-A. Bir şey ters giderse ilk bu fişi çek.",
    "kablo": [
     "y_kablo_usba"
    ],
    "kablo_metni": ""
   }
  ],
  "kodu_yukle": {
   "adimlar": [
    "Powerbank ayrık olsun: Y kablonun USB-A fişi powerbank'a takılı OLMASIN.",
    "Y kablonun USB-C fişini karttan çıkar. Bilgisayar kablosunu (USB-A → USB-C) aynı ağza tak, öbür ucunu bilgisayara.",
    "Arduino IDE'yi aç. Araçlar > Kart menüsünden \"Deneyap Mini v2\"yi seç (Deneyap kart paketi kurulu olmalı; yoksa öğretmenin kurar).",
    "Araçlar > Port menüsünden kartın bağlı olduğu portu seç.",
    "Kütüphane Yöneticisi'nde iki kütüphane kurulu olmalı: \"Deneyap Cift Kanalli Motor Surucu\" ve \"Deneyap Kumanda Kolu\". Bu kod 1.1.2 ve 1.0.2 sürümleriyle derlendi.",
    "Kodu (yelDegirmeni.ino) aç ya da buradan kopyalayıp yapıştır. Koddaki maxHiz satırına dokunma.",
    "Önce Doğrula (✓), sonra Yükle (→) düğmesine bas. Alttaki pencerede yükleme bitti yazısını bekle.",
    "Seri Monitör'ü aç ve hızı 115200 seç. Kolu oynat: Y ve Hiz sayıları akmalı ve değişmeli. Akıyorsa iki modül de bulundu. \"Sistem hazir.\" satırını görmeyebilirsin: kart onu açılırken bir kez yazar, Seri Monitör o an bağlı olmayabilir. Bir modül bulunamazsa her saniye bir uyarı yazar; o modülün I2C kablosuna bak. Kanat bu sırada dönmez, çünkü motorun gücü powerbank'tan gelir; bu normal.",
    "Bilgisayar kablosunu karttan çıkar, Y kablonun USB-C fişini geri tak. USB-A fişi hâlâ powerbank'ta değil: onu Dene ekranında EN SON takacaksın."
   ]
  },
  "dene": {
   "adimlar": [
    "İlk iş: Y kablonun USB-A fişini powerbank'a tak. Bu EN SON takılan fiş; güç o anda gelir. Takmadan önce bak: DuPont kolu VM/GND'de, Y kablonun USB-C fişi kartta, bilgisayar kablosu çıkarılmış.",
    "Modelin arkasına otur: kumanda kolu sana yakın, kanatlar karşında. Bir elinle kumanda modülünün kenarını (kırmızı ara parçayı) masaya bastır; powerbank fişine dokunma. Dönen kanadı ya da dişliyi elinle durdurma; uzun saçını topla, yüzünü dönen kanada yaklaştırma.",
    "Kolu yavaşça kanatlara doğru (ileri) it, sonra bırak. Ardından kendine doğru (geri) çek, sonra bırak.",
    "Topuza bir kez bastır: rüzgâr modu. Kanat kendi kendine hızlanıp yavaşlar. Esinti hafifken kanat bir süre durabilir; bu bir arıza değil. Bir daha bastır: kol modu. Kanat 10 saniyeden uzun hiç dönmüyorsa kol moduna dön ve kolu bırak: dönmeyen motor ısınır.",
    "İş bitince USB-A fişini powerbank'tan çek. Modeli ve powerbank'ı masanın ön ve yan kenarından en az 25 cm içeride tut; powerbank'ı kaldırmadan önce de bu fişi çek."
   ],
   "beklenen": "Kol ortadayken kanat durur. İleri itince bir yöne, geri çekince ters yöne döner; ne kadar itersen o kadar hızlı, ama en çok %20. Dürüst not: %20 küçük bir hız. Motor sürücü 5 V'u zamanın yalnız beşte birinde verir; motor kısa itişlerle döner. Hesaba göre kanat, kolu yarıdan fazla itince yavaşça dönmeye başlar. Kolu az itersen kanat hiç dönmeyebilir. Bu bir tahmin, gerçek motorla ölçülmedi: kanat kol sonundayken bile dönmeyebilir. Dönmezse kolu bırak ve öğretmenine söyle. Ekrandaki kanat da tahminle döner; gerçek kanat farklı olabilir. Rüzgâr modunda hız 0 ile 20 arasında rastgele seçilir; çoğu zaman hafif esinti olur ve kanat o anlarda durabilir. Rüzgâr modu da gerçek kolla denenmedi. Kanat dönerken Seri Monitör'ü göremezsin, çünkü kart powerbank'tan beslenir. Sayılara bakmak için Kodu yükle ekranındaki gibi bilgisayar kablosunu tak (USB-A çekili); o sırada kanat dönmez."
  },
  "ctlLines": [
   {
    "satir_no": 1,
    "kod": "/* BU KOD NE YAPAR?",
    "aciklama": "Kodun en üstündeki not. Kart bunu okumaz; kodun ne yaptığını bize anlatır."
   },
   {
    "satir_no": 59,
    "kod": "// --- KAVRAM ---",
    "aciklama": "Bu başlığın altındaki yorumlar kodun akışını anlatır: kolu oku → yön seç → hızı hesapla → sınırla → motora ver."
   },
   {
    "satir_no": 74,
    "kod": "#include <Deneyap_CiftKanalliMotorSurucu.h>",
    "aciklama": "Motor sürücü (M20) için hazır kütüphaneyi koda ekler. Bu kütüphane kurulu değilse kod derlenmez."
   },
   {
    "satir_no": 75,
    "kod": "#include <Deneyap_KumandaKolu.h>",
    "aciklama": "Kumanda kolu (M26) için hazır kütüphaneyi ekler."
   },
   {
    "satir_no": 77,
    "kod": "DualMotorDriver MotorSurucu;",
    "aciklama": "Motor sürücüye kodda bir ad veriyoruz: MotorSurucu dediğimizde M20'yi kastediyoruz."
   },
   {
    "satir_no": 78,
    "kod": "Joystick KumandaKolu;",
    "aciklama": "Kumanda koluna da bir ad: KumandaKolu."
   },
   {
    "satir_no": 80,
    "kod": "const uint16_t ileriEsik  = 540;  // bunun üstü: ileri",
    "aciklama": "ileriEsik 540: kolun Y sayısı bunun üstündeyse kanat ileri döner. const, bu sayının program boyunca değişmeyeceği anlamına gelir."
   },
   {
    "satir_no": 81,
    "kod": "const uint16_t geriEsik   = 480;  // bunun altı: geri; arası ölü bölge",
    "aciklama": "geriEsik 480: Y bunun altındaysa kanat geri döner. 480 ile 540 arası ölü bölge: kanat durur. Kol hiç tam ortada durmadığı için bu boşluk gerekli."
   },
   {
    "satir_no": 82,
    "kod": "const uint16_t kolIleriUc = 765;  // kol sonuna kadar ileride (ölçülen uç; kendi kolunun",
    "aciklama": "kolIleriUc 765: kol sonuna kadar ileri itilince Y'nin ulaştığı sayı (ölçülmüş). Kolun sayısı 0-1023'ün tamamını gezmez."
   },
   {
    "satir_no": 83,
    "kod": "const uint16_t kolGeriUc  = 250;  // uçlarını Seri Port'ta gör ve bu iki sayıyı düzelt)",
    "aciklama": "kolGeriUc 250: kol sonuna kadar geri çekilince Y'nin indiği sayı. Senin kolun biraz farklı olabilir; Sen Yap 1'de ölçeceksin."
   },
   {
    "satir_no": 84,
    "kod": "const int maxHiz = 20;  // öğretmenin belirlediği güvenlik sınırı: 20'yi GEÇME",
    "aciklama": "maxHiz 20: en yüksek hız %20. Bu, öğretmeninin koyduğu güvenlik sınırı; 20'nin üstüne çıkarma. Hız artınca kanat daha sert çarpar ve sıkışan motor daha çok ısınır. %20'de kanat yavaş döner; hiç dönmeyebilir de (ölçülmedi)."
   },
   {
    "satir_no": 86,
    "kod": "const unsigned long titresimSuresi    = 50;   // ms: düğme bu kadar sabit kalmalı",
    "aciklama": "Düğme 50 milisaniye aynı kalmadan basışa inanmıyoruz. Düğmenin içindeki metal basarken bir an titrer."
   },
   {
    "satir_no": 87,
    "kod": "const unsigned long esintiAdimSuresi  = 150;  // ms: rüzgârda hız her 150 ms'de 1 değişir",
    "aciklama": "Rüzgâr modunda hız her 150 milisaniyede yalnız 1 değişir. Böylece esinti ani değil, yumuşak olur."
   },
   {
    "satir_no": 88,
    "kod": "const long          esintiEnKisaSure  = 1000; // ms: yeni hedef en erken 1 sn sonra",
    "aciklama": "Rüzgâr yeni bir hedef hız seçmeden önce en az 1000 ms (1 saniye) bekler. long, büyük tam sayı türüdür."
   },
   {
    "satir_no": 89,
    "kod": "const long          esintiEnUzunSure  = 3000; // ms: en geç 3 sn sonra",
    "aciklama": "En çok 3000 ms (3 saniye) bekler. Bekleme süresi her seferinde bu ikisinin arasında rastgele seçilir."
   },
   {
    "satir_no": 91,
    "kod": "int  oncekiHiz  = 0;      // motora en son gönderilen hız (kalkış önlemi için)",
    "aciklama": "Motora en son hangi hızı gönderdiğimizi aklında tutar. Kanat duruyorken yeniden kalkacağını anlamak için gerekli."
   },
   {
    "satir_no": 92,
    "kod": "bool ruzgarModu = false;  // false: kol modu, true: rüzgâr modu",
    "aciklama": "Hangi moddayız? false: kol modu, true: rüzgâr modu. Kod kol moduyla başlar."
   },
   {
    "satir_no": 94,
    "kod": "bool dugmeHam       = false;  // düğmenin son okunan (titreşebilen) hâli",
    "aciklama": "Düğmenin son okunan hâli. Titreyebilir, o yüzden ona hemen güvenmiyoruz."
   },
   {
    "satir_no": 95,
    "kod": "bool dugmeKararli   = false;  // 50 ms sabit kalmış hâli",
    "aciklama": "Düğmenin 50 ms boyunca değişmeden kalmış, güvenilir hâli."
   },
   {
    "satir_no": 96,
    "kod": "unsigned long dugmeDegismeZamani = 0;",
    "aciklama": "Düğmenin en son ne zaman değiştiği (milisaniye cinsinden). unsigned long eksi olmayan büyük sayıdır."
   },
   {
    "satir_no": 98,
    "kod": "int esintiHiz   = 0;  // rüzgâr modunda şu anki hız",
    "aciklama": "Rüzgâr modunda kanadın şu anki hızı."
   },
   {
    "satir_no": 99,
    "kod": "int hedefHiz    = 0;  // rüzgâr modunda yaklaşılan hız",
    "aciklama": "Rüzgâr modunda kanadın yavaş yavaş ulaşmaya çalıştığı hız."
   },
   {
    "satir_no": 100,
    "kod": "unsigned long hedefSecmeZamani = 0;",
    "aciklama": "Bu ve alttaki iki satır zaman tutar: hedef ne zaman seçildi, ne kadar sürecek, hız en son ne zaman değişti."
   },
   {
    "satir_no": 104,
    "kod": "void setup() {",
    "aciklama": "setup kart açılınca bir kez çalışır: hazırlık burada yapılır."
   },
   {
    "satir_no": 105,
    "kod": "  Serial.begin(115200);",
    "aciklama": "Seri Monitör ile konuşmaya başlar. Seri Monitör'de de hızı 115200 seçmelisin, yoksa garip harfler görürsün."
   },
   {
    "satir_no": 107,
    "kod": "  while (!MotorSurucu.begin(0x16)) {  // bağlanamazsa her saniye yaz ve yeniden dene",
    "aciklama": "M20'yi 0x16 adresiyle başlatır; başlarken motoru durdurur. ! işareti \"değil\" demek: başlatılamadıkça küme parantezinin içi tekrar tekrar çalışır."
   },
   {
    "satir_no": 108,
    "kod": "    Serial.println(\"Motor surucuye I2C baglantisi basarisiz\");",
    "aciklama": "M20 bulunamazsa Seri Monitör'e her saniye bu uyarıyı yazar. İlk I2C kablosuna bak."
   },
   {
    "satir_no": 109,
    "kod": "    delay(1000);",
    "aciklama": "1 saniye (1000 ms) bekler, sonra M20'yi yeniden dener. Kablo yerine oturunca kod kendiliğinden devam eder."
   },
   {
    "satir_no": 112,
    "kod": "  while (!KumandaKolu.begin(0x1A)) {  // motor begin()'de durdu; kol bulunana kadar bekle",
    "aciklama": "Kumanda kolunu 0x1A adresiyle başlatır. Bulunamazsa her saniye \"Kumanda kolu bulunamadi\" yazar ve yeniden dener: ikinci I2C kablosuna bak. Motor bu sırada durur."
   },
   {
    "satir_no": 118,
    "kod": "  dugmeHam = KumandaKolu.swRead();",
    "aciklama": "Açılışta topuzun hâlini bir kez okur. swRead() basılıyken 1 vermeli (gerçek kolla ölçülmedi)."
   },
   {
    "satir_no": 119,
    "kod": "  dugmeKararli = dugmeHam;",
    "aciklama": "Açılıştaki hâli güvenilir sayar. Böylece kart açılırken mod kendiliğinden değişmez."
   },
   {
    "satir_no": 120,
    "kod": "  while (!Serial && millis() < 3000) delay(10);  // Seri Monitör bağlansın (en çok 3 sn)",
    "aciklama": "!Serial: Seri Monitör henüz bağlı değil. Kod onu bekler, ama en çok 3 saniye (millis() < 3000). Seri Monitör açılmazsa kendiliğinden devam eder."
   },
   {
    "satir_no": 121,
    "kod": "  Serial.println(\"Sistem hazir. Kol modu. Topuza bastir: ruzgar modu.\");",
    "aciklama": "Her şey hazırsa bu mesaj bir kez yazılır. Seri Monitör geç bağlanırsa görmeyebilirsin. Y ve Hiz satırları akıyorsa iki modül de bulundu."
   },
   {
    "satir_no": 124,
    "kod": "void loop() {",
    "aciklama": "loop durmadan baştan sona tekrar eder. Kanadın her hareketi buradan gelir."
   },
   {
    "satir_no": 125,
    "kod": "  uint16_t yEkseni = KumandaKolu.yRead();  // önce kolu oku",
    "aciklama": "Kolun Y sayısını okur ve yEkseni kutusuna koyar. uint16_t eksi olmayan tam sayı türüdür."
   },
   {
    "satir_no": 126,
    "kod": "  bool basili = KumandaKolu.swRead();       // topuz basılı mı?",
    "aciklama": "Topuz basılı mı diye okur: true ya da false."
   },
   {
    "satir_no": 129,
    "kod": "  if (basili != dugmeHam) {",
    "aciklama": "Düğme son okumadan farklı mı? Farklıysa bir şey oluyor demektir."
   },
   {
    "satir_no": 131,
    "kod": "    dugmeDegismeZamani = millis();          // değişti: saymaya baştan başla",
    "aciklama": "millis() kart açıldığından beri geçen milisaniyedir. Değişimin zamanını not ederiz, saymaya baştan başlarız."
   },
   {
    "satir_no": 133,
    "kod": "  if (millis() - dugmeDegismeZamani >= titresimSuresi && dugmeHam != dugmeKararli) {",
    "aciklama": "Düğme 50 ms boyunca aynı kaldı ve güvenilir hâlden farklı mı? İkisi birden doğruysa gerçek bir değişim var. && \"ve\" demek."
   },
   {
    "satir_no": 135,
    "kod": "    if (dugmeKararli) {                     // yeni basıldı",
    "aciklama": "Değişim \"bırakılmış → basılı\" yönündeyse modu değiştiririz. Bırakırken hiçbir şey olmaz; bir basış bir kez sayılır."
   },
   {
    "satir_no": 136,
    "kod": "      ruzgarModu = !ruzgarModu;             // modu değiştir",
    "aciklama": "! modu tersine çevirir: kol modundaysan rüzgâr moduna, rüzgârdaysan kol moduna geçersin."
   },
   {
    "satir_no": 137,
    "kod": "      esintiHiz = 0;",
    "aciklama": "Mod değişince esinti hızı 0'dan başlar."
   },
   {
    "satir_no": 139,
    "kod": "      hedefSuresi = 0;                      // rüzgârda hemen ilk hedefi seç",
    "aciklama": "Bekleme süresi 0 olunca rüzgâr ilk hedefini hemen seçer."
   },
   {
    "satir_no": 140,
    "kod": "      Serial.println(ruzgarModu ? \"Mod degisti: ruzgar\" : \"Mod degisti: kol\");",
    "aciklama": "Seri Monitör'e hangi moda geçtiğini yazar. ? : \"öyleyse şu, değilse bu\" demek."
   },
   {
    "satir_no": 144,
    "kod": "  int hiz = 0;",
    "aciklama": "Her turda hız önce 0 olur. Hiçbir koşul tutmazsa kanat durur."
   },
   {
    "satir_no": 145,
    "kod": "  int yon = 1;  // 1: ileri, 0: geri",
    "aciklama": "Yön de önce 1 (ileri) olur. 0 geri demek."
   },
   {
    "satir_no": 147,
    "kod": "  if (ruzgarModu) {",
    "aciklama": "Rüzgâr modundaysak kol yok sayılır, rüzgârın kuralları çalışır."
   },
   {
    "satir_no": 149,
    "kod": "    if (millis() - hedefSecmeZamani >= hedefSuresi) {",
    "aciklama": "Bekleme süresi doldu mu? Dolduysa rüzgâr yeni bir hedef seçer."
   },
   {
    "satir_no": 150,
    "kod": "      hedefHiz = random(0, maxHiz + 1);     // 0 ile maxHiz arası",
    "aciklama": "random(0, maxHiz + 1) 0 ile 20 arasında rastgele bir hız seçer. Üst sınır sayıya dahil olmadığı için +1 yazdık."
   },
   {
    "satir_no": 151,
    "kod": "      hedefSuresi = random(esintiEnKisaSure, esintiEnUzunSure + 1);",
    "aciklama": "Bir sonraki hedefe kadar ne kadar bekleneceğini de rastgele seçer: 1 ile 3 saniye arası."
   },
   {
    "satir_no": 155,
    "kod": "    if (millis() - esintiAdimZamani >= esintiAdimSuresi) {",
    "aciklama": "150 ms geçti mi? Geçtiyse hızı bir adım değiştirme zamanı."
   },
   {
    "satir_no": 157,
    "kod": "      if (esintiHiz < hedefHiz) esintiHiz++;",
    "aciklama": "Hız hedefin altındaysa 1 artır (++ bir ekler)."
   },
   {
    "satir_no": 158,
    "kod": "      else if (esintiHiz > hedefHiz) esintiHiz--;",
    "aciklama": "Hedefin üstündeyse 1 azalt (-- bir çıkarır). Eşitse dokunma. Böylece hız hedefe yavaş yavaş yaklaşır."
   },
   {
    "satir_no": 160,
    "kod": "    hiz = constrain(esintiHiz, 0, maxHiz);  // emniyet",
    "aciklama": "Emniyet: rüzgârın hızı da 0 ile maxHiz arasında tutulur."
   },
   {
    "satir_no": 161,
    "kod": "    yon = 1;                                // rüzgâr hep aynı yönden eser",
    "aciklama": "Rüzgâr hep aynı yönden eser: yön ileri."
   },
   {
    "satir_no": 162,
    "kod": "  } else {",
    "aciklama": "else \"değilse\" demek: rüzgâr modunda değilsek kol modundayız."
   },
   {
    "satir_no": 164,
    "kod": "    if (yEkseni > ileriEsik) {",
    "aciklama": "Y 540'tan büyükse kol ileri itilmiş demektir."
   },
   {
    "satir_no": 165,
    "kod": "      hiz = map(yEkseni, ileriEsik, kolIleriUc, 0, maxHiz);",
    "aciklama": "map Y'yi hıza çevirir: 540 → 0, 765 → 20. Örnek: Y 650 iken hız 9 olur. Küsurat atılır."
   },
   {
    "satir_no": 166,
    "kod": "      hiz = constrain(hiz, 0, maxHiz);  // ŞART: kütüphane sınırlamıyor, kol 765'i aşarsa 20'de kalsın",
    "aciklama": "constrain hızı 0 ile 20 arasında tutar. Kol 765'i geçerse map 20'den büyük sayı verirdi; bu satır onu 20'de durdurur. Kütüphane bunu kendisi yapmıyor, bu yüzden şart."
   },
   {
    "satir_no": 167,
    "kod": "      yon = 1;",
    "aciklama": "Yön 1: ileri."
   },
   {
    "satir_no": 168,
    "kod": "    } else if (yEkseni < geriEsik) {",
    "aciklama": "Değilse Y 480'den küçük mü? Öyleyse kol geri çekilmiş demektir."
   },
   {
    "satir_no": 169,
    "kod": "      hiz = map(yEkseni, geriEsik, kolGeriUc, 0, maxHiz);",
    "aciklama": "Geri tarafta map ters çalışır: 480 → 0, 250 → 20. Y küçüldükçe hız artar. Örnek: Y 365 iken hız 10."
   },
   {
    "satir_no": 170,
    "kod": "      hiz = constrain(hiz, 0, maxHiz);  // ŞART: kol 250'nin altına inerse 20'de kalsın",
    "aciklama": "Burada da constrain şart: Y 250'nin altına inerse map 20'den büyük verir (Y 200 iken 24). constrain onu 20'de tutar."
   },
   {
    "satir_no": 171,
    "kod": "      yon = 0;",
    "aciklama": "Yön 0: geri."
   },
   {
    "satir_no": 175,
    "kod": "  if (yEkseni == 0) hiz = 0;  // kol kablosu çıkarsa kütüphane Y'yi 0 okur: motoru durdur",
    "aciklama": "Koruma: kumanda kolunun kablosu çıkarsa kod Y'yi 0 okur. Gerçek kol 0'a inmez (en az ≈ 250). Y 0 ise hız 0 olur, kanat durur. İki modda da çalışır."
   },
   {
    "satir_no": 180,
    "kod": "  if (oncekiHiz == 0 && hiz > 0) {",
    "aciklama": "Kanat duruyordu (önceki hız 0) ve şimdi dönecek mi? Öyleyse alttaki iki satır çalışır."
   },
   {
    "satir_no": 181,
    "kod": "    MotorSurucu.MotorDrive(MOTOR1, 1, yon);",
    "aciklama": "Önce motora aynı yönde çok küçük bir hız (1) verilir."
   },
   {
    "satir_no": 182,
    "kod": "    MotorSurucu.MotorDrive(MOTOR1, 0, yon);",
    "aciklama": "Sonra hemen 0'a indirilir. Bu iki satır, kütüphanenin eski yönü hatırlayıp motoru bir an ters itmesini önler (bilgisayar benzetiminde denendi, gerçek motorda denenmedi)."
   },
   {
    "satir_no": 184,
    "kod": "  MotorSurucu.MotorDrive(MOTOR1, hiz, yon);  // AO çıkışı = MOTOR1",
    "aciklama": "Asıl komut: MOTOR1 (M20'nin AO çıkışı) hesaplanan hız ve yönde döner. Hız yüzde olarak verilir. %20'de motor sürücü 5 V'u zamanın yalnız beşte birinde verir; kanat yavaş döner ya da hiç kalkamayabilir."
   },
   {
    "satir_no": 185,
    "kod": "  oncekiHiz = hiz;",
    "aciklama": "Bu turun hızı aklımızda kalır; bir sonraki turda kalkış önlemi buna bakar."
   },
   {
    "satir_no": 187,
    "kod": "  if (MotorSurucu.CheckMotorError() == 1) {",
    "aciklama": "Motor sürücü bir hata bildiriyor mu? Bildirirse 1 döner."
   },
   {
    "satir_no": 188,
    "kod": "    Serial.println(\"HATA! Lutfen motoru kontrol edin\");",
    "aciklama": "Hata varsa Seri Monitör'e uyarı yazar. Motor kablolarına ve kanadın sıkışıp sıkışmadığına bak."
   },
   {
    "satir_no": 191,
    "kod": "  Serial.print(\"Y: \");",
    "aciklama": "Seri Monitör'e yazmaya başlar. print satırı bitirmez, sonraki yazı aynı satıra eklenir."
   },
   {
    "satir_no": 192,
    "kod": "  Serial.print(yEkseni);",
    "aciklama": "Kolun Y sayısını yazar."
   },
   {
    "satir_no": 194,
    "kod": "  Serial.print(hiz);",
    "aciklama": "Hızı yazar. Önceki satırdaki % işareti yalnız yazıdır; hız yüzde olarak okunur."
   },
   {
    "satir_no": 196,
    "kod": "  if (hiz == 0) Serial.print(\"dur\");",
    "aciklama": "Hız 0 ise yön yerine \"dur\" yazar."
   },
   {
    "satir_no": 197,
    "kod": "  else if (yon == 1) Serial.print(\"ileri\");",
    "aciklama": "Değilse yön 1 ise \"ileri\" yazar, kalan durumda \"geri\"."
   },
   {
    "satir_no": 200,
    "kod": "  Serial.println(ruzgarModu ? \"ruzgar\" : \"kol\");",
    "aciklama": "println modu yazar ve satırı bitirir. Örnek bir satır: Y: 612 | Hiz: %6 | Yon: ileri | Mod: kol"
   },
   {
    "satir_no": 202,
    "kod": "  delay(20);",
    "aciklama": "20 milisaniye bekler, sonra loop baştan başlar. Kolu saniyede onlarca kez okuruz."
   },
   {
    "satir_no": 205,
    "kod": "// --- SEN YAP ---",
    "aciklama": "Kodun sonundaki alıştırmalar. Sen Yap ekranındaki görevler bunlardan geliyor."
   }
  ],
  "sen_yap": [
   {
    "baslik": "Kendi kolunu ölç",
    "gorev": "Bilgisayar kablosu takılıyken (USB-A çekili) Seri Monitör'ü aç. Kolu yavaşça sonuna kadar ileri, sonra sonuna kadar geri it. Y en çok ve en az kaç oldu? kolIleriUc ve kolGeriUc sayılarını kendi kolunun uçlarıyla değiştir, yükle. Kol sondayken Seri Monitör'de \"Hiz: %20\" görüyor musun?",
    "ipucu": "Yalnız 82. ve 83. satırdaki iki sayıyı değiştir. maxHiz'e dokunma.",
    "zorluk": 1
   },
   {
    "baslik": "Ölü bölgeyi genişlet",
    "gorev": "ileriEsik'i 560, geriEsik'i 460 yap. Önce tahmin et: kanat dönmeye başlamadan önce kolu daha çok mu, daha az mı itmen gerekecek? Yükle ve dene.",
    "ipucu": "map satırları da bu iki sabiti kullanır; onlar kendiliğinden güncellenir. Önce bilgisayar kablosuyla Seri Monitör'de bak: Hiz ilk kez hangi Y'de 0'dan büyük oluyor? Sonra powerbank'la kanatta dene. Kanatta fark az görünebilir: motor küçük hızlarda zaten dönmeyebilir. Bunun nedenini düşün.",
    "zorluk": 1
   },
   {
    "baslik": "Fırtına ve meltem",
    "gorev": "Rüzgâr modunda esintiAdimSuresi'ni 150'den 400'e çıkar. Esinti nasıl değişti? Bilgisayar kablosuyla Seri Monitör'de Hiz'in nasıl değiştiğine bak, sonra powerbank'la kanadı izle. Sonra esintiEnKisaSure ve esintiEnUzunSure ile oyna: sık değişen bir fırtına ve seyrek değişen bir meltem yap.",
    "ipucu": "Süreler milisaniye: 1000 ms = 1 saniye. hedefHiz yine en çok maxHiz olsun; 150. satıra dokunma.",
    "zorluk": 2
   },
   {
    "baslik": "Kanadın ışığı",
    "gorev": "Kartın üstündeki renkli ışık kanat ileri dönerken yeşil, geri dönerken mavi yansın, dururken sönsün. Işık kodun hesapladığı hıza göre yanar; bilgisayar kablosuyla da deneyebilirsin.",
    "ipucu": "oncekiHiz = hiz; satırının altına üç satır ekle: if (hiz == 0) neopixelWrite(RGBLED, 0, 0, 0); sonra else if (yon == 1) ile yeşil (0, 20, 0), else ile mavi (0, 0, 20).",
    "zorluk": 2
   },
   {
    "baslik": "Rüzgâr yön değiştirsin",
    "gorev": "Rüzgâr modunda yeni hedef seçerken bazen yön de değişsin. Ama kanat önce dursun, sonra ters dönsün. Seri Monitör'de Yon ve Hiz'e bak: yön değişmeden hemen önce Hiz 0 olmalı.",
    "ipucu": "Yalnız yon = 0 yazmak işe yaramaz: loop her turda yon'u yeniden 1 yapar. Yönü loop'un dışında bir değişkende tut (ruzgarYon). Rüzgâr bölümündeki yon = 1; satırını yon = ruzgarYon; yap. Hedef seçerken bazen yonCevir = true ve hedefHiz = 0 yap. esintiHiz 0'a inince ruzgarYon'u çevir. Eklenecek satırlar kodun en altında, SEN YAP bölümünün 3. maddesinde hazır. Daha zoru (öğretmeninle): boştaki MOTOR2'ye ikinci motor takıp kolun X ekseniyle (xRead) değirmenin başını çevirmek.",
    "zorluk": 3
   }
  ],
  "sinav": [
   {
    "soru": "Kolu çok az ileri ittin. Seri Monitör \"Y: 510\" yazıyor. Kanat ne yapar?",
    "secenekler": [
     "Yavaşça ileri döner",
     "Hiç dönmeden durur",
     "Yavaşça geri döner",
     "%20 hızla döner"
    ],
    "dogru": 1,
    "gerekce": "510 ne 540'tan büyük ne 480'den küçük: kol ölü bölgede. Kod ne \"ileri\" ne \"geri\" der; hız en baştaki 0 olarak kalır, kanat durur."
   },
   {
    "soru": "Kolu sonuna kadar ileri ittin, Y 765 oldu. hiz = map(yEkseni, ileriEsik, kolIleriUc, 0, maxHiz); satırı kaç verir?",
    "secenekler": [
     "9",
     "100",
     "20",
     "765"
    ],
    "dogru": 2,
    "gerekce": "765, kolun en ileri ucu (kolIleriUc). map, aralığın en ucunu en yüksek hıza, yani 20'ye çevirir. Uç olarak 1020 yazsaydık aynı kol yalnız 9 verirdi."
   },
   {
    "soru": "Kol bir gün 250'nin de altına iner: Y 200. Geri taraftaki map ve constrain satırlarından sonra hız kaç olur?",
    "secenekler": [
     "24",
     "20",
     "0",
     "200"
    ],
    "dogru": 1,
    "gerekce": "200, kolun beklenen ucundan (250) da aşağıda. Bu yüzden map 20'yi aşar: Y 200 iken 24 verir. constrain hızı 20'de durdurur. Motor sürücünün kütüphanesi hızı kendisi sınırlamaz; bu yüzden constrain satırı şart."
   },
   {
    "soru": "Y kablonun üç ucunu hangi sırayla takarsın?",
    "secenekler": [
     "USB-A, sonra USB-C, en son VM/GND",
     "VM/GND, sonra USB-A, en son USB-C",
     "USB-C, sonra VM/GND, en son USB-A",
     "VM/GND, sonra USB-C, en son USB-A"
    ],
    "dogru": 3,
    "gerekce": "Güç en son gelmeli: vidaları sıkarken ve fişleri takarken uçlarda elektrik olmaz. USB-A powerbank'a girince güç gelir, o yüzden en son. M20'de ters kutup koruması yok; kırmızı tel VM'ye gider."
   },
   {
    "soru": "Kanat dönüyor. Kodu değiştirdin ve karta yeniden yükleyeceksin. İlk ne yaparsın?",
    "secenekler": [
     "USB-A'yı çeker, karta bilgisayar kablosunu takarım",
     "Powerbank takılı kalır, bilgisayar kablosunu eklerim",
     "Kumanda kolunun I2C kablosunu çıkarıp yüklerim",
     "Motorun tellerini AO'dan söküp sonra yüklerim"
    ],
    "dogru": 0,
    "gerekce": "Kod yüklenirken kart bilgisayardan beslenir, powerbank ayrık kalır. Kartta tek USB-C ağzı var: Y kablonun USB-C fişi çıkar, bilgisayar kablosu oraya girer. Yükleme bitince Y kablonun USB-C fişi geri takılır, USB-A en son powerbank'a."
   }
  ],
  "merak_kosesi": [
   "Kolun sayısı neden 0-1023'ün tamamını gezmiyor? Kolun içindeki direncin iki ucunda ek dirençler var. Bu yüzden Y yalnız yaklaşık 250 ile 765 arasında gezer.",
   "%20 hız ne demek? Motor sürücü 5 V'u saniyede yüzlerce kez açıp kapatır. %20'de zamanın yalnız beşte birinde açık kalır; motor kısa itişlerle döner. Bu yüzden kanat yavaş döner. İtişler çok zayıf kalırsa hiç kalkmaz; hangisi olacak, gerçek motorla ölçülmedi.",
   "Gerçek yel değirmeninde rüzgâr kanadı döndürür, kanat da bir değirmen taşını ya da elektrik üreten bir jeneratörü çevirir. Bizimkinde tersi oluyor: motor kanadı döndürüyor.",
   "Rastgele sayı nereden geliyor? Kartın içinde rastgele sayı üreten küçük bir devre var; random() sayıyı oradan alır. Bu yüzden her açılışta esinti farklıdır.",
   "Düğme neden titrer? İçindeki iki metal parça birbirine değerken birkaç milisaniye sekip durur. Kod bu kısa sekmeleri 50 ms bekleyerek süzer."
  ],
  "yetiskin_karti": {
   "baslik": "Yetişkin için: güvenlik ve kurulum",
   "maddeler": [
    "Y kablo sırası: önce DuPont kolu M20 VM/GND (kırmızı, VM etiketli → VM), sonra USB-C karta, sonra sizin kontrolünüz (kılavuz adım 19 burada biter); kod yüklenir; en son, Dene'nin ilk adımında USB-A powerbank'a. USB-A kolu kablo tutucunun çatalından geçer. Sökerken tersi: önce USB-A.",
    "M20'nin VM girişinde ters kutup koruması YOK. USB-A'yı takmadan önce kırmızı telin VM'de olduğunu M20'nin üstündeki yazıdan kontrol edin. İlk kullanımda Y kablonun DuPont uçlarını multimetreyle ölçün: kırmızı uç +, ≈ 5 V; makaron ve yalıtımda açıkta bakır kalmasın.",
    "Kod yüklenirken powerbank ayrık olmalı: Y kablonun USB-C fişi karttan çıkar, bilgisayar kablosu takılır. Yükleme bitince geri değiştirilir, USB-A en son takılır.",
    "maxHiz 20 çocuk güvenliği sınırıdır (Özgür'ün kararı, 2026-09-24); öğrenci değiştirmez. 5 V × %20 ≈ 1,0 V ortalama yalnız sürücü PWM'in kapalı anında frenlerse doğru; M20 köprüsü büyük olasılıkla o anda çıkışı açık bırakır (Hi-Z) ve motorun gördüğü ortalama daha yüksektir (hesap, reports/P7-kalkis.md). Model tahmini: kanatlı ilk sürekli dönüş medyan %13 (P10–P90 %9–18); %20'de dönme olasılığı ≈ %50–95 (VARSAYIM; gerçek parçayla ölçülmedi). Sitedeki Dene benzetimi kalkışı %13 (kanatlı model tahmini, aralık %9–18) varsayar. Kalkış yüzdesini dersten önce kod/kalkisTesti çizimiyle ölçün (her 2 sn'de %1 artar; adım N ≈ 3 + 2·(N−1). saniye). maxHiz'i değiştirme kararı sizde. Artırılırsa kuvvet ve kilitli motorun ısısı hızla orantılı, kanadın enerjisi hızın karesiyle artar.",
    "Kanat ve 40'lık dişli göbek döner: elle durdurulmaz, uzun saç toplanır; kapüşon ipi, kolye, atkı gibi sarkan şeyler içeri sokulur; dişliyle burcun arasına kalem ya da tel sokulmaz; yüz yaklaştırılmaz. Kanat durursa kol bırakılır (sıkışan motor daha çok akım çeker).",
    "Kolu kullanan öğrenci öbür eliyle kumanda modülünü kenarından (kırmızı ara parça; siyah çerçevenin üstü onunla örtülü) bastırarak modülün çerçevesini masaya yaslı tutar, powerbank fişine dokunmaz; model kaymasın, devrilmesin. Taşırken USB-A çekilir, model iki elle altından tutulur. Powerbank (modelden ağır, ≈ 235 g VARSAYIM) masa kenarından uzak durur; kaldırılmadan önce USB-A çekilir. Hasarlı, şişmiş, ısınan ya da koku yapan powerbank kullanılmaz; şarjını yetişkin yapar.",
    "M20–M26 I2C kablosu çıkarsa kütüphane kolu 0 okur (kaynak koddan; denenmedi). Kod bunu yakalar: Y 0 iken hız 0, kanat durur (yelDegirmeni.ino satır 175; kol ve rüzgâr modunda; benzetimde sınandı, kartta denenmedi). Kanat yine kendiliğinden dönerse önce USB-A'yı çekin, sonra I2C fişlerine bakın. Fişin güç açıkken geri takılmasına ve anlık temassızlığa karşı kodda koruma yok: fişleri USB-A çekiliyken takın; kart yeniden açılınca kod M20'yi baştan kurar. Kol kablosunu güç açıkken geri takmayın: düğme okuması değişip rüzgâr modu açılabilir (kaynak koddan çıkarım, denenmedi).",
    "Powerbank düşük akımda büyük olasılıkla kendini kapatır (hesap, ölçülmedi): kol ortadayken sistem ≈ 19–47 mA çeker, yaygın powerbank'lar 45 mA'nın altında ≈ 24–40 sn sonra kapanır. Belirtisi: kol itilince kanat dönmez, kartın güç ışığı sönüktür. Düğmeye bir kez basın ya da USB-A'yı çıkarıp yeniden takın. Düşük akım kipli bir powerbank bunu önler; kipi olmayan bir powerbank'ta düğmeye iki kez basmak yalnız feneri açar.",
    "Araç ve yel değirmeni aynı elektroniği (kart, M20, M26, Geekservo, tabla, basılı ara parçalar, Y kablo, powerbank) kullanır; ikisi aynı anda kurulamaz. Modülleri taşıdıktan sonra kablo sırasını yeniden kontrol edin ve powerbank'ı takmadan önce yelDegirmeni kodunu yükleyin: kartta araç kodu kalmışsa motor beklenmedik biçimde dönebilir.",
    "Kod kaynağı: Deneyap dk0090_kumandaIleriGeri (540/480 eşikleri, ölü bölge, maxHiz 20, CheckMotorError, delay(20) aynen). Sapmalar: tek motor; map giriş uçları 1020/0 yerine ölçülen 765/250 (Özgür onayladı, 2026-10-28); kalkış önlemi kütüphanenin duruktan ters yöne kalkış kusuruna karşı (reports/F1-deneyap.md §1.4; benzetimde denendi, motorda değil); rüzgâr modu. Powerbank'ın düşük akımda kapanma riski: reports/P7-guc.md.",
    "Bu bir eğitim düzeneğidir, oyuncak değildir; yetişkin gözetiminde kullanılır. Pimler, burç ve aks küçük parçalardır: 3 yaşından küçük çocukların ulaşamayacağı yerde, kapalı kapta saklayın.",
    "Kalkış testi kanadın %20'de dönmediğini gösterirse rüzgâr modunu kullandırmayın: dönmeyen motor akım çeker ve ısınır (hesap, ölçülmedi: rüzgâr modunda sargı en çok ≈ 87 °C, kol sonunda kilitli %20'de 100 °C'yi aşabilir)."
   ]
  }
 },
 "kod": {
  "dosya_adi": "yelDegirmeni.ino",
  "yol": "kod/yelDegirmeni/yelDegirmeni.ino",
  "taslak": false,
  "metin": "/* BU KOD NE YAPAR?\n  Bu kod, LEGO yel değirmeninin kanatlarını kumanda koluyla (0x1A) döndürür. Kolun Y değeri\n  540'ın üstündeyse kanat bir yöne (ileri), 480'in altındaysa ters yöne (geri) döner; arası ölü\n  bölgedir, kanat durur. Kol ne kadar itilirse hız o kadar artar, en çok %20 (maxHiz).\n  Kolun topuzuna bastırınca \"rüzgâr modu\" açılır: kol yok sayılır, kanat rastgele bir esintiyle\n  kendi kendine hızlanıp yavaşlar; esinti hafifken durabilir. Bir daha bastırınca kol moduna dönülür.\n  Y, hız, yön ve mod Seri Monitör'e (115200) yazılır.\n*/\n\n/*\n  yelDegirmeni — Kumanda koluyla yel değirmeni\n  Ne öğreneceğiz: kumanda kolu dersindeki \"kolu oku -> eşiklere göre yön -> map ile hız\n    -> constrain ile sınırla -> motora uygula\" zincirini tek motorlu bir\n    düzenekte kullanmak; kolun GERÇEK uçlarını (250-765) map'e vermek;\n    düğmeye basışı bir kez saymak (kenar algılama + titreşim süzme);\n    random ile hedef seçip hızı adım adım hedefe yaklaştırmak (esinti).\n  Devre: Kart, motor sürücü (M20, I2C adresi 0x16) ve kumanda kolu (M26,\n    I2C adresi 0x1A) aynı I2C hattını paylaşır: kart -> M20 -> M26 zinciri,\n    iki JST-SH kablo. Mavi Geekservo motorun kabloları M20'nin AO\n    klemensine bağlı; AO = MOTOR1 (kodda MOTOR1 kullanılır, MOTOR2 boş).\n    Motor beslemesi: powerbank + Y kablo. Y kablonun DuPont kolu M20'nin\n    VM/GND vidalarına (kırmızı VM, öbürü GND; M20'de ters kutup koruması\n    YOK), USB-C kolu karta, USB-A kolu powerbank'a gider: motora 5 V gelir.\n    Takma sırası: önce VM/GND, sonra USB-C, öğretmen kontrolü, en son USB-A.\n  Güvenlik:\n    - Kodu yüklerken Y kablo powerbank'a takılı olmasın; Y kablonun USB-C\n      fişini karttan çıkar, bilgisayar kablosunu tak. Yükleme bitince geri\n      değiştir, USB-A'yı en son powerbank'a tak.\n    - maxHiz 20'yi geçme (aşağıya bak).\n    - Dönen kanada ve dişliye dokunma, elinle durdurma; saçını topla.\n    - Kolu bir elinle oynat, öbür elinle kumanda modülünün kenarını (kırmızı\n      ara parçayı) masaya bastır; powerbank fişine dokunma.\n  Kalkış notu: Motor 5 V ile beslenir; %20 hızda motor sürücü 5 V'u\n    zamanın yalnız beşte birinde verir. Hesaba göre kanat, kolu yarıdan\n    fazla itince yavaşça dönmeye başlar. Bu gerçek parçayla ölçülmedi:\n    kanat hiç dönmeyebilir. Kanat dönmezse kolu bırak; öğretmenin\n    kod\\kalkisTesti çizimiyle kanadın hangi yüzdede dönmeye başladığını\n    ölçer. maxHiz'i kendin değiştirme — öğretmenine sor.\n\n  Şimdilik kara kutu (sonra açacağız):\n    Deneyap_CiftKanalliMotorSurucu.h / DualMotorDriver -> Motor sürücüyle konuşan hazır araç.\n    Deneyap_KumandaKolu.h / Joystick -> Kumanda koluyla konuşan hazır araç.\n    begin(0x16) / begin(0x1A) -> İki modülü kendi adresleriyle başlatır.\n    yRead() -> Kolun Y yönündeki o anki değerini verir.\n    swRead() -> Kolun topuzu basılı mı, onu verir (basılıyken 1 beklenir).\n    map() -> Bir sayı aralığını başka aralığa çevirir (küsuratı atar).\n    constrain() -> Bir sayıyı verilen alt/üst sınır içinde tutar.\n    millis() -> Kart açıldığından beri geçen milisaniye.\n    random(a, b) -> a ile b-1 arasında rastgele bir tam sayı.\n    MotorDrive(motor, hız, yön) -> Motoru verilen hız (%) ve yönde döndürür.\n    CheckMotorError() -> Motorda hata olup olmadığını bildirir.\n\n  Kaynak: Deneyap kumanda koluyla ileri-geri sürme dersi (540/480 eşikleri,\n    ölü bölge, maxHiz 20, CheckMotorError, delay(20) aynen). Farklar: tek\n    motor; map'in giriş uçları 1020/0 yerine kolun ölçülen uçları 765/250\n    (öğretmen onayıyla); kalkış önlemi (aşağıda 3. adım); rüzgâr modu.\n*/\n\n// --- KAVRAM ---\n// Akış (kol modu): kolu oku -> eşiklere göre yön seç -> map ile kolun\n// itilme miktarını 0-maxHiz hıza çevir -> constrain ile sınırla -> motora\n// uygula -> hatayı kontrol et -> ekrana yaz.\n// Kol neden 0-1023 arası değil? Kolun içindeki direnç iki ucundan ek\n// dirençlerle bağlı; bu yüzden Y en çok ≈ 250 ile ≈ 765 arasında gezer.\n// map'e bu gerçek uçları verirsek kol sonuna kadar itilince hız tam\n// maxHiz (20) olur. (1020/0 verseydik en çok 9 olurdu.)\n// Akış (rüzgâr modu): her 1-3 saniyede rastgele yeni bir \"hedef hız\" seç ->\n// hızı her adımda 1 artırarak ya da azaltarak hedefe yaklaştır. Ani\n// sıçrama yok, esinti gibi yumuşak değişir. Rüzgâr hep aynı yönden eser.\n// Düğme: topuza bir kez basmak, kodun gözünde birkaç ya da onlarca \"basılı\"\n// okuması demektir (loop çok hızlı döner) ve kontak ilk anda titreşir. Bu\n// yüzden yalnız \"bırakılmış -> basılı\" DEĞİŞİMİNİ sayarız ve değişim 50 ms\n// boyunca sabit kalmadan inanmayız. Çok kısa bir dokunuş sayılmayabilir.\n#include <Deneyap_CiftKanalliMotorSurucu.h>\n#include <Deneyap_KumandaKolu.h>\n\nDualMotorDriver MotorSurucu;\nJoystick KumandaKolu;\n\nconst uint16_t ileriEsik  = 540;  // bunun üstü: ileri\nconst uint16_t geriEsik   = 480;  // bunun altı: geri; arası ölü bölge\nconst uint16_t kolIleriUc = 765;  // kol sonuna kadar ileride (ölçülen uç; kendi kolunun\nconst uint16_t kolGeriUc  = 250;  // uçlarını Seri Port'ta gör ve bu iki sayıyı düzelt)\nconst int maxHiz = 20;  // öğretmenin belirlediği güvenlik sınırı: 20'yi GEÇME\n\nconst unsigned long titresimSuresi    = 50;   // ms: düğme bu kadar sabit kalmalı\nconst unsigned long esintiAdimSuresi  = 150;  // ms: rüzgârda hız her 150 ms'de 1 değişir\nconst long          esintiEnKisaSure  = 1000; // ms: yeni hedef en erken 1 sn sonra\nconst long          esintiEnUzunSure  = 3000; // ms: en geç 3 sn sonra\n\nint  oncekiHiz  = 0;      // motora en son gönderilen hız (kalkış önlemi için)\nbool ruzgarModu = false;  // false: kol modu, true: rüzgâr modu\n\nbool dugmeHam       = false;  // düğmenin son okunan (titreşebilen) hâli\nbool dugmeKararli   = false;  // 50 ms sabit kalmış hâli\nunsigned long dugmeDegismeZamani = 0;\n\nint esintiHiz   = 0;  // rüzgâr modunda şu anki hız\nint hedefHiz    = 0;  // rüzgâr modunda yaklaşılan hız\nunsigned long hedefSecmeZamani = 0;\nunsigned long hedefSuresi      = 0;\nunsigned long esintiAdimZamani = 0;\n\nvoid setup() {\n  Serial.begin(115200);\n\n  while (!MotorSurucu.begin(0x16)) {  // bağlanamazsa her saniye yaz ve yeniden dene\n    Serial.println(\"Motor surucuye I2C baglantisi basarisiz\");\n    delay(1000);\n  }\n\n  while (!KumandaKolu.begin(0x1A)) {  // motor begin()'de durdu; kol bulunana kadar bekle\n    Serial.println(\"Kumanda kolu bulunamadi\");\n    delay(1000);\n  }\n\n  // Düğmenin açılıştaki hâlini \"kararlı\" say: açılışta mod kendiliğinden değişmesin.\n  dugmeHam = KumandaKolu.swRead();\n  dugmeKararli = dugmeHam;\n  while (!Serial && millis() < 3000) delay(10);  // Seri Monitör bağlansın (en çok 3 sn)\n  Serial.println(\"Sistem hazir. Kol modu. Topuza bastir: ruzgar modu.\");\n}\n\nvoid loop() {\n  uint16_t yEkseni = KumandaKolu.yRead();  // önce kolu oku\n  bool basili = KumandaKolu.swRead();       // topuz basılı mı?\n\n  // 1) Düğme: titreşimi süz, yalnız \"bırakılmış -> basılı\" anını say.\n  if (basili != dugmeHam) {\n    dugmeHam = basili;\n    dugmeDegismeZamani = millis();          // değişti: saymaya baştan başla\n  }\n  if (millis() - dugmeDegismeZamani >= titresimSuresi && dugmeHam != dugmeKararli) {\n    dugmeKararli = dugmeHam;                // 50 ms sabit kaldı: gerçek değişim\n    if (dugmeKararli) {                     // yeni basıldı\n      ruzgarModu = !ruzgarModu;             // modu değiştir\n      esintiHiz = 0;\n      hedefSecmeZamani = millis();\n      hedefSuresi = 0;                      // rüzgârda hemen ilk hedefi seç\n      Serial.println(ruzgarModu ? \"Mod degisti: ruzgar\" : \"Mod degisti: kol\");\n    }\n  }\n\n  int hiz = 0;\n  int yon = 1;  // 1: ileri, 0: geri\n\n  if (ruzgarModu) {\n    // 2a) Rüzgâr: kol yok sayılır. Süre dolunca yeni hedef hız seç.\n    if (millis() - hedefSecmeZamani >= hedefSuresi) {\n      hedefHiz = random(0, maxHiz + 1);     // 0 ile maxHiz arası\n      hedefSuresi = random(esintiEnKisaSure, esintiEnUzunSure + 1);\n      hedefSecmeZamani = millis();\n    }\n    // Hızı hedefe her adımda 1 yaklaştır (esinti).\n    if (millis() - esintiAdimZamani >= esintiAdimSuresi) {\n      esintiAdimZamani = millis();\n      if (esintiHiz < hedefHiz) esintiHiz++;\n      else if (esintiHiz > hedefHiz) esintiHiz--;\n    }\n    hiz = constrain(esintiHiz, 0, maxHiz);  // emniyet\n    yon = 1;                                // rüzgâr hep aynı yönden eser\n  } else {\n    // 2b) Kol: kumanda dersinin formülü, map'in giriş ucu kolun ölçülen ucu.\n    if (yEkseni > ileriEsik) {\n      hiz = map(yEkseni, ileriEsik, kolIleriUc, 0, maxHiz);\n      hiz = constrain(hiz, 0, maxHiz);  // ŞART: kütüphane sınırlamıyor, kol 765'i aşarsa 20'de kalsın\n      yon = 1;\n    } else if (yEkseni < geriEsik) {\n      hiz = map(yEkseni, geriEsik, kolGeriUc, 0, maxHiz);\n      hiz = constrain(hiz, 0, maxHiz);  // ŞART: kol 250'nin altına inerse 20'de kalsın\n      yon = 0;\n    }\n    // Ölü bölgede (480-540) hız 0 kalır; kanat durur.\n  }\n  if (yEkseni == 0) hiz = 0;  // kol kablosu çıkarsa kütüphane Y'yi 0 okur: motoru durdur\n  // 3) Kalkış önlemi: motor dururken (0) yeniden kalkacaksa, önce aynı yönde\n  //    1 ver ve 0'a indir. Kütüphane, duruktan ters yöne kalkışta bir sonraki\n  //    adımda motoru kısa süre ESKİ yöne itiyor; bu iki satır onun eski yön\n  //    bilgisini siler (bilgisayar benzetiminde denendi, gerçek motorda denenmedi).\n  if (oncekiHiz == 0 && hiz > 0) {\n    MotorSurucu.MotorDrive(MOTOR1, 1, yon);\n    MotorSurucu.MotorDrive(MOTOR1, 0, yon);\n  }\n  MotorSurucu.MotorDrive(MOTOR1, hiz, yon);  // AO çıkışı = MOTOR1\n  oncekiHiz = hiz;\n\n  if (MotorSurucu.CheckMotorError() == 1) {\n    Serial.println(\"HATA! Lutfen motoru kontrol edin\");\n  }\n\n  Serial.print(\"Y: \");\n  Serial.print(yEkseni);\n  Serial.print(\" | Hiz: %\");\n  Serial.print(hiz);\n  Serial.print(\" | Yon: \");\n  if (hiz == 0) Serial.print(\"dur\");\n  else if (yon == 1) Serial.print(\"ileri\");\n  else Serial.print(\"geri\");\n  Serial.print(\" | Mod: \");\n  Serial.println(ruzgarModu ? \"ruzgar\" : \"kol\");\n\n  delay(20);\n}\n\n// --- SEN YAP ---\n// 1) (Kolay) Kolu yavaşça sonuna kadar ileri, sonra sonuna kadar geri it.\n//    Seri Monitör'de \"Y:\" en çok ve en az kaç oldu? kolIleriUc ve kolGeriUc\n//    sayılarını kendi kolunun uçlarıyla değiştir, yükle: kol sonundayken\n//    \"Hiz: %20\" görüyor musun? maxHiz'e dokunma.\n//    (Bunu bilgisayar kablosu takılıyken, USB-A çekiliyken yap: kanat dönmez.)\n// 2) (Orta) Rüzgâr modunda esintiAdimSuresi'ni 150'den 400'e çıkar. Esinti\n//    nasıl değişti? Önce Seri Monitör'de Hiz'e bak (bilgisayar kablosuyla),\n//    sonra powerbank'la kanadı izle. Sonra esintiEnKisaSure/esintiEnUzunSure\n//    ile oyna: fırtına (sık değişen) ve meltem (seyrek değişen) rüzgâr yap.\n//    hedefHiz yine en çok maxHiz olsun.\n// 3) (Zor) Rüzgârın yönü de değişsin: yeni hedef seçerken bazen ters essin.\n//    Ama kanat önce dursun, sonra ters dönsün. Yalnız yon = 0 yazmak işe\n//    yaramaz: 145. satır her loop'ta yon'u 1 yapar, rüzgârda 161. satır da.\n//    İpucu: yönü loop'un DIŞINDA bir değişkende tut. Alttan üste doğru\n//    değiştir, satır numaraları kaymasın:\n//    - 161. satırı şöyle yap:  yon = ruzgarYon;\n//    - 159. satırın altına (esinti durunca yönü çevir; 1 ise 0, 0 ise 1):\n//        if (yonCevir && esintiHiz == 0) { ruzgarYon = 1 - ruzgarYon; yonCevir = false; }\n//    - 152. satırın altına (bazen yön değişsin; önce kanat dursun):\n//        if (random(0, 4) == 0) yonCevir = true;\n//        if (yonCevir) hedefHiz = 0;\n//    - 102. satırın altına:  int ruzgarYon = 1;  ve  bool yonCevir = false;\n//    Hız yine en çok maxHiz olur; kalkış önlemi yeni yönde de çalışır.\n//    Daha da zor: boştaki MOTOR2'ye ikinci bir motor tak ve kolun X\n//    ekseniyle (xRead) değirmenin başını rüzgâra çevir (öğretmeninle;\n//    MOTOR2 için de ayrı bir oncekiHiz ve aynı kalkış önlemi gerekir).\n",
  "satirlar": [
   "/* BU KOD NE YAPAR?",
   "  Bu kod, LEGO yel değirmeninin kanatlarını kumanda koluyla (0x1A) döndürür. Kolun Y değeri",
   "  540'ın üstündeyse kanat bir yöne (ileri), 480'in altındaysa ters yöne (geri) döner; arası ölü",
   "  bölgedir, kanat durur. Kol ne kadar itilirse hız o kadar artar, en çok %20 (maxHiz).",
   "  Kolun topuzuna bastırınca \"rüzgâr modu\" açılır: kol yok sayılır, kanat rastgele bir esintiyle",
   "  kendi kendine hızlanıp yavaşlar; esinti hafifken durabilir. Bir daha bastırınca kol moduna dönülür.",
   "  Y, hız, yön ve mod Seri Monitör'e (115200) yazılır.",
   "*/",
   "",
   "/*",
   "  yelDegirmeni — Kumanda koluyla yel değirmeni",
   "  Ne öğreneceğiz: kumanda kolu dersindeki \"kolu oku -> eşiklere göre yön -> map ile hız",
   "    -> constrain ile sınırla -> motora uygula\" zincirini tek motorlu bir",
   "    düzenekte kullanmak; kolun GERÇEK uçlarını (250-765) map'e vermek;",
   "    düğmeye basışı bir kez saymak (kenar algılama + titreşim süzme);",
   "    random ile hedef seçip hızı adım adım hedefe yaklaştırmak (esinti).",
   "  Devre: Kart, motor sürücü (M20, I2C adresi 0x16) ve kumanda kolu (M26,",
   "    I2C adresi 0x1A) aynı I2C hattını paylaşır: kart -> M20 -> M26 zinciri,",
   "    iki JST-SH kablo. Mavi Geekservo motorun kabloları M20'nin AO",
   "    klemensine bağlı; AO = MOTOR1 (kodda MOTOR1 kullanılır, MOTOR2 boş).",
   "    Motor beslemesi: powerbank + Y kablo. Y kablonun DuPont kolu M20'nin",
   "    VM/GND vidalarına (kırmızı VM, öbürü GND; M20'de ters kutup koruması",
   "    YOK), USB-C kolu karta, USB-A kolu powerbank'a gider: motora 5 V gelir.",
   "    Takma sırası: önce VM/GND, sonra USB-C, öğretmen kontrolü, en son USB-A.",
   "  Güvenlik:",
   "    - Kodu yüklerken Y kablo powerbank'a takılı olmasın; Y kablonun USB-C",
   "      fişini karttan çıkar, bilgisayar kablosunu tak. Yükleme bitince geri",
   "      değiştir, USB-A'yı en son powerbank'a tak.",
   "    - maxHiz 20'yi geçme (aşağıya bak).",
   "    - Dönen kanada ve dişliye dokunma, elinle durdurma; saçını topla.",
   "    - Kolu bir elinle oynat, öbür elinle kumanda modülünün kenarını (kırmızı",
   "      ara parçayı) masaya bastır; powerbank fişine dokunma.",
   "  Kalkış notu: Motor 5 V ile beslenir; %20 hızda motor sürücü 5 V'u",
   "    zamanın yalnız beşte birinde verir. Hesaba göre kanat, kolu yarıdan",
   "    fazla itince yavaşça dönmeye başlar. Bu gerçek parçayla ölçülmedi:",
   "    kanat hiç dönmeyebilir. Kanat dönmezse kolu bırak; öğretmenin",
   "    kod\\kalkisTesti çizimiyle kanadın hangi yüzdede dönmeye başladığını",
   "    ölçer. maxHiz'i kendin değiştirme — öğretmenine sor.",
   "",
   "  Şimdilik kara kutu (sonra açacağız):",
   "    Deneyap_CiftKanalliMotorSurucu.h / DualMotorDriver -> Motor sürücüyle konuşan hazır araç.",
   "    Deneyap_KumandaKolu.h / Joystick -> Kumanda koluyla konuşan hazır araç.",
   "    begin(0x16) / begin(0x1A) -> İki modülü kendi adresleriyle başlatır.",
   "    yRead() -> Kolun Y yönündeki o anki değerini verir.",
   "    swRead() -> Kolun topuzu basılı mı, onu verir (basılıyken 1 beklenir).",
   "    map() -> Bir sayı aralığını başka aralığa çevirir (küsuratı atar).",
   "    constrain() -> Bir sayıyı verilen alt/üst sınır içinde tutar.",
   "    millis() -> Kart açıldığından beri geçen milisaniye.",
   "    random(a, b) -> a ile b-1 arasında rastgele bir tam sayı.",
   "    MotorDrive(motor, hız, yön) -> Motoru verilen hız (%) ve yönde döndürür.",
   "    CheckMotorError() -> Motorda hata olup olmadığını bildirir.",
   "",
   "  Kaynak: Deneyap kumanda koluyla ileri-geri sürme dersi (540/480 eşikleri,",
   "    ölü bölge, maxHiz 20, CheckMotorError, delay(20) aynen). Farklar: tek",
   "    motor; map'in giriş uçları 1020/0 yerine kolun ölçülen uçları 765/250",
   "    (öğretmen onayıyla); kalkış önlemi (aşağıda 3. adım); rüzgâr modu.",
   "*/",
   "",
   "// --- KAVRAM ---",
   "// Akış (kol modu): kolu oku -> eşiklere göre yön seç -> map ile kolun",
   "// itilme miktarını 0-maxHiz hıza çevir -> constrain ile sınırla -> motora",
   "// uygula -> hatayı kontrol et -> ekrana yaz.",
   "// Kol neden 0-1023 arası değil? Kolun içindeki direnç iki ucundan ek",
   "// dirençlerle bağlı; bu yüzden Y en çok ≈ 250 ile ≈ 765 arasında gezer.",
   "// map'e bu gerçek uçları verirsek kol sonuna kadar itilince hız tam",
   "// maxHiz (20) olur. (1020/0 verseydik en çok 9 olurdu.)",
   "// Akış (rüzgâr modu): her 1-3 saniyede rastgele yeni bir \"hedef hız\" seç ->",
   "// hızı her adımda 1 artırarak ya da azaltarak hedefe yaklaştır. Ani",
   "// sıçrama yok, esinti gibi yumuşak değişir. Rüzgâr hep aynı yönden eser.",
   "// Düğme: topuza bir kez basmak, kodun gözünde birkaç ya da onlarca \"basılı\"",
   "// okuması demektir (loop çok hızlı döner) ve kontak ilk anda titreşir. Bu",
   "// yüzden yalnız \"bırakılmış -> basılı\" DEĞİŞİMİNİ sayarız ve değişim 50 ms",
   "// boyunca sabit kalmadan inanmayız. Çok kısa bir dokunuş sayılmayabilir.",
   "#include <Deneyap_CiftKanalliMotorSurucu.h>",
   "#include <Deneyap_KumandaKolu.h>",
   "",
   "DualMotorDriver MotorSurucu;",
   "Joystick KumandaKolu;",
   "",
   "const uint16_t ileriEsik  = 540;  // bunun üstü: ileri",
   "const uint16_t geriEsik   = 480;  // bunun altı: geri; arası ölü bölge",
   "const uint16_t kolIleriUc = 765;  // kol sonuna kadar ileride (ölçülen uç; kendi kolunun",
   "const uint16_t kolGeriUc  = 250;  // uçlarını Seri Port'ta gör ve bu iki sayıyı düzelt)",
   "const int maxHiz = 20;  // öğretmenin belirlediği güvenlik sınırı: 20'yi GEÇME",
   "",
   "const unsigned long titresimSuresi    = 50;   // ms: düğme bu kadar sabit kalmalı",
   "const unsigned long esintiAdimSuresi  = 150;  // ms: rüzgârda hız her 150 ms'de 1 değişir",
   "const long          esintiEnKisaSure  = 1000; // ms: yeni hedef en erken 1 sn sonra",
   "const long          esintiEnUzunSure  = 3000; // ms: en geç 3 sn sonra",
   "",
   "int  oncekiHiz  = 0;      // motora en son gönderilen hız (kalkış önlemi için)",
   "bool ruzgarModu = false;  // false: kol modu, true: rüzgâr modu",
   "",
   "bool dugmeHam       = false;  // düğmenin son okunan (titreşebilen) hâli",
   "bool dugmeKararli   = false;  // 50 ms sabit kalmış hâli",
   "unsigned long dugmeDegismeZamani = 0;",
   "",
   "int esintiHiz   = 0;  // rüzgâr modunda şu anki hız",
   "int hedefHiz    = 0;  // rüzgâr modunda yaklaşılan hız",
   "unsigned long hedefSecmeZamani = 0;",
   "unsigned long hedefSuresi      = 0;",
   "unsigned long esintiAdimZamani = 0;",
   "",
   "void setup() {",
   "  Serial.begin(115200);",
   "",
   "  while (!MotorSurucu.begin(0x16)) {  // bağlanamazsa her saniye yaz ve yeniden dene",
   "    Serial.println(\"Motor surucuye I2C baglantisi basarisiz\");",
   "    delay(1000);",
   "  }",
   "",
   "  while (!KumandaKolu.begin(0x1A)) {  // motor begin()'de durdu; kol bulunana kadar bekle",
   "    Serial.println(\"Kumanda kolu bulunamadi\");",
   "    delay(1000);",
   "  }",
   "",
   "  // Düğmenin açılıştaki hâlini \"kararlı\" say: açılışta mod kendiliğinden değişmesin.",
   "  dugmeHam = KumandaKolu.swRead();",
   "  dugmeKararli = dugmeHam;",
   "  while (!Serial && millis() < 3000) delay(10);  // Seri Monitör bağlansın (en çok 3 sn)",
   "  Serial.println(\"Sistem hazir. Kol modu. Topuza bastir: ruzgar modu.\");",
   "}",
   "",
   "void loop() {",
   "  uint16_t yEkseni = KumandaKolu.yRead();  // önce kolu oku",
   "  bool basili = KumandaKolu.swRead();       // topuz basılı mı?",
   "",
   "  // 1) Düğme: titreşimi süz, yalnız \"bırakılmış -> basılı\" anını say.",
   "  if (basili != dugmeHam) {",
   "    dugmeHam = basili;",
   "    dugmeDegismeZamani = millis();          // değişti: saymaya baştan başla",
   "  }",
   "  if (millis() - dugmeDegismeZamani >= titresimSuresi && dugmeHam != dugmeKararli) {",
   "    dugmeKararli = dugmeHam;                // 50 ms sabit kaldı: gerçek değişim",
   "    if (dugmeKararli) {                     // yeni basıldı",
   "      ruzgarModu = !ruzgarModu;             // modu değiştir",
   "      esintiHiz = 0;",
   "      hedefSecmeZamani = millis();",
   "      hedefSuresi = 0;                      // rüzgârda hemen ilk hedefi seç",
   "      Serial.println(ruzgarModu ? \"Mod degisti: ruzgar\" : \"Mod degisti: kol\");",
   "    }",
   "  }",
   "",
   "  int hiz = 0;",
   "  int yon = 1;  // 1: ileri, 0: geri",
   "",
   "  if (ruzgarModu) {",
   "    // 2a) Rüzgâr: kol yok sayılır. Süre dolunca yeni hedef hız seç.",
   "    if (millis() - hedefSecmeZamani >= hedefSuresi) {",
   "      hedefHiz = random(0, maxHiz + 1);     // 0 ile maxHiz arası",
   "      hedefSuresi = random(esintiEnKisaSure, esintiEnUzunSure + 1);",
   "      hedefSecmeZamani = millis();",
   "    }",
   "    // Hızı hedefe her adımda 1 yaklaştır (esinti).",
   "    if (millis() - esintiAdimZamani >= esintiAdimSuresi) {",
   "      esintiAdimZamani = millis();",
   "      if (esintiHiz < hedefHiz) esintiHiz++;",
   "      else if (esintiHiz > hedefHiz) esintiHiz--;",
   "    }",
   "    hiz = constrain(esintiHiz, 0, maxHiz);  // emniyet",
   "    yon = 1;                                // rüzgâr hep aynı yönden eser",
   "  } else {",
   "    // 2b) Kol: kumanda dersinin formülü, map'in giriş ucu kolun ölçülen ucu.",
   "    if (yEkseni > ileriEsik) {",
   "      hiz = map(yEkseni, ileriEsik, kolIleriUc, 0, maxHiz);",
   "      hiz = constrain(hiz, 0, maxHiz);  // ŞART: kütüphane sınırlamıyor, kol 765'i aşarsa 20'de kalsın",
   "      yon = 1;",
   "    } else if (yEkseni < geriEsik) {",
   "      hiz = map(yEkseni, geriEsik, kolGeriUc, 0, maxHiz);",
   "      hiz = constrain(hiz, 0, maxHiz);  // ŞART: kol 250'nin altına inerse 20'de kalsın",
   "      yon = 0;",
   "    }",
   "    // Ölü bölgede (480-540) hız 0 kalır; kanat durur.",
   "  }",
   "  if (yEkseni == 0) hiz = 0;  // kol kablosu çıkarsa kütüphane Y'yi 0 okur: motoru durdur",
   "  // 3) Kalkış önlemi: motor dururken (0) yeniden kalkacaksa, önce aynı yönde",
   "  //    1 ver ve 0'a indir. Kütüphane, duruktan ters yöne kalkışta bir sonraki",
   "  //    adımda motoru kısa süre ESKİ yöne itiyor; bu iki satır onun eski yön",
   "  //    bilgisini siler (bilgisayar benzetiminde denendi, gerçek motorda denenmedi).",
   "  if (oncekiHiz == 0 && hiz > 0) {",
   "    MotorSurucu.MotorDrive(MOTOR1, 1, yon);",
   "    MotorSurucu.MotorDrive(MOTOR1, 0, yon);",
   "  }",
   "  MotorSurucu.MotorDrive(MOTOR1, hiz, yon);  // AO çıkışı = MOTOR1",
   "  oncekiHiz = hiz;",
   "",
   "  if (MotorSurucu.CheckMotorError() == 1) {",
   "    Serial.println(\"HATA! Lutfen motoru kontrol edin\");",
   "  }",
   "",
   "  Serial.print(\"Y: \");",
   "  Serial.print(yEkseni);",
   "  Serial.print(\" | Hiz: %\");",
   "  Serial.print(hiz);",
   "  Serial.print(\" | Yon: \");",
   "  if (hiz == 0) Serial.print(\"dur\");",
   "  else if (yon == 1) Serial.print(\"ileri\");",
   "  else Serial.print(\"geri\");",
   "  Serial.print(\" | Mod: \");",
   "  Serial.println(ruzgarModu ? \"ruzgar\" : \"kol\");",
   "",
   "  delay(20);",
   "}",
   "",
   "// --- SEN YAP ---",
   "// 1) (Kolay) Kolu yavaşça sonuna kadar ileri, sonra sonuna kadar geri it.",
   "//    Seri Monitör'de \"Y:\" en çok ve en az kaç oldu? kolIleriUc ve kolGeriUc",
   "//    sayılarını kendi kolunun uçlarıyla değiştir, yükle: kol sonundayken",
   "//    \"Hiz: %20\" görüyor musun? maxHiz'e dokunma.",
   "//    (Bunu bilgisayar kablosu takılıyken, USB-A çekiliyken yap: kanat dönmez.)",
   "// 2) (Orta) Rüzgâr modunda esintiAdimSuresi'ni 150'den 400'e çıkar. Esinti",
   "//    nasıl değişti? Önce Seri Monitör'de Hiz'e bak (bilgisayar kablosuyla),",
   "//    sonra powerbank'la kanadı izle. Sonra esintiEnKisaSure/esintiEnUzunSure",
   "//    ile oyna: fırtına (sık değişen) ve meltem (seyrek değişen) rüzgâr yap.",
   "//    hedefHiz yine en çok maxHiz olsun.",
   "// 3) (Zor) Rüzgârın yönü de değişsin: yeni hedef seçerken bazen ters essin.",
   "//    Ama kanat önce dursun, sonra ters dönsün. Yalnız yon = 0 yazmak işe",
   "//    yaramaz: 145. satır her loop'ta yon'u 1 yapar, rüzgârda 161. satır da.",
   "//    İpucu: yönü loop'un DIŞINDA bir değişkende tut. Alttan üste doğru",
   "//    değiştir, satır numaraları kaymasın:",
   "//    - 161. satırı şöyle yap:  yon = ruzgarYon;",
   "//    - 159. satırın altına (esinti durunca yönü çevir; 1 ise 0, 0 ise 1):",
   "//        if (yonCevir && esintiHiz == 0) { ruzgarYon = 1 - ruzgarYon; yonCevir = false; }",
   "//    - 152. satırın altına (bazen yön değişsin; önce kanat dursun):",
   "//        if (random(0, 4) == 0) yonCevir = true;",
   "//        if (yonCevir) hedefHiz = 0;",
   "//    - 102. satırın altına:  int ruzgarYon = 1;  ve  bool yonCevir = false;",
   "//    Hız yine en çok maxHiz olur; kalkış önlemi yeni yönde de çalışır.",
   "//    Daha da zor: boştaki MOTOR2'ye ikinci bir motor tak ve kolun X",
   "//    ekseniyle (xRead) değirmenin başını rüzgâra çevir (öğretmeninle;",
   "//    MOTOR2 için de ayrı bir oncekiHiz ve aynı kalkış önlemi gerekir).",
   ""
  ],
  "sabitler": {
   "ileriEsik": 540,
   "geriEsik": 480,
   "kolIleriUc": 765,
   "kolGeriUc": 250,
   "maxHiz": 20
  },
  "sabit_kaynak": {
   "ileriEsik": "kod/yelDegirmeni/yelDegirmeni.ino satır 80",
   "geriEsik": "kod/yelDegirmeni/yelDegirmeni.ino satır 81",
   "kolIleriUc": "kod/yelDegirmeni/yelDegirmeni.ino satır 82",
   "kolGeriUc": "kod/yelDegirmeni/yelDegirmeni.ino satır 83",
   "maxHiz": "kod/yelDegirmeni/yelDegirmeni.ino satır 84"
  },
  "ruzgar": {
   "adim_ms": 150,
   "en_kisa_ms": 1000,
   "en_uzun_ms": 3000
  },
  "ruzgar_kaynak": {
   "adim_ms": "kod/yelDegirmeni/yelDegirmeni.ino satır 87 (esintiAdimSuresi)",
   "en_kisa_ms": "kod/yelDegirmeni/yelDegirmeni.ino satır 88 (esintiEnKisaSure)",
   "en_uzun_ms": "kod/yelDegirmeni/yelDegirmeni.ino satır 89 (esintiEnUzunSure)"
  },
  "seri_bicim": "Y: {y} | Hiz: %{hiz} | Yon: {yon} | Mod: {mod}",
  "seri_bicim_kaynak": "kod/yelDegirmeni/yelDegirmeni.ino loop() Serial.print zinciri",
  "seri_yon": {
   "dur": "dur",
   "ileri": "ileri",
   "geri": "geri"
  },
  "seri_mod": {
   "ruzgar": "ruzgar",
   "kol": "kol"
  },
  "seri_mesajlar": {
   "acilis": "Sistem hazir. Kol modu. Topuza bastir: ruzgar modu.",
   "mod_ruzgar": "Mod degisti: ruzgar",
   "mod_kol": "Mod degisti: kol"
  },
  "seri_baud": 115200,
  "kart": "Deneyap Kart Mini v2",
  "fqbn": "deneyap:esp32:deneyapminiv2",
  "kutuphaneler": [
   {
    "ad": "Deneyap Cift Kanalli Motor Surucu",
    "surum": "1.1.2"
   },
   {
    "ad": "Deneyap Kumanda Kolu",
    "surum": "1.0.2"
   }
  ]
 },
 "kol": {
  "orta": [
   505,
   512
  ],
  "uclar": [
   250,
   765
  ],
  "aralik": [
   0,
   1023
  ],
  "kaynak": "portal-canli assets/data/lesson-6-1.js yorumu (Arda'nın denemesi, yüksek güven)"
 },
 "motor": {
  "ad": "mavi Geekservo (yapı taşı DC motor, 2 telli)",
  "besleme_v": 5,
  "rpm_5v": 75,
  "rpm_5v_aralik": [
   73,
   80
  ],
  "oran_varsayim": "1:300",
  "olu_gerilim_v": 0.43,
  "kalkis_yuzde": null,
  "kalkis_yuzde_varsayim": 13,
  "kalkis_araligi_yuzde": [
   9,
   18
  ],
  "rpm_maxhiz_araligi": [
   10,
   45
  ],
  "yon_ileri": 1,
  "formul": "rpm = (hiz >= kalkis_esigi ? rpm_5v * hiz / 100 : 0) * (yon == 1 ? 1 : -1) * yon_ileri",
  "tahmini": true,
  "kaynak": "sabitler.json motor + reports/F1-geekservo.md §7 (model A ve B; güven D-O) + reports/P7-kalkis.md (kanatlı kalkış medyanı ve aralığı); gerçek parçayla ölçülmedi",
  "not": "Tahmin: kanatlı kalkış medyan %13 (aralık %9–18); %20'de devir ≈ 10–45 dev/dk; ölçülmedi. Sitedeki dönüş tahminidir."
 },
 "kullanim": [
  "Kod yüklerken USB-A fişi powerbank'ta takılıysa önce onu çek; sonra Y kablonun USB-C fişini karttan çıkar, bilgisayar kablosunu aynı ağza tak. Yükleme bitince bilgisayar kablosunu çıkar, Y kablonun USB-C fişini geri tak, USB-A'yı en son tak. Bilgisayar kablosu karttayken USB-A takılı olmasın.",
  "Kolu kullanırken modelin ARKASINDA otur: kumanda modülü sana en yakın, kanatlar karşında. Kolu kanatlara doğru (ileri) ya da kendine doğru (geri) it; elini kanatların önüne uzatma. Kanat dönerken kule ayağının önüne ve kanadın altına parmak koyma.",
  "Kolu bir elinle oynat, öbür elinle kumanda modülünün kenarını (kırmızı ara parçayı) masaya bastır; powerbank fişine dokunma. Kolu sonuna kadar itmek modeli masada kaydırabilir, kolu yana itmek modeli kendi çevresinde döndürür (hesap, ölçülmedi). Modeli masanın ön ve yan kenarından en az 25 cm içeride kur.",
  "Dönen kanadı ya da dişliyi elinle durdurma. Uzun saçını topla; kapüşon ipi, kolye, atkı gibi sarkan şeyleri çıkar ya da giysinin içine sok. Dişliyle burcun arasına kalem ya da tel sokma. Yüzünü dönen kanada yaklaştırma. Kanat durursa kolu bırak (motor kilitlenince akım artar).",
  "Kanat sen kolu itmeden kendi kendine dönmeye başlarsa hemen USB-A fişini powerbank'tan çek. Sonra I2C fişlerine bak.",
  "Kolu sonuna kadar ittiğin hâlde kanat dönmüyor ya da çok yavaş sürünüyorsa kolu bırak ve öğretmenine söyle. En yüksek hız küçük bir hızdır; motor bu hızda kalkamayabilir (hesap, ölçülmedi). Kanat dönmüyor ama motor vınlıyorsa kolu 10 saniyeden uzun itme. Rüzgâr modunda kanat 10 saniyeden uzun hiç dönmüyorsa topuza bas, kol moduna dön, kolu bırak. Motor elle tutulamayacak kadar ısındıysa USB-A fişini çek ve öğretmenine söyle.",
  "Kolu itince kanat dönmüyor ve kartın küçük güç ışığı sönükse powerbank kendini kapatmış olabilir. Kanat dönerken birden durursa da öyle olabilir. Kol uzun süre ortada kalınca sistem çok az akım çeker (hesap, ölçülmedi). Öğretmenine söyle; powerbank'ın düğmesine bir kez bas ya da USB-A fişini çıkarıp yeniden tak.",
  "Kanadı öne-arkaya itme ya da çekme; elle çevireceksen kanadı yan kenarından dönme yönünde it. Çevirirken öbür elinle tabanı masaya bastır; kanat en tepedeyken onu yana itme, model devrilebilir. Kanat arkaya itildiyse burcu dişliye doğru geri çek: burç motora sürtmemeli.",
  "Modeli taşımadan önce USB-A fişini powerbank'tan çek, powerbank'ı ayrı taşı. Modeli iki elinle ALTINDAN tut (bir el tabanın, bir el bağ çerçevesinin altında). Kuleden, kanattan ya da kumanda modülünden tutup kaldırma: ekler tek düzlemde, pimler çıkabilir.",
  "Model devrilirse önce USB-A fişini powerbank'tan çek.",
  "Kod yüklenmeden ve kablolar bitmeden USB-A fişini powerbank'a takma; iş bitince fişi çek.",
  "Koddaki maxHiz değerini 20'nin üstüne çıkarma (öğretmenin belirlediği güvenlik sınırı).",
  "Powerbank masada, modelin arkasında bağ çerçevesi tarafında durur; LEGO'ya takılmaz. Y kablonun USB-A kolu kablo tutucunun çatalından (iki pimin arasından) geçer. Ek yeri çatalın önünde kalır: powerbank çekilirse yükü çatal alır. Kol çataldan çıkmışsa geri bastır; powerbank'ı kablosundan çekme, modeli sürükleme. Powerbank'ı da masanın ön ve yan kenarından en az 25 cm içeride tut; kaldırmadan önce USB-A fişini çek."
 ],
 "kilavuz": {
  "yol": "tasarim/KILAVUZ.md",
  "hazirlik": {
   "baslik": "Adım 0: Hazırlık (yeni parça yok)",
   "parcalar_satiri": "yeni parça yok. Bu adımda yalnız parçaları hazırlar ve kabloları ölçersin (≈ 10 dk).",
   "talimat_html": "<ol><li>Y kablonun hiçbir fişi bir yere takılı olmasın. Powerbank modelden ayrı, masada dursun (masanın kenarında değil). Bilgisayar kablosu da takılı olmasın.</li><li>Parçaları parça listesindeki gruplara ayır: LEGO, basılı, elektronik, kablolar.</li><li>Pimleri say: 47 kısa siyah pim (2780) ve 3 uzun mavi pim (6558). Büyük LEGO parçaları da 20 tane olmalı.</li><li>Y kablonun kollarını ölç. Ek yerinden (makaron) her fişin ucuna kadar ölç. USB-A kolu 23–28 cm, USB-C kolu en az 9 cm olmalı. DuPont kolu en az 10 cm olmalı (ucu erkek DuPont pimliyse; ucu çıplak telse en az 8 cm). DuPont kolu kısaysa öğretmenin uzatır.</li><li>DuPont kolunun iki teline bak. Kırmızı tel <strong>VM</strong> (+) içindir, üstünde &quot;VM&quot; etiketi olmalı; yoksa öğretmenin etiketlesin. Öbür tel (mavi ya da siyah) <strong>GND</strong> (−) içindir.</li><li>İki I2C kablosunu fişler dahil ölç: en az 9,7 cm olmalı. Motorun kablosunu da ölç ve not et. Motor kablosunun boyu bilinmiyor, tasarımda 20 cm varsayıldı.</li><li>Motoru tanı:<ul><li>Artı (+) biçimli aks yuvası motorun bir ucuna daha yakın. O uca <strong>göbek ucu</strong> diyoruz.</li><li>Bir yüzünde &quot;Geekservo&quot; yazılı etiket var. Bu yüze <strong>yazılı yüz</strong> diyoruz.</li><li>Kablo motorun bir kenarından çıkar.</li></ul></li><li>Motor deliği denemesi: bir 2780&#x27;i yazılı yüzde artı yuvanın yanındaki deliğe dibine kadar it. Dışarıda kalan boyu cetvelle ölç, sonra pimi çıkar.<ul><li>≈ 9 mm kalıyorsa delik derindir. Tasarım bunu varsayıyor.</li><li>≈ 12 mm kalıyorsa delik sığdır. Öğretmenine söyle.</li></ul></li></ol>",
   "kontrol_html": "<p>50 pim, 20 büyük LEGO parçası, 3 basılı parça ve elektronik tamam. Y kablo hiçbir yere takılı değil, powerbank ayrı duruyor.</p>",
   "yanlis_html": "<p>Bu adımda hiçbir şey takılmaz. Bir parça eksikse kurulumu başlatma. Eksik parça özellikle 3649 (40 dişli), 32526 (L-kiriş) ya da 32316 (5L) olabilir.</p>",
   "dikkat_html": ""
  },
  "bolumler": {
   "yon_sozcukleri": {
    "baslik": "Yön sözcükleri",
    "html": "<ul><li><strong>Ön:</strong> kanatların baktığı yüz. <strong>Arka:</strong> kumanda kolunun olduğu uç. Kartın USB-C ağzı arkaya bakar.</li><li><strong>Sağ</strong> ve <strong>sol:</strong> modele <strong>önden</strong> bakarken, yani kanatlar sana bakarken, senin sağın ve solun.<ul><li><strong>Sol = motor sürücü yanı.</strong> Kartın I2C soketi ve motor sürücü (M20) bu yanda.</li><li><strong>Sağ = bağ çerçevesi yanı.</strong> Powerbank bu yanın arkasında, masada durur.</li></ul></li><li><strong>Kumanda kolu</strong> (M26) modelin en arkasında, masada durur. Kanatlardan ≈ 22 cm geridedir. Kolu kullanırken modelin <strong>arkasında</strong> oturursun. O zaman sağ ve sol yer değiştirir: motor sürücü senin <strong>sağında</strong> kalır. Bu yüzden arkadan çizilmiş adımlarda yanın adı da yazılır, ör. &quot;motor sürücü yanı (sol)&quot;.</li><li><strong>Üst / alt:</strong> masadan yukarı / masaya doğru.</li><li>Görsellerin sol alt köşesinde küçük bir eksen işareti var. &quot;Z ön&quot; oku modelin önünü, &quot;X sağ&quot; oku sağını, &quot;Y yukarı&quot; oku üstünü gösterir. Turuncu parçalar o adımda yeni takılanlardır. Kırmızı oklar parçanın hangi yönden geldiğini gösterir.</li><li><strong>Yatık:</strong> masaya düz yatar. <strong>Dik:</strong> ayakta durur. <strong>Kenarı üstünde:</strong> kiriş dar yüzü masada durur, delikleri önden arkaya bakar.</li><li><strong>Dik delik:</strong> çerçevenin geniş yüzünden öbür yüzüne geçen delik. Yatık çerçevede yukarı bakar. <strong>Yatay delik:</strong> çerçeve kenarının yan yüzündeki delik.</li><li><strong>Sayma:</strong> &quot;Uçtan 2. delik&quot; derken kirişin o ucundaki ilk delik 1. sayılır. &quot;Köşeden 2. delik&quot; derken köşedeki delik 1. sayılır.</li><li><strong>Pimler:</strong> 2780 kısa siyah pimdir, bileziğin iki yanı eşittir (8 + 8 mm). 6558 uzun mavi pimdir. Bileziğin bir yanı <strong>kısa uç</strong> (8 mm), öbür yanı <strong>uzun uç</strong> (16 mm). &quot;Yarısı dışarıda kalsın&quot; demek, bileziğe kadar it demektir.</li><li><strong>Adlar:</strong><ul><li>taban, kule (7×11 çerçeveler),</li><li>kule ayağı, bağ çerçevesi, motor sürücü çerçevesi, kumanda çerçevesi (5×7 çerçeveler),</li><li>kiriş 1, kiriş 2 (13L kirişler),</li><li>L-kiriş (3×5 L), 5&#x27;lik kiriş (5L), kanat (11L kiriş),</li><li>göbek (40 dişli).</li></ul></li></ul>"
   },
   "parca_listesi": {
    "baslik": "Parça listesi",
    "html": "<p class=\"not\"><strong>Renkler:</strong> Görseldeki renkler modelin renkleridir, renk fark etmez. Parçayı rengine bakarak arama, <strong>numarasına ve biçimine</strong> bak. <strong>Araçta var mı</strong> sütunu, parçanın araç kitinde (araç kurulum kılavuzu) kullanılıp kullanılmadığını söyler.</p><p class=\"not\"><strong>Küçük parçalar:</strong> Pimler, burç ve aks küçük parçalardır. Onları 3 yaşından küçük çocukların ulaşamayacağı yerde, kapalı bir kapta sakla.</p><h4>LEGO (70 parça, 11 çeşit)</h4><table class=\"kart\"><thead><tr><th scope=\"col\">Parça no</th><th scope=\"col\">Ad</th><th scope=\"col\">Adet</th><th scope=\"col\">Renk</th><th scope=\"col\">Nerede kullanılır</th><th scope=\"col\">Araçta var mı</th></tr></thead><tbody><tr><td data-etiket=\"Parça no\">2780</td><td data-etiket=\"Ad\">Sürtünmeli pim 2L (kısa)</td><td data-etiket=\"Adet\">47</td><td data-etiket=\"Renk\">siyah</td><td data-etiket=\"Nerede kullanılır\">tabla 4 (adım 1); kiriş 1: 5 (adım 3); bağ çerçevesi 1 (adım 4); ara parçalar 8 (adım 5–6); kablo tutucu 4 (adım 8); kule ayağı 6 (adım 9); kule 4 (adım 10); kule başı 2 (adım 11); kanatlar 8 (adım 12–13); motor 5 (adım 15)</td><td data-etiket=\"Araçta var mı\">evet: araçta 28; 19 tane daha gerekir (okulda bol)</td></tr><tr><td data-etiket=\"Parça no\">6558</td><td data-etiket=\"Ad\">Sürtünmeli uzun pim 3L</td><td data-etiket=\"Adet\">3</td><td data-etiket=\"Renk\">mavi</td><td data-etiket=\"Nerede kullanılır\">kumanda modülü 2 (adım 6), kule başı 1 (adım 11)</td><td data-etiket=\"Araçta var mı\">evet: araçta 9</td></tr><tr><td data-etiket=\"Parça no\">39794</td><td data-etiket=\"Ad\">Çerçeve 7×11 (5×9 açık)</td><td data-etiket=\"Adet\">2</td><td data-etiket=\"Renk\">koyu gri</td><td data-etiket=\"Nerede kullanılır\">taban (adım 1), kule (adım 10)</td><td data-etiket=\"Araçta var mı\">evet: araçta 2</td></tr><tr><td data-etiket=\"Parça no\">64179</td><td data-etiket=\"Ad\">Kalın çerçeve 5×7 (3×5 açık)</td><td data-etiket=\"Adet\">4</td><td data-etiket=\"Renk\">siyah</td><td data-etiket=\"Nerede kullanılır\">bağ çerçevesi (adım 4), motor sürücü çerçevesi (adım 5), kumanda çerçevesi (adım 6), kule ayağı (adım 9)</td><td data-etiket=\"Araçta var mı\">evet: araçta 4</td></tr><tr><td data-etiket=\"Parça no\">41239</td><td data-etiket=\"Ad\">Kalın kiriş 13L</td><td data-etiket=\"Adet\">2</td><td data-etiket=\"Renk\">koyu gri</td><td data-etiket=\"Nerede kullanılır\">kiriş 1 (adım 3), kiriş 2 (adım 6)</td><td data-etiket=\"Araçta var mı\">evet: araçta 1; 1 tane daha gerekir</td></tr><tr><td data-etiket=\"Parça no\">32526</td><td data-etiket=\"Ad\">Kalın L kiriş 3×5</td><td data-etiket=\"Adet\">4</td><td data-etiket=\"Renk\">açık gri</td><td data-etiket=\"Nerede kullanılır\">kablo tutucu 1 (adım 8), kule kökü 2 (adım 10), kule başı 1 (adım 11)</td><td data-etiket=\"Araçta var mı\">hayır; sende olup olmadığı bilinmiyor</td></tr><tr><td data-etiket=\"Parça no\">32316</td><td data-etiket=\"Ad\">Kalın kiriş 5L</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Renk\">açık gri</td><td data-etiket=\"Nerede kullanılır\">motorun arka desteği (adım 16)</td><td data-etiket=\"Araçta var mı\">hayır; bilinmiyor</td></tr><tr><td data-etiket=\"Parça no\">32525</td><td data-etiket=\"Ad\">Kalın kiriş 11L</td><td data-etiket=\"Adet\">4</td><td data-etiket=\"Renk\">beyaz</td><td data-etiket=\"Nerede kullanılır\">kanatlar (adım 12–13)</td><td data-etiket=\"Araçta var mı\">hayır; prototipteki uzun kirişler 11L, büyük olasılıkla sende var</td></tr><tr><td data-etiket=\"Parça no\">3649</td><td data-etiket=\"Ad\">Technic dişli 40 diş</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Renk\">açık gri</td><td data-etiket=\"Nerede kullanılır\">göbek (adım 12)</td><td data-etiket=\"Araçta var mı\">hayır; bilinmiyor; satışta az bulunur (darboğaz)</td></tr><tr><td data-etiket=\"Parça no\">87083</td><td data-etiket=\"Ad\">Durdurmalı aks 4L (başlıklı aks)</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Renk\">koyu gri</td><td data-etiket=\"Nerede kullanılır\">rotorun aksı (adım 14)</td><td data-etiket=\"Araçta var mı\">hayır; bilinmiyor</td></tr><tr><td data-etiket=\"Parça no\">32123b</td><td data-etiket=\"Ad\">Yarım burç, düz</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Renk\">açık gri</td><td data-etiket=\"Nerede kullanılır\">rotor, dişlinin arkası (adım 14)</td><td data-etiket=\"Araçta var mı\">hayır; bilinmiyor</td></tr></tbody></table><h4>Basılı (3 parça, 2 çeşit)</h4><table class=\"kart\"><thead><tr><th scope=\"col\">Ad</th><th scope=\"col\">Adet</th><th scope=\"col\">Renk</th><th scope=\"col\">Nerede kullanılır</th><th scope=\"col\">Araçta var mı</th></tr></thead><tbody><tr><td data-etiket=\"Ad\">Tabla (3B basılı; kart ve breadboard&#x27;u taşır)</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Renk\">kırmızı</td><td data-etiket=\"Nerede kullanılır\">tabanın üstü (adım 2)</td><td data-etiket=\"Araçta var mı\">evet: araçtaki tabla</td></tr><tr><td data-etiket=\"Ad\">Basılı ara parça (3B basılı; modülü 5×7 çerçeveye bağlar)</td><td data-etiket=\"Adet\">2</td><td data-etiket=\"Renk\">kırmızı</td><td data-etiket=\"Nerede kullanılır\">motor sürücü (adım 5), kumanda kolu (adım 6)</td><td data-etiket=\"Araçta var mı\">evet: araçtaki iki ara parça</td></tr></tbody></table><h4>Elektronik ve diğer (7 parça, 7 çeşit)</h4><table class=\"kart\"><thead><tr><th scope=\"col\">Ad</th><th scope=\"col\">Adet</th><th scope=\"col\">Nerede kullanılır</th><th scope=\"col\">Araçta var mı</th></tr></thead><tbody><tr><td data-etiket=\"Ad\">Deneyap Kart Mini v2</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Nerede kullanılır\">breadboard&#x27;un üstü (adım 2)</td><td data-etiket=\"Araçta var mı\">evet</td></tr><tr><td data-etiket=\"Ad\">400&#x27;lük breadboard</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Nerede kullanılır\">tablanın cebi (adım 2)</td><td data-etiket=\"Araçta var mı\">evet</td></tr><tr><td data-etiket=\"Ad\">Deneyap M20 çift kanallı motor sürücü (I2C adresi 0x16)</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Nerede kullanılır\">motor sürücü modülü (adım 5)</td><td data-etiket=\"Araçta var mı\">evet</td></tr><tr><td data-etiket=\"Ad\">Deneyap M26 kumanda kolu (I2C adresi 0x1A)</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Nerede kullanılır\">kumanda modülü (adım 6)</td><td data-etiket=\"Araçta var mı\">evet</td></tr><tr><td data-etiket=\"Ad\">Mavi Geekservo blok DC motor (2 telli)</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Nerede kullanılır\">kule başı (adım 15)</td><td data-etiket=\"Araçta var mı\">evet (araçta 2 tane vardı, burada 1 gerekir)</td></tr><tr><td data-etiket=\"Ad\">Y kablonun USB-C fişi (ayrı alınmaz, Y kabloyla gelir)</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Nerede kullanılır\">kartın USB-C ağzı (adım 19)</td><td data-etiket=\"Araçta var mı\">Y kablonun parçası</td></tr><tr><td data-etiket=\"Ad\">Powerbank (USB-A çıkışlı; görsellerde Power Way QC10 boyunda, ≈ 152 × 70 × 17,5 mm)</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Nerede kullanılır\">masada, modelin arkasında; modele takılmaz (adım 19)</td><td data-etiket=\"Araçta var mı\">evet (araçtaki)</td></tr></tbody></table><h4>Kablolar ve dış kalemler (6 parça, 4 çeşit)</h4><table class=\"kart\"><thead><tr><th scope=\"col\">Ad</th><th scope=\"col\">Adet</th><th scope=\"col\">Not</th><th scope=\"col\">Araçta var mı</th></tr></thead><tbody><tr><td data-etiket=\"Ad\">I2C kablosu, JST-SH 4 pin, 10 cm</td><td data-etiket=\"Adet\">2</td><td data-etiket=\"Not\">modülle gelir; biri kart → M20, öbürü M20 → M26</td><td data-etiket=\"Araçta var mı\">evet</td></tr><tr><td data-etiket=\"Ad\">Y kablo: USB-A → USB-C + iki telli DuPont kolu (el yapımı)</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Not\">kolları ek yerinden fişin ucuna ölç: USB-A 23–28 cm, USB-C en az 9 cm, DuPont en az 10 cm. DuPont ucu erkek pim değil de çıplak telse en az 8 cm yeter. Kırmızı DuPont teli &quot;VM&quot; etiketli (ölçülmedi)</td><td data-etiket=\"Araçta var mı\">evet</td></tr><tr><td data-etiket=\"Ad\">Erkek-erkek jumper</td><td data-etiket=\"Adet\">2</td><td data-etiket=\"Not\">motorun dişi ucu → M20 AO; boyu tahmini (ölçülmedi)</td><td data-etiket=\"Araçta var mı\">evet</td></tr><tr><td data-etiket=\"Ad\">Bilgisayar kablosu USB-A → USB-C</td><td data-etiket=\"Adet\">1</td><td data-etiket=\"Not\">yalnız kodu yüklerken; modelde yok</td><td data-etiket=\"Araçta var mı\">evet (dk setinde)</td></tr></tbody></table>",
    "ogretmen_baslik": "Öğretmen için: parça kimlikleri",
    "ogretmen_html": "<p>Çocuk tablolarında kimlik sütunu yok. Kimlikler <code>tasarim/tasarim.json</code> → <code>bom</code> alanındandır; denetim betiği satırları bu tabloyla eşler. LEGO parçalarının kimliği parça numarasıdır.</p><table class=\"kart\"><thead><tr><th scope=\"col\">Kimlik</th><th scope=\"col\">Ad</th><th scope=\"col\">Not</th></tr></thead><tbody><tr><td data-etiket=\"Kimlik\"><code>tabla</code></td><td data-etiket=\"Ad\">Tabla (3B basılı; kart ve breadboard&#x27;u taşır)</td><td data-etiket=\"Not\">—</td></tr><tr><td data-etiket=\"Kimlik\"><code>breadboard-400</code></td><td data-etiket=\"Ad\">400&#x27;lük breadboard</td><td data-etiket=\"Not\">—</td></tr><tr><td data-etiket=\"Kimlik\"><code>deneyap-mini-v2</code></td><td data-etiket=\"Ad\">Deneyap Kart Mini v2</td><td data-etiket=\"Not\">—</td></tr><tr><td data-etiket=\"Kimlik\"><code>modul-ara-v5</code></td><td data-etiket=\"Ad\">Basılı ara parça (3B basılı; modülü 5×7 çerçeveye bağlar)</td><td data-etiket=\"Not\">Araçtaki &quot;v5&quot; ara parçası.</td></tr><tr><td data-etiket=\"Kimlik\"><code>motor-surucu</code></td><td data-etiket=\"Ad\">Deneyap M20 çift kanallı motor sürücü (I2C adresi 0x16)</td><td data-etiket=\"Not\">—</td></tr><tr><td data-etiket=\"Kimlik\"><code>kumanda</code></td><td data-etiket=\"Ad\">Deneyap M26 kumanda kolu (I2C adresi 0x1A)</td><td data-etiket=\"Not\">—</td></tr><tr><td data-etiket=\"Kimlik\"><code>usb-c-fis</code></td><td data-etiket=\"Ad\">Y kablonun USB-C fişi (ayrı alınmaz, Y kabloyla gelir)</td><td data-etiket=\"Not\">—</td></tr><tr><td data-etiket=\"Kimlik\"><code>geekservo</code></td><td data-etiket=\"Ad\">Mavi Geekservo blok DC motor (2 telli)</td><td data-etiket=\"Not\">—</td></tr><tr><td data-etiket=\"Kimlik\"><code>32123b</code></td><td data-etiket=\"Ad\">Yarım burç, düz</td><td data-etiket=\"Not\">LEGO parçası; LDraw adı 32123b, satın almada (BrickLink) numarası <strong>4265c</strong>. Kılavuz, görseller ve çip LDraw adını kullanır.</td></tr><tr><td data-etiket=\"Kimlik\"><code>powerbank</code></td><td data-etiket=\"Ad\">Powerbank (USB-A çıkışlı; görsellerde Power Way QC10 boyunda, ≈ 152 × 70 × 17,5 mm)</td><td data-etiket=\"Not\">—</td></tr><tr><td data-etiket=\"Kimlik\"><code>i2c-kablo-jst-sh-4p-10cm</code></td><td data-etiket=\"Ad\">I2C kablosu, JST-SH 4 pin, 10 cm</td><td data-etiket=\"Not\">—</td></tr><tr><td data-etiket=\"Kimlik\"><code>y-kablo-usb-dupont</code></td><td data-etiket=\"Ad\">Y kablo: USB-A → USB-C + iki telli DuPont kolu (el yapımı)</td><td data-etiket=\"Not\">—</td></tr><tr><td data-etiket=\"Kimlik\"><code>usb-a-usb-c-kablo</code></td><td data-etiket=\"Ad\">Bilgisayar kablosu USB-A → USB-C</td><td data-etiket=\"Not\">Tasarımda <code>modelde_yok</code>: modelde çizilmez, bileşen değildir.</td></tr><tr><td data-etiket=\"Kimlik\"><code>jumper-erkek-erkek-20cm</code></td><td data-etiket=\"Ad\">Erkek-erkek jumper</td><td data-etiket=\"Not\">—</td></tr></tbody></table>"
   },
   "aletler": {
    "baslik": "Aletler",
    "html": "<ul><li>Küçük düz tornavida: M20&#x27;nin VM/GND ve AO vidaları için. Ucu ≈ 2–2,5 mm (tahmini, araç kılavuzundaki gibi).</li><li>Cetvel: Adım 0&#x27;da kabloları ve motor deliğini ölçmek için.</li><li>Kâğıt şeridi: 16. adımda motorun kuleye boşluksuz oturduğunu denemek için.</li><li>Bilgisayar ve USB-A → USB-C kablo, kodu yüklemek için. Arduino IDE&#x27;de kart &quot;Deneyap Mini v2&quot; seçilir. İki Deneyap kütüphanesi gerekir: &quot;Deneyap Cift Kanalli Motor Surucu&quot; ve &quot;Deneyap Kumanda Kolu&quot;.</li><li>Kronometre (telefon): kalkış testi Seri Monitör olmadan yapılırsa.</li></ul>"
   },
   "arac_seti": {
    "baslik": "Araçla aynı set",
    "html": "<p>Yel değirmeni araçla <strong>aynı elektronik seti</strong> kullanır. Kart, breadboard, M20, M26, Geekservo, tabla ve iki basılı ara parça ortak. Y kablo, I2C kabloları ve powerbank da ortak. Çerçeveler de aynıdır: araçtaki iki 7×11 çerçeve (39794) ve dört 5×7 çerçeve (64179). Bu yüzden ikisi <strong>aynı anda kurulamaz</strong>. Önce aracı sök ya da ikinci bir set kullan.</p>"
   },
   "kablo_baglantilari": {
    "baslik": "Kablo bağlantıları",
    "html": "<p>Kablolar kablo bağıyla tutturulmaz; her biri aşağıdaki yolda serbest durur. <strong>Yol</strong>, modelde bir ucundan öbür ucuna uzunluktur. <strong>Boy</strong>, kablonun kendi boyudur. Boyların çoğu ölçülmedi, ölçülmeyenler yazıyor.</p><table class=\"kart\"><thead><tr><th scope=\"col\">Kablo</th><th scope=\"col\">Nereden → nereye</th><th scope=\"col\">Yol</th><th scope=\"col\">Boy</th><th scope=\"col\">Adım</th><th scope=\"col\">Not</th></tr></thead><tbody><tr><td data-etiket=\"Kablo\">1. I2C kablosu</td><td data-etiket=\"Nereden → nereye\">kartın I2C soketi → M20&#x27;nin ön soketi</td><td data-etiket=\"Yol\">88,8 mm</td><td data-etiket=\"Boy\">100 mm (10 cm, modülle gelir)</td><td data-etiket=\"Adım\">7</td><td data-etiket=\"Not\">M20 ucu 5. adımda, kart ucu 7. adımda takılır; fazlası tablanın motor sürücü yanındaki arka köşesinde ilmik</td></tr><tr><td data-etiket=\"Kablo\">2. I2C kablosu</td><td data-etiket=\"Nereden → nereye\">M20&#x27;nin arka soketi → M26&#x27;nın M20&#x27;ye bakan soketi</td><td data-etiket=\"Yol\">93,3 mm</td><td data-etiket=\"Boy\">100 mm (10 cm, modülle gelir)</td><td data-etiket=\"Adım\">7 (uçları 5. ve 6. adımda takılır)</td><td data-etiket=\"Not\">fazlası iki modülün arasında, kiriş 2&#x27;nin üstünde S biçiminde</td></tr><tr><td data-etiket=\"Kablo\">Y kablo, kırmızı DuPont teli</td><td data-etiket=\"Nereden → nereye\">M20&#x27;nin VM vidası → Y kablonun ek yeri</td><td data-etiket=\"Yol\">87,1 mm</td><td data-etiket=\"Boy\">100 mm (DuPont kolu ≥ 10 cm, erkek DuPont uçla; ölçülmedi)</td><td data-etiket=\"Adım\">19</td><td data-etiket=\"Not\">kırmızı tel, &quot;VM&quot; etiketli. Erkek DuPont ucu klemensten dümdüz dışarı çıkar (≈ 14 mm). Tel U dönüşüyle geri döner, motor sürücünün üstünden AO ile BO arasından ek yerine gider. Ters kutup koruması YOK</td></tr><tr><td data-etiket=\"Kablo\">Y kablo, öbür DuPont teli</td><td data-etiket=\"Nereden → nereye\">M20&#x27;nin GND vidası → Y kablonun ek yeri</td><td data-etiket=\"Yol\">85,3 mm</td><td data-etiket=\"Boy\">100 mm (DuPont kolu ≥ 10 cm, erkek DuPont uçla; ölçülmedi)</td><td data-etiket=\"Adım\">19</td><td data-etiket=\"Not\">mavi ya da siyah tel; VM teliyle aynı yoldan</td></tr><tr><td data-etiket=\"Kablo\">Y kablo, USB-C kolu</td><td data-etiket=\"Nereden → nereye\">Y kablonun USB-C fişi, kartın USB-C ağzında → ek yeri</td><td data-etiket=\"Yol\">40,6 mm</td><td data-etiket=\"Boy\">≥ 90 mm (USB-C kolu; fiş dahil; ölçülmedi)</td><td data-etiket=\"Adım\">19</td><td data-etiket=\"Not\">fazlası motor sürücü ile bağ çerçevesi arasındaki boşlukta ilmik; kod yüklerken fiş karttan çıkar, yerine bilgisayar kablosu girer</td></tr><tr><td data-etiket=\"Kablo\">Y kablo, USB-A kolu</td><td data-etiket=\"Nereden → nereye\">ek yeri → powerbank&#x27;ın USB-A ağzı (masada)</td><td data-etiket=\"Yol\">109,9 mm</td><td data-etiket=\"Boy\">≥ 230 mm (USB-A kolu 23–28 cm; ölçülmedi)</td><td data-etiket=\"Adım\">19</td><td data-etiket=\"Not\">çatalın iki pimi arasından, kiriş 2&#x27;nin üstünden masaya; adım 19&#x27;da çatala girer ama fiş takılmaz; EN SON, kod yüklendikten sonra Dene&#x27;nin ilk işi olarak takılır, güç o anda gelir</td></tr><tr><td data-etiket=\"Kablo\">Motor teli, kırmızı</td><td data-etiket=\"Nereden → nereye\">motorun kablo çıkışı → M20 AO</td><td data-etiket=\"Yol\">191,2 mm</td><td data-etiket=\"Boy\">≈ 400 mm (motor kablosu 200 + jumper 200; ikisi de tahmini)</td><td data-etiket=\"Adım\">17</td><td data-etiket=\"Not\">kırmızı → AO&#x27;nun + vidası; siyahla iki ayrı vidada (uçlar arası ≈ 3,5 mm); 5&#x27;lik kirişin üstünden, kulenin arkasından</td></tr><tr><td data-etiket=\"Kablo\">Motor teli, siyah</td><td data-etiket=\"Nereden → nereye\">motorun kablo çıkışı → M20 AO</td><td data-etiket=\"Yol\">186,9 mm</td><td data-etiket=\"Boy\">≈ 400 mm (motor kablosu 200 + jumper 200; ikisi de tahmini)</td><td data-etiket=\"Adım\">17</td><td data-etiket=\"Not\">siyah → AO&#x27;nun − vidası, kırmızıdan ayrı; hangi vidanın + olduğunu M20&#x27;nin yazısından oku; kanat ters dönerse ikisi yer değiştirir; fazlası AO&#x27;nun önünde</td></tr></tbody></table><ul><li>Y kablonun ek yeri (makaron) kablo tutucunun önünde, motor sürücü ile bağ çerçevesinin arasında boşta durur. USB-A kolu çatalın iki piminin arasından geçer. Powerbank çekilirse yükü çatal alır, USB-C fişi ve VM/GND vidaları zorlanmaz.</li><li>Powerbank masada, modelin arkasında durur: kiriş 2&#x27;nin ≈ 1 cm arkasında, bağ çerçevesi yanında (sağ). USB-A ağzı modele bakar. Modele takılmaz. Masanın kenarından uzak durur.</li><li>Kolların boyu ölçülmedi. Adım 0&#x27;da her kolu ek yerinden fişin ucuna ölç. USB-A 23–28 cm, USB-C en az 9 cm, DuPont en az 10 cm olmalı. Çıplak tel uçta DuPont kolu en az 8 cm yeter. DuPont kolu kısaysa öğretmenin uzatır.</li></ul><p class=\"not dikkat\"><strong>Dikkat:</strong> M20&#x27;nin VM/GND girişinde ters kutup koruması YOK. Kırmızı (VM etiketli) tel VM&#x27;ye, öbür tel GND&#x27;ye. Takma sırası: önce VM/GND, sonra USB-C, en son USB-A. USB-C&#x27;den sonra öğretmen kontrol eder ve kod yüklenir (Kodu yükle); USB-A Dene&#x27;nin ilk işidir. Sökerken tersi: önce USB-A.</p>",
    "ogretmen_baslik": "Öğretmen için: kablo kimlikleri",
    "ogretmen_html": "<p><strong>Öğretmen için: kablo kimlikleri</strong> (değerler <code>tasarim.json</code> → <code>kablolar</code>&#x27;dan; uçlar bileşen adıdır)</p><table class=\"kart\"><thead><tr><th scope=\"col\">Kablo</th><th scope=\"col\">Kimlik</th><th scope=\"col\">Uçlar (bileşen)</th></tr></thead><tbody><tr><td data-etiket=\"Kablo\">1. I2C kablosu</td><td data-etiket=\"Kimlik\"><code>i2c_1</code></td><td data-etiket=\"Uçlar (bileşen)\"><code>kart</code>, <code>m20</code></td></tr><tr><td data-etiket=\"Kablo\">2. I2C kablosu</td><td data-etiket=\"Kimlik\"><code>i2c_2</code></td><td data-etiket=\"Uçlar (bileşen)\"><code>m20</code>, <code>m26</code></td></tr><tr><td data-etiket=\"Kablo\">Y kablo, kırmızı DuPont teli</td><td data-etiket=\"Kimlik\"><code>y_kablo_vm</code></td><td data-etiket=\"Uçlar (bileşen)\"><code>m20</code></td></tr><tr><td data-etiket=\"Kablo\">Y kablo, öbür DuPont teli</td><td data-etiket=\"Kimlik\"><code>y_kablo_gnd</code></td><td data-etiket=\"Uçlar (bileşen)\"><code>m20</code></td></tr><tr><td data-etiket=\"Kablo\">Y kablo, USB-C kolu</td><td data-etiket=\"Kimlik\"><code>y_kablo_usbc</code></td><td data-etiket=\"Uçlar (bileşen)\"><code>usb_fis</code></td></tr><tr><td data-etiket=\"Kablo\">Y kablo, USB-A kolu</td><td data-etiket=\"Kimlik\"><code>y_kablo_usba</code></td><td data-etiket=\"Uçlar (bileşen)\"><code>powerbank</code></td></tr><tr><td data-etiket=\"Kablo\">Motor teli, kırmızı</td><td data-etiket=\"Kimlik\"><code>motor_kablosu_kirmizi</code></td><td data-etiket=\"Uçlar (bileşen)\"><code>motor</code>, <code>m20</code></td></tr><tr><td data-etiket=\"Kablo\">Motor teli, siyah</td><td data-etiket=\"Kimlik\"><code>motor_kablosu_siyah</code></td><td data-etiket=\"Uçlar (bileşen)\"><code>motor</code>, <code>m20</code></td></tr></tbody></table>"
   },
   "sorun_giderme": {
    "baslik": "Sorun giderme",
    "html": "<table class=\"kart\"><thead><tr><th scope=\"col\">Belirti</th><th scope=\"col\">Neden olabilir</th><th scope=\"col\">Ne yap</th></tr></thead><tbody><tr><td data-etiket=\"Belirti\">Kolu sonuna kadar ittiğin hâlde kanat dönmüyor ya da çok yavaş sürünüyor</td><td data-etiket=\"Neden olabilir\">1) Güç gelmiyor. 2) Bir kablo gevşek. 3) Motor %20&#x27;de kalkamıyor: %20 küçük bir hız (hesaba göre döner de dönmeyebilir de; ölçülmedi)</td><td data-etiket=\"Ne yap\">Kolu bırak. 1) USB-A powerbank&#x27;ta mı, powerbank açık mı bak. 2) USB-A&#x27;yı çek, VM/GND ve AO vidalarına bak. 3) Öğretmenine söyle. Öğretmen <code>kod/kalkisTesti/kalkisTesti.ino</code>&#x27;yu yükler: motor %1&#x27;den %20&#x27;ye her 2 saniyede 1 artar, kanadın ilk döndüğü yüzde not edilir. Seri Monitör olmadan ölçme yolu çizimin üst açıklamasında. %20&#x27;de de dönmüyorsa maxHiz kararı öğretmenindir. <code>maxHiz</code>&#x27;i kendin değiştirme</td></tr><tr><td data-etiket=\"Belirti\">Kanat istediğin yönün tersine dönüyor</td><td data-etiket=\"Neden olabilir\">Motor tellerinin AO&#x27;daki sırası</td><td data-etiket=\"Ne yap\">Önce USB-A&#x27;yı çek. AO&#x27;daki kırmızı ile siyah jumper&#x27;ı yer değiştir. Hangi yönün &quot;ileri&quot; olacağı tasarımda sabit değil. Bir kez seç, hep öyle kalsın</td></tr><tr><td data-etiket=\"Belirti\">Kolu ileri-geri itince değil, yana itince dönüyor</td><td data-etiket=\"Neden olabilir\">Kumanda kolunun Y ekseninin kart üstündeki yönü tasarımda varsayıldı (ölçülmedi)</td><td data-etiket=\"Ne yap\">Öğretmenine söyle. Ölçüm bunu doğrularsa kolu kullanırken modelin solunda oturulur</td></tr><tr><td data-etiket=\"Belirti\">Seri Monitör&#x27;de her saniye motor sürücü ya da kumanda kolu için &quot;bulunamadi&quot; / &quot;basarisiz&quot; yazısı; kanat hiç tepki vermiyor</td><td data-etiket=\"Neden olabilir\">I2C kablosu çıkık ya da ters zincir</td><td data-etiket=\"Ne yap\">USB-A&#x27;yı çek. Fişleri sırayla kontrol et: kart → M20&#x27;nin ön soketi, M20&#x27;nin arka soketi → M26. Fişler soketine tam girmeli. Kod her saniye yeniden dener; fiş oturunca kendiliğinden devam eder (USB-A çekili kalsın). Yine de olmazsa kartı yeniden başlat (gücü çek-tak)</td></tr><tr><td data-etiket=\"Belirti\">Kanat birden durdu, kol tepki vermiyor; Seri Monitör bağlıysa <code>Y: 0</code> yazıyor</td><td data-etiket=\"Neden olabilir\">Kumanda kablosu (I2C) çıkmış: kütüphane kolu 0 okur, kod bu durumda motoru durdurur</td><td data-etiket=\"Ne yap\">USB-A fişini powerbank&#x27;tan çek. I2C fişlerini tak, sonra USB-A&#x27;yı yeniden tak</td></tr><tr><td data-etiket=\"Belirti\">Kanat sen kolu itmeden kendi kendine dönmeye başlıyor</td><td data-etiket=\"Neden olabilir\">Kumanda kablosu (I2C) çıkmış olabilir. Kod bu durumda motoru durdurmalı (denenmedi); kanat dönüyorsa kartta eski kod olabilir</td><td data-etiket=\"Ne yap\">Hemen USB-A fişini powerbank&#x27;tan çek. Sonra I2C fişlerine bak ve öğretmenine söyle</td></tr><tr><td data-etiket=\"Belirti\">Rüzgâr modu topuza basınca değil bırakınca açılıyor, hiç açılmıyor ya da kendiliğinden açık başlıyor</td><td data-etiket=\"Neden olabilir\">Düğme basılıyken 1 vermesi bekleniyor, ölçülmedi. Değer ters olabilir</td><td data-etiket=\"Ne yap\">Seri Monitör&#x27;de &quot;Mod&quot; yazısına bak ve öğretmenine söyle. Koddaki düğme karşılaştırması ters çevrilir</td></tr><tr><td data-etiket=\"Belirti\">Kolu itince kanat dönmüyor ve kartın küçük güç ışığı sönük; ya da kanat birden duruyor</td><td data-etiket=\"Neden olabilir\">Powerbank kendini kapatmış olabilir. Kol uzun süre ortada kalınca sistem çok az akım çeker; çoğu powerbank o zaman yarım dakika kadar sonra kapanır (hesap, ölçülmedi)</td><td data-etiket=\"Ne yap\">Öğretmenine söyle. Powerbank&#x27;ın düğmesine bir kez bas ya da USB-A fişini çıkarıp yeniden tak. Kaç saniyede kapandığını not et</td></tr><tr><td data-etiket=\"Belirti\">Kanat dönmüyor ama motor vınlıyor ya da ısınıyor</td><td data-etiket=\"Neden olabilir\">Motor kalkamıyor; dönmeden akım çeker ve ısınır (hesap, ölçülmedi)</td><td data-etiket=\"Ne yap\">Kolu 10 saniyeden uzun itme, bırak. Rüzgâr modundaysan topuza bas, kol moduna dön, kolu bırak. Motor elle tutulamayacak kadar ısındıysa USB-A&#x27;yı çek ve öğretmenine söyle</td></tr><tr><td data-etiket=\"Belirti\">Model kolu iterken kayıyor ya da kendi çevresinde dönüyor</td><td data-etiket=\"Neden olabilir\">Model hafif (≈ 177 g)</td><td data-etiket=\"Ne yap\">Öbür elinle kumanda modülünün kenarını (kırmızı ara parçayı) masaya bastır; powerbank fişine dokunma. Modeli ve powerbank&#x27;ı masanın kenarından uzak tut</td></tr><tr><td data-etiket=\"Belirti\">Hışırtı var, kanat yavaşlıyor</td><td data-etiket=\"Neden olabilir\">Burç motora sürtüyor</td><td data-etiket=\"Ne yap\">USB-A&#x27;yı çek, burcu dişliye doğru geri çek</td></tr><tr><td data-etiket=\"Belirti\">Y kablonun USB-A kolu çataldan çıkmış</td><td data-etiket=\"Neden olabilir\">Powerbank çekildi ya da kaydı</td><td data-etiket=\"Ne yap\">USB-A&#x27;yı çek, kolu çatalın iki piminin arasına geri bastır. Powerbank&#x27;ı kablosundan çekme</td></tr><tr><td data-etiket=\"Belirti\">Model devrildi</td><td data-etiket=\"Neden olabilir\">—</td><td data-etiket=\"Ne yap\">Önce USB-A fişini powerbank&#x27;tan çek, sonra modeli kaldır</td></tr></tbody></table>"
   }
  },
  "kurarken_dene_baslik": "Kurarken dene",
  "kurarken_dene_ekran": {
   "malzemeler": "<table class=\"kart\"><thead><tr><th scope=\"col\">Deneme</th><th scope=\"col\">Ne zaman</th><th scope=\"col\">Nasıl</th><th scope=\"col\">Beklenen</th></tr></thead><tbody><tr><td data-etiket=\"Deneme\">Motor deliği</td><td data-etiket=\"Ne zaman\">Adım 0</td><td data-etiket=\"Nasıl\">yazılı yüzde artı yuvanın yanındaki deliğe 2780&#x27;i dibine kadar it, dışarıda kalanı ölç</td><td data-etiket=\"Beklenen\">≈ 9 mm: derin, tasarım bunu varsayar. ≈ 12 mm: sığ, öğretmene söyle</td></tr></tbody></table>",
   "kodu-yukle": "<table class=\"kart\"><thead><tr><th scope=\"col\">Deneme</th><th scope=\"col\">Ne zaman</th><th scope=\"col\">Nasıl</th><th scope=\"col\">Beklenen</th></tr></thead><tbody><tr><td data-etiket=\"Deneme\">Kol yönü</td><td data-etiket=\"Ne zaman\">Kodu yükle</td><td data-etiket=\"Nasıl\">Seri Monitör açıkken kolu kanatlara doğru it, sonra kendine çek</td><td data-etiket=\"Beklenen\">Y değeri bir yönde büyür (≈ 765&#x27;e), öbür yönde küçülür (≈ 250&#x27;ye), bırakınca ≈ 505–512&#x27;ye döner. Yalnız yana itince değişiyorsa &quot;Sorun giderme&quot;</td></tr></tbody></table>",
   "dene": "<table class=\"kart\"><thead><tr><th scope=\"col\">Deneme</th><th scope=\"col\">Ne zaman</th><th scope=\"col\">Nasıl</th><th scope=\"col\">Beklenen</th></tr></thead><tbody><tr><td data-etiket=\"Deneme\">Kalkış (öğretmen)</td><td data-etiket=\"Ne zaman\">Dene</td><td data-etiket=\"Nasıl\"><code>kod/kalkisTesti/kalkisTesti.ino</code> ile</td><td data-etiket=\"Beklenen\">kanadın ilk döndüğü hız %20 ya da altında. Dönmüyorsa &quot;Sorun giderme&quot;</td></tr></tbody></table>"
  }
 },
 "atif_html": "<ul><li>Tasarım: bu yel değirmeni bu ders için tasarlandı.</li><li>Y kablo, tabla, basılı ara parça ve kart yerleşimi Deneyap robot aracının kurulum kılavuzundan uyarlandı.</li></ul>",
 "atif_ogretmen_html": "<ul><li>Öğretmen için: tasarım biçimi ve sürümü (yel-tasarim-1, sürüm 11). Bütün ölçüler tek dosyada: <code>tasarim/tasarim.json</code>; nedenleri <code>tasarim/tasarim-notu.md</code>&#x27;de (parça listesindeki &quot;elde var mı&quot; bilgisi §3&#x27;ten). Kesin bilgiler <code>reports/F1-ozet.md</code>, araç kılavuzunun verisi <code>arac_prototip/kilavuz-veri.js</code>.</li><li>LEGO parça biçimleri: LDraw resmî parça kütüphanesi (LDraw.org Parts Library, güncelleme 2026-10, https://library.ldraw.org), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/); 2780, 41239, 32526 ve 3649 numaralı parçaların dosyaları ayrıca CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/). Değiştirildi: milimetreye ölçeklendi, eksenleri çevrildi, üçgenlere bölündü, normaller hesaplandı; özgün dosyaların değişiklik geçmişi LDraw kütüphanesindedir. LEGO® ve Technic, bu çalışmayı desteklemeyen, yetkilendirmeyen ve onaylamayan LEGO Group şirketlerinin ticari markalarıdır. LDraw™, James Jessiman mirasının sahip olduğu ve lisansladığı ticari markadır.</li><li>Bu çalışma bağımsız bir eğitim çalışmasıdır; Deneyap ya da T3 Vakfı tarafından hazırlanmamış, onaylanmamıştır. &quot;Deneyap&quot; ve &quot;Deneyap Kart&quot; adları üzerindeki haklar sahiplerinindir.</li></ul>"
};
