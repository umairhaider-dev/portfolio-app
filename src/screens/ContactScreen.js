import { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Linking, TextInput, Alert
} from 'react-native';
import Card from '../components/Card';
import FadeInView from '../components/FadeInView';
import { useTheme } from '../ThemeContext';
import { fonts } from '../theme';
import { contacts } from '../data';

export default function ContactScreen() {
  const { colors } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Enter a valid email';
    if (!message.trim()) newErrors.message = 'Message is required';
    else if (message.trim().length < 10) newErrors.message = 'Message too short';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSend = () => {
    if (!validate()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  const styles = makeStyles(colors);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      <FadeInView delay={0}>
        <Text style={styles.heading}>Contact</Text>
        <Text style={styles.sub}>Let's work together. Reach out anytime.</Text>
      </FadeInView>

      {/* Contact links */}
      <FadeInView delay={100}>
        {contacts.map((c, i) => (
          <TouchableOpacity key={i} onPress={() => Linking.openURL(c.url)}>
            <Card style={styles.contactCard}>
              <Text style={styles.label}>{c.label}</Text>
              <Text style={styles.value}>{c.value}</Text>
            </Card>
          </TouchableOpacity>
        ))}
      </FadeInView>

      {/* Message form */}
      <FadeInView delay={200}>
        <Text style={styles.formTitle}>Send a Message</Text>

        {sent && (
          <View style={styles.successBox}>
            <Text style={styles.successText}>✅ Message sent! I'll get back to you soon.</Text>
          </View>
        )}

        <Text style={styles.inputLabel}>Name</Text>
        <TextInput
          style={[styles.input, errors.name && styles.inputError]}
          placeholder="Your name"
          placeholderTextColor={colors.subtext}
          value={name}
          onChangeText={setName}
        />
        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

        <Text style={styles.inputLabel}>Email</Text>
        <TextInput
          style={[styles.input, errors.email && styles.inputError]}
          placeholder="your@email.com"
          placeholderTextColor={colors.subtext}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

        <Text style={styles.inputLabel}>Message</Text>
        <TextInput
          style={[styles.input, styles.textArea, errors.message && styles.inputError]}
          placeholder="Tell me about your project..."
          placeholderTextColor={colors.subtext}
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={5}
          textAlignVertical="top"
        />
        {errors.message && <Text style={styles.errorText}>{errors.message}</Text>}

        <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
          <Text style={styles.sendBtnText}>Send Message</Text>
        </TouchableOpacity>
      </FadeInView>

    </ScrollView>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingTop: 60, paddingBottom: 40 },
  heading: { fontSize: 28, fontFamily: fonts.bold, color: colors.text, marginBottom: 8 },
  sub: { fontSize: 14, fontFamily: fonts.regular, color: colors.subtext, marginBottom: 24 },
  contactCard: { backgroundColor: colors.card, borderColor: colors.border },
  label: { fontSize: 12, fontFamily: fonts.regular, color: colors.primary, marginBottom: 4 },
  value: { fontSize: 15, fontFamily: fonts.semi, color: colors.text },
  formTitle: { fontSize: 20, fontFamily: fonts.bold, color: colors.text, marginTop: 16, marginBottom: 16 },
  inputLabel: { fontSize: 13, fontFamily: fonts.semi, color: colors.text, marginBottom: 6 },
  input: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.text,
    marginBottom: 6,
  },
  inputError: { borderColor: '#FF6B6B' },
  textArea: { height: 120 },
  errorText: { fontSize: 12, fontFamily: fonts.regular, color: '#FF6B6B', marginBottom: 10 },
  successBox: {
    backgroundColor: '#1A3A2A',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#2ECC71',
  },
  successText: { color: '#2ECC71', fontFamily: fonts.semi, fontSize: 14 },
  sendBtn: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  sendBtnText: { color: '#fff', fontFamily: fonts.bold, fontSize: 16 },
});