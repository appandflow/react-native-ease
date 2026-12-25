import { useEffect, useRef, useState } from 'react';
import { AppState, StyleSheet, Text, View } from 'react-native';
import { Stack } from 'expo-router';
import { EaseView } from 'react-native-ease';

// Issue #84 — Android 12 and older: loops keep running in the background.
// https://github.com/appandflow/react-native-ease/issues/84
//
// The box takes 60 s to cross the track. The line marks where the box was when
// the app went to the background.
//
// Steps to reproduce (Android 12 or older):
// 1. Wait a few seconds, press Home, wait 15 s, then reopen the app.
// 2. Expected: the box continues from the line. Without the fix it is 15 s
//    ahead of it, because the loop never stopped.
//
// Android 13 and newer pause endless animators themselves, but only some
// seconds after the app leaves the screen, so there the box is a bit ahead.

const TRACK = 300;
const DURATION = 60000;

export default function AndroidBackgroundLoopScreen() {
  const start = useRef(0);
  const [leftAt, setLeftAt] = useState<number | null>(null);

  useEffect(() => {
    start.current = Date.now();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'background') {
        // Only the first trip is marked. After it, the clock and the loop
        // no longer match.
        setLeftAt((previous) => previous ?? Date.now() - start.current);
      }
    });
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ title: 'Issue #84 — Loop in background' }} />
      <Text style={styles.body}>
        On Android 12 or older, press Home, wait 15 s and reopen the app. The
        box must continue from the line.
      </Text>
      <View style={styles.track}>
        <EaseView
          initialAnimate={{ translateX: 0 }}
          animate={{ translateX: TRACK }}
          transition={{
            type: 'timing',
            duration: DURATION,
            easing: 'linear',
            loop: 'repeat',
          }}
          style={styles.box}
        />
        {leftAt !== null && (
          <View
            style={[
              styles.line,
              { left: ((leftAt % DURATION) / DURATION) * TRACK },
            ]}
          />
        )}
      </View>
      <Text style={styles.body}>
        {leftAt === null
          ? 'Not left yet'
          : `Left after ${(leftAt / 1000).toFixed(1)} s`}
      </Text>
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
  track: {
    width: TRACK + 24,
    height: 48,
    marginBottom: 32,
    justifyContent: 'center',
    backgroundColor: '#16213e',
  },
  box: {
    width: 24,
    height: 24,
    backgroundColor: '#4a90d9',
  },
  line: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: '#5fd38d',
  },
});
