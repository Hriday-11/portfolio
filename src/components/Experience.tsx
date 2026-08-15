import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { colors, typography, spacing, radii } from '../theme';
import { portfolioData } from '../data/portfolioData';
import { useResponsive } from '../hooks/useResponsive';
import { SectionHeading } from './common/SectionHeading';
import { Card } from './common/Card';
import { Badge } from './common/Badge';

export const Experience: React.FC = () => {
  const { isMobile } = useResponsive();
  const { experience } = portfolioData;

  return (
    <View id="experience" style={styles.section}>
      <View style={styles.container}>
        <SectionHeading
          tag="Internships & Training"
          title="Practical Experience & Internships"
          subtitle="Hands-on technical internships in software development, React Native mobile apps, and IoT systems."
        />

        <View style={styles.timeline}>
          {experience.map((item, idx) => (
            <View key={idx} style={styles.timelineItem}>
              {/* Left Timeline Marker */}
              <View style={styles.markerColumn}>
                <View style={[styles.markerDot, idx === 0 && styles.markerDotCurrent]} />
                {idx !== experience.length - 1 && <View style={styles.timelineLine} />}
              </View>

              {/* Right Content Card */}
              <Card hoverable style={styles.experienceCard}>
                <View style={[styles.cardHeader, isMobile && styles.cardHeaderMobile]}>
                  <View>
                    <Text style={styles.roleTitle}>{item.role}</Text>
                    <Text style={styles.companyName}>{item.company}</Text>
                  </View>

                  <View style={styles.metaRow}>
                    <View style={styles.periodBadge}>
                      <Calendar size={12} color={colors.primary} />
                      <Text style={styles.periodText}>{item.period}</Text>
                    </View>
                    <Badge label={item.type} variant="outline" size="sm" />
                  </View>
                </View>

                {/* Location */}
                <View style={styles.locationRow}>
                  <MapPin size={13} color={colors.textMuted} />
                  <Text style={styles.locationText}>{item.location}</Text>
                </View>

                {/* Description */}
                <Text style={styles.description}>{item.description}</Text>

                {/* Key Achievements */}
                <View style={styles.achievementsList}>
                  {item.achievements.map((ach, aIdx) => (
                    <View key={aIdx} style={styles.achievementRow}>
                      <CheckCircle2 size={15} color={colors.secondary} />
                      <Text style={styles.achievementText}>{ach}</Text>
                    </View>
                  ))}
                </View>

                {/* Tech Chips */}
                <View style={styles.techList}>
                  {item.tech.map((t, tIdx) => (
                    <Badge key={tIdx} label={t} variant="neutral" size="sm" />
                  ))}
                </View>
              </Card>
            </View>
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
    maxWidth: 1000,
    width: '100%',
    marginHorizontal: 'auto' as any,
    paddingHorizontal: spacing.lg,
  },
  timeline: {
    gap: spacing.xl,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.lg,
  },
  markerColumn: {
    alignItems: 'center',
    width: 24,
    paddingTop: spacing.lg,
  },
  markerDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 2,
    borderColor: colors.primaryBorder,
    zIndex: 2,
  },
  markerDotCurrent: {
    backgroundColor: colors.primary,
    borderColor: '#38bdf8',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: 'rgba(51, 65, 85, 0.4)',
    marginTop: 4,
  },
  experienceCard: {
    flex: 1,
    backgroundColor: colors.surfaceCard,
    borderRadius: radii.xl,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  cardHeaderMobile: {
    flexDirection: 'column',
  },
  roleTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacing.tight,
  },
  companyName: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.base,
    color: colors.primary,
    fontWeight: typography.fontWeight.semibold,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  periodBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs / 2,
    backgroundColor: 'rgba(56, 189, 248, 0.08)',
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  periodText: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 11,
    color: colors.primary,
    fontWeight: '600',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: -spacing.xs,
  },
  locationText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xs,
    color: colors.textMuted,
  },
  description: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    lineHeight: typography.fontSize.sm * typography.lineHeight.relaxed,
  },
  achievementsList: {
    gap: spacing.xs + 2,
    marginVertical: spacing.xs,
  },
  achievementRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  achievementText: {
    flex: 1,
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  techList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
    paddingTop: spacing.xs,
  },
});
