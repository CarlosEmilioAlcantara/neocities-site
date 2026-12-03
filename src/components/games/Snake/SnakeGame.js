import "./Snake.js";
import "../../window/WindowContainer/WindowContainer.js";
import "../../window/TitleBar/TitleBar.js";
import "../../window/WindowContent/WindowContent.js";
import { getWindowWidth } from "../../../utils/viewport/getWindowWidth.js";

class SnakeGame extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <window-container
        id="snake-game"
        start-x="${getWindowWidth() > 1536 ? 1180 : 680}" 
        start-y="59"
        start-width="459" 
        widget
        closed
      >
        <title-bar 
          title="Snake" 
          slot="title-bar" 
          widget
          music-player
          snake
        >
        </title-bar>

        <window-content slot="window-content" widget>
          <snake-element></snake-element>
        </window-content>
      </window-container>
    `
  }
}

customElements.define("snake-game", SnakeGame)
