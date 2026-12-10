const FetchURLs = async () => {
  const urlsToFetch = [
    "https://www.thesportsdb.com/api/v1/json/123/eventsnext.php?id=133772", // Ajax
    "https://www.thesportsdb.com/api/v1/json/123/eventsnext.php?id=133739", // FC Barcelona
    "https://www.thesportsdb.com/api/v1/json/123/eventsnext.php?id=133905", // The Netherlands
    "https://api.jolpi.ca/ergast/f1/current/next.json", // F1
  ];

  return Promise.all(
    urlsToFetch.map(async (url) => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          console.error(`Request failed (${response.status}): ${url}`);
          return null;
        }

        return await response.json();
      } catch (error) {
        console.error(`Failed to fetch ${url}:`, error);
        return null;
      }
    }),
  );
};

export default FetchURLs;
