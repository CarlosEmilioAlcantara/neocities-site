import { getDate } from "../../../utils/data/getDate.js";
import { timer } from "./DateTimeHandlers.js";

class DateTime extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.date = getDate();
  }

  connectedCallback() {
    this.render();
    timer(this);
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        @import url("${new URL("../../../index.css", import.meta.url)}");
        @import url("${new URL("./DateTime.css", import.meta.url)}");
      </style>

      <div class="datetime">
        <div class="top">
          <ul>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
          </ul>
        </div>

        <div class="time">
          <p id="hour"></p>
          <p id="minutes"></p>
          <p id="seconds"></p>
          <p id="daytime"></p>
        </div>

        <div class="date">
          <p>${this.date.month}</p>
          <p id="date-number">${this.date.date}</p>
          <p id="year">${this.date.year}</p>
        </div>
      </div>
    `
  }
}

customElements.define("date-time", DateTime);