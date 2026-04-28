import { useState } from 'react';
import {
  TextInput,
  View,
  StyleSheet,
  Alert,
  useWindowDimensions,
  KeyboardAvoidingView,
  ScrollView
} from 'react-native';

import PrimaryButton from '../components/ui/PrimaryButton';
import Title from '../components/ui/Title';
import Colors from '../constants/colors';
import Card from '../components/ui/Card';
import InstructionText from '../components/ui/InstructionText';

function StartGameScreen({ onPickNumber }) {
  const [enteredNumber, setEnteredNumber] = useState('');
  

  const { width, height } = useWindowDimensions();

  //  اینجا تعریف کن (مهم)
  const marginTopDistance = height < 380 ? 30 : height * 0.1;

  function numberInputHandler(enteredText) {
    setEnteredNumber(enteredText);
  }

  function resetInputHandler() {
    setEnteredNumber('');
  }

  function confirmInputHandler() {
    const chosenNumber = parseInt(enteredNumber);

    if (
      isNaN(chosenNumber) ||
      chosenNumber <= 0 ||
      chosenNumber > 500
    ) {
      Alert.alert(
        'Invalid number!',
        'Number has to be a number between 1 and 500.',
        [{ text: 'Okay', style: 'destructive', onPress: resetInputHandler }]
      );
      return;
    }

    onPickNumber(chosenNumber);
  }

  return (
    <ScrollView style={styles.screen}>
    <KeyboardAvoidingView style={styles.screen} behavior='position'>
    <View style={[styles.rootContainer, { marginTop: marginTopDistance }]}>
      <Title>Guess My Number</Title>

      <Card>
        <InstructionText>Enter a Number</InstructionText>

        <TextInput
          style={styles.numberInput}
          maxLength={3}
          keyboardType="number-pad"
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={numberInputHandler}
          value={enteredNumber}
        />

        <View style={styles.buttonsContainer}>
          <View style={styles.buttonContainer}>
            <PrimaryButton onPress={resetInputHandler}>
              Reset
            </PrimaryButton>
          </View>

          <View style={styles.buttonContainer}>
            <PrimaryButton onPress={confirmInputHandler}>
              Confirm
            </PrimaryButton>
          </View>
        </View>
      </Card>
    </View>
    </KeyboardAvoidingView>
    </ScrollView>
  );
}

export default StartGameScreen;

const styles = StyleSheet.create({
  screen:{
    flex:1,
  },
  rootContainer: {
    flex: 1,
    alignItems: 'center',
  },

  numberInput: {
    width: 90,
    height: 60,
    fontSize: 32,
    borderBottomColor: Colors.accent500,
    borderBottomWidth: 2,
    color: Colors.accent500,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },

  buttonContainer: {
    flex: 1,
    marginHorizontal: 8,
  },
});




// import { useState } from 'react';
// import {
//   TextInput,
//   View,
//   StyleSheet,
//   Alert,
//   useWindowDimensions,
//   KeyboardAvoidingView,
//   ScrollView,
//   Platform,
// } from 'react-native';

// import PrimaryButton from '../components/ui/PrimaryButton';
// import Title from '../components/ui/Title';
// import Colors from '../constants/colors';
// import Card from '../components/ui/Card';
// import InstructionText from '../components/ui/InstructionText';

// function StartGameScreen({ onPickNumber }) {
//   const [enteredNumber, setEnteredNumber] = useState('');
//   const { height } = useWindowDimensions();

//   const marginTopDistance = height < 380 ? 30 : height * 0.1;

//   function numberInputHandler(text) {
//     setEnteredNumber(text);
//   }

//   function resetInputHandler() {
//     setEnteredNumber('');
//   }

//   function confirmInputHandler() {
//     const chosenNumber = parseInt(enteredNumber);

//     if (
//       isNaN(chosenNumber) ||
//       chosenNumber <= 0 ||
//       chosenNumber > 500
//     ) {
//       Alert.alert(
//         'Invalid number!',
//         'Number has to be between 1 and 500.',
//         [{ text: 'Okay', style: 'destructive', onPress: resetInputHandler }]
//       );
//       return;
//     }

//     onPickNumber(chosenNumber);
//   }

//   return (
//     <ScrollView
//       style={{ flex: 1 }}
//       contentContainerStyle={{ flexGrow: 1 }}
//       keyboardShouldPersistTaps="handled"
//     >
//       <KeyboardAvoidingView
//         style={{ flex: 1 }}
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       >
//         <View style={[styles.rootContainer, { marginTop: marginTopDistance }]}>
//           <Title>Guess My Number</Title>

//           <Card>
//             <InstructionText>Enter a Number</InstructionText>

//             <TextInput
//               style={styles.numberInput}
//               maxLength={3}
//               keyboardType="number-pad"
//               autoCapitalize="none"
//               autoCorrect={false}
//               onChangeText={numberInputHandler}
//               value={enteredNumber}
//             />

//             <View style={styles.buttonsContainer}>
//               <View style={styles.buttonContainer}>
//                 <PrimaryButton onPress={resetInputHandler}>
//                   Reset
//                 </PrimaryButton>
//               </View>

//               <View style={styles.buttonContainer}>
//                 <PrimaryButton onPress={confirmInputHandler}>
//                   Confirm
//                 </PrimaryButton>
//               </View>
//             </View>
//           </Card>
//         </View>
//       </KeyboardAvoidingView>
//     </ScrollView>
//   );
// }

// export default StartGameScreen;

// const styles = StyleSheet.create({
//   rootContainer: {
//     flex: 1,
//     alignItems: 'center',
//     padding: 20,
//   },

//   numberInput: {
//     width: 90,
//     height: 60,
//     fontSize: 32,
//     borderBottomColor: Colors.accent500,
//     borderBottomWidth: 2,
//     color: Colors.accent500,
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },

//   buttonsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginTop: 20,
//   },

//   buttonContainer: {
//     flex: 1,
//     marginHorizontal: 8,
//   },
// });