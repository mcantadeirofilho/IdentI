import 'package:flutter/material.dart';
import 'screens/welcome_screen.dart';

void main() {
  runApp(IdentiApp());
}

class IdentiApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Identi',
      theme: ThemeData(
        brightness: Brightness.dark,
        primaryColor: Colors.black,
        accentColor: Colors.amber,
        fontFamily: 'Montserrat',
      ),
      home: WelcomeScreen(),
    );
  }
}
class QuizEngine {
  int currentQuestion = 0;
  Map<String, int> scores = {
    'criatividade': 0,
    'estrategia': 0,
    'visao': 0,
    'autonomia': 0,
    'velocidade': 0,
    'empatia': 0,
    'execucao': 0,
    'estrutura': 0,
  };

  void answerQuestion(Map<String, int> traits) {
    traits.forEach((key, value) {
      scores[key] = scores[key]! + value;
    });
    currentQuestion++;
  }

  String getArchetype() {
    final sorted = scores.entries.toList()
      ..sort((a, b) => b.value.compareTo(a.value));
    return sorted.first.key;
  }
}
theme: kIsWeb || Platform.isWindows || Platform.isMacOS
    ? DesktopTheme.theme
    : AppTheme.darkTheme,