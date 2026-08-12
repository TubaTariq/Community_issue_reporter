import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import api from '../../src/api/axiosInstance';
import StatusBadge from '../../src/components/StatusBadge';
import { CATEGORIES } from '../../src/constants/categories';
import { COLORS } from '../../src/constants/colors';

const STATUS_FLOW = ['reported', 'in-progress', 'resolved'];

export default function IssueDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false); 

  useEffect(() => {
    api.get(`/issues/${id}`)
      .then(response => {
        setIssue(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load issue details.');
        setLoading(false);
      });
  }, [id]);

  const handleUpdateStatus = () => {
    if (!issue) return;
    
    const currentIndex = STATUS_FLOW.indexOf(issue.status);
    const nextStatus = STATUS_FLOW[(currentIndex + 1) % STATUS_FLOW.length];

    const updatedIssue = {
      title: issue.title,
      description: issue.description,
      category: issue.category,
      location: issue.location,
      status: nextStatus,        
      createdAt: issue.createdAt
    };
    setUpdating(true);  

    api.put(`/issues/${id}`, { ...issue, status: nextStatus })
      .then(response => {
        setIssue(response.data);
      })
      .catch(error => {
        console.log('Update error:', error);
        alert('Failed to update status.');
      })
      .finally(() => {
        setUpdating(false);  
      });
  };
  const handleDelete = () => {
    Alert.alert(
      'Delete Issue',
      'Are you sure you want to delete this issue?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setIsDeleting(true);
            api.delete(`/issues/${id}`)
            .then(() => {
              setIsDeleting(false);
              setDeleteSuccess(true);
              // Navigate back after showing success
              setTimeout(() => {
                router.replace('/');
              }, 2000);
            })
            .catch(error => {
              console.log('Delete error:', error);
              Alert.alert('Error', 'Failed to delete issue.');
              setIsDeleting(false);
            });
          },
        },
      ]
    );
  };

  if (deleteSuccess) {
    return (
      <View style={styles.successContainer}>
        <Ionicons name="checkmark-circle" size={100} color="#10B981" />
        <Text style={styles.successTitle}>Issue Deleted Successfully!</Text>
        <Text style={styles.successSubtitle}>The issue has been removed.</Text>
      </View>
    );
  }
      
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (error || !issue) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error || 'Issue not found'}</Text>
      </View>
    );
  }
 
  const category = CATEGORIES.find(c => c.value === issue.category);

  return (
    <View style={styles.container}>
      <Ionicons name={category?.icon || 'alert-circle'} size={48} color={COLORS.primary} />
      <Text style={styles.title}>{issue.title}</Text>
      <StatusBadge status={issue.status} />

      <Text style={styles.label}>Description</Text>
      <Text style={styles.text}>{issue.description}</Text>

      <Text style={styles.label}>Location</Text>
      <Text style={styles.text}>{issue.location}</Text>

      <Text style={styles.label}>Reported On</Text>
      <Text style={styles.text}>{new Date(issue.createdAt).toLocaleDateString()}</Text>

      <TouchableOpacity style={styles.updateButton} onPress={handleUpdateStatus} disabled={updating}>
        <Text style={styles.buttonText}>
          {updating ? 'Updating...' : 'Advance Status'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.buttonText}>Delete Issue</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.editButton} onPress={() => router.push(`/issue/edit/${id}`)}>
        <Text style={styles.buttonText}>Edit Issue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: 
  { flex: 1, 
    backgroundColor:COLORS.background, 
    padding: 20 
  },
  centered: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: COLORS.background 
  },
  errorText: { 
    color: COLORS.reported, 
    fontSize: 16 
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#ffffff', 
    marginTop: 12, 
    marginBottom: 8 
  },
  label: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: '#ffffff', 
    marginTop: 16 
  },
  text: { 
    fontSize: 15, 
    color: '#3b4757', 
    marginTop: 4 
  },
  buttonText: { 
    color: COLORS.white, 
    fontWeight: 'bold', 
    fontSize: 16 
  },
  updateButton: {
    backgroundColor: '#1B2A4A',  
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  deleteButton: {
    backgroundColor: COLORS.reported,   
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  editButton: {
    backgroundColor: COLORS.secondary,    
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 12,
  },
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
});