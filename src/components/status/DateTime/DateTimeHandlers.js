import { getTime } from "../../../utils/data/getTime.js";

const timer = (component) => {
  let time;

  const hour = component
    .shadowRoot
    .querySelector("#hour");
  const minutes = component
    .shadowRoot
    .querySelector("#minutes");
  const seconds = component
    .shadowRoot
    .querySelector("#seconds");
  const daytime = component
    .shadowRoot
    .querySelector("#daytime");

  setInterval(() => {
    time = getTime();
    hour.innerText = time.hour;
    minutes.innerText = time.minutes;
    seconds.innerText = time.seconds;
    daytime.innerText = time.daytime;
  }, 1000);
};

export { timer }