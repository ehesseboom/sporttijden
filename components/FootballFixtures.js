import { View, Text, Image, StyleSheet } from "react-native";

const FootballFixtures = ({ data }) => {
  const fixtures = [
    { id: "ajax", fixture: data?.ajax },
    { id: "barcelona", fixture: data?.barcelona },
    { id: "netherlands", fixture: data?.netherlands },
  ]
    .filter((item) => item.fixture)
    .sort((a, b) => a.fixture.timestamp - b.fixture.timestamp);

  if (fixtures.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={[styles.text, styles.emptyState]}>
          Geen aankomende voetbalwedstrijden gevonden.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {fixtures.map(({ id, fixture }) => (
        <View key={id} style={styles.card}>
          <View style={styles.cardLeague}>
            <Text style={[styles.text, styles.league]}>{fixture.league}</Text>
          </View>
          <View style={styles.cardFixture}>
            <View style={styles.cardLeft}>
              <Text style={[styles.text, styles.date]}>{fixture.date}</Text>
              <Text style={styles.text}>{fixture.time}</Text>
            </View>
            <View style={styles.cardRight}>
              <View style={styles.teamRow}>
                {fixture.homeBadge ? (
                  <Image
                    source={{ uri: fixture.homeBadge }}
                    style={styles.teamBadge}
                  />
                ) : null}
                <Text style={styles.text}>{fixture.homeTeam}</Text>
              </View>
              <View style={styles.teamRow}>
                {fixture.awayBadge ? (
                  <Image
                    source={{ uri: fixture.awayBadge }}
                    style={styles.teamBadge}
                  />
                ) : null}
                <Text style={styles.text}>{fixture.awayTeam}</Text>
              </View>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
};

// Styling
const styles = StyleSheet.create({
  container: {
    display: "flex",
    gap: 10,
  },
  card: {
    backgroundColor: "hsl(0, 0%, 10%)",
    padding: 15,
    borderRadius: 10,
    display: "flex",
    gap: 5,
  },
  league: {
    color: "hsl(0, 0%, 45%)",
    fontSize: 12,
  },
  emptyState: {
    color: "hsl(0, 0%, 45%)",
  },
  cardFixture: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    display: "flex",
    gap: 15,
  },
  cardLeft: {
    borderRightWidth: 1,
    borderRightColor: "hsl(0, 0%, 30%)",
    paddingRight: 15,
    // minWidth: 75,
    width: 80,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  cardRight: {
    display: "flex",
    gap: 7,
  },
  teamRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  text: {
    color: "hsl(0, 0%, 90%)",
    fontFamily: "SofiaSans_700Bold",
    fontSize: 16,
  },
  teamBadge: {
    height: 20,
    width: 20,
  },
  date: {
    fontSize: 12,
    color: "hsl(0, 0%, 45%)",
  },
});

export default FootballFixtures;
