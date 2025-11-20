import { UiCard } from '@/components/ui-card';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['rgba(66, 46, 90, 0.8)', 'transparent']}
                style={styles.background}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                dither
            />
            <Text style={styles.title}>Умный дом</Text>
            <View style={styles.separator} />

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
        backgroundColor: 'rgba(28, 27, 51, 1)'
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
        color: '#FFFFFF',
        marginBottom: 20
    },
    separator: {
        width: '86%',
        height: 1,
        backgroundColor: 'rgba(136, 86, 169, 1)',
        alignSelf: 'center',
        marginBottom: 18
    },
    grid: {
        width: '100%',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center'
    }
});
