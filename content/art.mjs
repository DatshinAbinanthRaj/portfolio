// Public-domain paintings and photographs from Wikimedia Commons used on the site.
// id -> public/art/<id>.webp. crop = relative box [x0, y0, x1, y1] taken before resizing.

export const art = [
  // section images
  { id: "frame", title: "David with the Head of Goliath-Caravaggio (1610).jpg", size: [1200, 1480], crop: [0, 0, 1, 1], position: "centre", tone: [1.16, 0.96], caption: "David with the Head of Goliath // Caravaggio, 1610" },
  { id: "story", title: "Ivan Constantinovich Aivazovsky - Battle of Çesme at Night.JPG", size: [1920, 1200], crop: [0, 0.18, 1, 0.9], position: "centre", tone: [0.7, 0.72], caption: "Battle of Chesma at Night // Ivan Aivazovsky, 1848" },
  // 10 project visuals, same order as work.projects (rendered by the refresh-art workflow)
  { id: "work-01", title: "Caravaggio (Michelangelo Merisi) - The Cardsharps - Google Art Project.jpg", size: [1200, 922], fetchWidth: 2400, crop: [0, 0.04, 1, 0.74], position: "centre", caption: "The Cardsharps // Caravaggio, 1594" },
  { id: "work-02", title: '"The School of Athens" by Raffaello Sanzio da Urbino.jpg', size: [1200, 922], fetchWidth: 2400, crop: [0.05, 0.12, 0.95, 0.78], position: "centre", caption: "The School of Athens // Raphael, 1511" },
  { id: "work-03", title: "Rembrandt - The Anatomy Lesson of Dr Nicolaes Tulp.jpg", size: [1200, 922], fetchWidth: 2400, crop: [0, 0.05, 1, 0.9], position: "centre", caption: "The Anatomy Lesson of Dr Nicolaes Tulp // Rembrandt, 1632" },
  { id: "work-04", title: "Saint Jerome Writing-Caravaggio (1605-6).jpg", size: [1200, 922], fetchWidth: 2400, crop: [0, 0.1, 1, 0.9], position: "centre", caption: "Saint Jerome Writing // Caravaggio, 1606" },
  { id: "work-05", title: "Caravaggio, Michelangelo Merisi da - The Calling of Saint Matthew - 1599-1600 (hi res).jpg", size: [1200, 922], fetchWidth: 2400, crop: [0, 0.3, 1, 0.92], position: "centre", caption: "The Calling of Saint Matthew // Caravaggio, 1600" },
  { id: "work-06", title: "Johannes Vermeer - The Astronomer - 1668.jpg", size: [1200, 922], fetchWidth: 2400, crop: [0, 0.12, 1, 0.72], position: "centre", caption: "The Astronomer // Johannes Vermeer, 1668" },
  { id: "work-07", title: "Jean-Leon Gerome Pollice Verso.jpg", size: [1200, 922], fetchWidth: 2400, crop: [0, 0.12, 1, 0.82], position: "centre", caption: "Pollice Verso // Jean-Léon Gérôme, 1872" },
  { id: "work-08", title: "The Night Watch - HD.jpg", size: [1200, 922], fetchWidth: 2400, crop: [0, 0.1, 1, 0.9], position: "centre", caption: "The Night Watch // Rembrandt, 1642" },
  { id: "work-09", title: "Wright of Derby, The Orrery.jpg", size: [1200, 922], fetchWidth: 2400, crop: [0, 0.08, 1, 0.9], position: "centre", caption: "A Philosopher Lecturing on the Orrery // Joseph Wright of Derby, 1766" },
  { id: "work-10", title: "An Experiment on a Bird in an Air Pump by Joseph Wright of Derby, 1768.jpg", size: [1200, 922], fetchWidth: 2400, crop: [0, 0.06, 1, 0.9], position: "centre", caption: "An Experiment on a Bird in the Air Pump // Joseph Wright of Derby, 1768" },
];
