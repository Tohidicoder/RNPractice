// import {View,Text,StyleSheet} from 'react-native';
// import Colors from '../../constants/colors';

// function GuessLogItem({roundNumder,guess}) {
//      return(
//           <View style={styles.listItem}>
//             <Text style={styles.itemText}>#{roundNumder}: {guess}</Text>
//             <Text style={styles.itemText}>Opponent's guess</Text>
//           </View>
//      );
// }

// export default GuessLogItem;

// const styles = StyleSheet.create({
//    listItem:{
//           borderColor:Colors.accent500,
//           borderWidth:1,
//           borderRadius:40,
//           padding:12,
//           marginVertical:8,
//           backgroundColor:Colors.accent500,
//           flexDirection:'row',
//           justifyContent:'space-between',
//           width:'100%',
//           elevation:4,
//           shadowColor:'black',
//           shadowOffset:{width:0, height:0},
//           shadowOpacity:0.25,
//           shadowRadius:3,
//    },
//    itemText:{
//         fontFamily:'open-sans',
//    }
// })



/* GuessLogItem.js */
import { View, Text, StyleSheet } from 'react-native';
import Colors from '../../constants/colors';

function GuessLogItem({ roundNumber, guess }) {
  return (
    <View style={styles.listItem}>
      <Text style={styles.itemText}>#{roundNumber}</Text>
      <Text style={styles.itemText}>{guess}</Text>
    </View>
  );
}

export default GuessLogItem;

const styles = StyleSheet.create({
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    padding: 14,
    marginVertical: 8,

    borderRadius: 12,
    backgroundColor: '#f0c419',

    borderWidth: 1,
    borderColor: '#d4a017',
  },

  itemText: {
    fontSize: 16,
    color: '#000',
  },
});