import { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated } from 'react-native';
import Card from '../components/Card';
import FadeInView from '../components/FadeInView';
import { fonts } from '../theme';
import { useTheme } from '../ThemeContext';
import { profile } from '../data';

export default function HomeScreen() {
  const { colors } = useTheme();
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.12,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const styles = makeStyles(colors);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      <FadeInView delay={0}>
        <View style={styles.header}>
          <View style={styles.avatarWrapper}>
            <Animated.View style={[styles.avatarRing, { transform: [{ scale: pulse }] }]} />
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{profile.initials}</Text>
            </View>
          </View>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.role}>{profile.role}</Text>
        </View>
      </FadeInView>

      <FadeInView delay={150}>
        <Card>
          <Text style={styles.cardTitle}>About Me</Text>
          <Text style={styles.cardBody}>{profile.bio}</Text>
        </Card>
      </FadeInView>

      <FadeInView delay={300}>
        <View style={styles.statsRow}>
          {profile.stats.map((s, i) => (
            <View key={i} style={styles.statBox}>
              <Text style={styles.statNum}>{s.num}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      </FadeInView>

    </ScrollView>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingTop: 60 },
  header: { alignItems: 'center', marginBottom: 32 },
  avatarWrapper: {
    width: 90, height: 90,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 16,
  },
  avatarRing: {
    position: 'absolute',
    width: 100, height: 100, borderRadius: 50,
    borderWidth: 2, borderColor: colors.primary,
    opacity: 0.5,
  },
  avatar: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { fontSize: 28, fontFamily: fonts.bold, color: '#fff' },
  name: { fontSize: 26, fontFamily: fonts.bold, color: colors.text, marginBottom: 4 },
  role: { fontSize: 14, fontFamily: fonts.regular, color: colors.subtext },
  cardTitle: { fontSize: 16, fontFamily: fonts.semi, color: colors.text, marginBottom: 8 },
  cardBody: { fontSize: 14, fontFamily: fonts.regular, color: colors.subtext, lineHeight: 22 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  statBox: {
    flex: 1, backgroundColor: colors.card, borderRadius: 16,
    padding: 16, alignItems: 'center', borderWidth: 1, borderColor: colors.border,
  },
  statNum: { fontSize: 24, fontFamily: fonts.bold, color: colors.primary },
  statLabel: { fontSize: 12, fontFamily: fonts.regular, color: colors.subtext, marginTop: 4 },
});