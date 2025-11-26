import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ZScreen, ZText, ZButton } from '../src/components';
import { useTheme } from '../src/theme';

const ROOMS = [
  { id: 'lounge', title: 'Global Lounge', members: 128, category: 'Sohbet' },
  { id: 'gaming', title: 'Valorant Ligi', members: 42, category: 'Oyun' },
  { id: 'music', title: 'Gece Modu Playlist', members: 73, category: 'Müzik' },
];

export default function RoomsScreen() {
  const { palette, spacing } = useTheme();

  return (
    <ZScreen style={{ padding: spacing.md }}>
      <View style={styles.header}>
        <ZText variant="title">Odalar</ZText>
        <ZButton label="Oda Kur" />
      </View>
      <FlatList
        data={ROOMS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: spacing.lg }}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        renderItem={({ item }) => (
          <View style={[styles.roomCard, { borderColor: palette.border, backgroundColor: palette.surfaceMuted }]}>
            <ZText variant="subtitle">{item.title}</ZText>
            <ZText color="textSecondary">
              {item.category} · {item.members} kişi aktif
            </ZText>
            <ZButton label="Katıl" variant="secondary" style={styles.joinButton} />
          </View>
        )}
      />
    </ZScreen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  roomCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
  },
  joinButton: {
    marginTop: 12,
  },
});
