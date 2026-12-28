import { useEffect, useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Animated,
  Easing,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

const COLORS = {
  ink: '#090807',
  paper: '#f1e8d8',
  paperMuted: '#b9aa98',
  paperQuiet: '#786b5d',
  panel: '#15110e',
  panelRaised: '#1d1712',
  line: '#44362b',
  brass: '#d2a85d',
  brassDim: '#9b7947',
  red: '#c86c4d',
  teal: '#90aaa5',
};

const prompts = [
  {
    question: 'Should I start this project?',
    context: 'The idea has been waiting for a room of its own.',
    choices: [
      { label: 'Make the smallest version', impact: 2, tag: 'ACTION' },
      { label: 'Research one more thing', impact: 16, tag: 'DELAY' },
      { label: 'Ask everyone what they think', impact: 23, tag: 'NOISE' },
      { label: 'Think about starting', impact: 31, tag: 'LOOP' },
    ],
  },
  {
    question: 'What should it become?',
    context: 'The blank page is asking for a shape.',
    choices: [
      { label: 'A useful tool', impact: 2, tag: 'ACTION' },
      { label: 'A complete ecosystem', impact: 20, tag: 'SCOPE' },
      { label: 'Something nobody has seen', impact: 27, tag: 'PRESSURE' },
      { label: 'A better question', impact: 34, tag: 'LOOP' },
    ],
  },
  {
    question: 'When should it ship?',
    context: 'Perfect is standing between you and done.',
    choices: [
      { label: 'Before it feels ready', impact: 1, tag: 'ACTION' },
      { label: 'After one more revision', impact: 17, tag: 'DELAY' },
      { label: 'When the audience arrives', impact: 24, tag: 'WAIT' },
      { label: 'When I understand everything', impact: 35, tag: 'LOOP' },
    ],
  },
  {
    question: 'What happens next?',
    context: 'A finished first step is still a first step.',
    choices: [
      { label: 'Ship the next small thing', impact: 0, tag: 'ACTION' },
      { label: 'Start a new branch', impact: 18, tag: 'DISTRACTION' },
      { label: 'Rewrite the whole plan', impact: 26, tag: 'RESET' },
      { label: 'Ask if this was a mistake', impact: 38, tag: 'LOOP' },
    ],
  },
];

function RuleLabel({ children, right }) {
  return (
    <View style={styles.ruleLabelRow}>
      <Text style={styles.ruleLabel}>{children}</Text>
      {right ? <Text style={styles.ruleLabelRight}>{right}</Text> : null}
    </View>
  );
}

function Button({ children, onPress, secondary = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={children}
      accessibilityHint="Activates this control"
      onPress={onPress}
      style={({ pressed, hovered }) => [
        styles.button,
        secondary && styles.buttonSecondary,
        hovered && styles.buttonHovered,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={[styles.buttonText, secondary && styles.buttonTextSecondary]}>{children}</Text>
      <Text style={[styles.buttonArrow, secondary && styles.buttonTextSecondary]}>↗</Text>
    </Pressable>
  );
}

function Header({ activeTab, onChangeTab, compact }) {
  return (
    <View style={[styles.header, compact && styles.headerCompact]}>
      <View>
        <Text style={styles.wordmark}>THEOVERTHOUGHTGUY</Text>
      </View>
      <View style={[styles.tabs, compact && styles.tabsCompact]}>
        {[
          ['HOME', 'home'],
          ['QUESTS', 'quests'],
          ['NOTES', 'notes'],
        ].map(([label, tab]) => (
          <Pressable
            key={tab}
            accessibilityRole="tab"
            accessibilityLabel={`${label} tab`}
            accessibilityState={{ selected: activeTab === tab }}
            onPress={() => onChangeTab(tab)}
            style={({ pressed, hovered }) => [
              styles.tab,
              activeTab === tab && styles.tabActive,
              hovered && styles.tabHovered,
              pressed && styles.tabPressed,
            ]}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

function GameSignal({ outcome, compact }) {
  const rotation = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    const spin = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 24000,
        easing: Easing.linear,
        useNativeDriver: false,
      }),
    );
    const breathe = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 1800, easing: Easing.inOut(Easing.ease), useNativeDriver: false }),
        Animated.timing(pulse, { toValue: 0.7, duration: 1800, easing: Easing.inOut(Easing.ease), useNativeDriver: false }),
      ]),
    );
    spin.start();
    breathe.start();
    return () => {
      spin.stop();
      breathe.stop();
    };
  }, [pulse, rotation]);

  const spinValue = rotation.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const symbol = outcome === 'won' ? '✓' : outcome === 'lost' ? '∞' : '?';

  return (
    <View style={[styles.gameSignal, compact && styles.gameSignalCompact]}>
      <Animated.View
        style={[
          styles.signalRingOuter,
          compact && styles.signalRingOuterCompact,
          outcome === 'won' && styles.signalRingWon,
          outcome === 'lost' && styles.signalRingLost,
          { transform: [{ rotate: spinValue }] },
        ]}
      />
      <Animated.View
        style={[
          styles.signalRingInner,
          compact && styles.signalRingInnerCompact,
          outcome === 'won' && styles.signalRingInnerWon,
          outcome === 'lost' && styles.signalRingInnerLost,
          { opacity: pulse },
        ]}
      />
      <View
        style={[
          styles.signalCore,
          compact && styles.signalCoreCompact,
          outcome === 'won' && styles.signalCoreWon,
          outcome === 'lost' && styles.signalCoreLost,
        ]}
      >
        <Text style={styles.signalCoreText}>{symbol}</Text>
      </View>
    </View>
  );
}

function NoiseMeter({ noise }) {
  return (
    <View style={styles.noiseMeter}>
      <View style={styles.noiseHeader}>
        <Text style={styles.metaText}>MENTAL NOISE</Text>
        <Text style={[styles.metaText, noise >= 70 && styles.dangerText]}>{noise}%</Text>
      </View>
      <View style={styles.noiseTrack}>
        <View
          style={[
            styles.noiseFill,
            { width: `${Math.min(noise, 100)}%` },
            noise >= 70 && styles.noiseFillDanger,
          ]}
        />
      </View>
      <Text style={styles.noiseCaption}>
        {noise >= 70 ? 'The loop is getting louder.' : 'Keep moving before the loop closes.'}
      </Text>
    </View>
  );
}

function GameView({ compact }) {
  const [gameStatus, setGameStatus] = useState('idle');
  const [round, setRound] = useState(0);
  const [noise, setNoise] = useState(8);
  const [lastChoice, setLastChoice] = useState(null);

  const startGame = () => {
    setGameStatus('playing');
    setRound(0);
    setNoise(8);
    setLastChoice(null);
  };

  const choose = (choice) => {
    const nextNoise = Math.min(100, noise + choice.impact);
    setNoise(nextNoise);
    setLastChoice(choice);

    if (nextNoise >= 100) {
      setGameStatus('lost');
      return;
    }

    if (round === prompts.length - 1) {
      setGameStatus('won');
      return;
    }

    setRound(round + 1);
  };

  return (
    <View>
      <View style={[styles.gameIntro, compact && styles.gameIntroCompact]}>
        <View style={styles.gameIntroCopy}>
          <Text style={[styles.gameTitle, compact && styles.gameTitleCompact]}>The Thought Loop</Text>
        </View>
        <GameSignal
          outcome={gameStatus === 'won' ? 'won' : gameStatus === 'lost' ? 'lost' : null}
          compact={compact}
        />
      </View>

      <View style={[styles.gamePanel, compact && styles.gamePanelCompact]}>
        {gameStatus === 'idle' ? (
          <View style={styles.idleState}>
            <Text style={styles.idleTitle}>You have an idea.</Text>
            <Text style={styles.idleBody}>
              Four decisions stand between you and shipping. Every delay adds noise. Every action
              clears a little space.
            </Text>
            <Button onPress={startGame}>START THE LOOP</Button>
          </View>
        ) : null}

        {gameStatus === 'playing' ? (
          <View>
            <View style={styles.playHeader}>
              <View>
                <Text style={styles.kicker}>LIVE / DECISION {String(round + 1).padStart(2, '0')}</Text>
                <Text style={styles.playHeaderTitle}>Choose quickly.</Text>
              </View>
              <Text style={styles.roundCount}>{round + 1} / {prompts.length}</Text>
            </View>
            <NoiseMeter noise={noise} />
            <View style={styles.promptCard}>
              <Text style={styles.promptContext}>{prompts[round].context}</Text>
              <Text style={[styles.promptQuestion, compact && styles.promptQuestionCompact]}>
                {prompts[round].question}
              </Text>
            </View>
            <View style={[styles.choiceGrid, compact && styles.choiceGridCompact]}>
              {prompts[round].choices.map((choice) => (
                <Pressable
                  key={choice.label}
                  accessibilityRole="button"
                  accessibilityLabel={choice.label}
                  accessibilityHint={`Adds ${choice.impact} mental noise`}
                  onPress={() => choose(choice)}
                  style={({ pressed, hovered }) => [
                    styles.choice,
                    hovered && styles.choiceHovered,
                    pressed && styles.choicePressed,
                  ]}
                >
                  <Text style={styles.choiceTag}>{choice.tag}</Text>
                  <Text style={styles.choiceLabel}>{choice.label}</Text>
                  <Text style={styles.choiceImpact}>{choice.impact > 0 ? `+${choice.impact}` : 'CLEAR'}</Text>
                </Pressable>
              ))}
            </View>
            {lastChoice ? <Text style={styles.lastChoice}>LAST SIGNAL / {lastChoice.tag}</Text> : null}
          </View>
        ) : null}

        {gameStatus === 'won' || gameStatus === 'lost' ? (
          <View style={styles.resultState}>
            <Text style={styles.kicker}>{gameStatus === 'won' ? 'TRANSMISSION COMPLETE' : 'LOOP DETECTED'}</Text>
            <Text style={[styles.resultTitle, compact && styles.resultTitleCompact]}>
              {gameStatus === 'won' ? 'You shipped it.' : 'You are still thinking.'}
            </Text>
            <Text style={styles.resultBody}>
              {gameStatus === 'won'
                ? 'A small decision is still a decision. The first territory is claimed.'
                : 'The mind built too many doors. Nothing is lost—start again with less noise.'}
            </Text>
            <View style={styles.resultStats}>
              <View>
                <Text style={styles.metaText}>FINAL NOISE</Text>
                <Text style={styles.resultNumber}>{noise}%</Text>
              </View>
              <View>
                <Text style={styles.metaText}>RESULT</Text>
                <Text style={styles.resultNumber}>{gameStatus === 'won' ? 'SHIPPED' : 'LOOPED'}</Text>
              </View>
            </View>
            <Button onPress={startGame}>{gameStatus === 'won' ? 'PLAY AGAIN' : 'BREAK THE LOOP'}</Button>
          </View>
        ) : null}
      </View>
    </View>
  );
}

function EmptyState({ section, title, detail }) {
  return (
    <View style={styles.emptyTab}>
      <View style={styles.emptyMark}>
        <View style={styles.emptyMarkLine} />
        <View style={styles.emptyMarkDot} />
      </View>
      <Text style={styles.emptyKicker}>{section} / UNCLAIMED</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyDetail}>{detail}</Text>
    </View>
  );
}

function QuestsView({ compact }) {
  return (
    <View style={styles.pageSection}>
      <View style={styles.pageIntro}>
        <Text style={[styles.pageTitle, compact && styles.pageTitleCompact]}>The territories</Text>
        <Text style={styles.pageDescription}>
          Projects leave the stronghold as they become real. Start with the first outpost below.
        </Text>
      </View>

      <View style={styles.questList}>
        <View style={styles.questCard}>
          <View style={styles.questCardHead}>
            <Text style={styles.questNumber}>01 / TERRITORY</Text>
            <View style={styles.questCardStatus}>
              <View style={[styles.statusDot, { backgroundColor: COLORS.teal }]} />
              <Text style={[styles.statusText, { color: COLORS.teal }]}>LIVE</Text>
            </View>
          </View>

          <Text style={styles.questType}>INTERACTIVE MAP / FAN PROJECT</Text>
          <Text style={styles.questName}>The Marauder&apos;s Map</Text>
          <Text style={styles.questDescription}>
            An unofficial, interactive map of Hogwarts and its grounds. Explore the castle by floor,
            trace routes, and follow the story through the books.
          </Text>

          <View style={styles.questActions}>
            <Button onPress={() => Linking.openURL('https://unofficial-hp-worldfanmap.theoverthoughtguy.workers.dev/')}>
              OPEN THE MAP
            </Button>
          </View>
        </View>
      </View>
    </View>
  );
}

function NotesView() {
  return (
    <EmptyState
      section="NOTES"
      title="No notes yet."
      detail="The page is blank until there is something worth writing down."
    />
  );
}

export default function App() {
  const { width } = useWindowDimensions();
  const compact = width < 760;
  const [activeTab, setActiveTab] = useState('home');

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.container, compact && styles.containerCompact]}>
          <Header activeTab={activeTab} onChangeTab={setActiveTab} compact={compact} />

          {activeTab === 'home' ? <GameView compact={compact} /> : null}
          {activeTab === 'quests' ? <QuestsView compact={compact} /> : null}
          {activeTab === 'notes' ? <NotesView /> : null}

          <View style={[styles.footer, compact && styles.footerCompact]}>
            <View>
              <Text style={styles.wordmark}>THEOVERTHOUGHTGUY</Text>
              <Text style={styles.wordmarkSub}>STILL THINKING / STILL MAKING</Text>
            </View>
            <Text style={styles.footerText}>THE LOOP IS OPEN</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.ink,
  },
  scrollContent: {
    paddingBottom: 34,
  },
  container: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
    paddingHorizontal: 44,
  },
  containerCompact: {
    paddingHorizontal: 20,
  },
  header: {
    minHeight: 102,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  headerCompact: {
    minHeight: 86,
    paddingVertical: 16,
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: 12,
  },
  wordmark: {
    color: COLORS.paper,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 2.6,
  },
  wordmarkSub: {
    marginTop: 6,
    color: COLORS.paperQuiet,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  tabs: {
    flexDirection: 'row',
    gap: 26,
    alignItems: 'center',
  },
  tabsCompact: {
    gap: 14,
  },
  tab: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: COLORS.brass,
  },
  tabHovered: {
    borderBottomColor: COLORS.brassDim,
  },
  tabPressed: {
    opacity: 0.5,
  },
  tabText: {
    color: COLORS.paperQuiet,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  tabTextActive: {
    color: COLORS.brass,
  },
  gameIntro: {
    minHeight: 330,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 50,
    paddingVertical: 68,
  },
  gameIntroCompact: {
    minHeight: 0,
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 24,
    paddingVertical: 48,
  },
  gameIntroCopy: {
    flex: 1,
  },
  kicker: {
    color: COLORS.brass,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.8,
  },
  gameTitle: {
    marginTop: 22,
    color: COLORS.paper,
    fontFamily: 'Georgia',
    fontSize: 70,
    fontWeight: '400',
    letterSpacing: -3,
    lineHeight: 78,
  },
  gameTitleCompact: {
    fontSize: 48,
    lineHeight: 56,
    letterSpacing: -2,
  },
  gameSubtitle: {
    maxWidth: 500,
    marginTop: 22,
    color: COLORS.paperMuted,
    fontSize: 17,
    lineHeight: 27,
  },
  gameSignal: {
    width: 230,
    height: 230,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gameSignalCompact: {
    width: 168,
    height: 168,
    alignSelf: 'center',
  },
  signalRingOuter: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 105,
    borderStyle: 'dashed',
  },
  signalRingOuterCompact: {
    width: 154,
    height: 154,
    borderRadius: 77,
  },
  signalRingWon: {
    borderColor: COLORS.teal,
    borderStyle: 'solid',
  },
  signalRingLost: {
    borderColor: COLORS.red,
    borderStyle: 'solid',
  },
  signalRingInner: {
    position: 'absolute',
    width: 138,
    height: 138,
    borderWidth: 1,
    borderColor: COLORS.brassDim,
    borderRadius: 69,
  },
  signalRingInnerCompact: {
    width: 102,
    height: 102,
    borderRadius: 51,
  },
  signalRingInnerWon: {
    borderColor: COLORS.teal,
  },
  signalRingInnerLost: {
    borderColor: COLORS.red,
  },
  signalCore: {
    width: 66,
    height: 66,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.brass,
    backgroundColor: COLORS.panelRaised,
    borderRadius: 33,
  },
  signalCoreCompact: {
    width: 54,
    height: 54,
    borderRadius: 27,
  },
  signalCoreWon: {
    borderColor: COLORS.teal,
  },
  signalCoreLost: {
    borderColor: COLORS.red,
  },
  signalCoreText: {
    color: COLORS.brass,
    fontFamily: 'Georgia',
    fontSize: 32,
  },
  gamePanel: {
    minHeight: 450,
    justifyContent: 'center',
    borderTopWidth: 3,
    borderBottomWidth: 3,
    borderColor: COLORS.line,
    backgroundColor: COLORS.panel,
    padding: 34,
  },
  gamePanelCompact: {
    minHeight: 500,
    padding: 22,
  },
  idleState: {
    maxWidth: 680,
  },
  ruleLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    paddingBottom: 13,
  },
  ruleLabel: {
    color: COLORS.brass,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.6,
  },
  ruleLabelRight: {
    color: COLORS.paperQuiet,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  idleTitle: {
    marginTop: 40,
    color: COLORS.paper,
    fontFamily: 'Georgia',
    fontSize: 42,
  },
  idleBody: {
    maxWidth: 540,
    marginTop: 18,
    marginBottom: 30,
    color: COLORS.paperMuted,
    fontSize: 16,
    lineHeight: 26,
  },
  button: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 18,
    backgroundColor: COLORS.brass,
    paddingHorizontal: 18,
  },
  buttonHovered: {
    backgroundColor: '#e4bd76',
    transform: [{ translateY: -1 }],
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  buttonPressed: {
    opacity: 0.62,
  },
  buttonText: {
    color: COLORS.ink,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  buttonTextSecondary: {
    color: COLORS.paper,
  },
  buttonArrow: {
    color: COLORS.ink,
    fontSize: 18,
  },
  idleFootnote: {
    marginTop: 22,
    color: COLORS.paperQuiet,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  emptyTab: {
    minHeight: 540,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 80,
  },
  emptyMark: {
    width: 96,
    height: 96,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 48,
  },
  emptyMarkLine: {
    position: 'absolute',
    width: 46,
    height: 1,
    backgroundColor: COLORS.line,
    transform: [{ rotate: '45deg' }],
  },
  emptyMarkDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.brass,
  },
  emptyKicker: {
    marginTop: 28,
    color: COLORS.brass,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.6,
  },
  emptyTitle: {
    marginTop: 13,
    color: COLORS.paper,
    fontFamily: 'Georgia',
    fontSize: 34,
    textAlign: 'center',
  },
  emptyDetail: {
    maxWidth: 360,
    marginTop: 12,
    color: COLORS.paperQuiet,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
  },
  playHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 20,
  },
  playHeaderTitle: {
    marginTop: 10,
    color: COLORS.paper,
    fontFamily: 'Georgia',
    fontSize: 30,
  },
  roundCount: {
    color: COLORS.paperQuiet,
    fontFamily: 'monospace',
    fontSize: 14,
  },
  noiseMeter: {
    maxWidth: 460,
    marginTop: 28,
  },
  noiseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaText: {
    color: COLORS.paperQuiet,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  dangerText: {
    color: COLORS.red,
  },
  noiseTrack: {
    height: 5,
    marginTop: 10,
    backgroundColor: COLORS.line,
  },
  noiseFill: {
    height: '100%',
    backgroundColor: COLORS.brass,
  },
  noiseFillDanger: {
    backgroundColor: COLORS.red,
  },
  noiseCaption: {
    marginTop: 9,
    color: COLORS.paperQuiet,
    fontSize: 11,
  },
  promptCard: {
    maxWidth: 760,
    marginTop: 40,
  },
  promptContext: {
    color: COLORS.paperMuted,
    fontFamily: 'Georgia',
    fontSize: 15,
    fontStyle: 'italic',
  },
  promptQuestion: {
    marginTop: 12,
    color: COLORS.paper,
    fontFamily: 'Georgia',
    fontSize: 44,
    lineHeight: 50,
  },
  promptQuestionCompact: {
    fontSize: 32,
    lineHeight: 38,
  },
  choiceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 34,
  },
  choiceGridCompact: {
    flexDirection: 'column',
  },
  choice: {
    flex: 1,
    minWidth: 210,
    minHeight: 116,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.panelRaised,
    padding: 16,
  },
  choicePressed: {
    borderColor: COLORS.brass,
    backgroundColor: '#261e16',
  },
  choiceHovered: {
    borderColor: COLORS.brassDim,
    transform: [{ translateY: -2 }],
  },
  choiceTag: {
    color: COLORS.brassDim,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  choiceLabel: {
    marginTop: 18,
    color: COLORS.paper,
    fontFamily: 'Georgia',
    fontSize: 18,
  },
  choiceImpact: {
    marginTop: 14,
    color: COLORS.paperQuiet,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  lastChoice: {
    marginTop: 22,
    color: COLORS.paperQuiet,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  resultState: {
    maxWidth: 680,
  },
  resultTitle: {
    marginTop: 28,
    color: COLORS.paper,
    fontFamily: 'Georgia',
    fontSize: 52,
  },
  resultTitleCompact: {
    fontSize: 38,
  },
  resultBody: {
    maxWidth: 560,
    marginTop: 18,
    color: COLORS.paperMuted,
    fontSize: 16,
    lineHeight: 26,
  },
  resultStats: {
    flexDirection: 'row',
    gap: 54,
    marginTop: 30,
    marginBottom: 32,
  },
  resultNumber: {
    marginTop: 7,
    color: COLORS.brass,
    fontFamily: 'Georgia',
    fontSize: 23,
  },
  pageSection: {
    paddingTop: 72,
  },
  pageIntro: {
    maxWidth: 720,
    paddingVertical: 48,
  },
  pageTitle: {
    color: COLORS.paper,
    fontFamily: 'Georgia',
    fontSize: 56,
    letterSpacing: -1.8,
  },
  pageTitleCompact: {
    fontSize: 38,
    lineHeight: 45,
  },
  pageDescription: {
    maxWidth: 500,
    marginTop: 18,
    color: COLORS.paperMuted,
    fontSize: 16,
    lineHeight: 26,
  },
  questList: {
    gap: 12,
  },
  questCard: {
    minHeight: 238,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.panel,
    padding: 24,
  },
  questCardHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  questNumber: {
    color: COLORS.paperQuiet,
    fontFamily: 'monospace',
    fontSize: 13,
  },
  questCardStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  questType: {
    marginTop: 30,
    color: COLORS.paperQuiet,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  questName: {
    marginTop: 9,
    color: COLORS.paper,
    fontFamily: 'Georgia',
    fontSize: 30,
  },
  questDescription: {
    maxWidth: 640,
    marginTop: 10,
    color: COLORS.paperMuted,
    fontSize: 14,
    lineHeight: 22,
  },
  questActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 28,
  },
  questProgressRow: {
    maxWidth: 660,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginTop: 23,
  },
  questProgressTrack: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.line,
  },
  questProgressFill: {
    height: '100%',
  },
  questProgressValue: {
    color: COLORS.paperQuiet,
    fontSize: 10,
    fontFamily: 'monospace',
  },
  notesList: {
    gap: 12,
  },
  noteCard: {
    minHeight: 210,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.panel,
    padding: 24,
  },
  noteCardPressed: {
    borderColor: COLORS.brass,
  },
  noteCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  noteNumber: {
    color: COLORS.brass,
    fontFamily: 'monospace',
    fontSize: 12,
  },
  noteMeta: {
    color: COLORS.paperQuiet,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  noteTitle: {
    marginTop: 38,
    color: COLORS.paper,
    fontFamily: 'Georgia',
    fontSize: 30,
  },
  noteExcerpt: {
    maxWidth: 650,
    marginTop: 11,
    color: COLORS.paperMuted,
    fontSize: 14,
    lineHeight: 22,
  },
  noteLink: {
    marginTop: 23,
    color: COLORS.brass,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 20,
    marginTop: 110,
    paddingTop: 26,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
  },
  footerCompact: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginTop: 80,
  },
  footerText: {
    color: COLORS.paperQuiet,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
});
