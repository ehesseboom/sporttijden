import FetchURLs from "./FetchData.js";

const ExtractTimestamp = async () => {
  // Formatting time
  const timeFormat = new Intl.DateTimeFormat("nl-NL", {
    hour: "numeric",
    minute: "numeric",
    timeZone: "Europe/Amsterdam",
  });

  // Formatting date
  const dateFormat = new Intl.DateTimeFormat("nl-NL", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  // Capitalizing date
  function capitalization(str) {
    return str.toUpperCase().slice(0, -1);
    // slicing the dot at the end
  }

  try {
    const data = await FetchURLs();

    // Football timestamps are usually UTC without a timezone suffix.
    function timestampFootball(event) {
      const timestampValue =
        typeof event?.strTimestamp === "string" && event.strTimestamp.trim()
          ? event.strTimestamp.trim()
          : typeof event?.dateEvent === "string" &&
              typeof event?.strTime === "string"
            ? `${event.dateEvent}T${event.strTime}`
            : null;

      if (!timestampValue) return null;

      const normalizedTimestamp = /(?:z|[+-]\d{2}:?\d{2})$/i.test(
        timestampValue,
      )
        ? timestampValue
        : `${timestampValue}Z`;
      const timestamp = Date.parse(normalizedTimestamp);
      return Number.isFinite(timestamp) ? timestamp : null;
    }

    function transformFootball(response) {
      const events = Array.isArray(response?.events) ? response.events : [];
      const fixtures = events
        .map((event) => {
          if (!event || typeof event !== "object") return null;

          const homeTeam =
            typeof event.strHomeTeam === "string"
              ? event.strHomeTeam.trim()
              : "";
          const awayTeam =
            typeof event.strAwayTeam === "string"
              ? event.strAwayTeam.trim()
              : "";
          const timestamp = timestampFootball(event);

          if (!homeTeam || !awayTeam || timestamp === null) return null;

          return {
            league:
              typeof event.strLeague === "string" && event.strLeague.trim()
                ? event.strLeague.trim()
                : "Voetbal",
            homeBadge:
              typeof event.strHomeTeamBadge === "string"
                ? event.strHomeTeamBadge
                : null,
            awayBadge:
              typeof event.strAwayTeamBadge === "string"
                ? event.strAwayTeamBadge
                : null,
            homeTeam,
            awayTeam,
            time: timeFormat.format(timestamp),
            date: capitalization(dateFormat.format(timestamp)),
            timestamp,
          };
        })
        .filter(Boolean)
        .sort((a, b) => a.timestamp - b.timestamp);

      return fixtures[0] || null;
    }

    // Formula 1 timestamp (excluding race)
    function timestampF1(dataIndex, session) {
      const sessionData = data[dataIndex].MRData.RaceTable.Races[0][session];
      if (!sessionData) return null;
      const date = sessionData.date;
      const time = sessionData.time;
      if (!date || !time) return null;
      return Date.parse(date + "T" + time);
    }

    // Formula 1 timestamp race
    const nextRace = data[3]?.MRData?.RaceTable?.Races?.[0];
    const raceTimestamp = nextRace
      ? Date.parse(nextRace.date + "T" + nextRace.time)
      : null;

    // Displayed data
    const cleanData = {
      ajax: transformFootball(data?.[0]),
      barcelona: transformFootball(data?.[1]),
      netherlands: transformFootball(data?.[2]),
      formula1: nextRace
        ? {
            grandPrix: nextRace.raceName,
            circuit: nextRace.Circuit.circuitName,
            fp1: {
              sessionName: "Free Practice 1",
              date: capitalization(
                dateFormat.format(timestampF1(3, "FirstPractice")),
              ),
              time: timeFormat.format(timestampF1(3, "FirstPractice")),
            },
            fp2: {
              sessionName: "Free Practice 2",
              date: capitalization(
                dateFormat.format(timestampF1(3, "SecondPractice")),
              ),
              time: timeFormat.format(timestampF1(3, "SecondPractice")),
            },
            fp3: {
              sessionName: "Free Practice 3",
              date: capitalization(
                dateFormat.format(timestampF1(3, "ThirdPractice")),
              ),
              time: timeFormat.format(timestampF1(3, "ThirdPractice")),
            },
            sprintQualy: {
              sessionName: "Sprint Qualification",
              date: capitalization(
                dateFormat.format(timestampF1(3, "SprintQualifying")),
              ),
              time: timeFormat.format(timestampF1(3, "SprintQualifying")),
            },
            sprintRace: {
              sessionName: "Sprint",
              date: capitalization(dateFormat.format(timestampF1(3, "Sprint"))),
              time: timeFormat.format(timestampF1(3, "Sprint")),
            },
            qualy: {
              sessionName: "Qualification",
              date: capitalization(
                dateFormat.format(timestampF1(3, "Qualifying")),
              ),
              time: timeFormat.format(timestampF1(3, "Qualifying")),
            },
            race: {
              sessionName: "Race",
              date: capitalization(dateFormat.format(raceTimestamp)),
              time: timeFormat.format(raceTimestamp),
            },
          }
        : null,
    };
    // console.log("cleanData:", JSON.stringify(cleanData, null, 2));
    return cleanData;
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

export default ExtractTimestamp;
