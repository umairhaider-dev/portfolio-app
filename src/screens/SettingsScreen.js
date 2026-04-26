import { View, Text, StyleSheet, Switch, ScrollView } from 'react-native';
import FadeInView from '../components/FadeInView';
import { useTheme } from '../ThemeContext';
import { fonts } from '../theme';

export default function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const styles = makeStyles(colors);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <FadeInView delay={0}>
        <Text style={styles.heading}>Settings</Text>
      </FadeInView>

      <FadeInView delay={100}>
        <View style={styles.row}>
          <View>
            <Text style={styles.rowTitle}>Dark Mode</Text>
            <Text style={styles.rowSub}>Switch between dark and light theme</Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: '#ccc', true: colors.primary }}
            thumbColor="#fff"
          />
        </View>
      </FadeInView>
    </ScrollView>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingTop: 60 },
  heading: { fontSize: 28, fontFamily: fonts.bold, color: colors.text, marginBottom: 24 },
  row: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: colors.card, borderRadius: 16, padding: 20,
    borderWidth: 1, borderColor: colors.border, marginBottom: 12,
  },
  rowTitle: { fontSize: 15, fontFamily: fonts.semi, color: colors.text, marginBottom: 4 },
  rowSub: { fontSize: 12, fontFamily: fonts.regular, color: colors.subtext },
});