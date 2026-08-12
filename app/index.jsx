import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import api from '../src/api/axiosInstance';
import IssueCard from '../src/components/IssueCard';
import { COLORS } from '../src/constants/colors';

export default function IssueListScreen() {
  const router = useRouter();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchText, setSearchText] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const unsubscribe = router.events?.on('focus', fetchIssues);
    fetchIssues();
    return unsubscribe;
  }, []);

  const fetchIssues = () => {
    api.get('/issues')
      .then(response => {
        setIssues(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load issues.');
        setLoading(false);
      });
  };

  const handleRefresh = () => {
    setRefreshing(true);
    api.get('/issues')
      .then(response => {
        setIssues(response.data);
        setToastMessage(`✅ Refreshed ${response.data.length} issues`);
        setTimeout(() => setToastMessage(''), 2500);
      })
      .catch(() => {
        setError('Failed to refresh issues.');
      })
      .finally(() => {
        setRefreshing(false);
      });
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.header}>Community Issues</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={() => router.push('/my-issues')}>
              <Ionicons name="person-outline" size={28} color={COLORS.primary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleRefresh} style={styles.refreshButton}>
              <Ionicons name="refresh-outline" size={28} color={COLORS.primary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/add-issue')}>
              <Ionicons name="add-circle" size={32} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {toastMessage ? (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toastMessage}</Text>
        </View>
      ) : null}

      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search issues..."
          placeholderTextColor="#9CA3AF"
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <ScrollView
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterScrollContainer}
        style={{ flexGrow: 0, flexShrink: 1, height: 50 }}
      >
        <TouchableOpacity
          style={[styles.filterButton, statusFilter === 'all' && styles.filterActive]}
          onPress={() => setStatusFilter('all')}
        >
          <Text style={[styles.filterText, statusFilter === 'all' && styles.filterTextActive]}>
            All ({issues.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, statusFilter === 'reported' && styles.filterActive]}
          onPress={() => setStatusFilter('reported')}
        >
          <Text style={[styles.filterText, statusFilter === 'reported' && styles.filterTextActive]}>
            Reported ({issues.filter(i => i.status === 'reported').length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, statusFilter === 'in-progress' && styles.filterActive]}
          onPress={() => setStatusFilter('in-progress')}
        >
          <Text style={[styles.filterText, statusFilter === 'in-progress' && styles.filterTextActive]}>
            In Progress ({issues.filter(i => i.status === 'in-progress').length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, statusFilter === 'resolved' && styles.filterActive]}
          onPress={() => setStatusFilter('resolved')}
        >
          <Text style={[styles.filterText, statusFilter === 'resolved' && styles.filterTextActive]}>
            Resolved ({issues.filter(i => i.status === 'resolved').length})
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {issues.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="checkmark-done-circle" size={64} color={COLORS.resolved} />
          <Text style={styles.emptyTitle}>No issues reported yet</Text>
          <Text style={styles.emptySubtitle}>
            Tap the + button to report your first issue
          </Text>
        </View>
      ) : (
        <FlatList
          data={issues
            .filter(issue =>
              statusFilter === 'all' || issue.status === statusFilter
            )
            .filter(issue =>
              issue.title.toLowerCase().includes(searchText.toLowerCase()) ||
              issue.description.toLowerCase().includes(searchText.toLowerCase())
            )
          }
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <IssueCard issue={item} onPress={() => router.push(`/issue/${item.id}`)} />
          )}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          nestedScrollEnabled={true}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerContainer: {
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginLeft: 15,
  },
  refreshButton: {
    padding: 4,
  },
  toast: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginHorizontal: 20,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  toastText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    marginBottom: 12,
    marginTop: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 15,
    color: COLORS.text,
  },
  filterScrollContainer: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    gap: 6,
  },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  filterActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '500',
  },
  filterTextActive: {
    color: COLORS.white,
    fontWeight: '600',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  errorText: {
    color: COLORS.reported,
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    backgroundColor: COLORS.background,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
  },
});