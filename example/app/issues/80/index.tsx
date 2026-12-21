import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack } from 'expo-router';
import { EaseView } from 'react-native-ease';

// Issue #80 — Android springs ignore `mass`.
// https://github.com/appandflow/react-native-ease/issues/80
//
// A spring with mass m moves exactly like one with mass 1, stiffness k / m and
// damping c / m. So the two top boxes use the same motion written two ways:
// { stiffness: 200, damping: 20, mass: 2 } and { stiffness: 100, damping: 10, mass: 1 }.
//
// Steps to reproduce:
// 1. Tap "Move".
// 2. Expected: the two top boxes move together, on every platform.
//    Without the fix, on Android the mass 2 box runs about 1.4 times faster
//    than the mass 1 box and arrives first. iOS and web are already right.
// The bottom box is the same stiffness and damping with mass 1, for contrast:
// it must be faster than the two top boxes.

const MASS_2 = {
  type: 'spring',
  stiffness: 200,
  damping: 20,
  mass: 2,
} as const;
const SAME_AS_MASS_2 = {
  type: 'spring',
  stiffness: 100,
  damping: 10,
  mass: 1,
} as const;
const MASS_1 = {
  type: 'spring',
  stiffness: 200,
  damping: 20,
  mass: 1,
} as const;

const ROWS = [
  { label: 'stiffness 200, damping 20, mass 2', transition: MASS_2 },
  { label: 'stiffness 100, damping 10, mass 1', transition: SAME_AS_MASS_2 },
  { label: 'stiffness 200, damping 20, mass 1', transition: MASS_1 },
];

export default function SpringMassScreen() {
  const [moved, setMoved] = useState(false);
  const translateX = moved ? 220 : 0;

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ title: 'Issue #80 — Spring mass' }} />
      <Text style={styles.body}>
        Tap Move. The two top boxes must move together. The bottom box must be
        faster.
      </Text>
      {ROWS.map((row) => (
        <View key={row.label} style={styles.row}>
          <Text style={styles.label}>{row.label}</Text>
          <EaseView
            animate={{ translateX }}
            transition={row.transition}
            style={styles.box}
          />
        </View>
      ))}
      <Pressable style={styles.button} onPress={() => setMoved((v) => !v)}>
        <Text style={styles.buttonText}>Move</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    padding: 20,
    backgroundColor: '#1a1a2e',
  },
  body: {
    color: '#a0a0c0',
    fontSize: 14,
    marginBottom: 24,
  },
  row: {
    marginBottom: 20,
  },
  label: {
    color: '#a0a0c0',
    fontSize: 12,
    marginBottom: 6,
  },
  box: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: '#e94560',
  },
  button: {
    marginTop: 8,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#4a4ae0',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
