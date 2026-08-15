import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
} from 'react-native';
import { X, ExternalLink, Github, CheckCircle2, Cpu } from 'lucide-react';
import { colors, typography, spacing, radii, shadows } from '../theme';
import { Project } from '../data/portfolioData';
import { Badge } from './common/Badge';
import { Button } from './common/Button';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={onClose} />

      <View style={styles.modalCard}>
        {/* Modal Header */}
        <View style={styles.modalHeader}>
          <View style={styles.headerLeft}>
            <Badge
              label={project.category.toUpperCase()}
              variant="primary"
              size="sm"
            />
            <Text style={styles.metricsBadge}>{project.metrics}</Text>
          </View>

          <Pressable onPress={onClose} style={styles.closeButton}>
            <X size={20} color={colors.textSecondary} />
          </Pressable>
        </View>

        <ScrollView style={styles.modalScroll} contentContainerStyle={styles.scrollContent}>
          {/* Cover Image */}
          <Image
            source={{ uri: project.image }}
            style={styles.coverImage}
            resizeMode="cover"
          />

          {/* Title & Tagline */}
          <Text style={styles.title}>{project.title}</Text>
          <Text style={styles.tagline}>{project.tagline}</Text>

          {/* Tags */}
          <View style={styles.tagsContainer}>
            {project.tags.map((tag, idx) => (
              <Badge key={idx} label={tag} variant="neutral" size="sm" />
            ))}
          </View>

          {/* Main Description */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionLabel}>Overview</Text>
            <Text style={styles.descriptionText}>{project.description}</Text>
          </View>

          {/* Case Study Challenge & Solution */}
          {project.caseStudy && (
            <View style={styles.caseStudyBox}>
              <View style={styles.caseStudyItem}>
                <Text style={styles.caseStudyHeading}>The Architectural Challenge</Text>
                <Text style={styles.caseStudyText}>{project.caseStudy.challenge}</Text>
              </View>

              <View style={styles.caseStudyItem}>
                <Text style={styles.caseStudyHeading}>The Engineering Solution</Text>
                <Text style={styles.caseStudyText}>{project.caseStudy.solution}</Text>
              </View>

              <View style={styles.caseStudyItem}>
                <Text style={styles.caseStudyHeading}>Key Architecture Decisions</Text>
                {project.caseStudy.architecture.map((arch, aIdx) => (
                  <View key={aIdx} style={styles.archRow}>
                    <Cpu size={14} color={colors.primary} />
                    <Text style={styles.archText}>{arch}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Highlights */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionLabel}>Key Impact & Achievements</Text>
            {project.highlights.map((h, hIdx) => (
              <View key={hIdx} style={styles.highlightRow}>
                <CheckCircle2 size={16} color={colors.secondary} />
                <Text style={styles.highlightText}>{h}</Text>
              </View>
            ))}
          </View>

          {/* Action CTAs */}
          <View style={styles.modalActionRow}>
            {project.liveUrl && (
              <Button
                label="Live Application"
                variant="primary"
                size="md"
                icon={<ExternalLink size={16} color="#090d16" />}
                iconPosition="right"
                onPress={() => window.open(project.liveUrl, '_blank')}
              />
            )}
            {project.githubUrl && (
              <Button
                label="Source Code"
                variant="outline"
                size="md"
                icon={<Github size={16} color={colors.textPrimary} />}
                onPress={() => window.open(project.githubUrl, '_blank')}
              />
            )}
            <Button
              label="Close"
              variant="secondary"
              size="md"
              onPress={onClose}
            />
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'fixed' as any,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2000,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.md,
  },
  backdrop: {
    position: 'absolute' as any,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(5, 8, 15, 0.85)',
    backdropFilter: 'blur(8px)',
  },
  modalCard: {
    width: '100%',
    maxWidth: 780,
    maxHeight: '90vh' as any,
    backgroundColor: colors.surface,
    borderRadius: radii['2xl'],
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
    ...shadows.card,
    zIndex: 2001,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  metricsBadge: {
    fontFamily: typography.fontFamily.mono,
    fontSize: typography.fontSize.xs,
    color: colors.secondary,
  },
  closeButton: {
    padding: spacing.xs + 2,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    cursor: 'pointer' as any,
  },
  modalScroll: {
    maxHeight: 'calc(90vh - 80px)' as any,
  },
  scrollContent: {
    padding: spacing.xl,
    gap: spacing.xl,
  },
  coverImage: {
    width: '100%',
    height: 260,
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceAlt,
  },
  title: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacing.tight,
  },
  tagline: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.base,
    color: colors.textSecondary,
    marginTop: -spacing.md,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
  },
  sectionBlock: {
    gap: spacing.sm,
  },
  sectionLabel: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  descriptionText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.base,
    color: colors.textSecondary,
    lineHeight: typography.fontSize.base * typography.lineHeight.relaxed,
  },
  caseStudyBox: {
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    gap: spacing.lg,
  },
  caseStudyItem: {
    gap: spacing.xs,
  },
  caseStudyHeading: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  caseStudyText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  archRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 4,
  },
  archText: {
    fontFamily: typography.fontFamily.mono,
    fontSize: typography.fontSize.xs,
    color: colors.textPrimary,
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  highlightText: {
    flex: 1,
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  modalActionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
