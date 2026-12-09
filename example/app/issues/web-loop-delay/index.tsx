import { StyleSheet, Text, View } from 'react-native';
import { Stack } from 'expo-router';
import { EaseView } from 'react-native-ease';

// Issue #ISSUE — Web ignores `delay` on loop animations.
// https://github.com/appandflow/react-native-ease/issues/ISSUE
//
// Steps to reproduce:
// 1. Open this screen on web.
// 2. Expected: the three dots pulse in turn, left to right, as on iOS and
//    Android. Without the fix they pulse together, and every dot's computed
//    `animation-delay` is 0s.

const DELAYS = [0, 300, 600];

export default function WebLoopDelayScreen() {
  return (
    <View style={styles.root}>
      <Stack.Screen options={{ title: 'Issue #ISSUE — Web loop delay' }} />
      <Text style={styles.body}>
        Each dot loops with a delay of 0, 300 and 600 ms. They must pulse in
        turn, not together.
      </Text>
      <View style={styles.row}>
        {DELAYS.map((delay) => (
          <EaseView
            key={delay}
            initialAnimate={{ opacity: 0.2 }}
            animate={{ opacity: 1 }}
            transition={{
              type: 'timing',
              duration: 450,
              easing: 'easeInOut',
              loop: 'reverse',
              delay,
            }}
            style={styles.dot}
          />
        ))}
      </View>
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
  row: {
    flexDirection: 'row',
    gap: 24,
    alignItems: 'center',
  },
  dot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e94560',
  },
});
