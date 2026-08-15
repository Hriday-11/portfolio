import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';
import { Menu, X, Smartphone, ArrowUpRight } from 'lucide-react';
import { colors, typography, spacing, radii } from '../theme';
import { useResponsive } from '../hooks/useResponsive';
import { Button } from './common/Button';

interface NavItem {
  label: string;
  targetId: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'About', targetId: 'about' },
  { label: 'Skills', targetId: 'skills' },
  { label: 'Projects', targetId: 'projects' },
  { label: 'Live App Demo', targetId: 'playground' },
  { label: 'Experience', targetId: 'experience' },
  { label: 'Contact', targetId: 'contact' },
];

export const Navbar: React.FC = () => {
  const { isMobile } = useResponsive();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== 'undefined') {
        setScrolled(window.scrollY > 20);

        // Simple scroll spy
        const scrollPosition = window.scrollY + 200;
        for (const item of NAV_ITEMS) {
          const el = document.getElementById(item.targetId);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(item.targetId);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <View style={[styles.wrapper, scrolled && styles.wrapperScrolled]}>
      <View style={styles.container}>
        {/* Brand Logo */}
        <Pressable
          onPress={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={styles.logoRow}
        >
          <View style={styles.logoBadge}>
            <Smartphone size={18} color={colors.primary} />
          </View>
          <View>
            <Text style={styles.logoText}>
              Hriday<Text style={styles.logoDot}>.rn</Text>
            </Text>
            <Text style={styles.logoSubtext}>Mobile & Systems</Text>
          </View>
        </Pressable>

        {/* Desktop Nav Items */}
        {!isMobile && (
          <View style={styles.navLinks}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.targetId;
              return (
                <Pressable
                  key={item.targetId}
                  onPress={() => scrollToSection(item.targetId)}
                  style={styles.navLinkItem}
                >
                  <Text
                    style={[
                      styles.navLinkText,
                      isActive && styles.navLinkTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                  {isActive && <View style={styles.activeIndicator} />}
                </Pressable>
              );
            })}
          </View>
        )}

        {/* Right CTA */}
        {!isMobile && (
          <View style={styles.ctaRow}>
            <Button
              label="Hire Me"
              size="sm"
              variant="primary"
              icon={<ArrowUpRight size={14} color="#090d16" />}
              iconPosition="right"
              onPress={() => scrollToSection('contact')}
            />
          </View>
        )}

        {/* Mobile Hamburger Toggle */}
        {isMobile && (
          <Pressable
            onPress={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={styles.mobileMenuButton}
          >
            {mobileMenuOpen ? (
              <X size={22} color={colors.textPrimary} />
            ) : (
              <Menu size={22} color={colors.textPrimary} />
            )}
          </Pressable>
        )}
      </View>

      {/* Mobile Drawer */}
      {isMobile && mobileMenuOpen && (
        <View style={styles.mobileDrawer}>
          {NAV_ITEMS.map((item) => (
            <Pressable
              key={item.targetId}
              onPress={() => scrollToSection(item.targetId)}
              style={styles.mobileDrawerItem}
            >
              <Text
                style={[
                  styles.mobileDrawerText,
                  activeSection === item.targetId && styles.mobileDrawerTextActive,
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
          ))}
          <View style={styles.mobileDrawerCta}>
            <Button
              label="Get in Touch"
              variant="primary"
              size="md"
              fullWidth
              onPress={() => scrollToSection('contact')}
            />
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'fixed' as any,
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    backgroundColor: 'rgba(9, 13, 22, 0.75)',
    backdropFilter: 'blur(16px)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(51, 65, 85, 0.25)',
    transition: 'background-color 0.2s ease, border-color 0.2s ease' as any,
  },
  wrapperScrolled: {
    backgroundColor: 'rgba(9, 13, 22, 0.95)',
    borderBottomColor: 'rgba(51, 65, 85, 0.5)',
  },
  container: {
    maxWidth: 1200,
    width: '100%',
    marginHorizontal: 'auto' as any,
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    cursor: 'pointer' as any,
  },
  logoBadge: {
    width: 36,
    height: 36,
    borderRadius: radii.md,
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm + 2,
  },
  logoText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.extrabold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacing.tight,
  },
  logoDot: {
    color: colors.primary,
  },
  logoSubtext: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 10,
    color: colors.textMuted,
    marginTop: -2,
    letterSpacing: 0.5,
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  navLinkItem: {
    position: 'relative',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
    cursor: 'pointer' as any,
  },
  navLinkText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.textSecondary,
    transition: 'color 0.15s ease' as any,
  },
  navLinkTextActive: {
    color: colors.primary,
    fontWeight: typography.fontWeight.semibold,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -6,
    left: 4,
    right: 4,
    height: 2,
    borderRadius: 1,
    backgroundColor: colors.primary,
  },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mobileMenuButton: {
    padding: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.borderLight,
    cursor: 'pointer' as any,
  },
  mobileDrawer: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    padding: spacing.lg,
  },
  mobileDrawerItem: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(51, 65, 85, 0.2)',
  },
  mobileDrawerText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.base,
    color: colors.textSecondary,
    fontWeight: typography.fontWeight.medium,
  },
  mobileDrawerTextActive: {
    color: colors.primary,
    fontWeight: typography.fontWeight.bold,
  },
  mobileDrawerCta: {
    marginTop: spacing.lg,
  },
});
