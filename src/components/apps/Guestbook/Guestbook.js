class Guestbook extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    const script = document.createElement("script");
    script.textContent = `
      const WORKER_URL = "https://snibbenings-guestbook.agq-xyz.workers.dev";

      const jsonp = (path, params, done) => {
        const cbName = "gb" + Math.random().toString(36).slice(2);
        window[cbName] = function (data) {
          delete window[cbName];
          script.remove();
          done(data);
        };
        params.callback = cbName;
        const script = document.createElement("script");
        script.src = WORKER_URL + path + "?" + new URLSearchParams(params);
        document.body.appendChild(script);
      }

      const guestbook = document
        .querySelector("home-page")
        .shadowRoot
        .querySelector("guest-book-app")
        .shadowRoot
        .querySelector("guest-book")

      const loadEntries = () => {
        jsonp("/entries", {}, (entries) => {
          const box = guestbook.shadowRoot.getElementById("entries");
          box.innerHTML = "";

          entries.forEach(function (entry) {
            const name = document.createElement("small");
            name.textContent = entry.name;

            const date = document.createElement("small");

            date.textContent = 
              " on " + 
              new Date(entry.time)
                .toLocaleDateString("ja-JP")
                .replaceAll("/", "-");

            const message = document.createElement("p");
            message.textContent = entry.message;

            const div = document.createElement("div");
            div.append(name, date, message);
            box.appendChild(div);
          });
        });
      }

      guestbook.shadowRoot
        .querySelector("form")
        .addEventListener("submit", (e) => {
          e.preventDefault();
          const button = guestbook.shadowRoot.querySelector("button");
          button.textContent = "Signing...";
          button.style.pointerEvents = "none";

          jsonp("/sign", {
            name: guestbook.shadowRoot.querySelector("#name").value,
            message: guestbook.shadowRoot.querySelector("#message").value,
            website: guestbook.shadowRoot.querySelector("#website").value,
          }, function (result) {
            if (result.ok) {
              guestbook.shadowRoot.querySelector("form").reset();
              button.textContent = "Sign";
              button.style.pointerEvents = "auto";
              loadEntries();
            }
          });
        });

      loadEntries();
    `;

    this.render();
    this.shadowRoot.appendChild(script);
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        @import url("${new URL("../../../index.css", import.meta.url)}");
        @import url("${new URL("./Guestbook.css", import.meta.url)}");
      </style>

      <div class="guestbook">
        <div id="entries"></div>

        <form>
          <input 
            id="name" 
            maxlength="40" 
            placeholder="Your name..." 
            autocomplete="off" 
            spellcheck="false" 
            required 
          />

          <textarea 
            id="message" 
            maxlength="500" 
            placeholder="Your message..." 
            spellcheck="false" 
            required
          ></textarea>

          <input 
            id="website" 
            style="display:none" 
            tabindex="-1" 
            autocomplete="off" 
          />

          <button type="submit">Sign</button>
        </form> 
      </div>
    `
  }
}

customElements.define("guest-book", Guestbook);
