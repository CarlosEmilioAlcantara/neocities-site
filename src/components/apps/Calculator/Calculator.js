import { 
  selectScreen, 
  handleAppendNumber,
  handleAppendOperator,
} from "./CalculatorHandlers.js";

class Calculator extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.numberInputs = [];
    this.operatorInputs = [];
    this.onAppendNumber = (e) => handleAppendNumber(e);
    this.onAppendOperator = (e) => handleAppendOperator(e);
  }

  selectInputs() {
    this.numberInputs = Array.prototype.slice.call(
      this.shadowRoot
      .querySelectorAll("input[type=button]:not(.operator)")
    );

    this.operatorInputs = Array.prototype.slice.call(
      this.shadowRoot
      .querySelectorAll("input.operator")
    );
  }

  attachEventListeners() {
    this.numberInputs.map((input) => 
      input.addEventListener("click", this.onAppendNumber)
    );

    this.operatorInputs.map((input) => 
      input.addEventListener("click", this.onAppendOperator)
    );
  }

  detachEventListeners() {
    this.numberInputs.map((input) => 
      input.removeEventListener("click", this.onAppendNumber)
    );

    this.operatorInputs.map((input) => 
      input.removeEventListener("click", this.onAppendOperator)
    );
  }

  connectedCallback() {
    this.render();
    selectScreen(this);
    this.selectInputs();
    this.attachEventListeners();
  }

  disconnectedCallback() {
    this.detachEventListeners();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        @import url("${new URL("../../../index.css", import.meta.url)}");
        @import url("${new URL("./Calculator.css", import.meta.url)}");
      </style>

      <div class="calculator">
        <input 
          tabindex="-1"
          id="screen" 
          name="screen"  
          class="screen" 
          type="text"
          value=0 
          readonly
        />

        <div class="buttons">
          <input type="button" class="operator" value="C" />
          <input type="button" class="operator" value="%" />
          <input type="button" class="operator" value="/" />
          <input type="button" class="operator" value="*" />
        </div>

        <div class="buttons">
          <input type="button" value="7" />
          <input type="button" value="8" />
          <input type="button" value="9" />
          <input type="button" class="operator" value="-" />
        </div>

        <div class="buttons">
          <input type="button" value="4" />
          <input type="button" value="5" />
          <input type="button" value="6" />
          <input type="button" class="operator" value="+" />
        </div>

        <div class="bottom">
          <div class="left">
            <div class="buttons">
              <input type="button" value="1" />
              <input type="button" value="2" />
              <input type="button" value="3" />
            </div>

            <div class="buttons">
              <input id="zero" type="button" value="0" />
              <input type="button" value="." />
            </div>
          </div>

          <div class="buttons">
            <input id="equal" class="operator" type="button" value="=" />
          </div>
        </div>
      </div>
    `
  }
}

customElements.define("calculator-app", Calculator);
