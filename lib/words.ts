export const WORDS_BY_CATEGORY: Record<string, string[]> = {
  "Saker": [
    "Bil","Cykel","Stol","Bord","Dator","Mobil","Klocka","Bok","Penna","Glas",
    "Tallrik","Sked","Gaffel","Dörr","Fönster","Nyckel","Lampa","Säng","Kudde","Matta",
    "Spegel","Väska","Sko","Socka","Hatt","Kamera","TV","Kylskåp","Frys","Ugn",
    "Mikrovågsugn","Toalett","Dusch","Tvål","Borste","Tandkräm","Tandborste","Handduk","Sax","Lim",
    "Papper","Brev","Kortlek","Klockradio","Fjärrkontroll","Laddare","Batteri","Plånbok","Paraply","Stekpanna",
    "Kastrull","Kniv","Skruvmejsel","Spik","Skruv","Vattenkokare","Skrivare","Cykelhjälm","Ryggsäck","Fönsterkarm",
    "Planteringskruka","Fjäder","Kuddevara","Tändare","Stege","Käpp","Cementpåse","Fiskespö","Krocketklubba","Gummibåt",
    "Termos","Solglasögon","Klockarmband","Matlåda","Notbok","Mätsticka","Klocka vägg","Dricksglas","Korg","Prydnadssak",
    "Hammare","Lyktstolpe","Grill","Brandvarnare","Papperskorg","Batteriladdare","Väggkrok","Moppe","Sladd","Laddstation",
    "Vindrutetorkare","Kolsyrabubblare","Spis","Diskmaskin","Skohylla","Kattlåda","Hundkoppel","Leksak","Pussel","Soffbord"
  ],
  "Djur": [
    "Katt","Hund","Häst","Ko","Får","Get","Gris","Kanin","Kamel","Elefant",
    "Lejon","Tiger","Björn","Räv","Hare","Uggla","Falk","Svan","Anka","Gås",
    "Höns","Papegoja","Fisk","Haj","Delfin","Val","Bläckfisk","Krabba","Sköldpadda","Orm",
    "Groda","Fågel","Bi","Geting","Fluga","Myra","Spindel","Skata","Mås","Ekorre",
    "Igelkott","Råtta","Mus","Hamster","Duvor","Zebra","Känguru","Panda","Sjöhäst","Hummer",
    "Surikat","Albatross","Bison","Vildsvin","Älg","Ren","Myrslok","Ibis","Pelikán","Måsunge"
  ],
  "Yrken": [
    "Läkare","Sjuksköterska","Lärare","Brandman","Polis","Kock","Snickare","Elektriker","Rörmokare","Advokat",
    "Ingenjör","Programmerare","Journalist","Fotograf","Pilot","Busschaufför","Taxichaufför","Butiksbiträde","Barista","Designer",
    "Arkitekt","Målare","Sekreterare","Trädgårdsmästare","Vaktmästare","Musiker","Skådespelare","Dansare","Servitör","Biolog",
    "Säljare","Hemhjälp","Tandläkare","Apotekare","Kiropraktor","Bonde","Banvakt","Kurator","Konditor","Megafonist"
  ],
  "Handlingar": [
    "Springa","Hoppa","Sova","Äta","Dricka","Läsa","Skriva","Rita","Måla","Dansa",
    "Sjunga","Simma","Cykla","Köra","Hoppa rep","Klättra","Skratta","Gråta","Kasta","Fiska",
    "Jaga","Koka","Baka","Klappa","Prata","Viska","Vinka","Bygga","Riva","Rensa",
    "Sy","Sticka","Laga mat","Rensa löv","Bära","Hoppa hopprep","Vila","Gunga","Rensa disk","Plocka bär",
    "Skära","Blanda","Rulla","Knyta","Tvätta","Sopa","Dammsuga","Polera","Grilla","Skaka"
  ],
  "Platser": [
    "Skola","Park","Strand","Skog","Stad","Butik","Bibliotek","Museum","Flygplats","Station",
    "Restaurang","Kyrka","Sjukhus","Biograf","Teater","Berg","Sjön","Ö","Hamnen","Gata",
    "Torg","Slott","Garage","Trädgård","Fabrik","Skulpturpark","Lekplats","Skidbacke","Väg","Tunnel",
    "Café","Källare","Vind","Fabrikslokal","Stall","Lägerplats","Fjällstation","Promenadstig","Färja","Rondell"
  ],
  "Mat": [
    "Äpple","Banan","Apelsin","Smörgås","Pizza","Pasta","Ris","Sushi","Sallad","Köttbullar",
    "Pannkaka","Glass","Choklad","Kaka","Bröd","Smör","Ost","Yoghurt","Ägg","Korv",
    "Hamburgare","Soppa","Te","Kaffe","Juice","Vin","Öl","Chips","Paj","Müsli",
    "Tonfisk","Lax","Sill","Räkor","Kebab","Falafel","Bulgur","Couscous","Nudlar","Pesto"
  ]
};

export const ALL_WORDS: { word: string; category: string }[] = Object.entries(WORDS_BY_CATEGORY)
  .flatMap(([category, list]) => list.map((w) => ({ word: w, category })));

export const TOTAL_WORDS = ALL_WORDS.length;
