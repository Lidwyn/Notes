import { useThemeColors } from "@/hooks/useThemeColors";
import { Pressable, StyleSheet } from "react-native";

type Props = any;

export default function bouton ({style, onPress, ...rest}: Props){
  const colors = useThemeColors();
  return <Pressable style={[style, styles.bouton, {backgroundColor:colors.tint}]} onPress={onPress} {...rest}/>
}

const styles = StyleSheet.create({
  bouton:{
    position: "absolute",
    width: 56,
    height: 56,
    borderRadius: 28, //cercle
    justifyContent: "center",
    alignItems: "center",
    elevation: 5, //ombre android
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4
  }
})