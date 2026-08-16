import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { InteractivePlayground } from './components/InteractivePlayground';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { colors } from './theme';

export function App() {
  return (
    <View style={styles.root}>
      <Navbar />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <InteractivePlayground />
        <Experience />
        <Contact />
        <Footer />
      </ScrollView>
      <Analytics />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
    minHeight: '100vh' as any,
  },
  scrollView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
});

export default App;
