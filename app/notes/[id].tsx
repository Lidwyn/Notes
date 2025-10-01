import Bouton from "@/component/Bouton";
import { ThemedAlert, ThemedText, ThemedTextInput } from "@/component/ThemedText";
import { useThemeColors } from "@/hooks/useThemeColors";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, View } from "react-native";

type Note = {
  id: string;
  title: string;
  content: string;
  date: string;
}

export default function notes() {
  const params = useLocalSearchParams();
  const colors = useThemeColors();
  const [notes, setNotes] = useState<Note[]>([{ id: "0", title: "Erreur", content: "Erreur chargement de la note", date: new Date().toISOString() }]);
  const [note, setNote] = useState<Note>();
  const [isEditing, setIsEdidting] = useState(false);
  const [title, setTitle] = useState("Entrez le titre ici");
  const [content, setContent] = useState("Entrez le texte ici");
  const [date, setDate] = useState(new Date().toISOString());
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  
  useEffect(() =>  {
    const asyncUseEffect = async () => {
      if (params.create === "true"){
        await handleCreate();
        setIsEdidting(true);
      }
      else {
        await loadNotes();
      }
    };

    asyncUseEffect();
  }, []);

  const handleCreate = async () => {
    const json = await AsyncStorage.getItem('notes');
    const savedNotes = json ? JSON.parse(json) : [];
    const newNote: Note = {
      id: params.id as string,
        title: title,
        content: content,
        date: date
    };
    setNote(newNote);
    const newNotes: Note[] = [... savedNotes, newNote]
    setNotes(newNotes);
    await AsyncStorage.setItem("notes", JSON.stringify(newNotes));
  };

  const loadNotes = async () => {
    const json = await AsyncStorage.getItem('notes');
    const savedNotes = json ? JSON.parse(json) : [];
    setNotes(savedNotes);
    const savedNote = savedNotes.find((n: Note) => n.id === params.id) ? savedNotes.find((n: Note) => n.id === params.id) : { id: "0", title: "Erreur", content: "Erreur chargement de la note" };
    setNote(savedNote);
    setTitle(savedNote?.title!);
    setContent(savedNote?.content!);
  };

  const saveNotes = async () => {
    const newDate = new Date().toISOString();
    setDate(newDate);
    const newNote:Note = {id:params.id as string, content:content, title:title, date:newDate};
    setNote(newNote);
    const newNotes = notes.map((n : Note) => n.id === newNote.id ? newNote : n);
    setNotes(newNotes);
    await AsyncStorage.setItem("notes", JSON.stringify(newNotes));
  };

  const handleEditPress = () => {
    if (isEditing){
      setShowEdit(true);
    }
    else {
      setIsEdidting(true);
    }
  };

  const confirmEdit = () => {
    saveNotes();
    setIsEdidting(false);
    setShowEdit(false);
  };

  const cancelEdit = () => {
    setTitle(note?.title!);
    setContent(note?.content!);
    setIsEdidting(false);
    setShowEdit(false);
  };

  const handleDeletePress = () => {
    setShowDelete(true);
  };

  const confirmDelete = async () => {
    const filteredNotes = notes.filter(n => n.id !== params.id);
    await AsyncStorage.setItem("notes", JSON.stringify(filteredNotes));
    router.back()
  };

  const cancelDelete = () => {
    setShowDelete(false);
  };

  return (
    <View style={[styles.container, {backgroundColor: colors.darkBackground}]}>
      {isEditing ? (
        <ScrollView>
          <View style={[styles.rowStyle,styles.headerEdit]}>
            <ThemedTextInput style={{margin:0, padding:0, paddingTop:5, paddingLeft:30.1}}variant="headline" color="fontTint"
              value={title}
              onChangeText={setTitle}
            />
          </View>
          <View style={[styles.separator,{backgroundColor:colors.mediumGray, marginTop:13}]}/>
          <SafeAreaView style={styles.mainText}>
            <ThemedTextInput style={{margin:0, padding:0}} variant="body1" color="fontLightGray"
              value={content}
              onChangeText={setContent}
              multiline
            />
          </SafeAreaView>
        </ScrollView>
      ):(
        <ScrollView>
          <View style={[styles.rowStyle, {margin:0, padding:0}]}>
            <Pressable onPress={() => router.back()}>
              <View style={[styles.rowStyle,styles.header]}>
                <Ionicons style={styles.retIcon} name="chevron-back" size={20} color={colors.tint}/>
                <ThemedText variant="headline" color="fontTint" style={{paddingLeft:10, marginBottom:0, paddingBottom:0, width:"80%"}}>{title}</ThemedText>
              </View>
            </Pressable>
            <Pressable onPress={handleDeletePress}>
              <Ionicons style={[styles.retIcon, {paddingLeft: 25}]} name="trash" size={20} color={colors.tint}/>
            </Pressable>
          </View>
          <View style={[styles.separator,{backgroundColor:colors.mediumGray}]}/>
          <SafeAreaView style={styles.mainText}>
            <ThemedText variant="body1" color="fontLightGray">{content}</ThemedText>
          </SafeAreaView>
        </ScrollView>
      )}
      <Bouton style={styles.positionBouton} onPress={handleEditPress}>
        {isEditing ? (
          <Ionicons name="checkmark" size={35} color={colors.mediumGray} />
        ):(
          <Ionicons name="pencil" size={25} color={colors.mediumGray} />
        )}
      </Bouton>
      <ThemedAlert
        visible={showEdit}
        message="Confirmer la modification"
        onConfirm={confirmEdit}
        onCancel={cancelEdit}
      />
      <ThemedAlert
        visible={showDelete}
        message="Confirmer la suppression"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex : 1,
    padding : 4,
    paddingTop : 50
  },
  rowStyle:{
    flex: 0,
    flexDirection: "row",
    alignItems: "center",
    marginBottom:0,
    paddingBottom:0
  },
  header:{
    paddingVertical: 5,
    marginBottom : 5
  },
  headerEdit:{
  },
  retIcon:{
    marginBottom:0,
    paddingBottom:0
  },
  mainText:{
    padding : 8,
  },
  separator:{
    height: 1,
    width: '100%',
    marginVertical: 8,
  },
  positionBouton:{
    bottom: 50,  // distance depuis le bas de l'écran
    right: 20,    // distance depuis la gauche de l'écran
  }
})