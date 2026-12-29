// Stellwerte zum Anpassen. Nach einer Änderung die Seite neu laden
export const einstellungen={
  // F und V: die oberen Schneidezähne liegen auf der eingerollten Unterlippe (mouthRollLower)
  fv:{
    an:true,          // false: Verhalten wie früher
    steigung:.263,    // so viel jawOpen braucht volles mouthRollLower, am Netz ausgemessen
    versatz:-.067,    // Kontakt bei Rolle 0: negativ, weil die Lippe in Ruhe unter der Zahnkante liegt
    druck:.125,       // wie weit die Lippe weich gegen die Zähne drückt. 0: berührt nur, größer: Zähne liegen weiter auf der Lippe
    spiel:.04         // so viel weiter darf der Kiefer beim gesprochenen F höchstens offen sein, sonst entsteht eine Lücke
  },
  // Live-Übertragung von der Kamera
  live:{
    fv:1,             // F und V im Bild erkennen: obere Zähne sichtbar, Kiefer fast zu. 0: aus
    fvKiefer:[.045,.085], // bis hier gilt der Kiefer als zu, ab hier sicher als offen
    ton:0,            // nur auf Wunsch: läuft das Mikrofon mit, liefert es F/V, S/Sch, M/B/P und die Zunge bei L, N, D, T. 0: nur Kamera
    gitter:{an:true,staerke:1,quer:1.5,form:.45,grenze:22}, // Lippengitter: folgt 40 Punkten rund um deinen Mund. staerke 1 = wie bei dir, quer verstärkt links/rechts, weil die Erkennung das dämpft, grenze in 0,34 mm
    schliessen:1,     // geschlossener Mund: 1 ganz dicht
    grenzen:{mouthStretch:1.15,mouthSmile:.9,mouthLowerDown:1.4,mouthUpperUp:1.1,mouthFunnel:1,mouthPucker:1,rund:1,spitz:1,kuss:1,mouthRollLower:1,tongueUp:.75,tongueVor:1,tongueOut:1,biss:1,breite:1.45},
    traegheit:1       // 1 normal, größer ist ruhiger, kleiner ist schneller
  },
  // Mund in Ruhe
  ruhe:{
    schliessen:1,     // 1: ganz zu, 0: leicht offen wie im Netz
    nach:.22,         // Sekunden Stille, bis er zugeht. Kurze Pausen beim Sprechen bleiben offen
    dauer:.16         // Sekunden, die das Schließen etwa braucht
  },
  // Mundraum hinter den Zähnen
  mundraum:{
    an:true,                    // false: fast schwarz wie früher
    vorn:'#a84a4a',             // Schleimhaut direkt hinter der Lippe
    mitte:'#983a3d',            // Gaumen und Wangen
    rachen:'#5a1c20',           // ganz hinten
    glanz:.5,                   // Feuchtigkeit, 0 bis 1
    zahnhelle:.90               // Zähne: 1 wie gemalt, kleiner ist ruhiger
  },
  // Mundstellung je Laut
  laute:{
    a:{jawOpen:.74,mouthStretch:.10,mouthLowerDown:.30,mouthUpperUp:.15},
    e:{jawOpen:.42,mouthStretch:.30,mouthSmile:.16,mouthLowerDown:.32,mouthUpperUp:.20,cheekSquint:.10},
    i:{jawOpen:.15,mouthStretch:.46,mouthSmile:.30,mouthLowerDown:.32,mouthUpperUp:.22,cheekSquint:.16},
    o:{rund:.88,jawOpen:.02},
    u:{spitz:.98},
    mbp:{mouthClose:1},
    s:{biss:.80,tongueUp:.10,jawOpen:.05,mouthStretch:.34,mouthSmile:.10,mouthLowerDown:.46,mouthUpperUp:.24},
    th:{tongueVor:.60,jawOpen:.16,mouthStretch:.12,mouthLowerDown:.26},
    dt:{tongueUp:.36,jawOpen:.17,mouthStretch:.14,mouthLowerDown:.26,mouthUpperUp:.08},
    f:{jawOpen:.03,mouthRollLower:1,mouthUpperUp:.35},
    k:{jawOpen:.28,mouthStretch:.14,mouthLowerDown:.20},
    nl:{tongueUp:.38,jawOpen:.20,mouthStretch:.10,mouthLowerDown:.22,mouthUpperUp:.06},
    r:{jawOpen:.24,mouthFunnel:.24,mouthPucker:.12},
    sch:{biss:.70,jawOpen:.07,mouthFunnel:.95,mouthLowerDown:.12},
    pause:{},
    schwa:{jawOpen:.26,mouthStretch:.10,mouthLowerDown:.15},
    oe:{rund:.55,spitz:.32,jawOpen:.05}
  },
  // Obergrenzen beim Sprechen, damit sich nichts überdehnt
  grenzen:{mouthStretch:.75,mouthSmile:.60,mouthLowerDown:.75,mouthUpperUp:.55,mouthFunnel:1,mouthPucker:1,rund:1,spitz:1,mouthRollLower:1,tongueUp:.45,tongueVor:.65,biss:1,
    breite:1.05       // Summe aus Dehnen, Lächeln und Lachen am Mundwinkel
  },
  // Glättung in Sekunden: [hin, zurück]. Kleiner ist schneller
  glaettung:{kiefer:[.115,.13],lippen:[.045,.07],rundung:[.055,.075],verschluss:[.028,.05],zunge:[.050,.055]}
};
