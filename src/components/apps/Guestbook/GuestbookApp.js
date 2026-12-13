import "./Guestbook.js";
import "../../window/WindowContainer/WindowContainer.js";
import "../../window/TitleBar/TitleBar.js";
import "../../window/WindowContent/WindowContent.js";
import { getWindowWidth } from "../../../utils/viewport/getWindowWidth.js";

class GuestbookApp extends HTMLElement {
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
        id="calculator"
        start-x="${getWindowWidth() > 1536 ? 1180 : 680}" 
        start-y="120"
        start-width="438.5" 
        widget
        closed
      >
        <title-bar 
          title="Guestbook" 
          slot="title-bar" 
          widget
          music-player
        >
        </title-bar>

        <window-content slot="window-content" widget>
          <guest-book></guest-book>
        </window-content>
      </window-container>
    `
  }
}

customElements.define("guest-book-app", GuestbookApp);
