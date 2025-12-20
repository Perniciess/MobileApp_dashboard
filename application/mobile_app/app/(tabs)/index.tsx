import { UiCard } from '@/components/ui-card'
import { mqttPublish, useMqtt } from '@/hooks/useMqtt'
import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'
import { Dimensions, ImageBackground, StyleSheet, Switch, Text, View } from 'react-native'

// eslint-disable-next-line ts/no-unsafe-assignment, ts/no-require-imports
const image = require('../../assets/images/background.png')

const { height } = Dimensions.get('window')

const CONTROL_TOPIC = 'esp32/pernicies/control'

export default function Tab() {
	const control = useMqtt(CONTROL_TOPIC, 'OFF')
	const enabled = control === 'ON'

	const toggleSensors = () => {
		mqttPublish(CONTROL_TOPIC, enabled ? 'OFF' : 'ON', { retained: true })
	}

	return (
		<View style={styles.container}>
			<ImageBackground source={image} style={styles.imageBackground} resizeMode="cover">
				<LinearGradient
					colors={['transparent', '#211D1D']}
					locations={[0.4, 1]}
					style={styles.gradient}
				/>
			</ImageBackground>

			<View style={styles.controlRow}>
				<Text style={styles.controlText}>Сбор данных</Text>
				<Switch
					trackColor={{ false: '#4A4747', true: '#FFB267' }}
					thumbColor={enabled ? '#1F1C1C' : '#EAEAEA'}
					value={enabled}
					onValueChange={toggleSensors}
				/>
			</View>

			<View style={styles.cardsContainer}>
				<View style={styles.grid}>
					<UiCard
						iconName="water-outline"
						title="Влажность"
						topic="esp32/pernicies/humidity"
						enabled={enabled}
					/>
					<UiCard
						iconName="temperature-celsius"
						title="Температура"
						topic="esp32/pernicies/temperature"
						format="float"
						enabled={enabled}
					/>
					<UiCard
						iconName="home-lightbulb-outline"
						title="Освещение"
						topic="esp32/pernicies/light"
						enabled={enabled}
					/>
				</View>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#211D1D',
	},
	imageBackground: {
		position: 'absolute',
		width: '100%',
		height: height * 0.6,
	},
	gradient: {
		position: 'absolute',
		width: '100%',
		height: '100%',
	},
	controlRow: {
		position: 'absolute',
		top: 40,
		left: 20,
		right: 20,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	controlText: {
		color: '#FFFFFF',
		fontSize: 16,
	},

	cardsContainer: {
		position: 'absolute',
		top: height * 0.45,
		width: '100%',
		paddingHorizontal: 20,
	},
	grid: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		justifyContent: 'space-between',
	},
})
