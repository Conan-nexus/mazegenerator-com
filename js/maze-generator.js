/* ============================================
   MazeGenerator.com — Moteur de génération (DFS)
   Algorithme Depth-First Search avec backtracking
   ============================================ */

class MazeGenerator {
  /**
   * @param {number} cols - Nombre de colonnes (largeur en cellules)
   * @param {number} rows - Nombre de lignes (hauteur en cellules)
   * @param {string} difficulty - 'easy' | 'medium' | 'hard'
   */
  constructor(cols, rows, difficulty = 'medium') {
    this.cols = cols;
    this.rows = rows;
    this.difficulty = difficulty;
    this.grid = [];
    this.solution = [];
    this.generated = false;
  }

  /**
   * Initialise la grille : chaque cellule a 4 murs (N, S, E, O)
   */
  initGrid() {
    this.grid = [];
    for (let y = 0; y < this.rows; y++) {
      this.grid[y] = [];
      for (let x = 0; x < this.cols; x++) {
        this.grid[y][x] = {
          x,
          y,
          walls: { N: true, S: true, E: true, W: true },
          visited: false,
          inSolution: false,
        };
      }
    }
  }

  /**
   * Retourne les voisins d'une cellule (non visités)
   */
  getUnvisitedNeighbors(cell) {
    const neighbors = [];
    const { x, y } = cell;

    // Nord
    if (y > 0 && !this.grid[y - 1][x].visited) {
      neighbors.push({ cell: this.grid[y - 1][x], wall: 'N', opposite: 'S' });
    }
    // Sud
    if (y < this.rows - 1 && !this.grid[y + 1][x].visited) {
      neighbors.push({ cell: this.grid[y + 1][x], wall: 'S', opposite: 'N' });
    }
    // Est
    if (x < this.cols - 1 && !this.grid[y][x + 1].visited) {
      neighbors.push({ cell: this.grid[y][x + 1], wall: 'E', opposite: 'W' });
    }
    // Ouest
    if (x > 0 && !this.grid[y][x - 1].visited) {
      neighbors.push({ cell: this.grid[y][x - 1], wall: 'W', opposite: 'E' });
    }

    // Difficulty bias: easy = less branching (prefer straight), hard = more branching
    if (this.difficulty === 'easy' && neighbors.length >= 2) {
      // Try to keep direction (same axis if possible)
      return neighbors;
    }

    return neighbors;
  }

  /**
   * Algorithme DFS récursif avec backtracking
   * Génère le labyrinthe en supprimant les murs entre les cellules visitées
   */
  generate() {
    this.initGrid();
    this.solution = [];
    this.generated = false;

    const stack = [];
    const startCell = this.grid[0][0];
    startCell.visited = true;
    stack.push(startCell);

    const path = [startCell]; // Pour la solution

    while (stack.length > 0) {
      const current = stack[stack.length - 1];
      const neighbors = this.getUnvisitedNeighbors(current);

      if (neighbors.length === 0) {
        // Backtrack
        stack.pop();
        if (path.length > 0) path.pop();
        continue;
      }

      // Choisir un voisin aléatoire
      const idx = Math.floor(Math.random() * neighbors.length);
      const { cell: next, wall, opposite } = neighbors[idx];

      // Supprimer le mur entre current et next
      current.walls[wall] = false;
      next.walls[opposite] = false;

      next.visited = true;
      stack.push(next);
      path.push(next);
    }

    // Marquer le chemin de la solution (entrée → sortie)
    this.buildSolutionPath(path);

    this.generated = true;
    return this.grid;
  }

  /**
   * Construit le chemin solution du début à la fin
   * Utilise BFS pour trouver le chemin le plus court
   */
  buildSolutionPath(path) {
    // Reset
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        this.grid[y][x].inSolution = false;
      }
    }

    // BFS from (0,0) to (cols-1, rows-1)
    const start = this.grid[0][0];
    const end = this.grid[this.rows - 1][this.cols - 1];
    const queue = [start];
    const visited = new Set();
    const parent = new Map();

    visited.add(`${start.x},${start.y}`);

    while (queue.length > 0) {
      const current = queue.shift();

      if (current === end) break;

      const { x, y } = current;

      // Check each direction where there's no wall
      if (!current.walls.N && y > 0) {
        const neighbor = this.grid[y - 1][x];
        const key = `${neighbor.x},${neighbor.y}`;
        if (!visited.has(key)) {
          visited.add(key);
          parent.set(key, current);
          queue.push(neighbor);
        }
      }
      if (!current.walls.S && y < this.rows - 1) {
        const neighbor = this.grid[y + 1][x];
        const key = `${neighbor.x},${neighbor.y}`;
        if (!visited.has(key)) {
          visited.add(key);
          parent.set(key, current);
          queue.push(neighbor);
        }
      }
      if (!current.walls.E && x < this.cols - 1) {
        const neighbor = this.grid[y][x + 1];
        const key = `${neighbor.x},${neighbor.y}`;
        if (!visited.has(key)) {
          visited.add(key);
          parent.set(key, current);
          queue.push(neighbor);
        }
      }
      if (!current.walls.W && x > 0) {
        const neighbor = this.grid[y][x - 1];
        const key = `${neighbor.x},${neighbor.y}`;
        if (!visited.has(key)) {
          visited.add(key);
          parent.set(key, current);
          queue.push(neighbor);
        }
      }
    }

    // Reconstruct path
    let current = end;
    while (current) {
      current.inSolution = true;
      this.solution.push(current);
      const key = `${current.x},${current.y}`;
      current = parent.get(key);
    }

    this.solution.reverse();
  }

  /**
   * Dessine le labyrinthe sur un canvas
   */
  render(canvas, options = {}) {
    const {
      cellSize = 20,
      wallColor = '#f59e0b',
      bgColor = '#1a1a2e',
      solutionColor = 'rgba(16, 185, 129, 0.5)',
      showSolution = false,
      wallWidth = 2,
      padding = 10,
    } = options;

    const width = this.cols * cellSize + padding * 2;
    const height = this.rows * cellSize + padding * 2;

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');

    // Background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    // Draw cells
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        const cell = this.grid[y][x];
        const px = padding + x * cellSize;
        const py = padding + y * cellSize;

        // Solution path highlight
        if (showSolution && cell.inSolution) {
          ctx.fillStyle = solutionColor;
          ctx.fillRect(px, py, cellSize, cellSize);
        }

        // Walls
        ctx.strokeStyle = wallColor;
        ctx.lineWidth = wallWidth;
        ctx.lineCap = 'round';

        if (cell.walls.N) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + cellSize, py);
          ctx.stroke();
        }
        if (cell.walls.S) {
          ctx.beginPath();
          ctx.moveTo(px, py + cellSize);
          ctx.lineTo(px + cellSize, py + cellSize);
          ctx.stroke();
        }
        if (cell.walls.E) {
          ctx.beginPath();
          ctx.moveTo(px + cellSize, py);
          ctx.lineTo(px + cellSize, py + cellSize);
          ctx.stroke();
        }
        if (cell.walls.W) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px, py + cellSize);
          ctx.stroke();
        }
      }
    }

    // Entrance (top-left) and Exit (bottom-right) markers
    const entranceSize = cellSize * 0.3;
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(padding + cellSize * 0.5, padding + cellSize * 0.5, entranceSize, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(
      padding + (this.cols - 0.5) * cellSize,
      padding + (this.rows - 0.5) * cellSize,
      entranceSize, 0, Math.PI * 2
    );
    ctx.fill();

    return canvas;
  }

  /**
   * Exporte le labyrinthe en PNG (Data URL)
   */
  toPNG(options = {}) {
    const canvas = document.createElement('canvas');
    this.render(canvas, options);
    return canvas.toDataURL('image/png');
  }

  /**
   * Calcule la taille de cellule automatique pour tenir dans un conteneur
   */
  static calculateCellSize(containerWidth, containerHeight, cols, rows, padding = 10) {
    const maxW = (containerWidth - padding * 2) / cols;
    const maxH = (containerHeight - padding * 2) / rows;
    return Math.max(8, Math.min(Math.floor(Math.min(maxW, maxH)), 60));
  }
}

/* ---- Export pour le navigateur ---- */
if (typeof window !== 'undefined') {
  window.MazeGenerator = MazeGenerator;
}
