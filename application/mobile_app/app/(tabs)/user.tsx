import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'
import { Dimensions, ImageBackground, StyleSheet, View } from 'react-native'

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
})
