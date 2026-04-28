// import { useState } from 'react';
// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, ImageBackground } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { LinearGradient } from 'expo-linear-gradient';
// import { useFonts } from 'expo-font';
// import AppLoading from 'expo-app-loading';
// import StartGameScreen from './screens/StartGameScreen';
// import GameScreen from './screens/GameScreen';
// import GameOverScreen from './screens/GameOverScreen';
// import Colors from './constants/colors';

// export default function App() {
//   const [userNumber, setUserNumber] = useState();
//   const [gameIsOver, setGameIsOver] = useState(true);
   
//   const [fontsLoaded] = useFonts({
//     'open-scans': require('./assets/fonts/OpenSans-Regular.ttf'),
//     'open-scans-bold': require('./assets/fonts/OpenSans-Bold.ttf'),
//   });

//   if(!fontsLoaded){
//     return <AppLoading/>
//   }
//   function pickedNumberHandler(pickedNumber) {
//     setUserNumber(pickedNumber);
//     setGameIsOver(false);
//   }
//    function gameOverHandler(){
//     setGameIsOver(true);
//   }

//   let screen = (
//     <StartGameScreen onPickNumber={pickedNumberHandler} />
//   );

//   if (userNumber) {
//     screen =( <GameScreen userNumber={userNumber} onGameOver={gameOverHandler} />
//     );
//   }
//   if(gameIsOver && userNumber){
//     screen = <GameOverScreen/>  
//   }
 

//   return (
//     <>
//       <StatusBar style="light" />

//       <LinearGradient colors={[Colors.primary500, Colors.primary700]}
//         style={styles.rootScreen}
//       >
//         <ImageBackground
//           source={require('./assets/images/background.avif')}
//           resizeMode="cover"
//           style={styles.rootScreen}
//           imageStyle={styles.backgroundImage}
//         >
//           <SafeAreaView style={styles.rootScreen}>
//             {screen}
//           </SafeAreaView>
//         </ImageBackground>
//       </LinearGradient>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   rootScreen: {
//     flex: 1,
//   },
//   backgroundImage: {
//     opacity: 0.1,
//   },
// });



import { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import StartGameScreen from './screens/StartGameScreen';
import GameScreen from './screens/GameScreen';
import GameOverScreen from './screens/GameOverScreen';
import Colors from './constants/colors';


SplashScreen.preventAutoHideAsync();

export default function App() {
  const [userNumber, setUserNumber] = useState();
  const [gameIsOver, setGameIsOver] = useState(true);
  const [guessRounds,setGuessRounds] = useState(0);

  
  const [fontsLoaded] = useFonts({
    'open-sans': require('./assets/fonts/OpenSans-Regular.ttf'),
    'open-sans-bold': require('./assets/fonts/OpenSans-Bold.ttf'),
  });

  useEffect(() => {
    async function hideSplash() {
      if (fontsLoaded) {
        await SplashScreen.hideAsync();
      }
    }
    hideSplash();
  }, [fontsLoaded]);

 
  if (!fontsLoaded) {
    return null;
  }

  function pickedNumberHandler(pickedNumber) {
    setUserNumber(pickedNumber);
    setGameIsOver(false);
  }

  function gameOverHandler(numberOfRounds) {
    setGameIsOver(true);
    setGuessRounds(numberOfRounds);
  }
  function startNewGameHandler(){
    setUserNumber(null);
    setGuessRounds(0);
  }

  let screen = <StartGameScreen onPickNumber={pickedNumberHandler} />;

  if (userNumber) {
    screen = (
      <GameScreen
        userNumber={userNumber}
        onGameOver={gameOverHandler}
      />
    );
  }

  if (gameIsOver && userNumber) {
    screen = <GameOverScreen userNumber={userNumber} roundsNumber={guessRounds} onStartNewGame={startNewGameHandler} />;
  }

  return (
    <>
      <StatusBar style="light" />

      <LinearGradient
        colors={[Colors.primary500, Colors.primary700]}
        style={styles.rootScreen}
      >
        <ImageBackground
          source={require('./assets/images/background.png')}
          resizeMode="cover"
          style={styles.rootScreen}
          imageStyle={styles.backgroundImage}
        >
          <SafeAreaView style={styles.rootScreen}>
            {screen}
          </SafeAreaView>
        </ImageBackground>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  rootScreen: {
    flex: 1,
  },
  backgroundImage: {
    opacity: 0.1,
  },
});