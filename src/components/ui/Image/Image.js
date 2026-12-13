class Image extends HTMLElement {
  static get observedAttributes() {
    return ["src", "alt", "figure"];
  }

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
        @import url("${new URL("./Image.css", import.meta.url)}");
      </style>

      <div class="ui-image">
        <img 
          src="${this.getAttribute("src")}"
          alt="${this.getAttribute("alt")}"
        />
        <p>${this.getAttribute("figure")}</p>
      </div>
    `
  }
}

customElements.define("ui-image", Image);
