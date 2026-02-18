import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuery } from "@tanstack/react-query";

import { Text, View } from "@/components/Themed";
import { useCreatedItems } from "@/context/CreatedItemsContext";
import {
  fetchPerson,
  fetchFilm,
  fetchPlanet,
  fetchResourceName,
} from "@/services/api";
import type { Person } from "@/types/swapi";

async function fetchPersonDetail(id: string) {
  const data = await fetchPerson(id);
  const filmsPromise = Promise.all(
    (data.films || []).map((url) => fetchFilm(url).then((f) => f.title))
  );
  const homeworldPromise = data.homeworld
    ? fetchPlanet(data.homeworld).then((p) => p.name)
    : Promise.resolve(null);
  const speciesPromise = Promise.all(
    (data.species || []).map(fetchResourceName)
  );
  const vehiclesPromise = Promise.all(
    (data.vehicles || []).map(fetchResourceName)
  );
  const starshipsPromise = Promise.all(
    (data.starships || []).map(fetchResourceName)
  );

  const [filmTitles, homeworldName, speciesNames, vehicleNames, starshipNames] =
    await Promise.all([
      filmsPromise,
      homeworldPromise,
      speciesPromise,
      vehiclesPromise,
      starshipsPromise,
    ]);

  return {
    person: data,
    filmTitles,
    homeworldName,
    speciesNames,
    vehicleNames,
    starshipNames,
  };
}

export default function PersonDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { getPersonById } = useCreatedItems();
  const localPerson = id ? getPersonById(id) : null;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["personDetail", id],
    queryFn: () => fetchPersonDetail(id!),
    enabled: !!id && !localPerson,
  });

  if (!id) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.error}>Not found</Text>
      </View>
    );
  }

  const blockStyle = [styles.block, { marginBottom: 12 }];

  if (localPerson) {
    return (
      <ScrollView
        style={styles.flex}
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
        ]}>
        <Text style={styles.name}>{localPerson.name}</Text>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Height</Text>
          <Text>{localPerson.height} cm</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Mass</Text>
          <Text>
            {localPerson.mass !== "unknown"
              ? `${localPerson.mass} kg`
              : localPerson.mass}
          </Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Hair color</Text>
          <Text>{localPerson.hair_color}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Skin color</Text>
          <Text>{localPerson.skin_color}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Eye color</Text>
          <Text>{localPerson.eye_color}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Birth year</Text>
          <Text>{localPerson.birth_year}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Gender</Text>
          <Text>{localPerson.gender}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Homeworld</Text>
          <Text>{localPerson.homeworld || "—"}</Text>
        </View>
      </ScrollView>
    );
  }

  if (isLoading) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" />
        <Text>Loading…</Text>
      </View>
    );
  }

  if (isError || !data) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.error}>
          {(error as Error)?.message || "Not found"}
        </Text>
      </View>
    );
  }

  const {
    person,
    filmTitles,
    homeworldName,
    speciesNames,
    vehicleNames,
    starshipNames,
  } = data;
  return (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
      ]}>
      <Text style={styles.name}>{person.name}</Text>

      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Height</Text>
        <Text>{person.height} cm</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Mass</Text>
        <Text>
          {person.mass !== "unknown" ? `${person.mass} kg` : person.mass}
        </Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Hair color</Text>
        <Text>{person.hair_color}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Skin color</Text>
        <Text>{person.skin_color}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Eye color</Text>
        <Text>{person.eye_color}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Birth year</Text>
        <Text>{person.birth_year}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Gender</Text>
        <Text>{person.gender}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Homeworld</Text>
        <Text>{homeworldName ?? person.homeworld ?? "—"}</Text>
      </View>

      {filmTitles.length > 0 && (
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Films</Text>
          {filmTitles.map((title, i) => (
            <Text key={i} style={styles.listItem}>
              · {title}
            </Text>
          ))}
        </View>
      )}
      {speciesNames.length > 0 && (
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Species</Text>
          {speciesNames.map((name, i) => (
            <Text key={i} style={styles.listItem}>
              · {name}
            </Text>
          ))}
        </View>
      )}
      {vehicleNames.length > 0 && (
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Vehicles</Text>
          {vehicleNames.map((name, i) => (
            <Text key={i} style={styles.listItem}>
              · {name}
            </Text>
          ))}
        </View>
      )}
      {starshipNames.length > 0 && (
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Starships</Text>
          {starshipNames.map((name, i) => (
            <Text key={i} style={styles.listItem}>
              · {name}
            </Text>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
  container: { paddingHorizontal: 20 },
  name: { fontSize: 26, fontWeight: "700", marginBottom: 20 },
  block: { padding: 16, borderRadius: 12 },
  label: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    opacity: 0.7,
    marginBottom: 4,
  },
  listItem: { fontSize: 16, marginTop: 6 },
  error: { fontSize: 16, color: "#c00" },
});