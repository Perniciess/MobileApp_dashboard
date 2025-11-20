import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { useMqtt } from '@/hooks/useMqtt';

interface UiCardProps {
  title: string
  iconName: string
  topic: string
  format?: 'int' | 'float'
}

export const UiCard: React.FC<UiCardProps> = ({ title, iconName, topic, format = 'int' }) => {
    const rawValue = useMqtt(topic);
    const value =
    format === 'int' ? Math.round(parseFloat(rawValue)).toString() : parseFloat(rawValue).toFixed(1);

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <MaterialCommunityIcons name={iconName as any} size={20} color="#6c3fcd" style={styles.icon} />
                <Text style={styles.title}>{title}</Text>
            </View>
            <Text style={styles.info}>{value}</Text>
        </View>
    );
};


const styles = StyleSheet.create({
    card: {
        width: '42%',
        maxWidth: 180,
        aspectRatio: 1,
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#653cae',
        backgroundColor: '#321e55',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        margin: 8
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6
    },
    icon: {
        color: '#9990b3',
        marginRight: 8
    },
    title: {
        color: '#9990b3',
        fontSize: 18,
        fontWeight: '600'
    },
    info: {
        color: 'rgba(255,255,255, 1)',
        fontSize: 32,
        marginTop: 4
    }
});
