import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons"

const SearchBar = ({ term, onChangeTerm, onTermSubmit }) =>
{
    return (
        <View style={styles.backgroundStyle}>
            <Feather name="search" style={styles.inputIcon} />
            <TextInput style={styles.inputStyle} value={term} placeholder="Search"
                onChangeText={onChangeTerm}
                onEndEditing={onTermSubmit}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    backgroundStyle: {
        backgroundColor: '#F0EEEE',
        height: 50,
        borderRadius: 5,
        marginHorizontal: 15,
        flexDirection: 'row',
        marginTop: 15,
        marginBottom: 10
    },
    inputStyle: {
        flex: 1,
        fontSize: 18
    },
    inputIcon: {
        fontSize: 35,
        alignSelf: 'center',
        marginHorizontal: 15
    }
});

export default SearchBar;