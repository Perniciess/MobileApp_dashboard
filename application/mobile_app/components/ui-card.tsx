import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Switch, Text, View } from 'react-native';


interface UiCardProps {
  title: string
  iconName: string
  topic: string
  format?: 'int' | 'float'
}

export const UiCard: React.FC<UiCardProps> = ({ title, iconName, topic, format = 'int' }) => {

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={iconName as any} size={24} color="#000000FF" style={styles.icon} />
                </View>
                <Switch style={styles.switch} trackColor={{false: '#767577', true: '#34E0A1'}}/>
            </View>
            <Text style={styles.title}>{title}</Text>
        </View>
    );
};


const styles = StyleSheet.create({
    card: {
        width: '45%',
        maxWidth: 180,
        aspectRatio: 1.2,
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#F7F7F7',
        backgroundColor: '#F7F7F7',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        margin: 8
    },
    header: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 6,
        justifyContent: 'space-between',
        width: '100%',
    },
    icon: {
        color: '#000000FF',
    },
    title: {
        color: '#000000FF',
        fontSize: 18,
        fontWeight: '600',
        marginLeft: 4,
        marginTop: 2
    },
    iconContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    switch: {

    }

});
