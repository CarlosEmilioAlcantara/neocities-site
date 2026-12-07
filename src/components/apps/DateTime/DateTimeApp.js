import "./DateTime.js";
import "../../window/WindowContainer/WindowContainer.js";
import "../../window/TitleBar/TitleBar.js";
import "../../window/WindowContent/WindowContent.js";
import { getWindowWidth } from "../../../utils/viewport/getWindowWidth.js";

class DateTimeApp extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        @import url("${new URL("../../../index.css", import.meta.url)}");
        @import url("${new URL("./DateTimeApp.css", import.meta.url)}");
      </style>

      <window-container
        id="datetime"
        start-x="${getWindowWidth() > 1536 ? 1720 : 1190}" 
        start-y="59"
        start-width="150"
        start-height="126"
        datetime
      >
        <title-bar 
          title="Date and Time"
          slot="title-bar" 
          datetime 
        >
        </title-bar>

        <window-content slot="window-content" widget>
          <date-time></date-time>
        </window-content>
      </window-container>        
    `
  }
}

customElements.define("date-time-app", DateTimeApp);
