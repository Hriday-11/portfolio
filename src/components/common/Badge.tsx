import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors, typography, spacing, radii } from '../../theme';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'neutral' | 'amber' | 'outline';
  size?: 'sm' | 'md';
  style?: ViewStyle;
  textStyle?: TextStyle;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'primary',
  size = 'md',
  style,
  textStyle,
  dot = false,
}) => {
  const getContainerStyle = (): ViewStyle => {
    switch (variant) {
      case 'secondary':
        return styles.secondaryContainer;
      case 'amber':
        return styles.amberContainer;
      case 'neutral':
        return styles.neutralContainer;
      case 'outline':
        return styles.outlineContainer;
      case 'primary':
      default:
        return styles.primaryContainer;
    }
  };

  const getTextStyle = (): TextStyle => {
    switch (variant) {
      case 'secondary':
        return styles.secondaryText;
      case 'amber':
        return styles.amberText;
      case 'neutral':
        return styles.neutralText;
      case 'outline':
        return styles.outlineText;
      case 'primary':
      default:
        return styles.primaryText;
    }
  };

  return (
    <View
      style={[
        styles.base,
        size === 'sm' ? styles.sizeSm : styles.sizeMd,
        getContainerStyle(),
        style,
      ]}
    >
      {dot && (
        <View
          style={[
            styles.dot,
            variant === 'secondary'
              ? styles.dotSecondary
              : variant === 'amber'
              ? styles.dotAmber
              : styles.dotPrimary,
          ]}
        />
      )}
      <Text
        style={[
          styles.textBase,
          size === 'sm' ? styles.textSm : styles.textMd,
          getTextStyle(),
          textStyle,
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radii.full,
    alignSelf: 'flex-start',
  },
  sizeSm: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
  },
  sizeMd: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
  },
  primaryContainer: {
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  secondaryContainer: {
    backgroundColor: colors.secondaryMuted,
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.3)',
  },
  amberContainer: {
    backgroundColor: colors.accentAmberMuted,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.3)',
  },
  neutralContainer: {
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  outlineContainer: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  textBase: {
    fontFamily: typography.fontFamily.sans,
    fontWeight: typography.fontWeight.semibold,
  },
  textSm: {
    fontSize: typography.fontSize.xs,
  },
  textMd: {
    fontSize: typography.fontSize.sm,
  },
  primaryText: {
    color: colors.primary,
  },
  secondaryText: {
    color: colors.secondary,
  },
  amberText: {
    color: colors.accentAmber,
  },
  neutralText: {
    color: colors.textSecondary,
  },
  outlineText: {
    color: colors.textSecondary,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  dotPrimary: {
    backgroundColor: colors.primary,
  },
  dotSecondary: {
    backgroundColor: colors.secondary,
  },
  dotAmber: {
    backgroundColor: colors.accentAmber,
  },
});
