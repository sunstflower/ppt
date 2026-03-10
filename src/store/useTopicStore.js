import { create } from 'zustand'

export const TOPIC_KEYS = {
  PROCESS_MODEL: 'process-model',
  REQUIREMENTS: 'requirements',
  DESIGN: 'design',
  TESTING: 'testing',
}

export const useTopicStore = create((set) => ({
  currentTopic: TOPIC_KEYS.PROCESS_MODEL,
  setCurrentTopic: (topic) => set({ currentTopic: topic }),
}))

