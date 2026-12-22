import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack } from 'expo-router';
import { EaseView } from 'react-native-ease';

// Issue #82 — iOS: a view with a transformOrigin drifts when its layout
// updates but its frame stays the same.
// https://github.com/appandflow/react-native-ease/issues/82
//
// The label is wider than the blue box. Changing its width changes the box's
// overflowInset, but not its frame.
//
// Steps to reproduce:
// 1. Press the button a few times.
// 2. Expected: the blue box stays inside the outline. Without the fix it moves
//    32 pt to the right on every press.

export default function TransformOriginDriftScreen() {
  const [presses, setPresses] = useState(0);

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ title: 'Issue #82 — Origin drift' }} />
      <Text style={styles.body}>
        Press the button a few times. The blue box must stay inside the outline.
      </Text>
      <View style={styles.outline}>
        <EaseView
          animate={{ scale: 1 }}
          transformOrigin={{ x: 1, y: 0.5 }}
          style={styles.box}
        >
          <View style={[styles.label, presses % 2 === 1 && styles.labelWide]} />
        </EaseView>
      </View>
      <Pressable style={styles.button} onPress={() => setPresses((n) => n + 1)}>
        <Text style={styles.buttonText}>Change label width ({presses})</Text>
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
    marginBottom: 32,
  },
  outline: {
    width: 68,
    height: 68,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#5fd38d',
    marginBottom: 32,
  },
  box: {
    width: 64,
    height: 64,
    backgroundColor: '#4a90d9',
  },
  label: {
    width: 80,
    height: 16,
    backgroundColor: '#e94560',
  },
  labelWide: {
    width: 100,
  },
  button: {
    alignSelf: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#16213e',
  },
  buttonText: {
    color: '#e0e0ff',
    fontSize: 15,
    fontWeight: '600',
  },
});
