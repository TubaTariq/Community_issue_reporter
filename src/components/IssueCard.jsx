import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CATEGORIES } from '../constants/categories';
import { COLORS } from '../constants/colors';
import StatusBadge from './StatusBadge';

export default function IssueCard({ issue, onPress }) {
  const category = CATEGORIES.find(c => c.value === issue.category);
  const iconName = category?.icon || 'alert-circle';
  const isNew = new Date(issue.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Ionicons name={category?.icon || 'alert-circle'} size={28} color={COLORS.primary} />

      <View style={styles.info}>
        <Text style={styles.title}>{issue.title}</Text>
        <Text style={styles.location}>{issue.location}</Text>
        <Text style={styles.timestamp}>
          {new Date(issue.createdAt).toLocaleDateString()}
        </Text>
        {isNew && (
          <View style={styles.newBadge}>
            <Text style={styles.newBadgeText}>New</Text>
          </View>
        )}
        <StatusBadge status={issue.status} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 14,
    marginVertical: 6,
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  location: {
    fontSize: 13,
    color: COLORS.lightText || '#6B7A8F',
    marginBottom: 2,
  },
  timestamp: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  newBadge: {
    backgroundColor: COLORS.resolved,  
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  info: {
    marginLeft: 12,
    flex: 1,
  },
  newBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  }
});