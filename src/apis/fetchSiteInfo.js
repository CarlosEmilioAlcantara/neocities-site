export const fetchSiteInfo = async () => {
  try {
    const response = await fetch(
      "https://resrc.cock.institute/v1/neocities?site=snibbenings"
    )

    const data = await response.json();
    return data;
  } catch (err) {
    console.log(err);
  }
};
