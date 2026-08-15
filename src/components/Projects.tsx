import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
} from 'react-native';
import {
  ExternalLink,
  Github,
  BookOpen,
  Smartphone,
} from 'lucide-react';
import { colors, typography, spacing, radii } from '../theme';
import { portfolioData, Project } from '../data/portfolioData';
import { useResponsive } from '../hooks/useResponsive';
import { SectionHeading } from './common/SectionHeading';
import { Card } from './common/Card';
import { Badge } from './common/Badge';
import { Button } from './common/Button';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const { isMobile } = useResponsive();
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <View id="projects" style={styles.section}>
      <View style={styles.container}>
        <SectionHeading
          tag="Engineering Portfolio"
          title="Featured Production Work"
          subtitle="A curated selection of high-impact React Native mobile applications."
        />

        {/* Category Header Badge */}
        <View style={styles.badgeRow}>
          <View style={styles.activeFilterPill}>
            <Smartphone size={15} color={colors.primary} />
            <Text style={styles.activeFilterText}>Mobile Applications ({projects.length})</Text>
          </View>
        </View>

        {/* Projects Grid */}
        <View style={[styles.grid, isMobile && styles.gridMobile]}>
          {projects.map((project) => (
            <Card
              key={project.id}
              hoverable
              style={styles.projectCard}
            >
              {/* Thumbnail with overlay badge */}
              <View style={styles.imageContainer}>
                <Image
                  source={{ uri: project.image }}
                  style={styles.image}
                  resizeMode="cover"
                />
                <View style={styles.badgeOverlay}>
                  <Badge
                    label={project.category.toUpperCase()}
                    variant="neutral"
                    size="sm"
                  />
                  <View style={styles.metricsPill}>
                    <Text style={styles.metricsText}>{project.metrics}</Text>
                  </View>
                </View>
              </View>

              {/* Card Body */}
              <View style={styles.cardBody}>
                <Text style={styles.projectTitle}>{project.title}</Text>
                <Text style={styles.projectTagline}>{project.tagline}</Text>

                {/* Tech Tags */}
                <View style={styles.tagWrap}>
                  {project.tags.slice(0, 4).map((tag, idx) => (
                    <Badge
                      key={idx}
                      label={tag}
                      variant="outline"
                      size="sm"
                      style={styles.techTag}
                    />
                  ))}
                  {project.tags.length > 4 && (
                    <Badge
                      label={`+${project.tags.length - 4}`}
                      variant="outline"
                      size="sm"
                    />
                  )}
                </View>

                {/* Bottom Actions */}
                <View style={styles.cardFooter}>
                  <Button
                    label="Architecture & Details"
                    variant="secondary"
                    size="sm"
                    icon={<BookOpen size={14} color={colors.textPrimary} />}
                    onPress={() => setSelectedProject(project)}
                  />

                  <View style={styles.iconActions}>
                    {project.liveUrl && (
                      <Pressable
                        onPress={() => window.open(project.liveUrl, '_blank')}
                        style={styles.iconBtn}
                        accessibilityLabel="Live Demo"
                      >
                        <ExternalLink size={16} color={colors.primary} />
                      </Pressable>
                    )}
                    {project.githubUrl && (
                      <Pressable
                        onPress={() => window.open(project.githubUrl, '_blank')}
                        style={styles.iconBtn}
                        accessibilityLabel="GitHub Repository"
                      >
                        <Github size={16} color={colors.textSecondary} />
                      </Pressable>
                    )}
                  </View>
                </View>
              </View>
            </Card>
          ))}
        </View>
      </View>

      {/* Case Study Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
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
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: spacing['2xl'],
  },
  activeFilterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.full,
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.25)',
  },
  activeFilterText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.primary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xl,
  },
  gridMobile: {
    flexDirection: 'column',
    gap: spacing.lg,
  },
  projectCard: {
    flex: 1,
    minWidth: 320,
    maxWidth: '100%',
    padding: 0,
    backgroundColor: colors.surfaceCard,
    borderRadius: radii.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  imageContainer: {
    width: '100%',
    height: 220,
    position: 'relative',
    backgroundColor: colors.surfaceAlt,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badgeOverlay: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metricsPill: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
    backgroundColor: 'rgba(9, 13, 22, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(51, 65, 85, 0.5)',
    backdropFilter: 'blur(8px)',
  },
  metricsText: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 11,
    fontWeight: typography.fontWeight.semibold,
    color: colors.secondary,
  },
  cardBody: {
    padding: spacing.xl,
    gap: spacing.md,
  },
  projectTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacing.tight,
  },
  projectTagline: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  tagWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
  },
  techTag: {
    backgroundColor: 'rgba(30, 41, 59, 0.6)',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(51, 65, 85, 0.3)',
  },
  iconActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  iconBtn: {
    padding: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    cursor: 'pointer' as any,
  },
});
