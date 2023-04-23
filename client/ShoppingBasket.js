import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import TableScreen from './Table';

const Stack = createStackNavigator();

const ShoppingCartForm = ({ navigation }) => {
  const [items, setItems] = useState([]);
  const [Area, setArea] = useState('');

  const handleAddItem = (text) => {
    if (text !== '') {
      setItems([...items, text]);
    }
  };

  const handleSubmit = () => {
    console.log(items); // or send items to server
    setItems([]);
  };

  return (
    <View>
      <Button title="לכניסה" onPress={() => navigation.navigate('Table')}/>


      <TextInput 
      // style= {styles.input}
        placeholder="הכנס מוצר לסל קניות"
        onChangeText={handleAddItem}
      />
      <TextInput
        placeholder=" אזור עריכת הקניות"
        value={Area}
        onChangeText={setArea}
        
        />
      <Button
      // style={styles.button}
        title="שלח סל קניות"
        // style={styles.title}
        onPress={handleSubmit}
        disabled={items.length === 0}
      />
    </View>
  );
};
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   title: {
//     color:'blue',
//     fontSize: 24,
//     marginBottom: 50,
//   },
//   input: {
//     backgroundColor:'white',
//     height: 40,
//     width: 300,
//     borderWidth: 1,
//     borderRadius: 5,
//     paddingHorizontal: 10,
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: 'blue',
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     borderRadius: 5,
//   },
//   buttonText: {
//     color: 'white',
//     fontSize: 18,
//   },
// });

export default ShoppingCartForm;
