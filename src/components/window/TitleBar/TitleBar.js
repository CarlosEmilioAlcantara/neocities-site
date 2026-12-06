import { 
  handleClose, 
  handleDrag, 
  handleMinimize,
} from "./TitleBarHandlers.js";

class TitleBar extends HTMLElement {
  static get observedAttributes() {
    return ["title", "widget", "datetime", "power"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.contentVisible = true;
    this.widget = false;
    this.datetime = false;
    this.power = false;

    this.onClose = () => handleClose(this);
    this.onDrag = (e) => handleDrag(this, e);
    this.onMinimize = () => handleMinimize(this);
  }

  attachEventListeners() {
    if (this.widget) {
      this.shadowRoot
        .querySelector(".close-button")
        .addEventListener("click", this.onClose);

      this.shadowRoot
        .querySelector(".widget-bar")
        .addEventListener("pointerdown", this.onDrag);
    } else if (this.datetime) {
      this.shadowRoot
        .querySelector(".top")
        .addEventListener("pointerdown", this.onDrag);
    } else if (this.power) {
      this.shadowRoot
        .querySelector(".beside")
        .addEventListener("pointerdown", this.onDrag);
    } else {
      this.shadowRoot
        .querySelector(".close-button")
        .addEventListener("click", this.onClose);
      
      this.shadowRoot
        .querySelector(".drag-button")
        .addEventListener("pointerdown", this.onDrag);
      
      this.shadowRoot
        .querySelector(".minimize-button")
        .addEventListener("click", this.onMinimize);
    }
  }

  detachEventListeners() {
    if (this.widget) {
      this.removeEventListener("click", this.onClose);
      this.removeEventListener("pointerdown", this.onDrag);
    } else if (this.datetime) {
      this.removeEventListener("pointerdown", this.onDrag);
    } else if (this.power) {
      this.removeEventListener("pointerdown", this.onDrag);
    } else {
      this.removeEventListener("click", this.onClose);
      this.removeEventListener("pointerdown", this.onDrag);
      this.removeEventListener("click", this.onMinimize);
    }
  }
  
  attributeChangedCallback(oldValue, newValue) {
    if (oldValue !== newValue) {
      this.widget = this.hasAttribute("widget");
      this.datetime = this.hasAttribute("datetime");
      this.power = this.hasAttribute("power");
      this.render();

      this.attachEventListeners();
    }
  }

  connectedCallback() {
    this.datetime = this.hasAttribute("datetime");
    this.widget = this.hasAttribute("widget");
    this.power = this.hasAttribute("power");
    this.render();
    this.attachEventListeners();
  }

  disconnectedCallback() {
    this.detachEventListeners();
  }

  render() {
    const title = this.getAttribute("title");

    this.shadowRoot.innerHTML = `
      <style>
        @import url("${new URL("../../../index.css", import.meta.url)}");
        @import url("${new URL("./TitleBar.css", import.meta.url)}");
      </style>

      ${this.widget ? `
        <div class="widget-bar">
          <button tabindex="-1" class="button close-button"></button>
          ${title ? `<label class="title">${title}</label>` : ""}
        </div>
      ` : this.datetime ? `
        <div class="top">
          <ul>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
          </ul>
        </div>
      ` : this.power ? `
        <div class="beside">
        </div>
      ` : `
        <div class="title-bar">
          <div class="buttons">
            <button tabindex="-1" class="button close-button">
            </button>

            <button tabindex="-1" class="button drag-button">
            </button>

            <button tabindex="-1" class="button minimize-button">
            </button>
          </div>

          <label class="title">${title}</label>
        </div>
      `}
    `;
  }
}

customElements.define("title-bar", TitleBar);
