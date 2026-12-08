import { fetchFiles } from "../../../apis/fetchFiles.js";
import { fetchApps } from "../../../apis/fetchApps.js";
import { fetchSiteInfo } from "../../../apis/fetchSiteInfo.js";

class SiteInfo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.siteInfo = {};
    this.files = [];
    this.apps = [];
    this.availableStorage = 0;
    this.formattedAvailableStorage = 0;

  }

  async connectedCallback() {
    // this.siteInfo = await fetchSiteInfo();
    this.files = await fetchFiles();
    this.apps = await fetchApps();
    this.filesLength = this.files.length;
    this.appsLength = this.apps.length;

    this.availableStorage = String(
      8678 - Math.floor((this.filesLength + this.appsLength) * 620)
    )

    this.formattedAvailableStorage = this.availableStorage
      .replace(
        this.availableStorage.charAt(0), 
        `${this.availableStorage.charAt(0)}, `
      )

    const infoScript = document.createElement("script");
    infoScript.textContent = `
      const showSiteInfo = (info) => {
        const siteInfoApp = document
          .querySelector("home-page")
          .shadowRoot
          .querySelector("site-info-app")
          .shadowRoot
          .querySelector("site-info");

        const lastUpdated = 
          siteInfoApp.shadowRoot.querySelector("#last-updated"); 
        const hitCount = 
          siteInfoApp.shadowRoot.querySelector("#hit-count-amount"); 
        const viewCount = 
          siteInfoApp.shadowRoot.querySelector("#view-count-amount"); 
        
        lastUpdated.innerText = String(
          new Date(info.last_updated).toLocaleDateString("ja-JP")
        ).replaceAll("/", "-");

        hitCount.innerText = info.hits;
        viewCount.innerText = info.views;
      };
    `;

    const dataScript = document.createElement("script");
    dataScript.src = 
      'https://resrc.cock.institute/v1/neocities?site=snibbenings&callback=showSiteInfo';

    this.render();
    this.shadowRoot.appendChild(infoScript);
    this.shadowRoot.appendChild(dataScript);
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        @import url("${new URL("../../../index.css", import.meta.url)}");
        @import url("${new URL("./SiteInfo.css", import.meta.url)}");
      </style>

      <div class="site-info">
        <div class="os">
          <table>
            <tr class="top">
              <td>
                <div id="design" class="info">
                  <p>Design:</p>
                  <p>1.0</p>
                </div>

                <div class="info">
                  <p>System:</p>
                  <p>1.0</p>
                </div>
              </td>

              <td>
                <div class="info">
                  <p>Snibbenings</p>
                </div>

                <div class="info">
                  <p>Last Updated:</p>
                  <p id="last-updated">1970-00-00</p>
                </div>
              </td>
            </tr>

            <tr>
              <td>
                <div class="info">
                  <p>Total Memory:</p>
                  <p>8, 678K</p>
                </div>
              </td>

              <td>
                <div class="info">
                  <p>Available Memory:</p>
                  <p>${this.formattedAvailableStorage}K</p>
                </div>
              </td>
            </tr>
          </table>
        </div>

        <hr />

        <div>
          <table class="counts">
            <tr class="top">
              <td>
                <div class="info hit-count">
                  <img 
                    alt="Hit Count" 
                    src="../../../assets/icons/site-info/hit-count.webp"
                  />
                  <p>Hit Count:</p>
                </div>
              </td>

              <td>
                <p id="hit-count-amount">9000</p>
              </td>
            </tr>

            <tr>
              <td>
                <div class="info">
                  <img 
                    alt="View Count" 
                    src="../../../assets/icons/site-info/view-count.webp"
                  />
                  <p>View Count:</p>
                </div>
              </td>

              <td>
                <p id="view-count-amount">9000</p>
              </td>
            </tr>
          </table>
        </div>
      </div>
    `
  }
}

customElements.define("site-info", SiteInfo);
