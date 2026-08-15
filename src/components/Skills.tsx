import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import {
  Smartphone,
  Globe,
  Server,
  Cpu,
} from 'lucide-react';
import { colors, typography, spacing, radii } from '../theme';
import { portfolioData } from '../data/portfolioData';
import { useResponsive } from '../hooks/useResponsive';
import { SectionHeading } from './common/SectionHeading';
import { Card } from './common/Card';
import { Badge } from './common/Badge';

export const Skills: React.FC = () => {
  const { isMobile } = useResponsive();
  const { skills } = portfolioData;
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const activeCategory = skills[activeCategoryIndex] || skills[0];

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone':
        return <Smartphone size={18} color={colors.primary} />;
      case 'Globe':
        return <Globe size={18} color={colors.secondary} />;
      case 'Server':
        return <Server size={18} color={colors.accentAmber} />;
      case 'Cpu':
      default:
        return <Cpu size={18} color={colors.primary} />;
    }
  };

  return (
    <View id="skills" style={styles.section}>
      <View style={styles.container}>
        <SectionHeading
          tag="Core Competencies"
          title="Technical Stack & Expertise"
          subtitle="Battle-tested toolchains and frameworks optimized for reliability, velocity, and maintainability."
        />

        {/* Category Tabs */}
        <View style={[styles.tabBar, isMobile && styles.tabBarMobile]}>
          {skills.map((category, idx) => {
            const isActive = activeCategoryIndex === idx;
            return (
              <Pressable
                key={idx}
                onPress={() => setActiveCategoryIndex(idx)}
                style={[
                  styles.tabButton,
                  isActive && styles.tabButtonActive,
                ]}
              >
                <View style={styles.tabIcon}>{getCategoryIcon(category.icon)}</View>
                <Text
                  style={[
                    styles.tabButtonText,
                    isActive && styles.tabButtonTextActive,
                  ]}
                >
                  {category.title}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Skill Items Grid for Active Category */}
        <Card style={styles.skillsCard}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderTitleRow}>
              {getCategoryIcon(activeCategory.icon)}
              <Text style={styles.cardHeaderTitle}>{activeCategory.title}</Text>
            </View>
            <Badge
              label={`${activeCategory.skills.length} Technologies`}
              variant="outline"
              size="sm"
            />
          </View>

          <View style={styles.skillsList}>
            {activeCategory.skills.map((skill, sIdx) => (
              <View key={sIdx} style={styles.skillRow}>
                <View style={styles.skillInfo}>
                  <View style={styles.skillNameRow}>
                    <Text style={styles.skillName}>{skill.name}</Text>
                    {skill.highlight && (
                      <Badge
                        label="Specialty"
                        variant="amber"
                        size="sm"
                        style={styles.specialtyBadge}
                      />
                    )}
                  </View>
                  <Text style={styles.skillExperience}>{skill.experience}</Text>
                </View>

                {/* Progress Bar */}
                <View style={styles.progressBarTrack}>
                  <View
                    style={[
                      styles.progressBarFill,
                      {
                        width: `${skill.level}%` as any,
                        backgroundColor:
                          skill.level >= 90
                            ? colors.primary
                            : skill.level >= 85
                            ? colors.secondary
                            : '#60a5fa',
                      },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
        </Card>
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
  tabBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'center',
    marginBottom: spacing['2xl'],
  },
  tabBarMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  tabButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surfaceCard,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    cursor: 'pointer' as any,
    gap: spacing.sm,
    transition: 'all 0.2s ease' as any,
  },
  tabButtonActive: {
    backgroundColor: colors.surfaceHover,
    borderColor: colors.primary,
    borderWidth: 1,
  },
  tabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabButtonText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textSecondary,
  },
  tabButtonTextActive: {
    color: colors.textPrimary,
    fontWeight: typography.fontWeight.bold,
  },
  skillsCard: {
    backgroundColor: colors.surfaceCard,
    borderRadius: radii.xl,
    padding: spacing['2xl'],
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  cardHeaderTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  cardHeaderTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  skillsList: {
    gap: spacing.xl,
  },
  skillRow: {
    gap: spacing.xs + 2,
  },
  skillInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  skillNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  skillName: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  specialtyBadge: {
    paddingVertical: 1,
  },
  skillExperience: {
    fontFamily: typography.fontFamily.mono,
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
  },
  progressBarTrack: {
    height: 8,
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
    transition: 'width 0.4s cubic-bezier(0.16, 1, 0.3, 1)' as any,
  },
});
