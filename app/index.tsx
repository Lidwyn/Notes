import Bouton from "@/component/Bouton";
import { CustomStatusBar } from "@/component/CustomStatusBar";
import { NoteCard } from "@/component/NoteCard";
import { ThemedText } from "@/component/ThemedText";
import { useThemeColors } from "@/hooks/useThemeColors";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link, useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";

type Note = {
  id: string;
  title: string;
  content: string;
  date: string;
}

export default function Index() {
  const colors = useThemeColors();
  const [notes, setNotes] = useState<Note[]>([]);
  const [sortedNotes, setSortedNotes] = useState<Note[]>([])

  useEffect(() => {
    loadNotes();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, [])
  );

  useFocusEffect(
    useCallback(() => {
      setSortedNotes([...notes].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    }, [notes])
  );

  const loadNotes = async () => {
    const json = await AsyncStorage.getItem('notes');
    const saved = json ? JSON.parse(json) : [];
    setNotes(saved);
  }

  const createNoteTest = async () => {
    const noteTest = [{id: "1", title:"Note test", content: "Quousque tandem abutere, Catilina, patientia nostra?\nQuamdiu etiam furor iste tuus nos eludet?\nQuem ad finem sese effrenata iactabit audacia?\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30\n31\n32\n34\n35\n36\n37\n38\n39\n40\n41\n42\n43\n44\n45\n46\n47\n48\n49\n50"}];
    await AsyncStorage.setItem("notes", JSON.stringify(noteTest));
  }

  const getMaxID = () => {
    const lastNote = notes[notes.length-1];
    const newId = lastNote ? String(Number(lastNote.id) + 1) : "1";
    return newId;
  }

  return (
    <View style={[styles.container, {backgroundColor: colors.darkBackground}]}>
      <CustomStatusBar/>
      <View style={styles.header}>
        <ThemedText variant="headline" color="fontTint" style={{alignItems:"center"}}>Block note</ThemedText>
        <View style={[styles.separator,{backgroundColor:colors.mediumGray, marginTop:13}]}/>
      </View>
      <FlatList
        data={sortedNotes}
        numColumns={2}
        contentContainerStyle={[styles.gridGap, styles.list]}
        columnWrapperStyle={styles.gridGap}
        renderItem={({item})=>
          <NoteCard id={item.id} title={item.title} content={item.content} style={{flex: 1/2}}/>}
        keyExtractor={(item) => item.id}
      />
      <Link href={{pathname: "/notes/[id]", params:{id: getMaxID(), create: "true"}}} asChild>
        <Bouton style={styles.positionBouton}>
          <Ionicons name="add" size={35} color={colors.mediumGray} />
        </Bouton>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex : 1,
    padding : 4,
    paddingTop : 50
  },
  header:{
    paddingVertical: 5,
    alignItems: "center"
  },
  gridGap: {
    gap: 0,
  },
  list:{
    padding: 0,
    marginVertical: 0,
    marginHorizontal: 2,
  },
  separator:{
    height: 1,
    width: '100%',
    marginTop: 5,
  },
  positionBouton:{
    bottom: 50,  // distance depuis le bas de l'écran
    right: 20,    // distance depuis la gauche de l'écran
  }
})