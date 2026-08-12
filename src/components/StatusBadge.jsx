import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/colors';

export default function StatusBadge({ status }) {
  const statusColor =
    status === 'reported' ? COLORS.reported :
    status === 'in-progress' ? COLORS.inProgress :
    COLORS.resolved;

  return (
    <View style={[styles.badge, { backgroundColor: statusColor }]}>
      <Text style={styles.text}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});