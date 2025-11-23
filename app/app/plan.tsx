import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePlan } from '../src/PlanContext';
import { Priority, Task } from '../src/types';

export default function PlanScreen() {
  const router = useRouter();
  
  const handleBack = () => {
    router.back();
  };
  const { plan, completedTasks, toggleTaskComplete, clearPlan } = usePlan();
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all');

  const filteredTasks = useMemo(() => {
    if (!plan) return [];

    return plan.tasks.filter((task) =>
      filterPriority === 'all' ? true : task.priority === filterPriority
    );
  }, [plan, filterPriority]);

  const handleClearPlan = () => {
    Alert.alert('Clear Plan', 'Are you sure? This will delete your plan.', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Delete',
        onPress: async () => {
          await clearPlan();
          router.replace('/');
        },
        style: 'destructive',
      },
    ]);
  };

  const handleNewPlan = () => {
    Alert.alert('New Plan', 'Create a new plan?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Create',
        onPress: async () => {
          await clearPlan();
          router.replace('/');
        },
      },
    ]);
  };

  if (!plan || plan.tasks.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>📋 No Plan Yet</Text>
        <Text style={styles.emptyText}>
          Create a plan to get started
        </Text>
        <TouchableOpacity
          style={styles.emptyButton}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.emptyButtonText}>Create Plan</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const completedCount = completedTasks.size;
  const totalCount = plan.tasks.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const renderTaskItem = ({ item }: { item: Task }) => {
    const isCompleted = completedTasks.has(item.id);
    const priorityColor = {
      high: '#f44',
      medium: '#ff9800',
      low: '#4caf50',
    }[item.priority];

    return (
      <TouchableOpacity
        style={[styles.taskItem, isCompleted && styles.taskItemCompleted]}
        onPress={() => toggleTaskComplete(item.id)}
      >
        <View style={styles.taskCheckbox}>
          <View
            style={[
              styles.checkbox,
              isCompleted && styles.checkboxChecked,
            ]}
          >
            {isCompleted && <Text style={styles.checkmark}>✓</Text>}
          </View>
        </View>

        <View style={styles.taskContent}>
          <Text
            style={[
              styles.taskTitle,
              isCompleted && styles.taskTitleCompleted,
            ]}
          >
            {item.emoji && `${item.emoji} `}
            {item.title}
          </Text>

          <View style={styles.taskMeta}>
            <Text style={styles.taskDate}>📅 {item.dueDate}</Text>
            <View
              style={[styles.priorityBadge, { backgroundColor: priorityColor }]}
            >
              <Text style={styles.priorityText}>
                {item.priority.charAt(0).toUpperCase() + item.priority.slice(1)}
              </Text>
            </View>
          </View>

          {item.notes && (
            <Text style={styles.taskNotes}>{item.notes}</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeContainer} edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>Your Plan</Text>
            <Text style={styles.progressText}>
              {completedCount} of {totalCount} tasks completed ({progressPercent}%)
            </Text>
          </View>
          <TouchableOpacity onPress={handleNewPlan}>
            <Text style={styles.newPlanButton}>+ New</Text>
          </TouchableOpacity>
        </View>

      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${progressPercent}%` },
          ]}
        />
      </View>

      <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>Filter by priority:</Text>
        <View style={styles.filterButtons}>
          {(['all', 'high', 'medium', 'low'] as const).map((priority) => (
            <TouchableOpacity
              key={priority}
              style={[
                styles.filterButton,
                filterPriority === priority && styles.filterButtonActive,
              ]}
              onPress={() => setFilterPriority(priority)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  filterPriority === priority &&
                    styles.filterButtonTextActive,
                ]}
              >
                {priority === 'all'
                  ? 'All'
                  : priority.charAt(0).toUpperCase() + priority.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={filteredTasks}
        renderItem={renderTaskItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        scrollEnabled={true}
      />

        <TouchableOpacity
          style={styles.clearButton}
          onPress={handleClearPlan}
        >
          <Text style={styles.clearButtonText}>🗑️ Clear Plan</Text>
        </TouchableOpacity>
      </View>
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
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  progressText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  newPlanButton: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#eee',
    marginHorizontal: 20,
    marginVertical: 12,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4caf50',
    borderRadius: 3,
  },
  filterContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  filterButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  filterButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  taskItem: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  taskItemCompleted: {
    opacity: 0.6,
    backgroundColor: '#f9f9f9',
  },
  taskCheckbox: {
    justifyContent: 'center',
    marginRight: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#4caf50',
    borderColor: '#4caf50',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  taskDate: {
    fontSize: 12,
    color: '#666',
  },
  priorityBadge: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#fff',
  },
  taskNotes: {
    fontSize: 13,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 6,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    textAlign: 'center',
  },
  emptyButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  emptyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  clearButton: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 20,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f44',
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#f44',
    fontSize: 14,
    fontWeight: '600',
  },
});
