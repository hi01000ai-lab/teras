
import { ReactNode } from 'react';

export interface Character {
  id: number;
  name: string;
  title: string;
  fact: string;
  skill: string;
  spicy: number;
  power: number;
  icon: ReactNode;
  monsterName: string;   // 괴물 이름
  monsterEmoji: string;  // 괴물 이모지
  monsterColor: string;  // 배경 그라데이션 컬러
  analysis: {
    threatAssessment: string;
    hiddenWeakness: string;
    recommendedCounter: string;
  };
}

export type SpicinessLevel = 0 | 1 | 2 | 3 | 4 | 5;
