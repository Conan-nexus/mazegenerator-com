/* ============================================
   MazeGenerator.com — Solveur de labyrinthe (BFS)
   Algorithme Breadth-First Search pour trouver
   le chemin le plus court
   ============================================ */

class MazeSolver {
  /**
   * Crée un solveur à partir d'une image canvas
   * @param {HTMLCanvasElement} canvas - Canvas contenant le labyrinthe
   */
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.imageData = null;
    this.width = 0;
    this.height = 0;
    this.pixels = [];
    this.solved = false;
    this.path = [];
  }

  /**
   * Charge l'image data depuis le canvas
   */
  loadFromCanvas() {
    this.width = this.canvas.width;
    this.height = this.canvas.height;
    this.imageData = this.ctx.getImageData(0, 0, this.width, this.height);
    this.pixels = this.imageData.data;
    this.solved = false;
    this.path = [];
  }

  /**
   * Charge une image depuis un File/Blob et la dessine sur le canvas
   * @param {File} file - Fichier image
   * @returns {Promise<void>}
   */
  loadFromFile(file) {
    return new Promise((resolve, reject) => {
      if (!file.type.match(/image\/(png|jpeg|webp|jpg)/)) {
        reject(new Error('Unsupported format'));
        return;
      }

      const img = new Image();
      img.onload = () => {
        // Redimensionner si trop grand (max 800px)
        let w = img.width;
        let h = img.height;
        const maxDim = 800;

        if (w > maxDim || h > maxDim) {
          const ratio = Math.min(maxDim / w, maxDim / h);
          w = Math.floor(w * ratio);
          h = Math.floor(h * ratio);
        }

        this.canvas.width = w;
        this.canvas.height = h;
        this.ctx.drawImage(img, 0, 0, w, h);

        this.loadFromCanvas();
        resolve();
      };
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = URL.createObjectURL(file);
    });
  }

  /**
   * Binarise l'image : détermine si un pixel est un mur ou un passage
   * Seuil de luminosité : tout pixel sombre est un mur
   * @param {number} threshold - Seuil de luminosité (0-255)
   * @returns {number[][]} - Grille binaire 0=passage, 1=mur
   */
  binarize(threshold = 128) {
    // Échantillonner par blocs de 4x4 pour réduire la taille
    const sampleSize = 4;
    const gridCols = Math.floor(this.width / sampleSize);
    const gridRows = Math.floor(this.height / sampleSize);

    const binary = [];

    for (let gy = 0; gy < gridRows; gy++) {
      binary[gy] = [];
      for (let gx = 0; gx < gridCols; gx++) {
        let totalBrightness = 0;
        let count = 0;

        for (let dy = 0; dy < sampleSize; dy++) {
          for (let dx = 0; dx < sampleSize; dx++) {
            const px = gx * sampleSize + dx;
            const py = gy * sampleSize + dy;
            if (px < this.width && py < this.height) {
              const idx = (py * this.width + px) * 4;
              const r = this.pixels[idx];
              const g = this.pixels[idx + 1];
              const b = this.pixels[idx + 2];
              // Luminosité relative (perception humaine)
              totalBrightness += 0.299 * r + 0.587 * g + 0.114 * b;
              count++;
            }
          }
        }

        const avgBrightness = totalBrightness / count;
        binary[gy][gx] = avgBrightness < threshold ? 1 : 0;
      }
    }

    this.binaryGrid = binary;
    this.binaryCols = gridCols;
    this.binaryRows = gridRows;
    return binary;
  }

  /**
   * Trouve les points d'entrée et sortie
   * Entrée = premier pixel blanc sur le bord gauche
   * Sortie = dernier pixel blanc sur le bord droit
   */
  findEntryExit() {
    const grid = this.binaryGrid;
    const cols = this.binaryCols;
    const rows = this.binaryRows;

    let entry = null;
    let exit = null;

    // Chercher sur le bord gauche
    for (let y = 0; y < rows; y++) {
      if (grid[y][0] === 0) {
        entry = { x: 0, y };
        break;
      }
    }

    // Chercher sur le bord droit
    for (let y = rows - 1; y >= 0; y--) {
      if (grid[y][cols - 1] === 0) {
        exit = { x: cols - 1, y };
        break;
      }
    }

    // Si pas trouvé, chercher sur le bord haut/bas
    if (!entry) {
      for (let x = 0; x < cols; x++) {
        if (grid[0][x] === 0) {
          entry = { x, y: 0 };
          break;
        }
      }
    }
    if (!entry) {
      for (let x = 0; x < cols; x++) {
        if (grid[rows - 1][x] === 0) {
          entry = { x, y: rows - 1 };
          break;
        }
      }
    }

    if (!exit) {
      for (let x = 0; x < cols; x++) {
        if (grid[0][x] === 0) {
          exit = { x, y: 0 };
          break;
        }
      }
    }
    if (!exit) {
      for (let x = 0; x < cols; x++) {
        if (grid[rows - 1][x] === 0) {
          exit = { x, y: rows - 1 };
          break;
        }
      }
    }

    // Si toujours pas trouvé, utiliser les coins
    if (!entry) entry = { x: 0, y: 0 };
    if (!exit) exit = { x: cols - 1, y: rows - 1 };

    this.entry = entry;
    this.exit = exit;
    return { entry, exit };
  }

  /**
   * BFS pour trouver le chemin le plus court
   * @returns {Array<{x: number, y: number}>} - Chemin de entry à exit
   */
  solve() {
    if (!this.binaryGrid) {
      this.binarize();
    }

    const grid = this.binaryGrid;
    const cols = this.binaryCols;
    const rows = this.binaryRows;

    const { entry, exit } = this.findEntryExit();

    if (!entry || !exit) {
      this.solved = false;
      this.path = [];
      return [];
    }

    // BFS
    const queue = [entry];
    const visited = new Set();
    const parent = new Map();

    const key = (p) => `${p.x},${p.y}`;
    visited.add(key(entry));

    const directions = [
      { x: 0, y: -1 }, // N
      { x: 1, y: 0 },  // E
      { x: 0, y: 1 },  // S
      { x: -1, y: 0 }, // W
    ];

    let found = false;

    while (queue.length > 0) {
      const current = queue.shift();

      if (current.x === exit.x && current.y === exit.y) {
        found = true;
        break;
      }

      for (const dir of directions) {
        const nx = current.x + dir.x;
        const ny = current.y + dir.y;

        if (nx >= 0 && nx < cols && ny >= 0 && ny < rows) {
          const k = key({ x: nx, y: ny });
          if (!visited.has(k) && grid[ny][nx] === 0) {
            visited.add(k);
            parent.set(k, current);
            queue.push({ x: nx, y: ny });
          }
        }
      }
    }

    // Reconstruire le chemin
    this.path = [];
    if (found) {
      let current = exit;
      while (current) {
        this.path.unshift(current);
        const k = key(current);
        current = parent.get(k);
      }
      this.solved = true;
    } else {
      this.solved = false;
    }

    return this.path;
  }

  /**
   * Dessine la solution sur un canvas de sortie
   * @param {HTMLCanvasElement} outputCanvas - Canvas de destination
   * @param {string} color - Couleur du chemin
   */
  drawSolution(outputCanvas, color = '#10b981') {
    const sampleSize = 4;
    outputCanvas.width = this.width;
    outputCanvas.height = this.height;

    const ctx = outputCanvas.getContext('2d');

    // Copier l'image originale
    ctx.putImageData(this.imageData, 0, 0);

    if (!this.solved || this.path.length === 0) return;

    // Dessiner le chemin
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(3, sampleSize);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();

    for (let i = 0; i < this.path.length; i++) {
      const px = this.path[i].x * sampleSize + sampleSize / 2;
      const py = this.path[i].y * sampleSize + sampleSize / 2;

      if (i === 0) {
        ctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();

    // Marquer entrée et sortie
    if (this.entry) {
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(
        this.entry.x * sampleSize + sampleSize / 2,
        this.entry.y * sampleSize + sampleSize / 2,
        4, 0, Math.PI * 2
      );
      ctx.fill();
    }

    if (this.exit) {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(
        this.exit.x * sampleSize + sampleSize / 2,
        this.exit.y * sampleSize + sampleSize / 2,
        4, 0, Math.PI * 2
      );
      ctx.fill();
    }
  }

  /**
   * Exporte la solution en PNG
   */
  toPNG(color) {
    const canvas = document.createElement('canvas');
    this.drawSolution(canvas, color);
    return canvas.toDataURL('image/png');
  }
}

/* ---- Export pour le navigateur ---- */
if (typeof window !== 'undefined') {
  window.MazeSolver = MazeSolver;
}
