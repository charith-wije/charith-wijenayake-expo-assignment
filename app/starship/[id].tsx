import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';

import { Text, View } from '@/components/Themed';
import { useCreatedItems } from '@/context/CreatedItemsContext';
import {
  fetchStarship,
  fetchFilm,
  fetchResourceName,
} from '@/services/api';

async function fetchStarshipDetail(id: string) {
  const data = await fetchStarship(id);
  const filmsPromise = Promise.all(
    (data.films || []).map((url) => fetchFilm(url).then((f) => f.title))
  );
  const pilotsPromise = Promise.all(
    (data.pilots || []).map(fetchResourceName)
  );
  const [filmTitles, pilotNames] = await Promise.all([
    filmsPromise,
    pilotsPromise,
  ]);
  return { starship: data, filmTitles, pilotNames };
}

export default function StarshipDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { getStarshipById } = useCreatedItems();
  const localStarship = id ? getStarshipById(id) : null;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['starshipDetail', id],
    queryFn: () => fetchStarshipDetail(id!),
    enabled: !!id && !localStarship,
  });

  const blockStyle = [styles.block, { marginBottom: 12 }];

  if (!id) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.error}>Not found</Text>
      </View>
    );
  }

  if (localStarship) {
    return (
      <ScrollView
        style={styles.flex}
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
        ]}>
        <Text style={styles.name}>{localStarship.name}</Text>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Model</Text>
          <Text>{localStarship.model}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Manufacturer</Text>
          <Text>{localStarship.manufacturer}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Cost in credits</Text>
          <Text>{localStarship.cost_in_credits}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Length</Text>
          <Text>{localStarship.length} m</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Max atmosphering speed</Text>
          <Text>{localStarship.max_atmosphering_speed}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Crew</Text>
          <Text>{localStarship.crew}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Passengers</Text>
          <Text>{localStarship.passengers}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Cargo capacity</Text>
          <Text>{localStarship.cargo_capacity}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Consumables</Text>
          <Text>{localStarship.consumables}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Hyperdrive rating</Text>
          <Text>{localStarship.hyperdrive_rating}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>MGLT</Text>
          <Text>{localStarship.MGLT}</Text>
        </View>
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Starship class</Text>
          <Text>{localStarship.starship_class}</Text>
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
          {(error as Error)?.message || 'Not found'}
        </Text>
      </View>
    );
  }

  const { starship, filmTitles, pilotNames } = data;

  return (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
      ]}>
      <Text style={styles.name}>{starship.name}</Text>

      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Model</Text>
        <Text>{starship.model}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Manufacturer</Text>
        <Text>{starship.manufacturer}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Cost in credits</Text>
        <Text>{starship.cost_in_credits}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Length</Text>
        <Text>{starship.length} m</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Max atmosphering speed</Text>
        <Text>{starship.max_atmosphering_speed}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Crew</Text>
        <Text>{starship.crew}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Passengers</Text>
        <Text>{starship.passengers}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Cargo capacity</Text>
        <Text>{starship.cargo_capacity}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Consumables</Text>
        <Text>{starship.consumables}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Hyperdrive rating</Text>
        <Text>{starship.hyperdrive_rating}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>MGLT</Text>
        <Text>{starship.MGLT}</Text>
      </View>
      <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
        <Text style={styles.label}>Starship class</Text>
        <Text>{starship.starship_class}</Text>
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
      {pilotNames.length > 0 && (
        <View style={blockStyle} lightColor="#f5f5f5" darkColor="#1c1c1e">
          <Text style={styles.label}>Pilots</Text>
          {pilotNames.map((name, i) => (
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
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  container: { paddingHorizontal: 20 },
  name: { fontSize: 26, fontWeight: '700', marginBottom: 20 },
  block: { padding: 16, borderRadius: 12 },
  label: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    opacity: 0.7,
    marginBottom: 4,
  },
  listItem: { fontSize: 16, marginTop: 6 },
  error: { fontSize: 16, color: '#c00' },
});
