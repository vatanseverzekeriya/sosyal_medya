import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ZScreen, ZText, ZButton } from '../src/components';
import { useTheme } from '../src/theme';

const MOCK_THREADS = [
  { id: '1', title: 'Tasarım Ekibi', preview: 'Yeni hikaye filtresi hazır mı?' },
  { id: '2', title: 'Oyun Lobisi', preview: '20.00’da ranked var mı?' },
  { id: '3', title: 'Müzik Kulübü', preview: 'Yeni playlist paylaştım.' },
];

export default function MessagesScreen() {
  const { palette, spacing } = useTheme();

  return (
    <ZScreen style={{ padding: spacing.md }}>
      <View style={styles.header}>
        <ZText variant="title">Mesajlar</ZText>
        <ZButton label="Yeni DM" variant="secondary" style={styles.newButton} />
      </View>
      <FlatList
        data={MOCK_THREADS}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        renderItem={({ item }) => (
          <View style={[styles.threadCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <ZText variant="subtitle">{item.title}</ZText>
            <ZText color="textSecondary">{item.preview}</ZText>
          </View>
        )}
        ListFooterComponent={<ZText color="textSecondary">Gerçek zamanlı altyapı sonraki sprintte eklenecek.</ZText>}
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
  newButton: {
    paddingHorizontal: 18,
  },
  threadCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
  },
});
