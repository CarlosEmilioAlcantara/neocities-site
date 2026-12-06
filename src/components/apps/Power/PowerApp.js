import "../../window/WindowContainer/WindowContainer.js";
import "../../window/TitleBar/TitleBar.js";
import "../../window/WindowContent/WindowContent.js";
import { getWindowWidth } from "../../../utils/viewport/getWindowWidth.js";
import { navigate } from "../../../main.js";

class PowerApp extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();

    this.shadowRoot
      .querySelector("#exit-button")
      .addEventListener("click", () => navigate("/"));
    this.shadowRoot
      .querySelector("#halt-button")
      .addEventListener(
        "click", 
        () => window.location.href = "../../../not_found.html"
      );
    this.shadowRoot
      .querySelector("#reboot-button")
      .addEventListener("click", () => {
        window.location.href = "../../../";
      });
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        @import url("${new URL("../../../index.css", import.meta.url)}");
        @import url("${new URL("./PowerApp.css", import.meta.url)}");
      </style>

      <window-container
        id="datetime"
        start-x="${getWindowWidth() > 1536 ? 868 : 590}" 
        start-y="${getWindowWidth() > 1536 ? 420 : 240}"
        start-width="250"
        start-height="126"
        widget
        closed
      >
        <title-bar 
          title="Power"
          slot="title-bar" 
          widget
          power
        >
        </title-bar>

        <window-content slot="window-content" widget>
          <div class="power">
            <div class="button-container">
              <button id="exit-button">E X I T</button>
            </div>

            <div class="button-container">
              <button id="halt-button">H A L T</button>
            </div>

            <div class="button-container">
              <button id="reboot-button">R E B O O T</button>
            </div>
          </div>
        </window-content>
    `
  }
}

customElements.define("power-app", PowerApp);
