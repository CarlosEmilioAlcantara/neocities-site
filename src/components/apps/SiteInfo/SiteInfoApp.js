import "./SiteInfo.js";
import "../../window/WindowContainer/WindowContainer.js";
import "../../window/TitleBar/TitleBar.js";
import "../../window/WindowContent/WindowContent.js";
import { getWindowWidth } from "../../../utils/viewport/getWindowWidth.js";

class SiteInfoApp extends HTMLElement {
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
        id="site-info"
        start-x="${getWindowWidth() > 1536 ? 677 : 678}" 
        start-y="${getWindowWidth() > 1536 ? 361 : 197}"
        start-width="662" 
        start-height="300" 
        closed
      >
        <title-bar 
          title="About SnibbyOS" 
          slot="title-bar" 
        >
        </title-bar>

        <window-content slot="window-content" site-info>
          <site-info></site-info>
        </window-content>
      </window-container>        
    `
  }
}

customElements.define("site-info-app", SiteInfoApp);
