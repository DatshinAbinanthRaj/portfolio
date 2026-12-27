// Public-domain paintings and photographs from Wikimedia Commons used on the site.
// id -> public/art/<id>.webp. crop = relative box [x0, y0, x1, y1] taken before resizing.
const card = { size: [400, 560], fetchWidth: 960, crop: [0.06, 0.06, 0.94, 0.94], position: "attention", quality: 78 };

export const art = [
  // section images
  { id: "frame", title: "David with the Head of Goliath-Caravaggio (1610).jpg", size: [1200, 1400], crop: [0, 0, 1, 0.82], position: "top", caption: "David with the Head of Goliath // Caravaggio, 1610" },
  { id: "sprint-1", title: "Caravaggio, Michelangelo Merisi da - The Calling of Saint Matthew - 1599-1600 (hi res).jpg", size: [1600, 760], crop: [0, 0.3, 1, 0.92], position: "centre", caption: "The Calling of Saint Matthew // Caravaggio, 1600" },
  { id: "sprint-2", title: "Saint Jerome Writing-Caravaggio (1605-6).jpg", size: [1600, 760], crop: [0, 0.1, 1, 0.9], position: "centre", caption: "Saint Jerome Writing // Caravaggio, 1606" },
  { id: "sprint-3", title: "Jean-Leon Gerome Pollice Verso.jpg", size: [1600, 760], crop: [0, 0.12, 1, 0.82], position: "centre", caption: "Pollice Verso // Jean-Léon Gérôme, 1872" },
  { id: "sprint-4", title: "Caravaggio (Michelangelo Merisi) - The Cardsharps - Google Art Project.jpg", size: [1600, 760], crop: [0, 0.04, 1, 0.74], position: "centre", caption: "The Cardsharps // Caravaggio, 1594" },
  { id: "story", title: "Ivan Constantinovich Aivazovsky - Battle of Çesme at Night.JPG", size: [1920, 1200], crop: [0, 0.18, 1, 0.9], position: "centre", tone: [0.7, 0.72], caption: "Battle of Chesma at Night // Ivan Aivazovsky, 1848" },
  { id: "avatar", title: "Rembrandt van Rijn - Self-Portrait - Google Art Project.jpg", size: [160, 160], crop: [0.3, 0.1, 0.74, 0.46], position: "centre", grey: true, caption: "Self-Portrait // Rembrandt, 1659" },
  // 17 work-rule hover cards: public-domain documentary photographs (US Farm Security Administration /
  // Office of War Information collection, Library of Congress, via Wikimedia Commons). Same order as rules.list.
  { id: "rule-01", title: "Laboratory worker at the research laboratory at the C & NW RR 1a34613v.jpg", ...card, caption: "Research laboratory // Jack Delano, FSA/OWI" },
  { id: "rule-02", title: "The metallurgical laboratory of Republic Steel entirely manned by women. 8d18005v.jpg", ...card, caption: "Metallurgical laboratory // Marjory Collins, FSA/OWI" },
  { id: "rule-03", title: "Inspector on the final assembly line of Bell Airacobras 8d18340v.jpg", ...card, caption: "Final-line inspector // Marjory Collins, FSA/OWI" },
  { id: "rule-04", title: "Drafting class at the Armstrong Technical High School8d20247v.jpg", ...card, caption: "Drafting class // Marjory Collins, FSA/OWI" },
  { id: "rule-05", title: "Gauge inspectors at the Animal Trap Company. 8d23621v.jpg", ...card, caption: "Gauge inspectors // Marjory Collins, FSA/OWI" },
  { id: "rule-06", title: "Testing small diameter, high-speed twist drills 8b07335v.jpg", ...card, caption: "Testing twist drills // Ann Rosener, FSA/OWI" },
  { id: "rule-07", title: "Women aircraft workers. 8b02918v.jpg", ...card, caption: "Aircraft workers // David Bransby, FSA/OWI" },
  { id: "rule-08", title: "Hundreds of gears pass through the expert hands 8e11113v.jpg", ...card, caption: "Gear inspection // Ann Rosener, FSA/OWI" },
  { id: "rule-09", title: "A secretary in the United States Office of Emergency Management8d14063v.jpg", ...card, caption: "Office records // Marjory Collins, FSA/OWI" },
  { id: "rule-10", title: "Transfusion donor bottles, Baxter Lab., Glenview, Ill.1a34971v.jpg", ...card, caption: "Laboratory testing // Howard R. Hollem, FSA/OWI" },
  { id: "rule-11", title: "African American woman during World War II reconditioning used spark plugs for reuse in testing airplane motors 8e11107v (cropped).jpg", ...card, caption: "Reconditioning spark plugs // Ann Rosener, FSA/OWI" },
  { id: "rule-12", title: "She used to be a librarian, now she inspects aircraft parts 8e11109v.jpg", ...card, caption: "Parts inspector // Ann Rosener, FSA/OWI" },
  { id: "rule-13", title: "An upgrading class for employees. 8d18373v.jpg", ...card, caption: "Upgrading class // Marjory Collins, FSA/OWI" },
  { id: "rule-14", title: "Woman machinist, Douglas Aircraft Company 1a35355v.jpg", ...card, caption: "Machinist // Alfred T. Palmer, FSA/OWI" },
  { id: "rule-15", title: "Students in the hallway of the Library of Congress8d23160v.jpg", ...card, caption: "Library of Congress // Marjory Collins, FSA/OWI" },
  { id: "rule-16", title: "Students in the patio of the Pan-American Union8d23162v.jpg", ...card, caption: "Students // Marjory Collins, FSA/OWI" },
  { id: "rule-17", title: "It there's the slightest flaw in any of these airplane motor parts 8b07356v.jpg", ...card, caption: "Motor-parts inspection // Ann Rosener, FSA/OWI" },
];
