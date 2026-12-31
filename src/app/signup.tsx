import { useState } from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { useRouter } from 'expo-router';

export default function SignupScreen() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.content}
            >

                {/* Heading */}
                <View style={styles.header}>
                    <Text style={styles.title}>Create Account</Text>
                    <Text style={styles.subtitle}>
                        Join Smart Food and
                        {'\n'}Start planning meals!
                    </Text>
                </View>

                {/* Full Name */}
                <View style={styles.inputBox}>
                    <Text style={styles.icon}>♙</Text>
                    <TextInput
                        placeholder="Full Name"
                        placeholderTextColor="#172D13"
                        style={styles.input}
                    />
                </View>

                {/* Email */}
                <View style={styles.inputBox}>
                    <Text style={styles.icon}>✉</Text>
                    <TextInput
                        placeholder="Email Address"
                        placeholderTextColor="#172D13"
                        style={styles.input}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>

                {/* Password */}
                <View style={styles.inputBox}>
                    <Text style={styles.icon}>♙</Text>
                    <TextInput
                        placeholder="Password"
                        placeholderTextColor="#172D13"
                        style={styles.input}
                        secureTextEntry={!showPassword}
                    />
                    <TouchableOpacity
                        onPress={() => setShowPassword(!showPassword)}
                    >
                        <Text style={styles.eye}>◉̸</Text>
                    </TouchableOpacity>
                </View>

                {/* Confirm Password */}
                <View style={styles.inputBox}>
                    <Text style={styles.icon}>♙</Text>
                    <TextInput
                        placeholder="Confirm Password"
                        placeholderTextColor="#172D13"
                        style={styles.input}
                        secureTextEntry={!showConfirm}
                    />
                    <TouchableOpacity
                        onPress={() => setShowConfirm(!showConfirm)}
                    >
                        <Text style={styles.eye}>◉̸</Text>
                    </TouchableOpacity>
                </View>

                {/* Signup Button */}
                <TouchableOpacity style={styles.signupButton}
                    onPress={() => router.replace('/dashboard')}>
                    <Text style={styles.buttonText}>SignUp</Text>
                </TouchableOpacity>

                {/* Login Link */}
                <View style={styles.loginRow}>
                    <Text style={styles.loginText}>
                        Already have an account ?
                    </Text>

                    <TouchableOpacity
                        onPress={() => router.push('/login')}
                    >
                        <Text style={styles.loginLink}> LogIn</Text>
                    </TouchableOpacity>
                </View>

                {/* Bottom Food Image */}
                <Image
                    source={require('../../assets/images/signup.png')}
                    style={styles.bottomImage}
                />

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#D5F0A5',
    },
    content: {
        paddingHorizontal: 22,
        paddingTop: 65,
        paddingBottom: 0,
    },
    header: {
        marginBottom: 85,
    },
    title: {
        fontSize: 38,
        fontWeight: 'bold',
        color: '#245A0B',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 21,
        lineHeight: 30,
        color: '#172D13',
    },
    inputBox: {
        height: 75,
        backgroundColor: '#C9E39B',
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 25,
    },
    icon: {
        fontSize: 30,
        color: '#172D13',
        marginRight: 15,
    },
    input: {
        flex: 1,
        fontSize: 20,
        color: '#172D13',
    },
    eye: {
        fontSize: 25,
        color: '#172D13',
    },
    signupButton: {
        backgroundColor: '#193B05',
        width: '70%',
        height: 78,
        borderRadius: 50,
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 15,
        marginBottom: 65,
    },
    buttonText: {
        fontSize: 27,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    loginRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    loginText: {
        fontSize: 18,
        color: '#193B05',
    },
    loginLink: {
        fontSize: 21,
        color: '#172D13',
        fontWeight: 'bold',
    },
    bottomImage: {
        width: '115%',
        height: 190,
        alignSelf: 'center',
        resizeMode: 'cover',
        borderTopLeftRadius: 180,
        borderTopRightRadius: 180,
        marginTop: 10,
    },
});