// import { View, Image,Text, StyleSheet,useWindowDimensions,ScrollView } from 'react-native';
// import Title from '../components/ui/Title';
// import PrimaryButton from '../components/ui/PrimaryButton';
// import Colors from '../constants/colors';



// function GameOverScreen({roundsNumber,userNumber,onStartNewGame}) {
//     const {width,height} = useWindowDimensions();

//     let imageSize = 300;

//     if (width < 380){
//         imageSize = 150;
//     }

//     if(height <400) {
//         imageSize = 80;
//     };

//     const imageStyle ={
//         width:imageSize,
//         height:imageSize,
//         borderRadius:imageSize/2
//     };

//   return (
//     <ScrollView style={styles.screen}>
//     <View style={styles.rootContainer}>
//         <View style={styles.titleContainer}>
//       <Title>Great! I found your number 🎉</Title>
      
//        </View>
//       <View style={[styles.imageContainer,imageStyle]}>
//         <Image
//           style={styles.image}
//           source={require('../assets/images/success.png')}
//         />
//       </View>
//       {/* <Text style={styles.summaryText}>Your phone needed <Text style={styles.Highlight}>X</Text> rounds to guess the number <Text style={styles.Highlight}>Y</Text>.</Text> */}
//       <Text style={styles.summaryText}>
//   Your phone needed{' '}
//   <Text style={styles.highlight}>{roundsNumber}</Text>{' '}
//   rounds to guess the number{' '}
//   <Text style={styles.highlight}>{userNumber}</Text>.
// </Text>
//       <PrimaryButton onPress={onStartNewGame}>
//         Start New Game
//       </PrimaryButton>
//     </View>
//     </ScrollView>
//   );
// }

// export default GameOverScreen;

// // const deviceWidth = Dimensions.get('window').width;

// const styles = StyleSheet.create({
//     screen:{
//         flex:1
//     },
//   rootContainer: {
//     flex: 1,
//     // padding:24,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },



// imageContainer: {
// //   width: deviceWidth < 300 ? 150 :300,
// //   height: deviceWidth < 300 ? 150 :300,
//   borderWidth: 5,
//   borderColor: '#FFD700',
//   overflow: 'hidden',
//   margin: 20,
// //   borderRadius: deviceWidth < 300 ? 75 :150,

//   shadowColor: '#000',
//   shadowOffset: { width: 0, height: 4 },
//   shadowOpacity: 0.3,
//   shadowRadius: 6,
//   elevation: 8,
// },


//   image: {
//     width: '100%',
//     height: '100%',
//   },

// summaryText: {
//   fontSize: 22,
//   textAlign: 'center',
//   marginHorizontal: 20,
//   color: 'white',
//   fontFamily:'open-sans',
//   marginVertical:24,
// //   marginBottom:24
// },
//   highlight: {
//   fontFamily: 'open-sans-bold',
//   color: Colors.primary500,
// },

// titleContainer: {
//   backgroundColor: 'rgba(0,0,0,0.5)',

//   borderWidth: 2,
//   borderColor: '#FFC107',

//   paddingVertical: 18,
//   paddingHorizontal: 22,

//   borderRadius: 20,

//   marginBottom: 20,
//   marginHorizontal: 12,

//   overflow: 'hidden', 

//   elevation: 3,

//   shadowColor: '#FFC107',
//   shadowOpacity: 0.12,
//   shadowRadius: 5,
//   shadowOffset: { width: 0, height: 0 },
// }

// });



import {
  View,
  Image,
  Text,
  StyleSheet,
  useWindowDimensions,
  ScrollView,
} from 'react-native';

import Title from '../components/ui/Title';
import PrimaryButton from '../components/ui/PrimaryButton';
import Colors from '../constants/colors';

function GameOverScreen({ roundsNumber, userNumber, onStartNewGame }) {
  const { width, height } = useWindowDimensions();

  const isLandscape = width > height;

  let imageSize = 200;

  if (width < 380) imageSize = 140;
  if (height < 400) imageSize = 100;

  const imageStyle = {
    width: imageSize,
    height: imageSize,
    borderRadius: imageSize / 2,
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <View style={styles.rootContainer}>
        
        <View style={styles.titleContainer}>
          <Title>Great! I found your number 🎉</Title>
        </View>

        <View style={[styles.imageContainer, imageStyle]}>
          <Image
            style={styles.image}
            source={require('../assets/images/success.png')}
          />
        </View>

        <Text style={styles.summaryText}>
          Your phone needed{' '}
          <Text style={styles.highlight}>{roundsNumber}</Text>{' '}
          rounds to guess the number{' '}
          <Text style={styles.highlight}>{userNumber}</Text>.
        </Text>

        <PrimaryButton onPress={onStartNewGame}>
          Start New Game
        </PrimaryButton>

      </View>
    </ScrollView>
  );
}

export default GameOverScreen;

const styles = StyleSheet.create({
  screen: {
    flexGrow: 1,
  },

  rootContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

//   imageContainer: {
//     borderWidth: 5,
//     borderColor: '#FFD700',
//     overflow: 'hidden',
//     margin: 20,

//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 6,
//     elevation: 8,
//   },


imageContainer: {
  width: 200,
  height: 200,

  borderWidth: 5,
  borderColor: '#FFD700',
  borderRadius: 100, // همیشه نصف width

  overflow: 'hidden',

  alignItems: 'center',
  justifyContent: 'center',

  marginVertical: 20,

  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.25,
  shadowRadius: 6,

  elevation: 8,
},
  image: {
    width: '100%',
    height: '100%',
  },

  summaryText: {
    fontSize: 20,
    textAlign: 'center',
    marginHorizontal: 20,
    color: 'white',
    fontFamily: 'open-sans',
    marginVertical: 24,
  },

  highlight: {
    fontFamily: 'open-sans-bold',
    color: Colors.primary500,
  },

  titleContainer: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderWidth: 2,
    borderColor: '#FFC107',
    paddingVertical: 18,
    paddingHorizontal: 22,
    borderRadius: 20,
    marginBottom: 20,
    marginHorizontal: 12,
    overflow: 'hidden',

    elevation: 3,
    shadowColor: '#FFC107',
    shadowOpacity: 0.12,
    shadowRadius: 5,
  },
});