import { View, Text, ScrollView } from "react-native";
import React from "react";
import studentData from "../data/studentData";
import StudentCard from "../components/StudentCard";
import styles from '../assets/styles/AllStudentStyles'; 

const AllStudentScreen = () => {
  return (
    <ScrollView style={styles.container}> 
      <View style={styles.content}> 
        
        <View style={styles.card}> 
          <Text style={styles.cardTitle}>ข้อมูลนักเรียน</Text> 

          {studentData.map((S) => (
            <View key={S.id} style={styles.card}> 
              <StudentCard
                emoji={S.emoji}
                name={S.name}
                class={S.class}
                age={S.age}
                hobby={S.hobby}
              />
            </View>
          ))}
        </View>

      </View>
    </ScrollView>
  );
};

export default AllStudentScreen;
