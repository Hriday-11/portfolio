import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  Smartphone,
  Cpu,
  RefreshCw,
  Layers,
} from 'lucide-react';
import { colors, typography, spacing, radii } from '../theme';
import { useResponsive } from '../hooks/useResponsive';
import { SectionHeading } from './common/SectionHeading';
import { Card } from './common/Card';

const PILLARS = [
  {
    icon: <Smartphone size={24} color={colors.primary} />,
    title: 'Fluid 120 FPS Native Motion',
    description:
      'Zero-jank UI interactions executing directly on the UI thread via React Native Reanimated worklets, Gesture Handler, and hardware-accelerated Skia shaders.',
  },
  {
    icon: <RefreshCw size={24} color={colors.secondary} />,
    title: 'Offline-First Data Architecture',
    description:
      'Sub-millisecond local-first databases (WatermelonDB, SQLite, MMKV) paired with optimistic cache mutations and idempotent background sync engines.',
  },
  {
    icon: <Layers size={24} color={colors.accentAmber} />,
    title: 'Universal Code Sharing',
    description:
      'Consistently achieving 85%+ code reuse across iOS, Android, and Web through modular monorepos, headless hooks, and design-system abstraction.',
  },
  {
    icon: <Cpu size={24} color={colors.primary} />,
    title: 'TurboModules & Native Bridges',
    description:
      'Direct C++ JSI bindings, Swift, and Kotlin native modules when raw native hardware APIs, Bluetooth LE, or computer vision sensors are required.',
  },
];

export const About: React.FC = () => {
  const { isMobile } = useResponsive();

  return (
    <View id="about" style={styles.section}>
      <View style={styles.container}>
        <SectionHeading
          tag="Engineering Philosophy"
          title="Building with native rigor and web agility"
          subtitle="Cross-platform engineering shouldn't mean compromising on responsiveness, frame rates, or platform-native subtleties."
        />

        {/* Pillars Grid */}
        <View style={[styles.grid, isMobile && styles.gridMobile]}>
          {PILLARS.map((pillar, idx) => (
            <Card
              key={idx}
              hoverable
              style={styles.card}
            >
              <View style={styles.iconContainer}>{pillar.icon}</View>
              <Text style={styles.pillarTitle}>{pillar.title}</Text>
              <Text style={styles.pillarDescription}>{pillar.description}</Text>
            </Card>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    paddingVertical: spacing['4xl'],
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(51, 65, 85, 0.25)',
  },
  container: {
    maxWidth: 1200,
    width: '100%',
    marginHorizontal: 'auto' as any,
    paddingHorizontal: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
  },
  gridMobile: {
    flexDirection: 'column',
    gap: spacing.md,
  },
  card: {
    flex: 1,
    minWidth: 280,
    backgroundColor: colors.surfaceCard,
    padding: spacing.xl,
    borderRadius: radii.xl,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: radii.md,
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    borderWidth: 1,
    borderColor: colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  pillarTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    letterSpacing: typography.letterSpacing.tight,
  },
  pillarDescription: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    lineHeight: typography.fontSize.sm * typography.lineHeight.relaxed,
  },
});
