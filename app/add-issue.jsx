import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import api from '../src/api/axiosInstance';
import IssueForm from '../src/components/IssueForm';
import { COLORS } from '../src/constants/colors';

export default function AddIssueScreen() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleAddIssue = (formData) => {
    setSubmitting(true);
    api.post('/issues', { ...formData, status: 'reported', createdAt: new Date().toISOString() })
      .then(() => {
        setSubmitting(false);
        setSubmitted(true);
      })
      .catch(() => {
        setSubmitting(false);
      });
  };

  if (submitted) {
    return (
      <View style={styles.successContainer}>
        <Ionicons 
          name="checkmark-circle" 
          size={80} 
          color= '#10B981' 
        />
        <Text style={styles.successTitle}>Your report has been submitted!</Text>
        <Text style={styles.successSubtitle}>Thank you for helping your community.</Text>
        <TouchableOpacity 
          style={styles.successButton} 
          onPress={() => router.back()}
        >
          <Text style={styles.successButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <IssueForm onSubmit={handleAddIssue} submitLabel={submitting ? 'Submitting...' : 'Report Issue'} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    padding: 20,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 16,
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 8,
    textAlign: 'center',
  },
  successButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginTop: 30,
  },
  successButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});