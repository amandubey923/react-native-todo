import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.content}>Edit app/index.tsx to edit this screen12.</Text>
      <Text>hi</Text>
      
    </View>
  );
} 
const styles = StyleSheet.create({
    container: {
        flex: 1, //web row
        
        justifyContent: "center",
        alignItems: "center",
       
        gap:20,
    },
    content:{
     fontSize:22,
    }
})
