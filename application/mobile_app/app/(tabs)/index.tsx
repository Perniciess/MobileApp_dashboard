import { UiCard } from '@/components/ui-card';

import { View, Text, StyleSheet } from 'react-native';

export default function Tab() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Мой Дом</Text>
            <View style={styles.grid}>
                <UiCard iconName='water' title='Влажность' topic='esp32/pernicies/humidity' />
                <UiCard iconName='temperature-celsius' title='Температура' topic='esp32/pernicies/temperature' format='float' />
                <UiCard iconName='home-lightbulb' title='Освещение' topic='esp32/pernicies/light' />
              <UiCard iconName='human' title='Движение' topic='esp32/pernicies/motion' /> 
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 100,
        backgroundColor: '#FFFFFF'
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0
    },
    title: {
        fontSize: 24,
        color: '#000000FF',
        marginBottom: 20
    },
    grid: {
        width: '100%',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center'
    }
});
