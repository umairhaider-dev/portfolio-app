import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { fonts } from '../theme';
import { useTheme } from '../ThemeContext';
import { skills } from '../data';

export default function SkillsScreen() {
  const { colors } = useTheme();
  const styles = makeStyles(colors);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Skills</Text>
      {skills.map((group, i) => (
        <View key={i} style={styles.group}>
          <Text style={styles.category}>{group.category}</Text>
          <View style={styles.badges}>
            {group.items.map((skill, j) => (
              <View key={j} style={styles.badge}>
                <Text style={styles.badgeText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingTop: 60 },
  heading: { fontSize: 28, fontFamily: fonts.bold, color: colors.text, marginBottom: 24 },
  group: { marginBottom: 28 },
  category: { fontSize: 16, fontFamily: fonts.semi, color: colors.primary, marginBottom: 12 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  badge: {
    backgroundColor: colors.card, borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 8,
    borderWidth: 1, borderColor: colors.border,
  },
  badgeText: { fontSize: 13, fontFamily: fonts.regular, color: colors.text },
});