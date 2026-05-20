import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { COLORS } from '../constants/theme';

export default function PinEntryScreen({ navigation }) {
    const [pin, setPin] = useState('');
    const [attempts, setAttempts] = useState(0);
    const [errorMsg, setErrorMsg] = useState('');
    const shakeAnimation = useRef(new Animated.Value(0)).current;

    const handleKeyPress = (num) => {
        if (attempts >= 5) return;
        if (pin.length < 6) {
            const newPin = pin + num;
            setPin(newPin);
            if (newPin.length === 6) {
                validatePin(newPin);
            }
        }
    };

    const handleDelete = () => {
        if (pin.length > 0) setPin(pin.slice(0, -1));
    };

    const triggerShake = () => {
        Animated.sequence([
            Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
            Animated.timing(shakeAnimation, { toValue: -10, duration: 50, useNativeDriver: true }),
            Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
            Animated.timing(shakeAnimation, { toValue: 0, duration: 50, useNativeDriver: true })
        ]).start();
    };

    const validatePin = (completedPin) => {
        if (completedPin === '123456') {
            setErrorMsg('');
            setPin('');
            navigation.navigate('Error', { isSuccess: true });
        } else {
            const nextAttempts = attempts + 1;
            setAttempts(nextAttempts);
            triggerShake();
            setPin('');
            if (nextAttempts >= 5) {
                setErrorMsg('Account Locked: Maximum login attempts exceeded.');
            } else {
                setErrorMsg('Incorrect PIN. Please try again.');
            }
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Enter 6-Digit PIN</Text>

            <Animated.View style={[styles.dotsRow, { transform: [{ translateX: shakeAnimation }] }]}>
                {[...Array(6)].map((_, i) => (
                    <View
                        key={i}
                        style={[
                            styles.dot,
                            i < pin.length ? styles.dotFilled : styles.dotEmpty,
                            errorMsg ? styles.dotError : null
                        ]}
                    />
                ))}
            </Animated.View>

            {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

            <View style={styles.keypad}>
                {[
                    ['1', '2', '3'],
                    ['4', '5', '6'],
                    ['7', '8', '9'],
                    ['', '0', '⌫']
                ].map((row, rowIndex) => (
                    <View key={rowIndex} style={styles.keypadRow}>
                        {row.map((key, keyIndex) => {
                            if (key === '') return <View key={keyIndex} style={styles.keyCell} />;
                            return (
                                <TouchableOpacity
                                    key={keyIndex}
                                    style={styles.keyCell}
                                    onPress={() => key === '⌫' ? handleDelete() : handleKeyPress(key)}
                                    disabled={attempts >= 5}
                                >
                                    <Text style={styles.keyText}>{key}</Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 60,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.textMain,
        marginTop: 40,
    },
    dotsRow: {
        flexDirection: 'row',
        gap: 16,
        justifyContent: 'center',
        height: 30,
    },
    dot: {
        width: 16,
        height: 16,
        borderRadius: 8,
    },
    dotEmpty: {
        backgroundColor: COLORS.disabledBg,
    },
    dotFilled: {
        backgroundColor: COLORS.primary,
    },
    dotError: {
        backgroundColor: COLORS.error,
    },
    errorText: {
        color: COLORS.error,
        fontSize: 14,
        textAlign: 'center',
        paddingHorizontal: 32,
    },
    keypad: {
        width: '100%',
        paddingHorizontal: 24,
        marginBottom: 20,
    },
    keypadRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 16,
    },
    keyCell: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
    },
    keyText: {
        fontSize: 24,
        fontWeight: '600',
        color: COLORS.textMain,
    },
});