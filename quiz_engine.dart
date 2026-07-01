class QuizEngine {
  int currentQuestion = 0;
  Map<String, int> scores = {};

  QuizEngine() {
    scores = {
      'criatividade': 0,
      'estrategia': 0,
      'visao': 0,
      'autonomia': 0,
      'velocidade': 0,
      'empatia': 0,
      'execucao': 0,
      'estrutura': 0,
      'inovacao': 0,
      'logica': 0
    };
  }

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