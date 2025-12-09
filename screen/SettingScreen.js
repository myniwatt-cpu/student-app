import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import styles from '../assets/styles/Settingstyles'

export default function SettingScreen() {
  return (
    <ScrollView style={styles.container}>
        <View style={styles.content}>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Settingsา</Text>
                <View style={styles.card}>
                <Text style={styles.cardText}>
                    personal information
                </Text>
                </View>
                <View style={styles.card}>
                <Text style={styles.cardText}>
                    Privacy Policy
                </Text>
                </View>
                <View style={styles.card}>
                <Text style={styles.cardText}>
                    
language
                </Text>
                </View>
                <View style={styles.card}>
                <Text style={styles.cardText}>
                    
Set up notifications
                </Text>
                </View>
                <View style={styles.card}>
                <Text style={styles.cardText}>
                    is the user's hand
                </Text>
                </View>
                <View style={styles.card}>
                <Text style={styles.cardText}>
                    Contact the public relations department.
                </Text>
                </View>
                <View style={styles.card}>
                <Text style={styles.cardText}>
                    Version 9.9.9.9.99
                </Text>
                </View>
                <View style={styles.exitcard}>
                <Text style={styles.cardText}>
                    Log out
                </Text>
                </View>
            </View>
        </View>
    </ScrollView>
  )
}