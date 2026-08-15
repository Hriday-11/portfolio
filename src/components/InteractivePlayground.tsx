import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import {
  ShieldAlert,
  Briefcase,
  Play,
  Pause,
  UtensilsCrossed,
  MapPin,
  Send,
  PhoneCall,
  CheckCircle2,
  Heart,
  ThumbsUp,
  Share2,
  Bell,
  Plus,
  Minus,
  ShoppingBag,
  Moon,
  Sun,
  Navigation,
  Sparkles,
} from 'lucide-react';
import { colors, typography, spacing, radii, shadows } from '../theme';
import { useResponsive } from '../hooks/useResponsive';
import { SectionHeading } from './common/SectionHeading';
import { Badge } from './common/Badge';

type AppDemoTab = 'safety' | 'jobify' | 'youtube' | 'food';

export const InteractivePlayground: React.FC = () => {
  const { isMobile } = useResponsive();
  const [activeTab, setActiveTab] = useState<AppDemoTab>('safety');
  const [phoneTheme, setPhoneTheme] = useState<'dark' | 'light'>('dark');

  // ================= 1. Women Safety State =================
  const [isSosActive, setIsSosActive] = useState(false);
  const [isSirenOn, setIsSirenOn] = useState(false);
  const [fakeCallActive, setFakeCallActive] = useState(false);
  const [emergencyContacts] = useState([
    { name: 'Mom', phone: '+91 98765 43210', status: 'Delivered' },
    { name: 'Father', phone: '+91 98765 12345', status: 'Delivered' },
    { name: 'Tripura Police Control', phone: '112', status: 'Dispatched' },
  ]);

  // ================= 2. Jobify Tripura State =================
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>(['j1']);
  const jobsList = [
    {
      id: 'j1',
      title: 'React Native Developer',
      company: 'TechTripura Labs',
      district: 'Agartala',
      salary: '₹35,000 / mo',
      type: 'Full-Time',
      posted: '2h ago',
    },
    {
      id: 'j2',
      title: 'Accounts & GST Manager',
      company: 'NorthEast Commerce',
      district: 'Dharmanagar',
      salary: '₹22,000 / mo',
      type: 'On-Site',
      posted: '1d ago',
    },
    {
      id: 'j3',
      title: 'Logistics Fleet Coordinator',
      company: 'Gomati Express',
      district: 'Udaipur',
      salary: '₹18,000 / mo',
      type: 'Urgent',
      posted: '3h ago',
    },
  ];

  const filteredJobs = jobsList.filter(
    (j) => selectedDistrict === 'All' || j.district === selectedDistrict
  );

  const toggleApplyJob = (id: string) => {
    if (appliedJobIds.includes(id)) {
      setAppliedJobIds(appliedJobIds.filter((item) => item !== id));
    } else {
      setAppliedJobIds([...appliedJobIds, id]);
    }
  };

  // ================= 3. YouTube Clone State =================
  const [isPlaying, setIsPlaying] = useState(true);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [likeCount, setLikeCount] = useState(14280);
  const [isLiked, setIsLiked] = useState(false);
  const [videoProgress, setVideoProgress] = useState(35);
  const [currentVideo, setCurrentVideo] = useState({
    title: 'Building 120 FPS Mobile Animations with React Native Skia',
    channel: 'Hriday Dev Studio',
    subscribers: '48.5K subscribers',
    views: '124K views · 3 days ago',
  });

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setVideoProgress((prev) => (prev >= 100 ? 0 : prev + 1));
      }, 400);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const toggleLike = () => {
    if (isLiked) {
      setLikeCount((prev) => prev - 1);
      setIsLiked(false);
    } else {
      setLikeCount((prev) => prev + 1);
      setIsLiked(true);
    }
  };

  // ================= 4. Food Delivery State =================
  const [cart, setCart] = useState<{ [id: string]: number }>({ 'f1': 1 });
  const [orderStage, setOrderStage] = useState<'idle' | 'tracking'>('idle');
  const foodMenu = [
    { id: 'f1', name: 'Special Chicken Biryani', price: 240, rating: '4.8★', time: '25 mins' },
    { id: 'f2', name: 'Paneer Butter Masala + Naan', price: 190, rating: '4.6★', time: '20 mins' },
    { id: 'f3', name: 'Crispy Double Egg Roll', price: 90, rating: '4.9★', time: '15 mins' },
  ];

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      if (next[id] > 1) {
        next[id] -= 1;
      } else {
        delete next[id];
      }
      return next;
    });
  };

  const cartTotal = Object.entries(cart).reduce((acc, [id, qty]) => {
    const item = foodMenu.find((f) => f.id === id);
    return acc + (item ? item.price * qty : 0);
  }, 0);

  // Simulator Theme
  const simBg = phoneTheme === 'dark' ? '#0b0f19' : '#ffffff';
  const simText = phoneTheme === 'dark' ? '#f8fafc' : '#0f172a';
  const simCardBg = phoneTheme === 'dark' ? '#131b2e' : '#f1f5f9';
  const simBorder = phoneTheme === 'dark' ? '#1e293b' : '#e2e8f0';

  return (
    <View id="playground" style={styles.section}>
      <View style={styles.container}>
        <SectionHeading
          tag="Interactive Demonstrations"
          title="Live Mobile App Prototypes"
          subtitle="Test real interactive React Native application flows right inside the embedded device simulator."
        />

        <View style={[styles.layoutRow, isMobile && styles.layoutRowMobile]}>
          {/* Left Panel: Prototype Selector */}
          <View style={styles.controlPanel}>
            <Text style={styles.panelTitle}>Select Live Prototype</Text>
            <Text style={styles.panelSubtitle}>
              Click any app below to interact with its live UI logic, gestures, and state transitions inside the mobile chassis:
            </Text>

            <View style={styles.tabSelector}>
              {/* 1. Women Safety */}
              <Pressable
                onPress={() => setActiveTab('safety')}
                style={[
                  styles.tabCard,
                  activeTab === 'safety' && styles.tabCardActive,
                ]}
              >
                <View style={styles.tabHeaderRow}>
                  <ShieldAlert
                    size={20}
                    color={activeTab === 'safety' ? '#f43f5e' : colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.tabTitle,
                      activeTab === 'safety' && styles.tabTitleActive,
                    ]}
                  >
                    Women Safety Alert (SOS)
                  </Text>
                </View>
                <Text style={styles.tabDesc}>
                  Live emergency trigger, GPS location broadcast simulator, siren toggle, and instant dispatch.
                </Text>
              </Pressable>

              {/* 2. Jobify Tripura */}
              <Pressable
                onPress={() => setActiveTab('jobify')}
                style={[
                  styles.tabCard,
                  activeTab === 'jobify' && styles.tabCardActive,
                ]}
              >
                <View style={styles.tabHeaderRow}>
                  <Briefcase
                    size={20}
                    color={activeTab === 'jobify' ? colors.primary : colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.tabTitle,
                      activeTab === 'jobify' && styles.tabTitleActive,
                    ]}
                  >
                    Jobify (Tripura Jobs)
                  </Text>
                </View>
                <Text style={styles.tabDesc}>
                  District filtering (Agartala, Udaipur, Dharmanagar), 1-click apply, and recruiter status.
                </Text>
              </Pressable>

              {/* 3. YouTube Clone */}
              <Pressable
                onPress={() => setActiveTab('youtube')}
                style={[
                  styles.tabCard,
                  activeTab === 'youtube' && styles.tabCardActive,
                ]}
              >
                <View style={styles.tabHeaderRow}>
                  <Play
                    size={20}
                    color={activeTab === 'youtube' ? '#ef4444' : colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.tabTitle,
                      activeTab === 'youtube' && styles.tabTitleActive,
                    ]}
                  >
                    YouTube Mobile Client
                  </Text>
                </View>
                <Text style={styles.tabDesc}>
                  Interactive video playback bar, dynamic like counters, and subscription state toggles.
                </Text>
              </Pressable>

              {/* 4. Food Delivery */}
              <Pressable
                onPress={() => setActiveTab('food')}
                style={[
                  styles.tabCard,
                  activeTab === 'food' && styles.tabCardActive,
                ]}
              >
                <View style={styles.tabHeaderRow}>
                  <UtensilsCrossed
                    size={20}
                    color={activeTab === 'food' ? colors.accentAmber : colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.tabTitle,
                      activeTab === 'food' && styles.tabTitleActive,
                    ]}
                  >
                    FoodieHub (Food Delivery)
                  </Text>
                </View>
                <Text style={styles.tabDesc}>
                  Interactive restaurant dish customizer, live cart counter, and GPS delivery tracking simulation.
                </Text>
              </Pressable>
            </View>

            {/* Theme Toggle */}
            <View style={styles.themeToggleRow}>
              <Text style={styles.toggleLabel}>Simulator Ambient Mode:</Text>
              <View style={styles.toggleButtons}>
                <Pressable
                  onPress={() => setPhoneTheme('dark')}
                  style={[
                    styles.themeBtn,
                    phoneTheme === 'dark' && styles.themeBtnActive,
                  ]}
                >
                  <Moon size={14} color={phoneTheme === 'dark' ? colors.primary : colors.textSecondary} />
                  <Text style={[styles.themeBtnText, phoneTheme === 'dark' && styles.themeBtnTextActive]}>
                    Dark OLED
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setPhoneTheme('light')}
                  style={[
                    styles.themeBtn,
                    phoneTheme === 'light' && styles.themeBtnActive,
                  ]}
                >
                  <Sun size={14} color={phoneTheme === 'light' ? colors.accentAmber : colors.textSecondary} />
                  <Text style={[styles.themeBtnText, phoneTheme === 'light' && styles.themeBtnTextActive]}>
                    Light Clean
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* Right Panel: Interactive Phone Chassis */}
          <View style={styles.phoneWrapper}>
            <View style={styles.phoneChassis}>
              {/* Dynamic Island */}
              <View style={styles.dynamicIsland}>
                <View style={styles.cameraLens} />
              </View>

              {/* Status Bar */}
              <View style={[styles.simStatusBar, { backgroundColor: simBg }]}>
                <Text style={[styles.simTime, { color: simText }]}>09:41</Text>
                <View style={styles.simStatusIcons}>
                  <Text style={[styles.simSignal, { color: simText }]}>5G</Text>
                  <View style={[styles.simBattery, { borderColor: simText }]}>
                    <View style={[styles.simBatteryFill, { backgroundColor: colors.secondary }]} />
                  </View>
                </View>
              </View>

              {/* Phone Screen Container */}
              <View style={[styles.phoneScreen, { backgroundColor: simBg }]}>
                {/* 1. WOMEN SAFETY ALERT DEMO */}
                {activeTab === 'safety' && (
                  <ScrollView style={styles.simScrollView} showsVerticalScrollIndicator={false}>
                    <View style={styles.simAppHeader}>
                      <View>
                        <Text style={[styles.simAppTitle, { color: simText }]}>Guardian Safety</Text>
                        <Text style={[styles.simAppSubtitle, { color: colors.textSecondary }]}>
                          Tripura Emergency Network
                        </Text>
                      </View>
                      <Badge
                        label={isSosActive ? 'SOS ACTIVE' : 'PROTECTED'}
                        variant={isSosActive ? 'primary' : 'secondary'}
                        size="sm"
                        style={isSosActive ? { backgroundColor: 'rgba(244, 63, 94, 0.2)', borderColor: '#f43f5e' } : undefined}
                      />
                    </View>

                    {/* Central Big SOS Button */}
                    <View style={styles.sosContainer}>
                      <Pressable
                        onPress={() => setIsSosActive(!isSosActive)}
                        style={[
                          styles.sosButton,
                          isSosActive && styles.sosButtonActive,
                        ]}
                      >
                        <ShieldAlert size={36} color="#ffffff" />
                        <Text style={styles.sosButtonText}>
                          {isSosActive ? 'ALERT SENT' : 'TAP FOR SOS'}
                        </Text>
                        <Text style={styles.sosSubtext}>
                          {isSosActive ? 'Tap to Cancel' : 'Instant 1-Click Alert'}
                        </Text>
                      </Pressable>
                    </View>

                    {/* Live Location Box */}
                    <View style={[styles.simCard, { backgroundColor: simCardBg, borderColor: simBorder }]}>
                      <View style={styles.simCardRow}>
                        <MapPin size={16} color={colors.primary} />
                        <Text style={[styles.simCardTitle, { color: simText }]}>Current GPS Coordinates</Text>
                      </View>
                      <Text style={[styles.gpsText, { color: colors.primary }]}>
                        23.8315° N, 91.2868° E · Agartala
                      </Text>
                      <Text style={styles.gpsAccuracy}>Accuracy: High (±2m) · Live Breadcrumb Active</Text>
                    </View>

                    {/* Emergency Contacts Status */}
                    <Text style={[styles.sectionMiniTitle, { color: simText }]}>Broadcast Contacts</Text>
                    {emergencyContacts.map((contact, idx) => (
                      <View
                        key={idx}
                        style={[styles.contactRow, { backgroundColor: simCardBg, borderColor: simBorder }]}
                      >
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.contactName, { color: simText }]}>{contact.name}</Text>
                          <Text style={styles.contactPhone}>{contact.phone}</Text>
                        </View>
                        <Badge
                          label={isSosActive ? 'SMS Sent ✓' : 'Ready'}
                          variant={isSosActive ? 'secondary' : 'neutral'}
                          size="sm"
                        />
                      </View>
                    ))}

                    {/* Fake Call & Siren Action Buttons */}
                    <View style={styles.safetyActionRow}>
                      <Pressable
                        onPress={() => setFakeCallActive(!fakeCallActive)}
                        style={[styles.safetyBtn, { backgroundColor: simCardBg, borderColor: simBorder }]}
                      >
                        <PhoneCall size={14} color={colors.primary} />
                        <Text style={[styles.safetyBtnText, { color: simText }]}>
                          {fakeCallActive ? 'Ringing...' : 'Fake Call'}
                        </Text>
                      </Pressable>
                      <Pressable
                        onPress={() => setIsSirenOn(!isSirenOn)}
                        style={[
                          styles.safetyBtn,
                          { backgroundColor: isSirenOn ? '#f43f5e' : simCardBg, borderColor: isSirenOn ? '#f43f5e' : simBorder },
                        ]}
                      >
                        <Bell size={14} color={isSirenOn ? '#ffffff' : colors.accentAmber} />
                        <Text style={[styles.safetyBtnText, { color: isSirenOn ? '#ffffff' : simText }]}>
                          {isSirenOn ? 'Siren ON' : 'Loud Siren'}
                        </Text>
                      </Pressable>
                    </View>
                  </ScrollView>
                )}

                {/* 2. JOBIFY TRIPURA DEMO */}
                {activeTab === 'jobify' && (
                  <ScrollView style={styles.simScrollView} showsVerticalScrollIndicator={false}>
                    <View style={styles.simAppHeader}>
                      <View>
                        <Text style={[styles.simAppTitle, { color: simText }]}>Jobify Tripura</Text>
                        <Text style={[styles.simAppSubtitle, { color: colors.textSecondary }]}>
                          {appliedJobIds.length} active applications
                        </Text>
                      </View>
                      <Badge label="Agartala HQ" variant="primary" size="sm" />
                    </View>

                    {/* District Filter Pills */}
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.districtScroll}>
                      {['All', 'Agartala', 'Udaipur', 'Dharmanagar'].map((dist) => (
                        <Pressable
                          key={dist}
                          onPress={() => setSelectedDistrict(dist)}
                          style={[
                            styles.districtPill,
                            selectedDistrict === dist && styles.districtPillActive,
                          ]}
                        >
                          <Text
                            style={[
                              styles.districtPillText,
                              selectedDistrict === dist && styles.districtPillTextActive,
                            ]}
                          >
                            {dist}
                          </Text>
                        </Pressable>
                      ))}
                    </ScrollView>

                    {/* Jobs List */}
                    <View style={{ gap: spacing.sm, marginTop: spacing.sm }}>
                      {filteredJobs.map((job) => {
                        const isApplied = appliedJobIds.includes(job.id);
                        return (
                          <View
                            key={job.id}
                            style={[styles.jobCard, { backgroundColor: simCardBg, borderColor: simBorder }]}
                          >
                            <View style={styles.jobHeader}>
                              <View style={{ flex: 1 }}>
                                <Text style={[styles.jobTitle, { color: simText }]}>{job.title}</Text>
                                <Text style={styles.jobCompany}>{job.company}</Text>
                              </View>
                              <Badge label={job.type} variant="neutral" size="sm" />
                            </View>

                            <View style={styles.jobMetaRow}>
                              <View style={styles.metaItem}>
                                <MapPin size={12} color={colors.textSecondary} />
                                <Text style={styles.metaText}>{job.district}</Text>
                              </View>
                              <Text style={[styles.salaryText, { color: colors.secondary }]}>
                                {job.salary}
                              </Text>
                            </View>

                            <Pressable
                              onPress={() => toggleApplyJob(job.id)}
                              style={[
                                styles.applyBtn,
                                isApplied ? styles.applyBtnDone : styles.applyBtnPrimary,
                              ]}
                            >
                              {isApplied ? (
                                <CheckCircle2 size={14} color="#10b981" />
                              ) : (
                                <Send size={14} color="#090d16" />
                              )}
                              <Text style={isApplied ? styles.applyTextDone : styles.applyTextPrimary}>
                                {isApplied ? 'Application Submitted' : '1-Click Easy Apply'}
                              </Text>
                            </Pressable>
                          </View>
                        );
                      })}
                    </View>
                  </ScrollView>
                )}

                {/* 3. YOUTUBE CLONE DEMO */}
                {activeTab === 'youtube' && (
                  <View style={styles.simAppContainer}>
                    {/* Simulated Video Canvas */}
                    <View style={styles.videoPlayerCanvas}>
                      <View style={styles.videoOverlayPlay}>
                        <Pressable onPress={() => setIsPlaying(!isPlaying)} style={styles.playPauseCircle}>
                          {isPlaying ? (
                            <Pause size={24} color="#ffffff" />
                          ) : (
                            <Play size={24} color="#ffffff" />
                          )}
                        </Pressable>
                      </View>

                      {/* Video scrub progress */}
                      <View style={styles.videoScrubTrack}>
                        <View style={[styles.videoScrubFill, { width: `${videoProgress}%` as any }]} />
                      </View>
                    </View>

                    <ScrollView style={styles.simScrollView} showsVerticalScrollIndicator={false}>
                      {/* Video Info */}
                      <View style={{ marginVertical: spacing.sm }}>
                        <Text style={[styles.ytVideoTitle, { color: simText }]}>
                          {currentVideo.title}
                        </Text>
                        <Text style={styles.ytVideoViews}>{currentVideo.views}</Text>
                      </View>

                      {/* Channel Row & Subscribe Button */}
                      <View style={[styles.channelRow, { borderColor: simBorder }]}>
                        <View style={styles.channelAvatar}>
                          <Text style={styles.avatarText}>H</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.channelName, { color: simText }]}>{currentVideo.channel}</Text>
                          <Text style={styles.subCount}>{currentVideo.subscribers}</Text>
                        </View>

                        <Pressable
                          onPress={() => setIsSubscribed(!isSubscribed)}
                          style={[
                            styles.subscribeBtn,
                            isSubscribed ? styles.subscribedBtn : styles.subscribeBtnRed,
                          ]}
                        >
                          <Text style={isSubscribed ? styles.subscribedText : styles.subscribeText}>
                            {isSubscribed ? 'Subscribed ✓' : 'Subscribe'}
                          </Text>
                        </Pressable>
                      </View>

                      {/* Actions Strip: Likes, Share */}
                      <View style={styles.ytActionRow}>
                        <Pressable
                          onPress={toggleLike}
                          style={[styles.ytActionBtn, { backgroundColor: simCardBg, borderColor: simBorder }]}
                        >
                          <ThumbsUp size={14} color={isLiked ? colors.primary : simText} />
                          <Text style={[styles.ytActionText, { color: isLiked ? colors.primary : simText }]}>
                            {likeCount.toLocaleString()}
                          </Text>
                        </Pressable>

                        <Pressable
                          onPress={() => alert('Link copied to clipboard!')}
                          style={[styles.ytActionBtn, { backgroundColor: simCardBg, borderColor: simBorder }]}
                        >
                          <Share2 size={14} color={simText} />
                          <Text style={[styles.ytActionText, { color: simText }]}>Share</Text>
                        </Pressable>
                      </View>

                      {/* Up Next Mini List */}
                      <Text style={[styles.sectionMiniTitle, { color: simText }]}>Up Next</Text>
                      <Pressable
                        onPress={() => {
                          setCurrentVideo({
                            title: 'Mastering React Native Reanimated Worklets in 2026',
                            channel: 'Hriday Dev Studio',
                            subscribers: '48.5K subscribers',
                            views: '89K views · 1 week ago',
                          });
                          setVideoProgress(0);
                        }}
                        style={[styles.upNextCard, { backgroundColor: simCardBg, borderColor: simBorder }]}
                      >
                        <View style={styles.upNextThumb}>
                          <Play size={16} color="#ffffff" />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.upNextTitle, { color: simText }]} numberOfLines={2}>
                            Mastering React Native Reanimated Worklets in 2026
                          </Text>
                          <Text style={styles.upNextMeta}>Hriday Dev Studio · 14:20</Text>
                        </View>
                      </Pressable>
                    </ScrollView>
                  </View>
                )}

                {/* 4. FOOD DELIVERY DEMO */}
                {activeTab === 'food' && (
                  <View style={styles.simAppContainer}>
                    <View style={styles.simAppHeader}>
                      <View>
                        <Text style={[styles.simAppTitle, { color: simText }]}>FoodieHub</Text>
                        <Text style={[styles.simAppSubtitle, { color: colors.textSecondary }]}>
                          Delivering to Agartala City
                        </Text>
                      </View>
                      <View style={styles.cartBadgeWrap}>
                        <ShoppingBag size={18} color={colors.accentAmber} />
                        <View style={styles.cartCountPill}>
                          <Text style={styles.cartCountText}>
                            {Object.values(cart).reduce((a, b) => a + b, 0)}
                          </Text>
                        </View>
                      </View>
                    </View>

                    <ScrollView style={styles.simScrollView} showsVerticalScrollIndicator={false}>
                      {orderStage === 'tracking' ? (
                        /* Live Driver Tracking Mode */
                        <View style={[styles.trackingBox, { backgroundColor: simCardBg, borderColor: simBorder }]}>
                          <View style={styles.trackingHeader}>
                            <Navigation size={20} color={colors.secondary} />
                            <View style={{ flex: 1 }}>
                              <Text style={[styles.trackingTitle, { color: simText }]}>Driver On The Way</Text>
                              <Text style={styles.trackingETA}>Arriving in 14 mins · 2.4 km away</Text>
                            </View>
                          </View>

                          <View style={styles.trackingSteps}>
                            <View style={styles.stepRow}>
                              <CheckCircle2 size={16} color={colors.secondary} />
                              <Text style={[styles.stepText, { color: simText }]}>Order Confirmed & Cooked</Text>
                            </View>
                            <View style={styles.stepRow}>
                              <CheckCircle2 size={16} color={colors.secondary} />
                              <Text style={[styles.stepText, { color: simText }]}>Picked up by Driver (Rakesh S.)</Text>
                            </View>
                            <View style={styles.stepRow}>
                              <Sparkles size={16} color={colors.accentAmber} />
                              <Text style={[styles.stepText, { color: colors.accentAmber }]}>En route to your location</Text>
                            </View>
                          </View>

                          <Pressable
                            onPress={() => setOrderStage('idle')}
                            style={[styles.backToMenuBtn, { backgroundColor: colors.surfaceAlt }]}
                          >
                            <Text style={[styles.backToMenuText, { color: simText }]}>← Back to Restaurant Menu</Text>
                          </Pressable>
                        </View>
                      ) : (
                        /* Menu Items List */
                        <View style={{ gap: spacing.sm }}>
                          {foodMenu.map((item) => {
                            const count = cart[item.id] || 0;
                            return (
                              <View
                                key={item.id}
                                style={[styles.foodCard, { backgroundColor: simCardBg, borderColor: simBorder }]}
                              >
                                <View style={{ flex: 1 }}>
                                  <Text style={[styles.foodName, { color: simText }]}>{item.name}</Text>
                                  <Text style={[styles.foodPrice, { color: colors.accentAmber }]}>
                                    ₹{item.price}
                                  </Text>
                                  <Text style={styles.foodRating}>{item.rating} · {item.time}</Text>
                                </View>

                                {count > 0 ? (
                                  <View style={styles.qtyControlRow}>
                                    <Pressable
                                      onPress={() => removeFromCart(item.id)}
                                      style={styles.qtyBtn}
                                    >
                                      <Minus size={12} color="#ffffff" />
                                    </Pressable>
                                    <Text style={[styles.qtyText, { color: simText }]}>{count}</Text>
                                    <Pressable
                                      onPress={() => addToCart(item.id)}
                                      style={styles.qtyBtn}
                                    >
                                      <Plus size={12} color="#ffffff" />
                                    </Pressable>
                                  </View>
                                ) : (
                                  <Pressable
                                    onPress={() => addToCart(item.id)}
                                    style={styles.addFoodBtn}
                                  >
                                    <Text style={styles.addFoodText}>ADD</Text>
                                  </Pressable>
                                )}
                              </View>
                            );
                          })}
                        </View>
                      )}
                    </ScrollView>

                    {/* Bottom Cart Checkout Bar */}
                    {orderStage === 'idle' && cartTotal > 0 && (
                      <View style={[styles.checkoutBar, { backgroundColor: colors.accentAmber }]}>
                        <View>
                          <Text style={styles.checkoutTotalLabel}>Total Amount</Text>
                          <Text style={styles.checkoutTotalValue}>₹{cartTotal}</Text>
                        </View>
                        <Pressable
                          onPress={() => setOrderStage('tracking')}
                          style={styles.placeOrderBtn}
                        >
                          <Text style={styles.placeOrderText}>Track Order →</Text>
                        </Pressable>
                      </View>
                    )}
                  </View>
                )}
              </View>

              {/* Phone Home Bar */}
              <View style={[styles.phoneHomeBarContainer, { backgroundColor: simBg }]}>
                <View style={[styles.phoneHomeBar, { backgroundColor: simText }]} />
              </View>
            </View>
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
    alignItems: 'center',
    gap: spacing['3xl'],
  },
  layoutRowMobile: {
    flexDirection: 'column',
    gap: spacing.xl,
  },
  controlPanel: {
    flex: 1,
    gap: spacing.lg,
  },
  panelTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacing.tight,
  },
  panelSubtitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.base,
    color: colors.textSecondary,
    lineHeight: typography.fontSize.base * typography.lineHeight.relaxed,
  },
  tabSelector: {
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  tabCard: {
    backgroundColor: colors.surfaceCard,
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    cursor: 'pointer' as any,
    gap: spacing.xs + 2,
    transition: 'all 0.2s ease' as any,
  },
  tabCardActive: {
    backgroundColor: colors.surfaceHover,
    borderColor: colors.primary,
  },
  tabHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  tabTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textSecondary,
  },
  tabTitleActive: {
    color: colors.textPrimary,
    fontWeight: typography.fontWeight.bold,
  },
  tabDesc: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xs,
    color: colors.textMuted,
    lineHeight: 18,
  },
  themeToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(51, 65, 85, 0.3)',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  toggleLabel: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
  },
  toggleButtons: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  themeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.full,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    cursor: 'pointer' as any,
  },
  themeBtnActive: {
    borderColor: colors.primary,
    backgroundColor: colors.surfaceHover,
  },
  themeBtnText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
  },
  themeBtnTextActive: {
    color: colors.textPrimary,
    fontWeight: typography.fontWeight.semibold,
  },
  phoneWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  phoneChassis: {
    width: 320,
    height: 580,
    backgroundColor: '#000000',
    borderRadius: 44,
    padding: 10,
    borderWidth: 4,
    borderColor: '#334155',
    ...shadows.card,
    position: 'relative',
    overflow: 'hidden',
  },
  dynamicIsland: {
    position: 'absolute',
    top: 14,
    alignSelf: 'center',
    width: 90,
    height: 22,
    backgroundColor: '#000000',
    borderRadius: 12,
    zIndex: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraLens: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1e293b',
    marginLeft: 36,
  },
  simStatusBar: {
    height: 38,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: 4,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
  },
  simTime: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 12,
    fontWeight: '700',
  },
  simStatusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  simSignal: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 10,
    fontWeight: '600',
  },
  simBattery: {
    width: 18,
    height: 9,
    borderRadius: 2,
    borderWidth: 1,
    padding: 1,
  },
  simBatteryFill: {
    width: '75%',
    height: '100%',
    borderRadius: 1,
  },
  phoneScreen: {
    flex: 1,
    padding: spacing.md,
  },
  simAppContainer: {
    flex: 1,
  },
  simAppHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  simAppTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
  },
  simAppSubtitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 11,
  },
  simScrollView: {
    flex: 1,
  },
  sosContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
  },
  sosButton: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 6,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    cursor: 'pointer' as any,
    ...shadows.glow,
  },
  sosButtonActive: {
    backgroundColor: '#10b981',
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  sosButtonText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 13,
    fontWeight: '800',
    color: '#ffffff',
    marginTop: 4,
  },
  sosSubtext: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 9,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  simCard: {
    borderRadius: radii.md,
    padding: spacing.sm + 2,
    borderWidth: 1,
    marginBottom: spacing.sm,
  },
  simCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  simCardTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '700',
  },
  gpsText: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  gpsAccuracy: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 9,
    color: colors.textMuted,
    marginTop: 2,
  },
  sectionMiniTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginVertical: spacing.xs,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.xs + 4,
    borderRadius: radii.md,
    borderWidth: 1,
    marginBottom: 4,
  },
  contactName: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '700',
  },
  contactPhone: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 9,
    color: colors.textMuted,
  },
  safetyActionRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  safetyBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 6,
    borderRadius: radii.sm,
    borderWidth: 1,
    cursor: 'pointer' as any,
  },
  safetyBtnText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '600',
  },
  districtScroll: {
    flexDirection: 'row',
    marginBottom: spacing.xs,
  },
  districtPill: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radii.full,
    backgroundColor: 'rgba(30, 41, 59, 0.6)',
    marginRight: 6,
    cursor: 'pointer' as any,
  },
  districtPillActive: {
    backgroundColor: colors.primary,
  },
  districtPillText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    color: colors.textSecondary,
  },
  districtPillTextActive: {
    color: '#090d16',
    fontWeight: '700',
  },
  jobCard: {
    borderRadius: radii.md,
    padding: spacing.sm + 2,
    borderWidth: 1,
    gap: 6,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  jobTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 12,
    fontWeight: '700',
  },
  jobCompany: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    color: colors.textMuted,
  },
  jobMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metaText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    color: colors.textSecondary,
  },
  salaryText: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 10,
    fontWeight: '700',
  },
  applyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 5,
    borderRadius: radii.sm,
    cursor: 'pointer' as any,
    marginTop: 2,
  },
  applyBtnPrimary: {
    backgroundColor: colors.primary,
  },
  applyBtnDone: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  applyTextPrimary: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '700',
    color: '#090d16',
  },
  applyTextDone: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '700',
    color: '#10b981',
  },
  videoPlayerCanvas: {
    height: 150,
    backgroundColor: '#000000',
    borderRadius: radii.md,
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#334155',
  },
  videoOverlayPlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playPauseCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    cursor: 'pointer' as any,
  },
  videoScrubTrack: {
    height: 4,
    backgroundColor: '#334155',
  },
  videoScrubFill: {
    height: '100%',
    backgroundColor: '#ef4444',
  },
  ytVideoTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
  },
  ytVideoViews: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
  },
  channelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    paddingVertical: spacing.xs + 2,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    marginVertical: spacing.xs,
  },
  channelAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: typography.fontFamily.sans,
    fontWeight: '800',
    color: '#090d16',
    fontSize: 12,
  },
  channelName: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '700',
  },
  subCount: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 9,
    color: colors.textMuted,
  },
  subscribeBtn: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 5,
    borderRadius: radii.full,
    cursor: 'pointer' as any,
  },
  subscribeBtnRed: {
    backgroundColor: '#ef4444',
  },
  subscribedBtn: {
    backgroundColor: 'rgba(51, 65, 85, 0.6)',
  },
  subscribeText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '700',
    color: '#ffffff',
  },
  subscribedText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  ytActionRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginVertical: spacing.xs,
  },
  ytActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radii.full,
    borderWidth: 1,
    cursor: 'pointer' as any,
  },
  ytActionText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '600',
  },
  upNextCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.xs + 2,
    borderRadius: radii.md,
    borderWidth: 1,
    cursor: 'pointer' as any,
    marginTop: 4,
  },
  upNextThumb: {
    width: 60,
    height: 38,
    borderRadius: 4,
    backgroundColor: '#1e293b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  upNextTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '600',
    lineHeight: 13,
  },
  upNextMeta: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 9,
    color: colors.textMuted,
    marginTop: 2,
  },
  cartBadgeWrap: {
    position: 'relative',
  },
  cartCountPill: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.accentAmber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartCountText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 9,
    fontWeight: '800',
    color: '#090d16',
  },
  foodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.sm,
    borderRadius: radii.md,
    borderWidth: 1,
  },
  foodName: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '700',
  },
  foodPrice: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 1,
  },
  foodRating: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 9,
    color: colors.textMuted,
  },
  addFoodBtn: {
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: 4,
    borderRadius: radii.sm,
    backgroundColor: colors.accentAmber,
    cursor: 'pointer' as any,
  },
  addFoodText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '800',
    color: '#090d16',
  },
  qtyControlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  qtyBtn: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.accentAmber,
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer' as any,
  },
  qtyText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '700',
  },
  checkoutBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 4,
    borderRadius: radii.md,
    marginTop: spacing.xs,
  },
  checkoutTotalLabel: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 9,
    fontWeight: '600',
    color: '#090d16',
    textTransform: 'uppercase',
  },
  checkoutTotalValue: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 14,
    fontWeight: '800',
    color: '#090d16',
  },
  placeOrderBtn: {
    backgroundColor: '#090d16',
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radii.sm,
    cursor: 'pointer' as any,
  },
  placeOrderText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 11,
    fontWeight: '700',
    color: '#ffffff',
  },
  trackingBox: {
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    gap: spacing.md,
  },
  trackingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  trackingTitle: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 12,
    fontWeight: '700',
  },
  trackingETA: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    color: colors.secondary,
  },
  trackingSteps: {
    gap: spacing.xs + 2,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stepText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '500',
  },
  backToMenuBtn: {
    paddingVertical: 6,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer' as any,
  },
  backToMenuText: {
    fontFamily: typography.fontFamily.sans,
    fontSize: 10,
    fontWeight: '600',
  },
  phoneHomeBarContainer: {
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  phoneHomeBar: {
    width: 110,
    height: 4,
    borderRadius: 2,
    opacity: 0.6,
  },
});
