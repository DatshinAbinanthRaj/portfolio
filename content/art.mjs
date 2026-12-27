// Public-domain paintings from Wikimedia Commons used on the site.
// id -> public/art/<id>.webp. crop = relative box [x0, y0, x1, y1] taken before resizing.
const card = { size: [400, 560], fetchWidth: 960, position: "attention", quality: 78 };

export const art = [
  // section images
  { id: "frame", title: "David with the Head of Goliath-Caravaggio (1610).jpg", size: [1200, 1400], crop: [0, 0, 1, 0.82], position: "top", caption: "David with the Head of Goliath // Caravaggio, 1610" },
  { id: "sprint-1", title: "Caravaggio, Michelangelo Merisi da - The Calling of Saint Matthew - 1599-1600 (hi res).jpg", size: [1600, 760], crop: [0, 0.3, 1, 0.92], position: "centre", caption: "The Calling of Saint Matthew // Caravaggio, 1600" },
  { id: "sprint-2", title: "Saint Jerome Writing-Caravaggio (1605-6).jpg", size: [1600, 760], crop: [0, 0.1, 1, 0.9], position: "centre", caption: "Saint Jerome Writing // Caravaggio, 1606" },
  { id: "sprint-3", title: "Jean-Leon Gerome Pollice Verso.jpg", size: [1600, 760], crop: [0, 0.12, 1, 0.82], position: "centre", caption: "Pollice Verso // Jean-Léon Gérôme, 1872" },
  { id: "sprint-4", title: "Caravaggio (Michelangelo Merisi) - The Cardsharps - Google Art Project.jpg", size: [1600, 760], crop: [0, 0.04, 1, 0.74], position: "centre", caption: "The Cardsharps // Caravaggio, 1594" },
  { id: "story", title: "Ivan Constantinovich Aivazovsky - Battle of Çesme at Night.JPG", size: [1920, 1200], crop: [0, 0.18, 1, 0.9], position: "centre", tone: [0.92, 1.05], caption: "Battle of Chesma at Night // Ivan Aivazovsky, 1848" },
  { id: "avatar", title: "Rembrandt van Rijn - Self-Portrait - Google Art Project.jpg", size: [160, 160], crop: [0.3, 0.1, 0.74, 0.46], position: "centre", grey: true, caption: "Self-Portrait // Rembrandt, 1659" },
  // 17 work-rule hover cards (same order as rules.list)
  { id: "rule-01", title: "Johannes Vermeer - The Geographer - Google Art Project.jpg", ...card, caption: "The Geographer // Vermeer, 1669" },
  { id: "rule-02", title: "Rembrandt - The Anatomy Lesson of Dr Nicolaes Tulp.jpg", ...card, caption: "The Anatomy Lesson // Rembrandt, 1632" },
  { id: "rule-03", title: "Joseph Wright of Derby - Philosopher giving a lecture on the orrery - Google Art Project.jpg", ...card, caption: "A Philosopher Lecturing on the Orrery // Wright of Derby, 1766" },
  { id: "rule-04", title: "Jan Vermeer - The Art of Painting - Google Art Project.jpg", ...card, caption: "The Art of Painting // Vermeer, 1668" },
  { id: "rule-05", title: "Massysm Quentin — The Moneylender and his Wife — 1514.jpg", ...card, caption: "The Moneylender and his Wife // Quentin Matsys, 1514" },
  { id: "rule-06", title: "Hans Holbein the Younger - The Ambassadors - Google Art Project.jpg", ...card, caption: "The Ambassadors // Hans Holbein, 1533" },
  { id: "rule-07", title: "Adolph Menzel - Eisenwalzwerk - Google Art Project.jpg", ...card, caption: "The Iron Rolling Mill // Adolph Menzel, 1875" },
  { id: "rule-08", title: "The Nightwatch by Rembrandt - Rijksmuseum.jpg", ...card, caption: "The Night Watch // Rembrandt, 1642" },
  { id: "rule-09", title: "Rembrandt - De Staalmeesters- het college van staalmeesters (waardijns) van het Amsterdamse lakenbereidersgilde - Google Art Project.jpg", ...card, caption: "The Syndics of the Drapers' Guild // Rembrandt, 1662" },
  { id: "rule-10", title: "Joseph Wright of Derby The Alchemist.jpg", ...card, caption: "The Alchemist // Wright of Derby, 1771" },
  { id: "rule-11", title: "Johannes Vermeer - The Astronomer - 1668.jpg", ...card, caption: "The Astronomer // Vermeer, 1668" },
  { id: "rule-12", title: "Georges de La Tour - The Cheat with the Ace of Clubs - Google Art Project.jpg", ...card, caption: "The Cheat with the Ace of Clubs // Georges de La Tour, 1630s" },
  { id: "rule-13", title: "Gustave Caillebotte-Floor-scrapers (1876).jpg", ...card, caption: "The Floor Scrapers // Gustave Caillebotte, 1875" },
  { id: "rule-14", title: "Jean-François Millet - Gleaners - Google Art Project 2.jpg", ...card, caption: "The Gleaners // Jean-François Millet, 1857" },
  { id: "rule-15", title: "The Potato Eaters - Vincent Van Gogh.jpg", ...card, caption: "The Potato Eaters // Vincent van Gogh, 1885" },
  { id: "rule-16", title: "Rembrandt van Rijn - Self-Portrait - Google Art Project.jpg", ...card, caption: "Self-Portrait // Rembrandt, 1659" },
  { id: "rule-17", title: "Las Meninas, by Diego Velázquez, from Prado in Google Earth.jpg", ...card, caption: "Las Meninas // Diego Velázquez, 1656" },
];
