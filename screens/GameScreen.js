import { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  FlatList,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import NumberContainer from '../components/game/NumberContainer';
import Card from '../components/ui/Card';
import InstructionText from '../components/ui/InstructionText';
import Title from '../components/ui/Title';
import PrimaryButton from '../components/ui/PrimaryButton';
import GuessLogItem from '../components/game/GuessLogItem';

function generateRandomBetween(min, max, exclude) {
  if (max - min <= 1) return min;

  const rndNum = Math.floor(Math.random() * (max - min)) + min;

  if (rndNum === exclude) {
    return generateRandomBetween(min, max, exclude);
  }
  return rndNum;
}

function GameScreen({ userNumber, onGameOver }) {
  const minBoundary = useRef(1);
  const maxBoundary = useRef(500);

  const { width } = useWindowDimensions();
  const isLandscape = width > 500;

  const initialGuess = generateRandomBetween(
    minBoundary.current,
    maxBoundary.current,
    userNumber
  );

  const [currentGuess, setCurrentGuess] = useState(initialGuess);
  const [guessRounds, setGuessRounds] = useState([initialGuess]);

  useEffect(() => {
    if (currentGuess === userNumber) {
      onGameOver(guessRounds.length);
    }
  }, [currentGuess, userNumber, guessRounds, onGameOver]);

  useEffect(() => {
    minBoundary.current = 1;
    maxBoundary.current = 500;
  }, []);

  function nextGuessHandler(direction) {
    if (
      (direction === 'lower' && currentGuess < userNumber) ||
      (direction === 'greater' && currentGuess > userNumber)
    ) {
      Alert.alert("Don't lie!", 'Wrong choice!', [
        { text: 'Sorry!', style: 'cancel' },
      ]);
      return;
    }

    if (direction === 'lower') {
      maxBoundary.current = currentGuess;
    } else {
      minBoundary.current = currentGuess + 1;
    }

    const newGuess = generateRandomBetween(
      minBoundary.current,
      maxBoundary.current,
      currentGuess
    );

    setCurrentGuess(newGuess);
    setGuessRounds((prev) => [newGuess, ...prev]);
  }

  const guessRoundsListLength = guessRounds.length;

  return (
    <View style={styles.screen}>

      {/* 🔥 TITLE FIXED CENTER */}
      <View style={styles.titleContainer}>
        <Title>Opponent's Guess</Title>
      </View>

      {/* TOP AREA */}
      <View style={styles.topArea}>
        {isLandscape ? (
          <View style={styles.controlsLandscape}>
            <PrimaryButton onPress={() => nextGuessHandler('lower')}>
              <Ionicons name="remove" size={24} color="white" />
            </PrimaryButton>

            <NumberContainer>{currentGuess}</NumberContainer>

            <PrimaryButton onPress={() => nextGuessHandler('greater')}>
              <Ionicons name="add" size={24} color="white" />
            </PrimaryButton>
          </View>
        ) : (
          <>
            <NumberContainer>{currentGuess}</NumberContainer>

            <Card>
              <InstructionText style={styles.instructionText}>
                Higher or Lower?
              </InstructionText>

              <View style={styles.controlsPortrait}>
                <PrimaryButton onPress={() => nextGuessHandler('lower')}>
                  <Ionicons name="remove" size={24} color="white" />
                </PrimaryButton>

                <PrimaryButton onPress={() => nextGuessHandler('greater')}>
                  <Ionicons name="add" size={24} color="white" />
                </PrimaryButton>
              </View>
            </Card>
          </>
        )}
      </View>

      {/* LIST */}
      <View style={styles.listContainer}>
        <FlatList
          data={guessRounds}
          keyExtractor={(item, index) => index.toString()}
          renderItem={(itemData) => (
            <GuessLogItem
              roundNumber={guessRoundsListLength - itemData.index}
              guess={itemData.item}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </View>
  );
}

export default GameScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },

  /* 🔥 ONLY TITLE CENTER FIX */
  titleContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },

  topArea: {
    alignItems: 'center',
    marginBottom: 15,
  },

  instructionText: {
    marginBottom: 10,
    textAlign: 'center',
  },

  controlsPortrait: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
  },

  controlsLandscape: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },

  listContainer: {
    flex: 1,
  },

  listContent: {
    paddingBottom: 20,
  },
});