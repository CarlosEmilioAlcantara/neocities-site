import "../../components/window/WindowIcon/WindowIcon.js";
import "../../components/blogs/BlogWindow/BlogWindow.js";
import "../../components/blogs/Blogs/Blogs.js";
import "../../components/microblogs/MicroBlogs/MicroBlogs.js";
import "../../components/apps/Player/PlayerApp.js";
import "../../components/apps/Calculator/CalculatorApp.js";
import "../../components/apps/Changelog/Changelog.js";
import "../../components/apps/DateTime/DateTimeApp.js";
import "../../components/apps/Power/PowerApp.js";
import "../../components/apps/SiteInfo/SiteInfoApp.js";
import "../../components/apps/Guestbook/GuestbookApp.js";
import "../../components/file-manager/FileManager/FileManager.js";
import "../../components/file-manager/FileWindow/FileWindow.js";
import "../../components/games/Snake/SnakeGame.js";
import { getWindowWidth } from "../../utils/viewport/getWindowWidth.js";

class HomePage extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  changelogsIcn = 
    new URL(
      "../../assets/icons/desktop/changelogs.webp", import.meta.url
    ).href;

  infoIcn = 
    new URL(
      "../../assets/icons/desktop/info.webp", import.meta.url
    ).href;

  blogsIcn = 
    new URL("../../assets/icons/desktop/blogs.webp", import.meta.url).href;

  microBlogsIcn = new URL(
    "../../assets/icons/desktop/micro-blogs.webp", 
    import.meta.url
  ).href;

  filesIcn = 
    new URL("../../assets/icons/desktop/files.webp", import.meta.url).href;

  systemFolderIcn = new URL(
    "../../assets/icons/desktop/system-folder.webp", 
    import.meta.url
  ).href;

  snakeIcn = new URL(
    "../../assets/icons/desktop/snake2.webp", import.meta.url
  ).href;

  systemIcn = new URL(
    "../../assets/icons/desktop/system.webp", import.meta.url
  ).href;

  powerIcn = new URL(
    "../../assets/icons/desktop/power3.webp", import.meta.url
  ).href;

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        @import url("${new URL("../../index.css", import.meta.url)}")
        @import url("${new URL("./HomePage.css", import.meta.url)}")
      </style>

      <div class="home">
        <window-icon
          icon="${this.changelogsIcn}"
          title="Changelogs"
          bottom="${getWindowWidth() > 1536 ? 12 : 13}"
          left="1"
          window="changelogs"
          widget
          app
        ></window-icon>

        <window-icon
          icon="${this.infoIcn}"
          title="Guestbook"
          bottom="${getWindowWidth() > 1536 ? 23 : 27}"
          left="1"
          window="guestbook"
          widget
          app
        ></window-icon>

        <window-icon
          icon="${this.blogsIcn}"
          title="Blogs"
          bottom="1"
          left="1"
          window="blogs"
          app
        ></window-icon>

        <window-icon
          icon="${this.microBlogsIcn}"
          title="Micro Blogs"
          bottom="1"
          left="${getWindowWidth() >= 1536 ? 5 : 8}"
          window="micro-blogs"
          app
        ></window-icon>

        <window-icon
          icon="${this.filesIcn}"
          title="File Manager"
          bottom="1"
          left="${getWindowWidth() >= 1536 ? 10.5 : 16}"
          window="file-manager"
          widget
          app
        ></window-icon>

        <window-icon
          icon="${this.systemFolderIcn}"
          title="System Folder"
          bottom="1"
          left="${getWindowWidth() >= 1536 ? 16.5 : 26}"
          window="system-folder"
          widget
          app
        ></window-icon>

        <window-icon
          icon="${this.snakeIcn}"
          title="Snake"
          bottom="1"
          left="${getWindowWidth() >= 1536 ? 23.5 : 36}"
          window="snake"
          widget
          app
        ></window-icon>

        <window-icon
          icon="${this.systemIcn}"
          title="System Info"
          bottom="1"
          left="${getWindowWidth() >= 1536 ? 89 : 86}"
          window="site-info"
          app
        ></window-icon>

        <window-icon
          icon="${this.powerIcn}"
          title="Power"
          bottom="1"
          left="${getWindowWidth() >= 1536 ? 95.5 : 94}"
          window="power"
          widget
          app
          power
        ></window-icon>

        <blogs-window id="blogs"></blogs-window>
        <microblogs-window id="micro-blogs"></microblogs-window>

        <file-manager id="file-manager"></file-manager>
        <file-manager id="system-folder" apps></file-manager>

        <player-widget id="cassette-player"></player-widget>
        <calculator-widget id="calculator"></calculator-widget>
        <change-logs id="changelogs"></change-logs>

        <snake-game id="snake"></snake-game>

        <blog-window closed></blog-window>
        <file-window></file-window>

        <date-time-app></date-time-app>
        <power-app id="power"></power-app>
        <site-info-app id="site-info"></site-info-app>
        <guest-book-app id="guestbook"></guest-book-app>
      </div>
    `
  }
}

customElements.define("home-page", HomePage);
