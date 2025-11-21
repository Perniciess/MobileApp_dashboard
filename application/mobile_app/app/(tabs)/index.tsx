import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'
import { Dimensions, ImageBackground, StyleSheet, View } from 'react-native'
import { UiCard } from '@/components/ui-card'
import { mqttPublish } from '@/hooks/useMqtt'

// eslint-disable-next-line ts/no-unsafe-assignment, ts/no-require-imports
const image = require('../../assets/images/background.png')

const { height } = Dimensions.get('window')

export default function Tab() {
	return (
		<View style={styles.container}>
			<ImageBackground
				source={image}
				style={styles.imageBackground}
				resizeMode="cover"
			>
				<LinearGradient
					colors={['transparent', '#211D1D']}
					locations={[0.4, 1]}
					style={styles.gradient}
				/>
			</ImageBackground>

			<View style={styles.cardsContainer}>
				<View style={styles.grid}>
					<UiCard
						iconName="water-outline"
						title="Влажность"
						topic="esp32/pernicies/humidity"
						controlTopic="esp32/pernicies/control/humidity"
						publishMqtt={mqttPublish}
					/>
					<UiCard
						iconName="temperature-celsius"
						title="Температура"
						topic="esp32/pernicies/temperature"
						controlTopic="esp32/pernicies/control/temperature"
						format="float"
						publishMqtt={mqttPublish}
					/>
					<UiCard
						iconName="home-lightbulb-outline"
						title="Освещение"
						topic="esp32/pernicies/light"
						controlTopic="esp32/pernicies/control/light"
						publishMqtt={mqttPublish}
					/>
					<UiCard
						iconName="human"
						title="Движение"
						topic="esp32/pernicies/motion"
						controlTopic="esp32/pernicies/control/motion"
						publishMqtt={mqttPublish}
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
