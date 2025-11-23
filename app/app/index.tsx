import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePlan } from '../src/PlanContext';

type Horizon = 'today' | 'week';

export default function CreatePlanScreen() {
  const router = useRouter();
  const [goal, setGoal] = useState('');
  const [horizon, setHorizon] = useState<Horizon>('today');
  const { createPlan, loading, error } = usePlan();

  const handleGeneratePlan = async () => {
    if (!goal.trim()) {
      Alert.alert('Validation Error', 'Please enter a goal');
      return;
    }

    try {
      await createPlan(goal, horizon);
      router.push('/plan');
    } catch (err) {
      Alert.alert('Error', 'Failed to generate plan. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.safeContainer} edges={['top', 'bottom']}>
      <ScrollView style={styles.container}>
        <View style={styles.content}>
        <Text style={styles.title}>🎯 Create Your Plan</Text>
        <Text style={styles.subtitle}>
          Turn your goal into actionable tasks
        </Text>

        <View style={styles.formGroup}>
          <Text style={styles.label}>What's your goal?</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Launch an ecommerce store"
            placeholderTextColor="#999"
            value={goal}
            onChangeText={setGoal}
            editable={!loading}
            multiline
            numberOfLines={3}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Time Horizon</Text>
          <View style={styles.horizonContainer}>
            <TouchableOpacity
              style={[
                styles.horizonButton,
                horizon === 'today' && styles.horizonButtonActive,
              ]}
              onPress={() => setHorizon('today')}
              disabled={loading}
            >
              <Text
                style={[
                  styles.horizonButtonText,
                  horizon === 'today' && styles.horizonButtonTextActive,
                ]}
              >
                Today
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.horizonButton,
                horizon === 'week' && styles.horizonButtonActive,
              ]}
              onPress={() => setHorizon('week')}
              disabled={loading}
            >
              <Text
                style={[
                  styles.horizonButtonText,
                  horizon === 'week' && styles.horizonButtonTextActive,
                ]}
              >
                This Week
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>⚠️ {error}</Text>
          </View>
        )}

        <TouchableOpacity
          style={[styles.generateButton, loading && styles.generateButtonDisabled]}
          onPress={handleGeneratePlan}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.generateButtonText}>Generate Plan</Text>
          )}
        </TouchableOpacity>

        {loading && (
          <Text style={styles.loadingText}>
            Creating your plan with AI...
          </Text>
        )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 32,
  },
  formGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#ddd',
    minHeight: 80,
    textAlignVertical: 'top',
  },
  horizonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  horizonButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  horizonButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  horizonButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
  },
  horizonButtonTextActive: {
    color: '#fff',
  },
  errorContainer: {
    backgroundColor: '#fee',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#f44',
  },
  errorText: {
    color: '#c33',
    fontSize: 14,
  },
  generateButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  generateButtonDisabled: {
    opacity: 0.6,
  },
  generateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
    marginTop: 8,
  },
});
