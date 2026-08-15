import React, { useState } from 'react';
import { View, StyleSheet, ViewStyle, Pressable } from 'react-native';
import { colors, radii, spacing, shadows } from '../../theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  hoverable?: boolean;
  onPress?: () => void;
  variant?: 'default' | 'glass' | 'outlined' | 'subtle';
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  hoverable = false,
  onPress,
  variant = 'default',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getVariantStyle = (): ViewStyle => {
    switch (variant) {
      case 'glass':
        return {
          backgroundColor: colors.surfaceGlass,
          borderColor: isHovered && hoverable ? colors.borderHighlight : colors.surfaceGlassBorder,
          backdropFilter: 'blur(16px)',
        } as any;
      case 'outlined':
        return {
          backgroundColor: 'transparent',
          borderColor: isHovered && hoverable ? colors.primaryBorder : colors.border,
        };
      case 'subtle':
        return {
          backgroundColor: colors.surfaceAlt,
          borderColor: isHovered && hoverable ? colors.borderHighlight : colors.border,
        };
      case 'default':
      default:
        return {
          backgroundColor: isHovered && hoverable ? colors.surfaceHover : colors.surfaceCard,
          borderColor: isHovered && hoverable ? colors.borderHighlight : colors.border,
        };
    }
  };

  const content = (
    <View
      style={[
        styles.base,
        getVariantStyle(),
        hoverable && isHovered && styles.hovered,
        style,
      ]}
    >
      {children}
    </View>
  );

  if (onPress || hoverable) {
    return (
      <Pressable
        onPress={onPress}
        disabled={!onPress}
        // @ts-ignore RN Web
        onHoverIn={() => setIsHovered(true)}
        onHoverOut={() => setIsHovered(false)}
        style={{ width: '100%' }}
      >
        {content}
      </Pressable>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.xl,
    borderWidth: 1,
    padding: spacing.xl,
    ...shadows.card,
    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)' as any,
  },
  hovered: {
    transform: [{ translateY: -4 }],
    shadowOpacity: 0.5,
  },
});
