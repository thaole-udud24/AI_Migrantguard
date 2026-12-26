import { color, gradient } from '@migrantguard/ui-tokens';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '../ui/Icon';
import { styles as kit } from '../ui/kit';
import { font } from '../ui/theme';

export function AuthFrame(props: { title: string; hint?: string; children: ReactNode }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: color.canvas }}>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          <View style={kit.row}>
            <LinearGradient
              colors={gradient.hero}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.mark}
            >
              <Icon name="shield" size={20} color={color.surface} />
            </LinearGradient>
            <Text style={styles.brand}>MigrantGuard AI</Text>
          </View>
          <Text style={styles.title} accessibilityRole="header">
            {props.title}
          </Text>
          {!!props.hint && <Text style={kit.muted}>{props.hint}</Text>}
          <View style={kit.card}>{props.children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  body: { flexGrow: 1, justifyContent: 'center', padding: 20, gap: 12 },
  mark: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  brand: { fontFamily: font.heading, fontSize: 16, color: color.navyDeep },
  title: { fontFamily: font.display, fontSize: 27, lineHeight: 34, color: color.navyDeep },
});
