import React, { useState } from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  View,
} from 'react-native';
import { colors, typography, spacing, radii } from '../../theme';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  disabled = false,
  loading = false,
  style,
  textStyle,
  fullWidth = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getContainerStyle = (pressed: boolean): ViewStyle => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: isHovered ? colors.surfaceHover : colors.surfaceAlt,
          borderColor: colors.borderLight,
          borderWidth: 1,
          opacity: pressed ? 0.85 : 1,
        };
      case 'outline':
        return {
          backgroundColor: isHovered ? 'rgba(56, 189, 248, 0.08)' : 'transparent',
          borderColor: isHovered ? colors.primary : colors.borderLight,
          borderWidth: 1,
          opacity: pressed ? 0.85 : 1,
        };
      case 'ghost':
        return {
          backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.06)' : 'transparent',
          borderColor: 'transparent',
          borderWidth: 0,
          opacity: pressed ? 0.85 : 1,
        };
      case 'primary':
      default:
        return {
          backgroundColor: isHovered ? '#0284c7' : colors.primary,
          borderColor: colors.primary,
          borderWidth: 1,
          opacity: pressed ? 0.9 : 1,
          transform: [{ translateY: isHovered ? -1 : 0 }],
        };
    }
  };

  const getTextStyle = (): TextStyle => {
    switch (variant) {
      case 'secondary':
        return { color: colors.textPrimary };
      case 'outline':
        return { color: isHovered ? colors.primary : colors.textPrimary };
      case 'ghost':
        return { color: isHovered ? colors.textPrimary : colors.textSecondary };
      case 'primary':
      default:
        return { color: '#090d16', fontWeight: '700' };
    }
  };

  const getSizeStyle = (): ViewStyle => {
    switch (size) {
      case 'sm':
        return { paddingHorizontal: spacing.md, paddingVertical: spacing.xs + 2 };
      case 'lg':
        return { paddingHorizontal: spacing.xl, paddingVertical: spacing.md };
      case 'md':
      default:
        return { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm + 4 };
    }
  };

  const getTextSizeStyle = (): TextStyle => {
    switch (size) {
      case 'sm':
        return { fontSize: typography.fontSize.sm };
      case 'lg':
        return { fontSize: typography.fontSize.base };
      case 'md':
      default:
        return { fontSize: typography.fontSize.sm };
    }
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      // @ts-ignore - RN Web hover events
      onHoverIn={() => setIsHovered(true)}
      onHoverOut={() => setIsHovered(false)}
      style={({ pressed }: { pressed: boolean }) => [
        styles.base,
        getSizeStyle(),
        getContainerStyle(pressed),
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? '#090d16' : colors.primary}
        />
      ) : (
        <View style={styles.contentRow}>
          {icon && iconPosition === 'left' && <View style={styles.iconLeft}>{icon}</View>}
          <Text style={[styles.text, getTextSizeStyle(), getTextStyle(), textStyle]}>
            {label}
          </Text>
          {icon && iconPosition === 'right' && <View style={styles.iconRight}>{icon}</View>}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    cursor: 'pointer' as any,
    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)' as any,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: typography.fontFamily.sans,
    fontWeight: typography.fontWeight.semibold,
    letterSpacing: typography.letterSpacing.wide,
  },
  iconLeft: {
    marginRight: spacing.sm,
  },
  iconRight: {
    marginLeft: spacing.sm,
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
    cursor: 'not-allowed' as any,
  },
});
