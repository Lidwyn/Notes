import { ThemedText } from "@/component/ThemedText";
import { useThemeColors } from "@/hooks/useThemeColors";
import { Link } from "expo-router";
import { Pressable, StyleSheet, View, type ViewStyle } from "react-native";

type Props = {
  style?: ViewStyle,
  id: string,
  title: string,
  content: string,
}

export function NoteCard ({style, id, title, content, ...rest}: Props){
  const colors = useThemeColors();
  return <Link href={{pathname: "/notes/[id]", params:{id: id, create: "false"}}} asChild>
    <Pressable style={style}>
      <View style={styles.manualGap}>
        <View style={[styles.card, {borderColor: colors.mediumGray, backgroundColor: colors.darkBackground}]} {...rest}>
          <ThemedText variant="subtitle1" color='fontTint'>{title}</ThemedText>
          <View style={[styles.separator,{backgroundColor:colors.mediumGray}]}/>
          <ThemedText variant='body2' color='fontLightGray' numberOfLines={6} ellipsizeMode="tail">{content}</ThemedText>
        </View>
      </View>
    </Pressable>
  </Link>
}

const styles = StyleSheet.create({
  manualGap:{
    margin: 0,
    padding: 6
  },
  card:{
    position: 'relative',
    alignItems: 'center',
    padding: 4,
    borderRadius : 8,
    borderWidth: 1,
    overflow: 'hidden',
  },
  separator:{
    height: 1,
    width: '80%',
    marginVertical: 8,
  }
})