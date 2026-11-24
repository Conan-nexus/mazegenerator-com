/* ============================================
   MazeGenerator.com — Système bilingue FR/EN
   ============================================ */

const lang = {
  fr: {
    /* Header / Nav */
    'site-title': 'Maze Generator',
    'nav-home': 'Accueil',
    'nav-printable': 'Labyrinthes à imprimer',
    'nav-solver': 'Solveur',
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
    'solver-upload-hint': 'Cliquez ou glissez-déposez une image de labyrinthe ici',
    'solver-upload-sub': 'PNG, JPG ou WebP — jusqu\'à 10 Mo',
    'solver-or': 'ou',
    'solver-draw': 'Dessiner un labyrinthe',
    'solver-btn-solve': 'Résoudre',
    'solver-btn-clear': 'Effacer',
    'solver-result-title': 'Solution',
    'solver-result-path': 'Longueur du chemin',
    'solver-result-no-path': 'Aucun chemin trouvé',
    'solver-error-upload': 'Veuillez télécharger une image',
    'solver-error-format': 'Format d\'image non supporté',

    /* Legal */
    'privacy-title': 'Politique de Confidentialité',
    'terms-title': "Conditions d'Utilisation",
    'contact-title': 'Contact',
    'last-updated': 'Dernière mise à jour :',
    'legal-contact-email': 'contact@mazegenerator.com',
    'legal-contact-address': '123 Rue des Labyrinthes, 75001 Paris, France',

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
    'footer-copyright': '© 2025 MazeGenerator.com — Tous droits réservés.',

    /* Errors / Misc */
    'error-generic': 'Une erreur est survenue.',
    'loading': 'Chargement…',
  },

  en: {
    /* Header / Nav */
    'site-title': 'Maze Generator',
    'nav-home': 'Home',
    'nav-printable': 'Printable Mazes',
    'nav-solver': 'Solver',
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
    'solver-upload-hint': 'Click or drag & drop a maze image here',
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
    'legal-contact-email': 'contact@mazegenerator.com',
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
    'footer-copyright': '© 2025 MazeGenerator.com — All rights reserved.',

    /* Errors / Misc */
    'error-generic': 'An error occurred.',
    'loading': 'Loading…',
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
