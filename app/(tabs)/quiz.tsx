import { useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cssInterop } from 'nativewind';
import { ChevronLeft, RotateCcw } from 'lucide-react-native';
import { useAuthStore } from '../../stores/authStore';
import { useHobbyStore } from '../../stores/hobbyStore';
import { useQuizStore } from '../../stores/quizStore';
import { checkAndAwardBadges } from '../../lib/badges';
import { capture } from '../../lib/posthog';
import { QUIZ_QUESTIONS } from '../../constants/quiz';
import QuizProgress from '../../components/quiz/QuizProgress';
import QuizCard from '../../components/quiz/QuizCard';
import HobbyCard from '../../components/hobby/HobbyCard';
import type { QuizAnswers } from '../../types';

cssInterop(SafeAreaView, { className: 'style' });

export default function QuizScreen() {
  const { profile } = useAuthStore();
  const { hobbies, savedHobbies, fetchHobbies, saveHobby, fetchSavedHobbies } = useHobbyStore();
  const {
    view,
    currentStep,
    answers,
    results,
    setAnswer,
    nextStep,
    prevStep,
    computeResults,
    showResults,
    saveResults,
    reset,
  } = useQuizStore();

  const hasStarted = useRef(false);

  useEffect(() => {
    if (hobbies.length === 0) fetchHobbies();
  }, []);

  useEffect(() => {
    if (!hasStarted.current) {
      hasStarted.current = true;
      capture('quiz_started');
    }
  }, []);

  useEffect(() => {
    if (view === 'loading') {
      const timer = setTimeout(() => {
        computeResults(hobbies);
        capture('quiz_completed', { matched_count: results.length });
        if (profile?.id) saveResults(profile.id);
      }, 1400);
      return () => clearTimeout(timer);
    }
  }, [view, hobbies]);

  function handleSelect(value: string) {
    const question = QUIZ_QUESTIONS[currentStep];
    setAnswer(question.id as keyof QuizAnswers, value);

    const isLast = currentStep === QUIZ_QUESTIONS.length - 1;
    setTimeout(() => {
      if (isLast) showResults();
      else nextStep();
    }, 200);
  }

  async function handleSave(hobbyId: string) {
    if (!profile?.id) return;
    await saveHobby(profile.id, hobbyId);
    await fetchSavedHobbies(profile.id);
    capture('quiz_result_saved', { hobby_id: hobbyId });

    const newCount = savedHobbies.length + 1;
    await Promise.all([
      checkAndAwardBadges(profile.id, 'first_save'),
      checkAndAwardBadges(profile.id, 'hobby_count', newCount),
    ]);
  }

  function handleRetake() {
    hasStarted.current = false;
    reset();
    capture('quiz_started');
    hasStarted.current = true;
  }

  const savedIds = new Set(savedHobbies.map((sh) => sh.hobby_id));

  if (view === 'loading') {
    return (
      <SafeAreaView className="flex-1 bg-brand-page items-center justify-center gap-4">
        <ActivityIndicator size="large" color="#1A3C2E" />
        <Text className="text-base font-bold text-brand-dark tracking-tight">
          Finding your matches…
        </Text>
        <Text className="text-sm text-brand-ghost">Crunching your answers</Text>
      </SafeAreaView>
    );
  }

  if (view === 'results') {
    return (
      <SafeAreaView className="flex-1 bg-brand-page">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-5 pt-7 pb-5">
            <Text className="text-3xl font-extrabold text-brand-dark tracking-tight mb-1">
              Your matches
            </Text>
            <Text className="text-sm text-brand-ghost">
              {results.length} {results.length === 1 ? 'hobby' : 'hobbies'} matched your answers
            </Text>
          </View>

          <View className="px-5">
            {results.length === 0 ? (
              <View className="py-12 items-center gap-2">
                <Text className="text-brand-dark font-bold text-base">No matches found</Text>
                <Text className="text-brand-ghost text-sm text-center">
                  Try the Explore tab to browse all hobbies.
                </Text>
              </View>
            ) : (
              results.map((hobby) => (
                <HobbyCard
                  key={hobby.id}
                  hobby={hobby}
                  isSaved={savedIds.has(hobby.id)}
                  onSave={savedIds.has(hobby.id) ? undefined : handleSave}
                />
              ))
            )}
          </View>

          <View className="px-5 pt-4">
            <TouchableOpacity
              onPress={handleRetake}
              className="flex-row items-center justify-center gap-2 py-3.5 rounded-2xl border border-brand-mist bg-white"
              activeOpacity={0.7}
            >
              <RotateCcw size={15} color="#7F9E84" strokeWidth={2} />
              <Text className="text-xs font-bold text-brand-ghost tracking-widest uppercase">
                Retake quiz
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const question = QUIZ_QUESTIONS[currentStep];
  const selectedValue = answers[question.id as keyof QuizAnswers];

  return (
    <SafeAreaView className="flex-1 bg-brand-page">
      <View className="flex-row items-center px-3 pt-2">
        <TouchableOpacity
          onPress={currentStep === 0 ? undefined : prevStep}
          className={`w-10 h-10 rounded-full items-center justify-center ${
            currentStep === 0 ? 'opacity-0' : 'bg-white border border-brand-mist'
          }`}
          disabled={currentStep === 0}
          activeOpacity={0.7}
        >
          <ChevronLeft size={20} color="#1A3C2E" strokeWidth={2} />
        </TouchableOpacity>
        <View className="flex-1">
          <QuizProgress current={currentStep + 1} total={QUIZ_QUESTIONS.length} />
        </View>
      </View>

      <QuizCard
        question={question}
        selectedValue={selectedValue}
        onSelect={handleSelect}
      />
    </SafeAreaView>
  );
}
