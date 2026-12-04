export const getDate = () => {
  const today = new Date();

  // Add padStart if you want a zero before single digit dates/months
  // const date = String(today.getDate()).padStart(2, "0");
  const date = String(today.getDate());
  // const month = String(today.getMonth() + 1); // Add 1 because January is 0
  const month = today.toLocaleDateString("default", { month: "long" });
  // const year = String(today.getFullYear()).slice(2);
  const year = String(today.getFullYear());

  // System6 alarm clock app date like styling
  // const dateString = date.length > 1 ? `${date}` : ` ${date}`;
  // const monthString = month.length > 1 ? `${month}` : ` ${month}`;
  // const yearString = year.length > 1 ? `${year}` : ` ${year}`;

  return { 
    date: date, 
    month: month, 
    year: year, 
  };
};