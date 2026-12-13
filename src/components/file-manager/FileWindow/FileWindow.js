import "../../window/WindowContainer/WindowContainer.js";
import "../../window/WindowContent/WindowContent.js";
import "../../window/TitleBar/TitleBar.js";
import "../../ui/Image/Image.js";

class FileWindow extends HTMLElement {
  static get observedAttributes() {
    return ["filename", "content"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  attributeChangedCallback(oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const filename = this.getAttribute("filename");

    let content;
    const contentArr = this.getAttribute("content");
    if (contentArr) { content = contentArr.split(","); }

    this.shadowRoot.innerHTML = `
      <style>
        @import url("${new URL("../../../index.css", import.meta.url)}");
        @import url("${new URL("./FileWindow.css", import.meta.url)}");
      </style>

      <window-container
        id="${filename}"
        start-x="430"
        start-y="25"
        start-width="520"
        start-height="${
          filename === 'snibbyOS.txt' 
            ? 367 
          : filename === 'acknowledgements.txt'
            ? 266
          : 600
        }"
        file-window
      >
        <title-bar title="${filename}" slot="title-bar"></title-bar>

        <window-content slot="window-content" file-window>
          ${content}
        </window-content>
      </window-container>
    `
  }
}

customElements.define("file-window", FileWindow);
