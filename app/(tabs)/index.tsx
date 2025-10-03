import { createHomeStyles } from "@/assets/images/styles/home.styles";
import useTheme, { type ColorScheme } from "@/hooks/useTheme";
import { StyleSheet, Text, TouchableOpacity, View , StatusBar} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Header from "@/components/Header";


export default function Index() {
  const {toggleDarkMode ,colors} = useTheme();

const homeStyles = createHomeStyles(colors);
  

  return (
    <LinearGradient colors = {colors.gradients.background} style={homeStyles.container}>

      <StatusBar barStyle={colors.statusBarStyle} />

    <Header/>
    <SafeAreaView
      style={homeStyles.container}
    >
      <Text>hi</Text>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>toggle the mode</Text>
      </TouchableOpacity>
      
    </SafeAreaView>
    </LinearGradient>
  );
} 

