import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import api from '../../../src/api/axiosInstance';
import IssueForm from '../../../src/components/IssueForm';
import { COLORS } from '../../../src/constants/colors';

export default function EditIssueScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get(`/issues/${id}`)
      .then(response => {
        setIssue(response.data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id]);

  const handleUpdate = (formData) => {
    if (!issue) return; 
    setSubmitting(true);
    api.put(`/issues/${id}`, { ...formData, status: issue.status })
      .then(() => {
        router.replace(`/issue/${id}`);
      })
      .catch(() => {
        setSubmitting(false);
      });
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!issue) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <IssueForm
        initialValues={issue}
        onSubmit={handleUpdate}
        submitLabel={submitting ? 'Updating...' : 'Update Issue'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
});