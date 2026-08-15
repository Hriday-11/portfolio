import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, typography, spacing } from '../../theme';
import { Badge } from './Badge';

interface SectionHeadingProps {
  tag?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  style?: ViewStyle;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  tag,
  title,
  subtitle,
  align = 'center',
  style,
}) => {
  const isCenter = align === 'center';

  return (
    <View style={[styles.container, isCenter && styles.centerAlign, style]}>
      {tag && (
        <Badge
          label={tag.toUpperCase()}
          variant="outline"
          size="sm"
          style={styles.badge}
          textStyle={styles.badgeText}
        />
      )}
      <Text style={[styles.title, isCenter && styles.textCenter]}>{title}</Text>
      {subtitle && (
        <Text style={[styles.subtitle, isCenter && styles.textCenter]}>
          {subtitle}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing['3xl'],
    maxWidth: 720,
  },
  centerAlign: {
    alignSelf: 'center',
    alignItems: 'center',
  },
  badge: {
    marginBottom: spacing.md,
  },
  badgeText: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 11,
    letterSpacing: 1.5,
    color: colors.primary,
  },
  title: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacing.tight,
    lineHeight: typography.fontSize['3xl'] * 1.25,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.base,
    color: colors.textSecondary,
    lineHeight: typography.fontSize.base * typography.lineHeight.relaxed,
  },
  textCenter: {
    textAlign: 'center',
  },
});
