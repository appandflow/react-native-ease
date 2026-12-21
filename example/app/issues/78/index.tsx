import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack } from 'expo-router';
import { EaseView } from 'react-native-ease';

// Issue #78 — Android draws the first animation frame late.
// https://github.com/appandflow/react-native-ease/issues/78
//
// Steps to reproduce (Android):
// 1. Record the screen, or watch closely, and tap "Toggle".
// 2. Expected: the plain View, the timing box and the spring box all start to
//    change in the same frame.
//    Without the fix the two EaseViews start about 2 frames after the plain
//    View (22 ms at 90 Hz), so they look like they react late.

const TIMING = {
  type: 'timing' as const,
  duration: 300,
  easing: 'linear' as const,
};
const SPRING = {
  type: 'spring' as const,
  damping: 20,
  stiffness: 200,
  mass: 1,
};

export default function FirstFrameScreen() {
  const [on, setOn] = useState(false);
  const opacity = on ? 0.1 : 1;

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ title: 'Issue #78 — First frame' }} />
      <Text style={styles.body}>
        Tap Toggle. All three boxes must start to fade in the same frame. From
        top to bottom: plain View, EaseView timing, EaseView spring.
      </Text>
      <View style={[styles.box, { opacity }]} />
      <EaseView animate={{ opacity }} transition={TIMING} style={styles.box} />
      <EaseView animate={{ opacity }} transition={SPRING} style={styles.box} />
      <Pressable style={styles.button} onPress={() => setOn((v) => !v)}>
        <Text style={styles.buttonText}>Toggle</Text>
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
  box: {
    height: 64,
    borderRadius: 12,
    marginBottom: 16,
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
