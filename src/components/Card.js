import { View, StyleSheet } from 'react-native';
import { useTheme } from '../ThemeContext';

export default function Card({ children, style }) {
  const { colors } = useTheme();

  return (
    <View style={[{
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 20,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: colors.border,
    }, style]}>
      {children}
    </View>
  );
}