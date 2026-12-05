import "../../window/WindowContainer/WindowContainer.js";
import "../../window/TitleBar/TitleBar.js";
import "../../window/WindowContent/WindowContent.js";
import { getWindowWidth } from "../../../utils/viewport/getWindowWidth.js";

class PowerApp extends HTMLElement {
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
        id="datetime"
        start-x="${getWindowWidth() > 1536 ? 1680 : 1156}" 
        start-y="159"
        datetime
      >
        <title-bar 
          slot="title-bar" 
          datetime
        >
        </title-bar>

        <window-content slot="window-content" widget>
          <p>Exit</p>
        </window-content>
      </window-container>        
    `
  }
}

customElements.define("power-app", PowerApp);