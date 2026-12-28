/* Ana sayfadaki makineler. Yeni makine EN ÜSTE eklenir: ilk satır sayfada büyük görünür.
   ad: görünen ad | is: ne yaptığı, kısa | yer: sitesinin klasörü | renk: sari | buz | seftali | beyaz
   Resim: gorsel/<yer>.webp (ek-makineler-uretim\kapak.mjs + kapak.py) */
window.MAKINELER = {
  liste: [
    { ad: 'Yürüyen bant', is: 'Kutuyu taşır, sensör görünce durur.', yer: 'yuruyen-bant', renk: 'seftali' },
    { ad: 'İki katlı asansör', is: 'Düğmeye basınca kabin o kata gelir.', yer: 'asansor', renk: 'sari' },
    { ad: 'Otomatik bariyer', is: 'Araç yaklaşınca kolu kalkar.', yer: 'bariyer', renk: 'buz' },
    { ad: 'Güneş takipçisi', is: 'Işık hangi yandaysa oraya döner.', yer: 'gunes-takipcisi', renk: 'seftali' },
    { ad: 'Dönme dolap', is: 'Çark döner, kabinler hep dik kalır.', yer: 'donme-dolap', renk: 'sari' },
    { ad: 'Vinç', is: 'Yükü kaldırır, sağa sola çevirir.', yer: 'vinc', renk: 'seftali' },
    { ad: 'Yel değirmeni', is: 'Kumanda kolunu itince kanatları döner.', yer: 'yel-degirmeni', renk: 'buz' },
    { ad: 'Araç', is: 'Kumanda koluyla sürülür.', yer: 'arac', renk: 'sari' }
  ],
  sirada: null   // sonraki makine seçilince: { ad, is }
};
