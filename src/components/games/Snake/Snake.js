import { 
  main, 
  getCanvas, 
  handleSnakeMove,
} from "./SnakeHandlers.js";

class SnakeElement extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.onSnakeMove = (e) => handleSnakeMove(e);
  }

  connectedCallback() {
    this.render();
    window.addEventListener("keydown", this.onSnakeMove);
    getCanvas(this);
    requestAnimationFrame(main);
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        @import url("${new URL("../../../index.css", import.meta.url)}");
        @import url("${new URL("./Snake.css", import.meta.url)}");
      </style>

      <div class="snake">
        <div class="canvas-container">
          <canvas id="game" width="400" height="400"></canvas>
        </div>

        <div class="score">
          <label id="score-label">0</label>
        </div>
      </div>
    `
  }
}

customElements.define("snake-element", SnakeElement);
