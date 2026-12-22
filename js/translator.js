/* ============================================
   MazeGenerator.com — Système bilingue FR/EN
   ============================================ */

const lang = {
  fr: {
    /* Header / Nav */
    'site-title': 'Générateur de Labyrinthe Gratuit — Créer, Résoudre et Imprimer en Ligne',
    'nav-home': 'Accueil',
    'nav-printable': 'Labyrinthes à imprimer',
    'nav-solver': 'Solveur',
    'nav-guide': 'Guide',
    'nav-blog': 'Blog',
    'lang-fr': 'FR',
    'lang-en': 'EN',

    /* Hero */
    'hero-title': 'Générateur de Labyrinthes',
    'hero-subtitle': 'Créez, explorez et résolvez des labyrinthes infinis — directement dans votre navigateur.',

    /* Generator */
    'gen-title': 'Générateur',
    'gen-subtitle': 'Paramètres du labyrinthe',
    'gen-label-size': 'Taille',
    'gen-label-difficulty': 'Difficulté',
    'gen-easy': 'Facile',
    'gen-medium': 'Moyen',
    'gen-hard': 'Difficile',
    'gen-label-shape': 'Forme',
    'gen-square': 'Carré',
    'gen-hexagonal': 'Hexagonal',
    'gen-label-solution': 'Afficher la solution',
    'gen-btn-generate': 'Générer',
    'gen-btn-export': 'Exporter en PNG',
    'gen-btn-reset': 'Réinitialiser',
    'gen-placeholder': 'Ajustez les paramètres et cliquez sur Générer',
    'gen-generating': 'Génération en cours…',
    'ad-label': 'Publicité',

    /* How-to */
    'howto-title': 'Comment créer un labyrinthe',
    'howto-subtitle': 'Suivez ces étapes simples',
    'howto-step1': 'Définir la taille',
    'howto-step1-desc': 'Utilisez le curseur pour choisir de 5×5 à 50×50.',
    'howto-step2': 'Choisir la difficulté',
    'howto-step2-desc': 'Sélectionnez Facile, Moyen ou Difficile.',
    'howto-step3': 'Afficher la solution',
    'howto-step3-desc': 'Optionnellement, affichez le chemin de solution.',
    'howto-step4': 'Générer & exporter',
    'howto-step4-desc': 'Cliquez sur Générer, puis Exporter PNG.',

    /* FAQ */
    'faq-title': 'Foire Aux Questions',
    'faq-q1': 'Le générateur de labyrinthes est-il vraiment gratuit ?',
    'faq-q1-a': 'Oui, 100 % gratuit. Pas d\u2019inscription, pas de limites, pas de frais cachés.',
    'faq-q2': 'Quelles tailles de labyrinthe sont disponibles ?',
    'faq-q2-a': 'De 5×5 à 50×50. Ajustez le curseur à la taille souhaitée.',
    'faq-q3': 'Puis-je imprimer les labyrinthes que je crée ?',
    'faq-q3-a': 'Oui, utilisez Exporter PNG pour télécharger en image, puis imprimez. Ou visitez Labyrinthes à imprimer.',
    'faq-q4': 'Est-ce que chaque labyrinthe a une solution ?',
    'faq-q4-a': 'Oui, chaque labyrinthe a exactement une solution garantie.',

    /* Guide */
    'guide-cta': '📖 Lisez notre guide complet :',
    'guide-link': 'Comment créer des labyrinthes →',
    'guide-link-fr': 'Comment créer des labyrinthes →',

    /* Printable */
    'print-title': 'Labyrinthes à Imprimer',
    'print-subtitle': 'Générez des labyrinthes prêts à imprimer pour les enfants et les adultes.',
    'print-grid-label': 'Labyrinthes par page',
    'print-one': '1 par page',
    'print-four': '4 par page',
    'print-nine': '9 par page',
    'print-difficulty': 'Difficulté',
    'print-btn-generate': 'Générer',
    'print-btn-print': 'Imprimer (Ctrl+P)',
    'print-placeholder': 'Choisissez vos options et générez',
    'print-hint': 'Conseil : utilisez Ctrl+P (Cmd+P sur Mac) puis sélectionnez "Enregistrer en PDF" pour obtenir un fichier PDF prêt à imprimer.',

    /* Solver */
    'solver-title': 'Solveur de Labyrinthe',
    'solver-subtitle': 'Téléchargez une image de labyrinthe ou dessinez-en un et trouvez la solution.',
    'solver-upload-hint': 'Téléchargez une image de labyrinthe (PNG/JPG) :',
    'solver-upload-sub': 'PNG, JPG ou WebP — jusqu\u2019à 10 Mo',
    'solver-or': 'ou',
    'solver-draw': 'Dessiner un labyrinthe',
    'solver-btn-solve': 'Résoudre',
    'solver-btn-clear': 'Effacer',
    'solver-result-title': 'Solution',
    'solver-result-path': 'Longueur du chemin',
    'solver-result-no-path': 'Aucun chemin trouvé',
    'solver-error-upload': 'Veuillez télécharger une image',
    'solver-error-format': "Format d'image non supporté",

    /* Legal */
    'privacy-title': 'Politique de Confidentialité',
    'terms-title': "Conditions d'Utilisation",
    'contact-title': 'Contact',
    'last-updated': 'Dernière mise à jour :',
    'legal-contact-email': 'contact@maze-creator.com',
    'legal-contact-address': '123 Rue des Labyrinthes, 75001 Paris, France',

    /* Blog */
    'blog-title': 'Blog — Astuces, Histoire & Guides du Générateur de Labyrinthes | Maze Creator',
    'blog-heading': 'Blog Maze Creator',
    'blog-subtitle': 'Astuces, guides et histoires sur les labyrinthes.',
    'blog-read-more': 'Lire la suite →',
    'blog-meta-date-dec': 'Décembre 2026',
    'blog-meta-7min': '7 min de lecture',
    'blog-meta-8min': '8 min de lecture',
    'blog-post1-title': 'Comment résoudre n\'importe quel labyrinthe : stratégies et astuces',
    'blog-post1-excerpt': 'Maîtrisez la résolution de labyrinthes avec des stratégies éprouvées : règle de la main droite, remplissage des impasses, algorithme de Pledge, et plus.',
    'blog-post1-title-fr': 'Comment résoudre n\'importe quel labyrinthe : stratégies et astuces',
    'blog-post1-excerpt-fr': 'Maîtrisez la résolution de labyrinthes avec des stratégies éprouvées : règle de la main droite, remplissage des impasses, algorithme de Pledge, et plus.',
    'blog-post2-title': 'L\'histoire des labyrinthes : de la mythologie antique aux puzzles modernes',
    'blog-post2-excerpt': 'Explorez l\'histoire fascinante des labyrinthes : du mythe grec du Minotaure aux cathédrales médiévales, des jardins de la Renaissance aux générateurs numériques.',
    'blog-post2-title-fr': 'L\'histoire des labyrinthes : de la mythologie antique aux puzzles modernes',
    'blog-post2-excerpt-fr': 'Explorez l\'histoire fascinante des labyrinthes : du mythe grec du Minotaure aux cathédrales médiévales, des jardins de la Renaissance aux générateurs numériques.',

    /* Footer */
    'footer-tools': 'Outils',
    'footer-legal': 'Informations légales',
    'footer-tools-generator': 'Générateur de labyrinthes',
    'footer-tools-printable': 'Labyrinthes à imprimer',
    'footer-tools-solver': 'Solveur de labyrinthe',
    'footer-legal-privacy': 'Confidentialité',
    'footer-legal-terms': "Conditions d'utilisation",
    'footer-legal-contact': 'Contact',
    'footer-cross-title': '🇬🇧 Free Online Tools:',
    'footer-copyright': '© 2026 MazeGenerator.com — Tous droits réservés.',

    /* Errors / Misc */
    'error-generic': 'Une erreur est survenue.',
    'loading': 'Chargement…',

    /* GEO */
    'tool_name': 'Générateur de labyrinthe',
    'geo_def': 'est un outil en ligne gratuit qui génère des labyrinthes aléatoires de différentes tailles et niveaux de difficulté. Parfait pour les puzzles, les jeux et les activités éducatives.',
  },

  en: {
    /* Header / Nav */
    'site-title': 'Maze Generator — Free Online Maze Creator &amp; Solver | Maze Maker',
    'nav-home': 'Home',
    'nav-printable': 'Printable Mazes',
    'nav-solver': 'Solver',
    'nav-guide': 'Guide',
    'nav-blog': 'Blog',
    'lang-fr': 'FR',
    'lang-en': 'EN',

    /* Hero */
    'hero-title': 'Maze Generator',
    'hero-subtitle': 'Create, explore, and solve infinite mazes — right in your browser.',

    /* Generator */
    'gen-title': 'Generator',
    'gen-subtitle': 'Maze settings',
    'gen-label-size': 'Size',
    'gen-label-difficulty': 'Difficulty',
    'gen-easy': 'Easy',
    'gen-medium': 'Medium',
    'gen-hard': 'Hard',
    'gen-label-shape': 'Shape',
    'gen-square': 'Square',
    'gen-hexagonal': 'Hexagonal',
    'gen-label-solution': 'Show solution',
    'gen-btn-generate': 'Generate',
    'gen-btn-export': 'Export PNG',
    'gen-btn-reset': 'Reset',
    'gen-placeholder': 'Adjust settings and click Generate',
    'gen-generating': 'Generating…',
    'ad-label': 'Advertisement',

    /* How-to */
    'howto-title': 'How to Create a Maze',
    'howto-subtitle': 'Follow these simple steps',
    'howto-step1': 'Set size',
    'howto-step1-desc': 'Use the slider to choose from 5×5 to 50×50.',
    'howto-step2': 'Choose difficulty',
    'howto-step2-desc': 'Select Easy, Medium or Hard.',
    'howto-step3': 'Toggle solution',
    'howto-step3-desc': 'Optionally show the solution path.',
    'howto-step4': 'Generate & export',
    'howto-step4-desc': 'Click Generate, then Export PNG.',

    /* FAQ */
    'faq-title': 'Frequently Asked Questions',
    'faq-q0': 'What is a Maze Counter?',
    'faq-q0-a': 'A maze counter counts the number of unique paths or dead ends in a generated maze. Use our maze generator to create a maze, then count the paths and solutions visually.',
    'faq-q1': 'Is the maze generator really free?',
    'faq-q1-a': 'Yes, 100% free. No signup, no limits, no hidden charges.',
    'faq-q2': 'What maze sizes are available?',
    'faq-q2-a': 'From 5×5 up to 50×50. Adjust the slider to your preferred size.',
    'faq-q3': 'Can I print the mazes I create?',
    'faq-q3-a': 'Yes, use Export PNG to download as an image, then print. Or visit Printable Mazes.',
    'faq-q4': 'Does every maze have a solution?',
    'faq-q4-a': 'Yes, each maze has exactly one guaranteed solution.',

    /* Guide */
    'guide-cta': '📖 Read our full guide:',
    'guide-link': 'How to Create Mazes →',
    'guide-link-fr': 'Comment créer des labyrinthes →',

    /* Printable */
    'print-title': 'Printable Mazes',
    'print-subtitle': 'Generate ready-to-print mazes for kids and adults.',
    'print-grid-label': 'Mazes per page',
    'print-one': '1 per page',
    'print-four': '4 per page',
    'print-nine': '9 per page',
    'print-difficulty': 'Difficulty',
    'print-btn-generate': 'Generate',
    'print-btn-print': 'Print (Ctrl+P)',
    'print-placeholder': 'Choose your options and generate',
    'print-hint': 'Tip: use Ctrl+P (Cmd+P on Mac) then select "Save as PDF" to get a print-ready PDF file.',

    /* Solver */
    'solver-title': 'Maze Solver',
    'solver-subtitle': 'Upload a maze image or draw one and find the solution.',
    'solver-upload-hint': 'Upload maze image (PNG/JPG):',
    'solver-upload-sub': 'PNG, JPG or WebP — up to 10 MB',
    'solver-or': 'or',
    'solver-draw': 'Draw a maze',
    'solver-btn-solve': 'Solve',
    'solver-btn-clear': 'Clear',
    'solver-result-title': 'Solution',
    'solver-result-path': 'Path length',
    'solver-result-no-path': 'No path found',
    'solver-error-upload': 'Please upload an image',
    'solver-error-format': 'Unsupported image format',

    /* Legal */
    'privacy-title': 'Privacy Policy',
    'terms-title': 'Terms of Service',
    'contact-title': 'Contact',
    'last-updated': 'Last updated:',
    'legal-contact-email': 'contact@maze-creator.com',
    'legal-contact-address': '123 Maze Street, 75001 Paris, France',

    /* Footer */
    'footer-tools': 'Tools',
    'footer-legal': 'Legal',
    'footer-tools-generator': 'Maze Generator',
    'footer-tools-printable': 'Printable Mazes',
    'footer-tools-solver': 'Maze Solver',
    'footer-legal-privacy': 'Privacy Policy',
    'footer-legal-terms': 'Terms of Service',
    'footer-legal-contact': 'Contact',
    'footer-cross-title': '🇬🇧 Free Online Tools:',
    'footer-copyright': '© 2026 Maze-Creator.com — All rights reserved.',

    /* Blog */
    'blog-title': 'Blog — Maze Generator Tips, History & Guides | Maze Creator',
    'blog-heading': 'Maze Creator Blog',
    'blog-subtitle': 'Tips, guides, and stories about mazes and labyrinths.',
    'blog-read-more': 'Read more →',
    'blog-meta-date-dec': 'December 2026',
    'blog-meta-7min': '7 min read',
    'blog-meta-8min': '8 min read',
    'blog-post1-title': 'How to Solve Any Maze: Proven Strategies and Tips',
    'blog-post1-excerpt': 'Master maze solving with proven strategies: wall-following, dead-end filling, the Pledge algorithm, and more. Step-by-step techniques for tackling any maze.',
    'blog-post1-title-fr': 'Comment résoudre n\'importe quel labyrinthe : stratégies et astuces',
    'blog-post1-excerpt-fr': 'Maîtrisez la résolution de labyrinthes avec des stratégies éprouvées : règle de la main droite, remplissage des impasses, algorithme de Pledge, et plus.',
    'blog-post2-title': 'The History of Mazes: From Ancient Mythology to Modern Puzzles',
    'blog-post2-excerpt': 'Explore the fascinating history of mazes: from the Greek Minotaur myth to medieval cathedrals, Renaissance hedge mazes, and modern digital generators.',
    'blog-post2-title-fr': 'L\'histoire des labyrinthes : de la mythologie antique aux puzzles modernes',
    'blog-post2-excerpt-fr': 'Explorez l\'histoire fascinante des labyrinthes : du mythe grec du Minotaure aux cathédrales médiévales, des jardins de la Renaissance aux générateurs numériques.',

    /* Errors / Misc */
    'error-generic': 'An error occurred.',
    'loading': 'Loading…',

    /* GEO */
    'tool_name': 'Maze Generator',
    'geo_def': 'is a free online tool that generates random mazes of various sizes and difficulty levels. Perfect for puzzles, games, and educational activities.',
  }
};

/* ---- Internal state ---- */
let _currentLang = 'fr';

/* ---- Init ---- */
function detectLanguage() {
  const stored = localStorage.getItem('mazegenerator-lang');
  if (stored === 'en' || stored === 'fr') return stored;
  const browserLang = navigator.language || navigator.userLanguage || '';
  return browserLang.startsWith('fr') ? 'fr' : 'en';
}

function setLanguage(locale) {
  _currentLang = locale;
  localStorage.setItem('mazegenerator-lang', locale);
  document.documentElement.lang = locale;
  translatePage();
  updateLangButtons();
}

function getLanguage() {
  return _currentLang;
}

function t(key) {
  return lang[_currentLang]?.[key] ?? lang['en']?.[key] ?? key;
}

/* ---- Translate page ---- */
function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });

  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    el.title = t(key);
  });

  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.getAttribute('data-i18n-alt');
    el.alt = t(key);
  });

  document.querySelectorAll('[data-i18n-value]').forEach(el => {
    const key = el.getAttribute('data-i18n-value');
    el.value = t(key);
  });

  // Update document title
  const titleKey = document.querySelector('title')?.getAttribute('data-i18n');
  if (titleKey) {
    document.title = t(titleKey);
  }
}

function updateLangButtons() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const locale = btn.getAttribute('data-lang');
    btn.classList.toggle('active', locale === _currentLang);
  });
}

/* ---- Init on DOM ready ---- */
document.addEventListener('DOMContentLoaded', () => {
  const locale = detectLanguage();
  setLanguage(locale);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const locale = btn.getAttribute('data-lang');
      if (locale) setLanguage(locale);
    });
  });
});