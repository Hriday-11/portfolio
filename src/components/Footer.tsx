import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { ArrowUp, Smartphone } from 'lucide-react';
import { colors, typography, spacing, radii } from '../theme';
import { useResponsive } from '../hooks/useResponsive';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const { isMobile } = useResponsive();
  const { profile } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <View style={styles.footer}>
      <View style={styles.container}>
        <View style={[styles.mainRow, isMobile && styles.mainRowMobile]}>
          {/* Brand Info */}
          <View style={styles.brandCol}>
            <View style={styles.logoRow}>
              <View style={styles.logoBadge}>
                <Smartphone size={16} color={colors.primary} />
              </View>
              <Text style={styles.logoText}>
                {profile.name}<Text style={{ color: colors.primary }}>.rn</Text>
              </Text>
            </View>
            <Text style={styles.tagline}>
              High-performance universal mobile and web engineering.
            </Text>
          </View>

          {/* Quick Links */}
          <View style={styles.linksRow}>
            {['About', 'Skills', 'Projects', 'Playground', 'Experience', 'Contact'].map((item) => (
              <Pressable
                key={item}
                onPress={() => {
                  const el = document.getElementById(item.toLowerCase());
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                style={styles.linkItem}
              >
                <Text style={styles.linkText}>{item}</Text>
              </Pressable>
            ))}
          </View>

          {/* Back to top button */}
          <Pressable onPress={scrollToTop} style={styles.backToTopBtn}>
            <ArrowUp size={16} color={colors.textPrimary} />
            <Text style={styles.backToTopText}>Top</Text>
          </Pressable>
        </View>

        {/* Bottom copyright */}
        <View style={[styles.bottomRow, isMobile && styles.bottomRowMobile]}>
          <Text style={styles.copyrightText}>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </Text>
          <View style={styles.badgeRow}>
            <Text style={styles.techText}>
              Engineered with <Text style={styles.techHighlight}>React Native for Web</Text> & <Text style={styles.techHighlight}>TypeScript</Text>
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#060910',
    borderTopWidth: 1,
    borderTopColor: 'rgba(51, 65, 85, 0.3)',
    paddingVertical: spacing['3xl'],
  },
  container: {
    maxWidth: 1200,
    width: '100%',
    marginHorizontal: 'auto' as any,
    paddingHorizontal: spacing.lg,
    gap: spacing['2xl'],
  },
  mainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.xl,
  },
  mainRowMobile: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  brandCol: {
    gap: spacing.xs,
    maxWidth: 320,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  logoBadge: {
    width: 28,
    height: 28,
    borderRadius: radii.sm,
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  tagline: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xs,
    color: colors.textMuted,
    lineHeight: 18,
  },
  linksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
  },
  linkItem: {
    cursor: 'pointer' as any,
  },
  linkText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    fontWeight: typography.fontWeight.medium,
  },
  backToTopBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.border,
    cursor: 'pointer' as any,
  },
  backToTopText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(51, 65, 85, 0.2)',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  bottomRowMobile: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  copyrightText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xs,
    color: colors.textMuted,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  techText: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 11,
    color: colors.textMuted,
  },
  techHighlight: {
    color: colors.primary,
    fontWeight: '600',
  },
});
