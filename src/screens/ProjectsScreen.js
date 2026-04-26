import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import Card from '../components/Card';
import FadeInView from '../components/FadeInView';
import { fonts } from '../theme';
import { useTheme } from '../ThemeContext';
import { projects } from '../data';

const categories = ['All', 'Mobile', 'Web'];

export default function ProjectsScreen() {
  const { colors } = useTheme();
  const [selected, setSelected] = useState('All');

  const styles = makeStyles(colors);

  const filtered = selected === 'All'
    ? projects
    : projects.filter(p => p.category === selected);

  return (
    <View style={styles.container}>

      <FadeInView delay={0}>
        <View style={styles.header}>
          <Text style={styles.heading}>Projects</Text>
          <View style={styles.filters}>
            {categories.map(cat => (
              <TouchableOpacity
                key={cat}
                style={[styles.filterBtn, selected === cat && styles.filterActive]}
                onPress={() => setSelected(cat)}
              >
                <Text style={[styles.filterText, selected === cat && styles.filterTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </FadeInView>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <FadeInView delay={index * 100}>
            <Card>
              <View style={styles.cardHeader}>
                <Text style={styles.title}>{item.title}</Text>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{item.category}</Text>
                </View>
              </View>
              <Text style={styles.desc}>{item.desc}</Text>
              <View style={styles.techRow}>
                {item.tech.map((t, i) => (
                  <View key={i} style={styles.techBadge}>
                    <Text style={styles.techText}>{t}</Text>
                  </View>
                ))}
              </View>
            </Card>
          </FadeInView>
        )}
      />
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 24, paddingTop: 60 },
  heading: { fontSize: 28, fontFamily: fonts.bold, color: colors.text, marginBottom: 16 },
  filters: { flexDirection: 'row', gap: 10 },
  filterBtn: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, borderWidth: 1, borderColor: colors.border,
    backgroundColor: colors.card,
  },
  filterActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  filterText: { fontFamily: fonts.regular, fontSize: 13, color: colors.subtext },
  filterTextActive: { color: '#fff', fontFamily: fonts.semi },
  list: { paddingHorizontal: 24, paddingBottom: 24 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { fontSize: 16, fontFamily: fonts.semi, color: colors.text, flex: 1 },
  categoryBadge: {
    backgroundColor: colors.background, borderRadius: 6,
    paddingHorizontal: 8, paddingVertical: 3,
    borderWidth: 1, borderColor: colors.border,
  },
  categoryText: { fontSize: 11, fontFamily: fonts.regular, color: colors.subtext },
  desc: { fontSize: 14, fontFamily: fonts.regular, color: colors.subtext, marginBottom: 12, lineHeight: 20 },
  techRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  techBadge: {
    backgroundColor: colors.background, borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 4,
    borderWidth: 1, borderColor: colors.primary,
  },
  techText: { fontSize: 12, fontFamily: fonts.regular, color: colors.primary },
});