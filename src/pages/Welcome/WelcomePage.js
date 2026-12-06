import "../../components/ui/Banner/Banner.js";
import "../../components/window/WindowContainer/WindowContainer.js";
import "../../components/window/TitleBar/TitleBar.js";
import "../../components/window/WindowContent/WindowContent.js";
import "../../components/window/WindowIcon/WindowIcon.js";
import "../../components/ui/Button/Button.js";
import "../../components/ui/Alert/Alert.js";
import { navigate } from "../../main.js";

class WelcomePage extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  
  connectedCallback() {
    this.render();

    const button = this.shadowRoot.querySelector("ui-button");
    const alert = this.shadowRoot.querySelector("alert-box");

    const username = this.shadowRoot.querySelector("#username");
    const password = this.shadowRoot.querySelector("#password");
  
    button.action = () => {
      if (username.value !== "Snibbenings") {
        alert.setAttribute("message", "Username is incorrect");
        alert.removeAttribute("closed");
        return;
      }

      if (password.value !== "incorrect") {
        alert.setAttribute("message", "Password is incorrect");
        alert.removeAttribute("closed");
        return;
      }

      navigate("/home");
    };
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        @import url("${new URL("../../index.css", import.meta.url)}");
        @import url("${new URL("./WelcomePage.css", import.meta.url)}");
      </style>

      <div class="welcome">
        <alert-banner 
          message="This site is under construction!"
          warning="true"
        ></alert-banner>

        <div class="login-container">
          <div class="login">
            <div class="inputs top">
              <label for="username">Username</label>
              <input 
                type="text"
                id="username" 
                name="username" 
                spellcheck="false" 
                autocomplete="off"
              />
            </div>

            <div class="inputs bottom">
              <label for="password">Password</label>
              <input 
                type="password"
                id="password" 
                name="password" 
                spellcheck="false" 
                autocomplete="off"
              />
            </div>

            <ui-button label="Log In"></ui-button>
          </div>
        </div>

        <div class="note-container">
          <div class="note-shadow"></div>

          <div class="note-border">
            <div class="note">
              <p>Username: Snibbenings</p>
              <p>Password: incorrect</p>
            </div>
          </div>
        </div>

        <alert-box 
          variant="warning" 
          message="${this.alertMessage}"
          closed
        ></alert-box>
      </div>
    `;
  }
}

customElements.define("welcome-page", WelcomePage);
