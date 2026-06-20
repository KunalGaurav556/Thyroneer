import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  TextInput,
  useColorScheme,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../../hooks/reduxHooks';
import {
  increment,
  decrement,
  incrementByAmount,
  reset,
} from '../../redux/slices/counterSlice';

const HomeScreen = () => {
  const dispatch = useAppDispatch();
  const counterValue = useAppSelector((state) => state.counter.value);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [customAmount, setCustomAmount] = useState<string>('5');

  const handleCustomAdd = () => {
    const amount = parseInt(customAmount, 10);
    if (!isNaN(amount)) {
      dispatch(incrementByAmount(amount));
    }
  };

  // Modern HSL/Slate based color palette
  const colors = {
    background: isDark ? '#0f172a' : '#f8fafc',
    card: isDark ? '#1e293b' : '#ffffff',
    text: isDark ? '#f1f5f9' : '#0f172a',
    textMuted: isDark ? '#94a3b8' : '#64748b',
    primary: '#6366f1', // Electric Violet
    primaryPressed: '#4f46e5',
    secondary: '#06b6d4', // Teal/Cyan
    secondaryPressed: '#0891b2',
    danger: '#ef4444', // Red
    dangerPressed: '#dc2626',
    border: isDark ? '#334155' : '#e2e8f0',
    inputBg: isDark ? '#0f172a' : '#f1f5f9',
    storageSyncBg: isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.08)',
    storageSyncText: isDark ? '#34d399' : '#059669',
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Thyroneer State Setup</Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            Redux Toolkit & MMKV Persistent Store
          </Text>
        </View>

        {/* Counter Display Card */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.textMuted }]}>CURRENT COUNT</Text>
          <View style={styles.counterWrapper}>
            <Text style={[styles.counterText, { color: colors.text }]}>{counterValue}</Text>
          </View>

          {/* Sync status */}
          <View style={[styles.syncBadge, { backgroundColor: colors.storageSyncBg }]}>
            <View style={[styles.syncDot, { backgroundColor: colors.storageSyncText }]} />
            <Text style={[styles.syncText, { color: colors.storageSyncText }]}>
              Sync with MMKV active
            </Text>
          </View>
        </View>

        {/* Main Controls Card */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.textMuted }]}>CONTROLS</Text>
          
          <View style={styles.row}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                { backgroundColor: pressed ? colors.primaryPressed : colors.primary },
              ]}
              onPress={() => dispatch(increment())}
            >
              <Text style={styles.buttonText}>+1 Increment</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.button,
                { backgroundColor: pressed ? colors.secondaryPressed : colors.secondary },
              ]}
              onPress={() => dispatch(decrement())}
            >
              <Text style={styles.buttonText}>-1 Decrement</Text>
            </Pressable>
          </View>

          <View style={styles.divider} />

          {/* Custom actions */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Modify</Text>
          <View style={styles.row}>
            <Pressable
              style={({ pressed }) => [
                styles.pillButton,
                { backgroundColor: isDark ? '#334155' : '#e2e8f0', opacity: pressed ? 0.7 : 1 },
              ]}
              onPress={() => dispatch(incrementByAmount(5))}
            >
              <Text style={[styles.pillButtonText, { color: colors.text }]}>+5</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.pillButton,
                { backgroundColor: isDark ? '#334155' : '#e2e8f0', opacity: pressed ? 0.7 : 1 },
              ]}
              onPress={() => dispatch(incrementByAmount(10))}
            >
              <Text style={[styles.pillButtonText, { color: colors.text }]}>+10</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.pillButton,
                { backgroundColor: isDark ? '#334155' : '#e2e8f0', opacity: pressed ? 0.7 : 1 },
              ]}
              onPress={() => dispatch(incrementByAmount(-5))}
            >
              <Text style={[styles.pillButtonText, { color: colors.text }]}>-5</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.pillButton,
                { backgroundColor: isDark ? '#334155' : '#e2e8f0', opacity: pressed ? 0.7 : 1 },
              ]}
              onPress={() => dispatch(incrementByAmount(-10))}
            >
              <Text style={[styles.pillButtonText, { color: colors.text }]}>-10</Text>
            </Pressable>
          </View>

          <View style={styles.divider} />

          {/* Custom Input controls */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Custom Amount</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.inputBg,
                  color: colors.text,
                  borderColor: colors.border,
                },
              ]}
              keyboardType="numeric"
              value={customAmount}
              onChangeText={setCustomAmount}
              placeholder="Amount"
              placeholderTextColor={colors.textMuted}
            />
            <Pressable
              style={({ pressed }) => [
                styles.submitButton,
                { backgroundColor: pressed ? colors.primaryPressed : colors.primary },
              ]}
              onPress={handleCustomAdd}
            >
              <Text style={styles.buttonText}>Apply</Text>
            </Pressable>
          </View>

          <View style={styles.divider} />

          {/* Danger zone */}
          <Pressable
            style={({ pressed }) => [
              styles.resetButton,
              { backgroundColor: pressed ? colors.dangerPressed : colors.danger },
            ]}
            onPress={() => dispatch(reset())}
          >
            <Text style={styles.buttonText}>Reset Counter</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    padding: 24,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  card: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  cardTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  counterWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  counterText: {
    fontSize: 64,
    fontWeight: '900',
    letterSpacing: -1,
  },
  syncBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 10,
  },
  syncDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  syncText: {
    fontSize: 11,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  button: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  pillButton: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillButtonText: {
    fontSize: 13,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(150, 150, 150, 0.1)',
    marginVertical: 20,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  input: {
    flex: 2,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 15,
    fontWeight: '500',
  },
  submitButton: {
    flex: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButton: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
