import { changeLanguage as changeAppLanguage } from '@/plugins/fluent';
import { computed, watch } from 'vue';
import { SupportedLanguage } from '../constants/supported-language';
import { useAppStorage } from './use-app-storage';

const language = useAppStorage<SupportedLanguage>('lang', SupportedLanguage.EN, { prefix: '' });

// Immediate so the language saved on a previous visit is restored on startup.
watch(language, (lang) => changeAppLanguage(lang), { immediate: true });

export const useLanguage = () => {
  function changeLanguage(lang: SupportedLanguage) {
    language.value = lang;
  }

  const currentLanguage = computed(() => language.value);

  return {
    changeLanguage,
    currentLanguage,
  };
};
