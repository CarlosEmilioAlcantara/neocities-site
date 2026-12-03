export const fetchSiteInfo = async () => {
  try {
    const response = await fetch("https://neocities.org/api/info?sitename=snibbenings", {
      headers: {
                "User-Agent": "Neocities-Hit-Counter/1.0 (https://neocities.org/api/info?sitename=snibbening)",
      },
    })
    const data = await response.json();
    console.log(data);
  } catch (err) {
    console.log(err);
  }
};