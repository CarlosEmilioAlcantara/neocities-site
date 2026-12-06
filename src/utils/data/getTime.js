export const getTime = () => {
  let time = new Date();
  let hour = time.getHours();
  let minutes = time.getMinutes();
  let seconds = time.getSeconds();
  let daytime;

  if (hour >= 12) {
    if (hour > 12) hour -= 12;
    daytime = "PM";
  } else if (hour === 0) {
    hour = 12;
    daytime = "AM";
  } else {
    daytime = "AM";
  }

  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  return {
    hour: `${hour}:`, 
    minutes: `${minutes}:`, 
    seconds: seconds, 
    daytime: daytime,
  }
};
