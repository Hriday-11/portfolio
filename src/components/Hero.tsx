import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import {
  ArrowRight,
  Sparkles,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { colors, typography, spacing, radii } from '../theme';
import { portfolioData } from '../data/portfolioData';
import { useResponsive } from '../hooks/useResponsive';
import { Button } from './common/Button';
import { Badge } from './common/Badge';

export const Hero: React.FC = () => {
  const { isMobile } = useResponsive();
  const { profile } = portfolioData;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <View style={styles.heroSection}>
      <View style={styles.container}>
        {/* Main Hero Header */}
        <View style={styles.topMetaRow}>
          <Badge
            label={profile.status}
            variant="secondary"
            dot
            size="md"
          />
          <View style={styles.locationTag}>
            <Text style={styles.locationText}>{profile.location}</Text>
          </View>
        </View>

        {/* Hero Title & Bio */}
        <View style={styles.titleContainer}>
          <Text style={[styles.mainHeading, isMobile && styles.mainHeadingMobile]}>
            Hi, I'm <Text style={styles.nameHighlight}>{profile.name}</Text>
            {'\n'}
            <Text style={styles.roleHeadline}>
              Crafting fluid, high-velocity mobile & web architectures.
            </Text>
          </Text>

          <Text style={[styles.bioText, isMobile && styles.bioTextMobile]}>
            {profile.bio}
          </Text>
        </View>

        {/* Call to Actions & Social Links */}
        <View style={[styles.actionRow, isMobile && styles.actionRowMobile]}>
          <Button
            label="View Featured Work"
            variant="primary"
            size="lg"
            icon={<ArrowRight size={18} color="#090d16" />}
            iconPosition="right"
            onPress={() => scrollTo('projects')}
          />
          <Button
            label="Live Mobile Demo"
            variant="outline"
            size="lg"
            icon={<Sparkles size={18} color={colors.primary} />}
            onPress={() => scrollTo('playground')}
          />

          {/* Quick Socials */}
          <View style={styles.socialRow}>
            <Button
              label=""
              variant="ghost"
              size="sm"
              icon={<Github size={20} color={colors.textSecondary} />}
              onPress={() => window.open(profile.github, '_blank')}
            />
            <Button
              label=""
              variant="ghost"
              size="sm"
              icon={<Linkedin size={20} color={colors.textSecondary} />}
              onPress={() => window.open(profile.linkedin, '_blank')}
            />
            <Button
              label=""
              variant="ghost"
              size="sm"
              icon={<Mail size={20} color={colors.textSecondary} />}
              onPress={() => scrollTo('contact')}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  heroSection: {
    paddingTop: 130,
    paddingBottom: spacing['3xl'],
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(51, 65, 85, 0.25)',
    backgroundColor: '#090d16',
  },
  container: {
    maxWidth: 1200,
    width: '100%',
    marginHorizontal: 'auto' as any,
    paddingHorizontal: spacing.lg,
  },
  topMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  locationTag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.full,
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  locationText: {
    fontFamily: typography.fontFamily.mono,
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
  },
  titleContainer: {
    maxWidth: 960,
    marginBottom: spacing['2xl'],
  },
  mainHeading: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 54,
    fontWeight: typography.fontWeight.extrabold,
    color: colors.textPrimary,
    letterSpacing: -1.5,
    lineHeight: 62,
    marginBottom: spacing.lg,
  },
  mainHeadingMobile: {
    fontSize: 34,
    lineHeight: 42,
    letterSpacing: -0.8,
  },
  nameHighlight: {
    color: colors.primary,
  },
  roleHeadline: {
    color: colors.textPrimary,
    fontWeight: typography.fontWeight.bold,
  },
  bioText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.lg,
    color: colors.textSecondary,
    lineHeight: typography.fontSize.lg * typography.lineHeight.relaxed,
    maxWidth: 780,
  },
  bioTextMobile: {
    fontSize: typography.fontSize.base,
    lineHeight: typography.fontSize.base * typography.lineHeight.relaxed,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  actionRowMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginLeft: spacing.sm,
  },
});
