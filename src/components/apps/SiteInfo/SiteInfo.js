class SiteInfo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.year = Date.ge;
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        @import url("${new URL("../../../index.css", import.meta.url)}");
        @import url("${new URL("./SiteInfo.css", import.meta.url)}");
      </style>

      <div class="site-info">
        <div class="top">
          <div class="left">
            <p>System:</p>
            <p>1.0</p>
          </div>

          <div class="right">
            <p>Snibbenings</p>
            <p></p>
          </div>
        </div>

        <div class="bottom"></div>
      </div>
    `
  }
}

customElements.define("site-info", SiteInfo);