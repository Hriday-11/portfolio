import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
} from 'react-native';
import {
  Mail,
  Phone,
  Send,
  CheckCircle2,
  Github,
  Linkedin,
  Twitter,
  Clock,
  MapPin,
} from 'lucide-react';
import { colors, typography, spacing, radii } from '../theme';
import { portfolioData } from '../data/portfolioData';
import { useResponsive } from '../hooks/useResponsive';
import { SectionHeading } from './common/SectionHeading';
import { Card } from './common/Card';
import { Button } from './common/Button';
import { Badge } from './common/Badge';

export const Contact: React.FC = () => {
  const { isMobile } = useResponsive();
  const { profile } = portfolioData;

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: 'Mobile App (React Native)',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = () => {
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setErrorMessage('Please fill in your name, email, and message.');
      return;
    }
    if (!formState.email.includes('@') || !formState.email.includes('.')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    // Simulate reliable form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const projectTypes = [
    'Mobile App (React Native)',
    'Universal Web & Mobile',
    'Architecture & Performance Audit',
    'Full-Time Role',
  ];

  return (
    <View id="contact" style={styles.section}>
      <View style={styles.container}>
        <SectionHeading
          tag="Let's Connect"
          title="Ready to Build Something Remarkable?"
          subtitle="Whether you have an upcoming mobile product, need an architectural consultation, or want to explore full-time leadership roles."
        />

        <View style={[styles.layoutRow, isMobile && styles.layoutRowMobile]}>
          {/* Left Column: Direct Info & Socials */}
          <View style={styles.infoCol}>
            <Card style={styles.infoCard}>
              <View style={styles.infoCardTop}>
                <Badge label="Fast Response" variant="secondary" dot size="sm" />
                <Text style={styles.infoCardHeading}>Direct Communication</Text>
                <Text style={styles.infoCardDesc}>
                  I typically respond within 24 hours on business days. Feel free to reach out via email or connect on professional channels.
                </Text>
              </View>

              <View style={styles.contactDetailsList}>
                <Pressable
                  onPress={() => window.open(`mailto:${profile.email}`, '_blank')}
                  style={styles.detailItem}
                >
                  <View style={styles.detailIconWrap}>
                    <Mail size={18} color={colors.primary} />
                  </View>
                  <View>
                    <Text style={styles.detailLabel}>Email</Text>
                    <Text style={styles.detailValue}>{profile.email}</Text>
                  </View>
                </Pressable>

                {profile.phone && (
                  <Pressable
                    onPress={() => window.open(`tel:${profile.phone.replace(/\s+/g, '')}`, '_self')}
                    style={styles.detailItem}
                  >
                    <View style={styles.detailIconWrap}>
                      <Phone size={18} color={colors.secondary} />
                    </View>
                    <View>
                      <Text style={styles.detailLabel}>Phone / WhatsApp</Text>
                      <Text style={styles.detailValue}>{profile.phone}</Text>
                    </View>
                  </Pressable>
                )}

                <View style={styles.detailItem}>
                  <View style={styles.detailIconWrap}>
                    <Clock size={18} color={colors.primary} />
                  </View>
                  <View>
                    <Text style={styles.detailLabel}>Availability & Timezone</Text>
                    <Text style={styles.detailValue}>Flexible hours · US/EU/IST overlap</Text>
                  </View>
                </View>

                <View style={styles.detailItem}>
                  <View style={styles.detailIconWrap}>
                    <MapPin size={18} color={colors.accentAmber} />
                  </View>
                  <View>
                    <Text style={styles.detailLabel}>Location</Text>
                    <Text style={styles.detailValue}>{profile.location}</Text>
                  </View>
                </View>
              </View>

              {/* Social Channels */}
              <View style={styles.socialChannels}>
                <Text style={styles.socialTitle}>Find Me Online</Text>
                <View style={styles.socialButtons}>
                  <Button
                    label="GitHub"
                    variant="secondary"
                    size="sm"
                    icon={<Github size={16} color={colors.textPrimary} />}
                    onPress={() => window.open(profile.github, '_blank')}
                  />
                  <Button
                    label="LinkedIn"
                    variant="secondary"
                    size="sm"
                    icon={<Linkedin size={16} color={colors.primary} />}
                    onPress={() => window.open(profile.linkedin, '_blank')}
                  />
                  <Button
                    label="Twitter"
                    variant="secondary"
                    size="sm"
                    icon={<Twitter size={16} color="#38bdf8" />}
                    onPress={() => window.open(profile.twitter, '_blank')}
                  />
                </View>
              </View>
            </Card>
          </View>

          {/* Right Column: Contact Form */}
          <View style={styles.formCol}>
            <Card style={styles.formCard}>
              {isSubmitted ? (
                <View style={styles.successContainer}>
                  <View style={styles.successIconWrap}>
                    <CheckCircle2 size={48} color={colors.secondary} />
                  </View>
                  <Text style={styles.successTitle}>Message Dispatched!</Text>
                  <Text style={styles.successText}>
                    Thank you for getting in touch, {formState.name}. I have received your message and will reply to {formState.email} shortly.
                  </Text>
                  <Button
                    label="Send Another Message"
                    variant="outline"
                    size="md"
                    onPress={() => {
                      setIsSubmitted(false);
                      setFormState({
                        name: '',
                        email: '',
                        projectType: 'Mobile App (React Native)',
                        message: '',
                      });
                    }}
                  />
                </View>
              ) : (
                <View style={styles.formContent}>
                  <Text style={styles.formTitle}>Send a Direct Message</Text>

                  {errorMessage ? (
                    <View style={styles.errorBox}>
                      <Text style={styles.errorText}>{errorMessage}</Text>
                    </View>
                  ) : null}

                  {/* Name Input */}
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Your Name *</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="e.g. Alex Mercer"
                      placeholderTextColor="#64748b"
                      value={formState.name}
                      onChangeText={(text: string) => setFormState({ ...formState, name: text })}
                    />
                  </View>

                  {/* Email Input */}
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Email Address *</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="alex@company.com"
                      placeholderTextColor="#64748b"
                      keyboardType="email-address"
                      value={formState.email}
                      onChangeText={(text: string) => setFormState({ ...formState, email: text })}
                    />
                  </View>

                  {/* Project Type Select */}
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Project / Role Scope</Text>
                    <View style={styles.typeWrap}>
                      {projectTypes.map((pt, idx) => {
                        const isSelected = formState.projectType === pt;
                        return (
                          <Pressable
                            key={idx}
                            onPress={() => setFormState({ ...formState, projectType: pt })}
                            style={[styles.typeOption, isSelected && styles.typeOptionSelected]}
                          >
                            <Text style={[styles.typeText, isSelected && styles.typeTextSelected]}>
                              {pt}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  </View>

                  {/* Message Input */}
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Project Overview or Message *</Text>
                    <TextInput
                      style={[styles.input, styles.textArea]}
                      placeholder="Tell me about your timeline, core goals, or what challenges you are facing..."
                      placeholderTextColor="#64748b"
                      multiline
                      numberOfLines={4}
                      value={formState.message}
                      onChangeText={(text: string) => setFormState({ ...formState, message: text })}
                    />
                  </View>

                  {/* Submit Button */}
                  <Button
                    label="Send Message"
                    variant="primary"
                    size="lg"
                    icon={<Send size={18} color="#090d16" />}
                    iconPosition="right"
                    loading={isSubmitting}
                    onPress={handleSubmit}
                  />
                </View>
              )}
            </Card>
          </View>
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
    maxWidth: 1200,
    width: '100%',
    marginHorizontal: 'auto' as any,
    paddingHorizontal: spacing.lg,
  },
  layoutRow: {
    flexDirection: 'row',
    gap: spacing['2xl'],
    alignItems: 'flex-start',
  },
  layoutRowMobile: {
    flexDirection: 'column',
    gap: spacing.xl,
  },
  infoCol: {
    flex: 1,
    width: '100%',
  },
  formCol: {
    flex: 1.3,
    width: '100%',
  },
  infoCard: {
    backgroundColor: colors.surfaceCard,
    borderRadius: radii.xl,
    padding: spacing['2xl'],
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xl,
  },
  infoCardTop: {
    gap: spacing.sm,
  },
  infoCardHeading: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacing.tight,
  },
  infoCardDesc: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  contactDetailsList: {
    gap: spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radii.lg,
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  detailIconWrap: {
    width: 40,
    height: 40,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceHover,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailLabel: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 11,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  detailValue: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  socialChannels: {
    gap: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(51, 65, 85, 0.3)',
  },
  socialTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  socialButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  formCard: {
    backgroundColor: colors.surfaceCard,
    borderRadius: radii.xl,
    padding: spacing['2xl'],
    borderWidth: 1,
    borderColor: colors.border,
  },
  formContent: {
    gap: spacing.lg,
  },
  formTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacing.tight,
  },
  errorBox: {
    padding: spacing.md,
    borderRadius: radii.md,
    backgroundColor: 'rgba(244, 63, 94, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(244, 63, 94, 0.3)',
  },
  errorText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    color: colors.error,
  },
  inputGroup: {
    gap: spacing.xs + 2,
  },
  inputLabel: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textSecondary,
  },
  input: {
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    color: colors.textPrimary,
    outlineStyle: 'none' as any,
  },
  textArea: {
    minHeight: 110,
    textAlignVertical: 'top',
  },
  typeWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
  },
  typeOption: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.full,
    backgroundColor: 'rgba(30, 41, 59, 0.6)',
    borderWidth: 1,
    borderColor: colors.border,
    cursor: 'pointer' as any,
  },
  typeOptionSelected: {
    backgroundColor: colors.primaryMuted,
    borderColor: colors.primaryBorder,
  },
  typeText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
  },
  typeTextSelected: {
    color: colors.primary,
    fontWeight: typography.fontWeight.bold,
  },
  successContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing['3xl'],
    gap: spacing.md,
    textAlign: 'center' as any,
  },
  successIconWrap: {
    marginBottom: spacing.sm,
  },
  successTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  successText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.base,
    color: colors.textSecondary,
    textAlign: 'center',
    maxWidth: 420,
    lineHeight: 24,
    marginBottom: spacing.md,
  },
});
