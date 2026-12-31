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

export default function LoginScreen() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >

                {/* Food Image */}
                <Image
                    source={require('../../assets/images/login.png')}
                    style={styles.foodImage}
                />

                {/* Welcome Text */}
                <Text style={styles.title}>Welcome Back !</Text>

                <Text style={styles.subtitle}>
                    Login to continue your
                    {'\n'}smart food journey
                </Text>

                {/* Email */}
                <View style={styles.inputBox}>
                    <Text style={styles.inputIcon}>✉</Text>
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
                    <Text style={styles.inputIcon}>♙</Text>

                    <TextInput
                        placeholder="Password"
                        placeholderTextColor="#172D13"
                        style={styles.input}
                        secureTextEntry={!showPassword}
                    />

                    <TouchableOpacity
                        onPress={() => setShowPassword(!showPassword)}
                    >
                        <Text style={styles.eyeIcon}>
                            {showPassword ? '◉' : '◉̸'}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Forgot Password */}
                <TouchableOpacity style={styles.forgotButton}>
                    <Text style={styles.forgotText}>
                        Forget Password
                    </Text>
                </TouchableOpacity>

                {/* Login Button */}
                <TouchableOpacity
                    style={styles.loginButton}
                    onPress={() => router.replace('/dashboard')}
                >
                    <Text style={styles.loginButtonText}>LogIn</Text>
                </TouchableOpacity>

                {/* Signup */}
                <View style={styles.signupRow}>
                    <Text style={styles.signupText}>
                        Don’t have any account?
                    </Text>

                    <TouchableOpacity
                        onPress={() => router.push('/signup')}
                    >
                        <Text style={styles.signupLink}> SignUp</Text>
                    </TouchableOpacity>
                </View>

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
        paddingTop: 25,
        paddingBottom: 35,
    },
    foodImage: {
        width: '100%',
        height: 205,
        resizeMode: 'cover',
        borderRadius: 3,
    },
    title: {
        fontSize: 38,
        fontWeight: 'bold',
        color: '#245A0B',
        textAlign: 'center',
        marginTop: 22,
    },
    subtitle: {
        fontSize: 21,
        color: '#172D13',
        textAlign: 'center',
        lineHeight: 29,
        marginTop: 10,
        marginBottom: 45,
    },
    inputBox: {
        height: 65,
        backgroundColor: '#C9E39B',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 18,
        marginBottom: 20,
    },
    inputIcon: {
        fontSize: 30,
        color: '#172D13',
        marginRight: 15,
    },
    input: {
        flex: 1,
        fontSize: 21,
        color: '#172D13',
    },
    eyeIcon: {
        fontSize: 27,
        color: '#172D13',
    },
    forgotButton: {
        alignSelf: 'flex-end',
        marginTop: -5,
        marginBottom: 65,
    },
    forgotText: {
        fontSize: 19,
        color: '#172D13',
        textDecorationLine: 'underline',
    },
    loginButton: {
        backgroundColor: '#193B05',
        height: 78,
        width: '72%',
        alignSelf: 'center',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 45,
    },
    loginButtonText: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    signupRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    signupText: {
        fontSize: 19,
        color: '#193B05',
    },
    signupLink: {
        fontSize: 21,
        color: '#172D13',
        fontWeight: 'bold',
    },
});