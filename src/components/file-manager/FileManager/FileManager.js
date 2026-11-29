import "../../window/WindowContainer/WindowContainer.js";
import "../../window/WindowContent/WindowContent.js";
import "../../window/WindowIcon/WindowIcon.js";
import "../../window/TitleBar/TitleBar.js";
import "../FileIcon/FileIcon.js";
import { getWindowWidth } from "../../../utils/viewport/getWindowWidth.js";
import { fetchFiles } from "../../../apis/fetchFiles.js";
import { fetchApps } from "../../../apis/fetchApps.js";

class FileManager extends HTMLElement {
  static get observedAttributes() {
    return ["apps"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.files = [];
    this.apps = [];
    this.filesLength = 0;
    this.appsLength = 0;
    this.usedStorage = 0;
    this.availableStorage = 0;
    this.formattedAvailableStorage = 0;
    this.isAppManager = false;
  }

  async attributeChangedCallback(oldValue, newValue) {
    if (oldValue !== newValue) {
      this.isAppManager = this.hasAttribute("apps");
      this.files = await fetchFiles();
      this.apps = await fetchApps();
      this.render();
    }
  }

  async connectedCallback() {
    this.isAppManager = this.hasAttribute("apps");
    this.files = await fetchFiles();
    this.apps = await fetchApps();
    this.filesLength = this.files.length;
    this.appsLength = this.apps.length;

    this.usedStorage = String(
      ((this.filesLength + this.appsLength) * 0.62)
      .toFixed(3).replace(".", ", ")
    )

    this.availableStorage = String(
      8678 - Math.floor((this.filesLength + this.appsLength) * 0.62)
    )

    this.formattedAvailableStorage = this.availableStorage
      .replace(
        this.availableStorage.charAt(0), 
        `${this.availableStorage.charAt(0)}, `
      )
    
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        @import url("${new URL("../../../index.css", import.meta.url)}");
        @import url("${new URL("./FileManager.css", import.meta.url)}");
      </style>

      <window-container
        id="file-manager"
        start-x="${this.isAppManager 
          ? getWindowWidth() > 1536 ? 350 : 351
          : getWindowWidth() > 1536 ? 350 : 115
        }" 
        start-y="${this.isAppManager 
          ? getWindowWidth() > 1536 ? 624 : 116
          : 371
        }"
        start-width="662" 
        start-height="300"
        file-manager
        closed
      >
        <title-bar 
          title="${this.isAppManager ? 'System Folder' : 'File Manager'}" 
          slot="title-bar" 
        >
        </title-bar>

        <window-content slot="window-content" file-manager>
          <div class="header-container">
            <div class="header">
              <p>
                ${this.isAppManager ? this.appsLength : this.filesLength} 
                ${(this.isAppManager 
                  ? this.appsLength 
                  : this.filesLength
                  ) > 1 
                    ? "items" 
                    : "item"
                }
              </p>
              <p>${this.usedStorage}K in disk</p>
              <p>${this.formattedAvailableStorage}K available</p>
            </div>
          </div>

          <div class="files">
            ${!this.isAppManager
              ? this.files.map((file) => `
                  <file-icon 
                    filename="${file.name}"
                    content="${file.content}"
                  ></file-icon>
                `).join("")
              : this.apps.map((app) => `
                  <window-icon
                    icon="${app.icon}"
                    title="${app.title}"
                    window="${app.window}"
                    widget
                    app
                    system-app
                  ></window-icon>
              `).join("")
            }
          </div>

        </window-content>
      </window-container>        
    `
  }
}

customElements.define("file-manager", FileManager);
