import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';

const ShoppingCartForm = () => {
  const [items, setItems] = useState([]);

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
      <TextInput
        placeholder="הכנס מוצר לסל קניות"
        onChangeText={handleAddItem}
      />
      <Button
        title="שלח סל קניות"
        onPress={handleSubmit}
        disabled={items.length === 0}
      />
    </View>
  );
};

export default ShoppingCartForm;
