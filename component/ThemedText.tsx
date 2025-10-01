import { Colors } from "@/constants/Colors";
import { useThemeColors } from "@/hooks/useThemeColors";
import { Modal, Pressable, StyleSheet, Text, TextInput, View, type TextInputProps, type TextProps } from "react-native";

const styles = StyleSheet.create({
  body1: {
    fontSize: 14,
    lineHeight: 16,
  },
  body2: {
    fontSize: 13,
    lineHeight: 17,
  },
  body3: {
    fontSize: 10,
    lineHeight: 16,
  },
  caption: {
    fontSize: 8,
    lineHeight: 12,
  },
  headline: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "bold",
  },
  subtitle1: {
    fontSize: 16,
    lineHeight: 16,
    fontWeight: "bold"
  },
  subtitle2: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "bold"
  },
  subtitle3: {
    fontSize: 10,
    lineHeight: 16,
    fontWeight: "bold"
  },
})

type Props = TextProps & {
    variant?: keyof typeof styles,
    color?: keyof typeof Colors["light"]
}

export function ThemedText ({variant, color, style, ...rest}: Props) {
    const colors = useThemeColors();
    return <Text style={[styles[variant ?? 'body3'], {color: colors[color ?? "fontLightGray"]}, style]}{...rest}/>
}

type PropsInput = TextInputProps & {
    variant?: keyof typeof styles,
    color?: keyof typeof Colors["light"]
}

export function ThemedTextInput ({variant, color, style, ...rest}: PropsInput) {
    const colors = useThemeColors();
    return <TextInput
      style={[styles[variant ?? 'body3'], {color: colors[color ?? "fontLightGray"]}, {width: "100%"}, style]}
      placeholderTextColor={colors.fontLightGray}
      {...rest}/>
}

type PropsAlert = {
  message : string,
  visible : boolean,
  onConfirm : () => void,
  onCancel : () => void
}

export function ThemedAlert({ message, visible, onConfirm, onCancel }: PropsAlert) {
  const colors = useThemeColors();
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles2.overlay}>
        <View style={[styles2.alerBox, {backgroundColor: colors.mediumGray}]}>
          <ThemedText variant="subtitle1" color="fontTint" style={{ marginBottom: 10 }}>{message}</ThemedText>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Pressable onPress={onCancel}><ThemedText variant="body1" color="fontLightGray">Annuler</ThemedText></Pressable>
            <Pressable onPress={onConfirm}><ThemedText variant="body1" color="fontLightGray">Confirmer</ThemedText></Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles2 = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5"
  },
  alerBox: {
    width: "80%",
    padding: 20,
    borderRadius: 10,
    elevation: 5,
  }
})