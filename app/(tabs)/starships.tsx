import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useInfiniteQuery } from '@tanstack/react-query';

import { Text } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import { useCreatedItems } from '@/context/CreatedItemsContext';
import { fetchStarshipsPage, getIdFromUrl } from '@/services/api';
import type { Starship } from '@/types/swapi';

export default function StarshipsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const { starships: createdStarships } = useCreatedItems();
  const isDark = colorScheme === 'dark';
  const searchStyle = [
    styles.search,
    isDark && { backgroundColor: '#2c2c2e', color: '#fff' },
  ];
  const placeholderColor = isDark ? '#999' : '#666';

  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setSearch(searchInput), 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
    refetch,
  } = useInfiniteQuery({
    queryKey: ['starships', search],
    queryFn: ({ pageParam }) => fetchStarshipsPage(pageParam, search),
    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
    initialPageParam: 1,
  });

  const items = data?.pages.flatMap((p) => p.data.results) ?? [];
  const filteredCreated = createdStarships.filter((s) =>
    s.name.toLowerCase().includes(searchInput.toLowerCase().trim())
  );
  const list = [...filteredCreated, ...items];

  if (isLoading && items.length === 0) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" />
        <Text style={styles.msg}>Loading…</Text>
      </View>
    );
  }

  if (isError && items.length === 0) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.error}>{(error as Error).message || 'Failed to load'}</Text>
        <Text style={styles.retry} onPress={() => refetch()}>
          Retry
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={list}
      keyExtractor={(item) => item.url}
      ListHeaderComponent={
        <View style={[styles.searchWrap, { paddingTop: insets.top + 8 }]}>
          <TextInput
            style={searchStyle}
            placeholder="Search by name"
            placeholderTextColor={placeholderColor}
            value={searchInput}
            onChangeText={setSearchInput}
            autoCapitalize="none"
          />
        </View>
      }
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.row}
          onPress={() => router.push(`/starship/${getIdFromUrl(item.url)}`)}
          activeOpacity={0.7}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.sub}>
            {item.model} · {item.starship_class}
          </Text>
        </TouchableOpacity>
      )}
      onEndReached={() => hasNextPage && !isFetchingNextPage && fetchNextPage()}
      onEndReachedThreshold={0.4}
      ListFooterComponent={
        isFetchingNextPage ? (
          <View style={styles.footer}>
            <ActivityIndicator size="small" />
          </View>
        ) : null
      }
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.msg}>No starships found</Text>
        </View>
      }
      contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  searchWrap: { paddingHorizontal: 16, paddingBottom: 12 },
  search: {
    height: 44,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    backgroundColor: '#eee',
  },
  row: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.08)',
  },
  name: { fontSize: 17, fontWeight: '600' },
  sub: { fontSize: 14, marginTop: 2, opacity: 0.7 },
  footer: { paddingVertical: 16, alignItems: 'center' },
  empty: { paddingVertical: 48, alignItems: 'center' },
  msg: { fontSize: 16 },
  error: { fontSize: 16, textAlign: 'center' },
  retry: { fontSize: 16, fontWeight: '600', marginTop: 8 },
});
