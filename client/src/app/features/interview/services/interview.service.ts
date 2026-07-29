import { Injectable, signal } from '@angular/core';
import {
  InterviewStep,
  InterviewConfig,
  InterviewQuestion,
  TranscriptMessage,
  SessionMetrics,
} from '../interfaces/interview.models';

@Injectable({
  providedIn: 'root',
})
export class InterviewService {
  public currentStep = signal<InterviewStep>('SETUP');

  public config = signal<InterviewConfig>({
    company: 'Google',
    role: 'Software Engineer',
    experience: 'Entry Level (0-2 yrs)',
    difficulty: 'Hard',
    type: 'Technical',
    durationMinutes: 45,
    language: 'English',
    resumeFileId: 'res_001',
    questionCount: 5,
    communicationStyle: 'Professional',
  });

  public questions = signal<InterviewQuestion[]>([
    {
      id: 'q_1',
      index: 1,
      category: 'System Design & Distributed Caching',
      title: 'Scalable Distributed Rate Limiter Design',
      description: 'Design a distributed rate limiter for a multi-region e-commerce API handling 100,000 requests per second. Explain how you prevent race conditions, choose between Redis Token Bucket vs Leaky Bucket algorithms, and handle cache fallback.',
      keyTopics: ['Redis Token Bucket', 'Distributed Locks / Lua Scripting', 'API Gateway Integration', 'Sliding Window Log'],
      expectedPoints: ['Define throughput requirements & burst capacity', 'Explain Redis atomic operations or Lua scripts', 'Discuss multi-region latency & consistency trade-offs'],
    },
    {
      id: 'q_2',
      index: 2,
      category: 'Node.js & Concurrency',
      title: 'Event Loop & Non-Blocking I/O Deep Dive',
      description: 'Explain how Node.js handles 50,000 concurrent WebSocket connections using single-threaded Event Loop architecture (Libuv pool, microtasks vs macrotasks queue priorities).',
      keyTopics: ['Libuv Thread Pool', 'process.nextTick vs Promise.then', 'CPU-Bound Task Offloading (Worker Threads)'],
      expectedPoints: ['Detail the 6 Event Loop phases', 'Differentiate microtasks from macrotasks', 'Describe Worker Threads offloading strategy'],
    },
    {
      id: 'q_3',
      index: 3,
      category: 'Database Architecture',
      title: 'MongoDB Indexing & Sharding at Scale',
      description: 'Your MongoDB cluster is experiencing high query latency on a 500M document collection. How do you design Compound Compound Indexes vs Hash Sharding key selection?',
      keyTopics: ['B-Tree Index Scans', 'Shard Key Cardinality & Monotonic Keys', 'Write Concern vs Read Preference'],
      expectedPoints: ['Explain query explain() plan analysis', 'Select chunk splitting shard key criteria', 'Manage secondary node read lag'],
    },
    {
      id: 'q_4',
      index: 4,
      category: 'Data Structures & Algorithms',
      title: 'LRU Cache Implementation with O(1) Operations',
      description: 'Walk through how you would implement a custom Least Recently Used (LRU) Cache data structure supporting get(key) and put(key, value) in strict O(1) time complexity.',
      keyTopics: ['Doubly Linked List + HashMap Pattern', 'Node eviction pointer manipulation', 'Thread safety locks'],
      expectedPoints: ['Combine Hash Table with Doubly Linked List', 'Detail O(1) node insertion & deletion logic'],
    },
    {
      id: 'q_5',
      index: 5,
      category: 'Behavioral STAR Method',
      title: 'Handling Technical Disagreement with Senior Architects',
      description: 'Describe a scenario where you strongly disagreed with a senior software architect on a microservices migration or database schema design decision. How did you advocate for your solution using data?',
      keyTopics: ['STAR Method Framework', 'Data-driven benchmarking', 'Stakeholder alignment & empathy'],
      expectedPoints: ['Structure answer in Situation, Task, Action, Result', 'Focus on constructive resolution and metrics'],
    },
  ]);

  public activeQuestionIndex = signal<number>(0);

  public transcripts = signal<TranscriptMessage[]>([
    {
      id: 't_1',
      sender: 'AI_INTERVIEWER',
      speakerName: 'Spirit AI Evaluator (Google Panel)',
      avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=SpiritEvaluator',
      text: 'Hello Abhiram! Welcome to your Google L4 System Design & Technical Mock Session. I will present 5 real-world architectural challenges today. Let us begin with Question 1 on Distributed Rate Limiting.',
      timestamp: '10:00 AM',
    },
  ]);

  public metrics = signal<SessionMetrics>({
    completionPercentage: 20,
    questionsTotal: 5,
    currentQuestionIndex: 1,
    confidenceScore: 92,
    fillerWordsCount: 1,
    speakingTimeSeconds: 145,
  });

  public timeRemainingSeconds = signal<number>(2700); // 45:00
  public isMicMuted = signal<boolean>(false);
  public isCameraOff = signal<boolean>(false);
  private timerInterval?: any;

  setStep(step: InterviewStep): void {
    this.currentStep.set(step);
    if (step === 'LIVE') {
      this.startTimer();
    } else {
      this.stopTimer();
    }
  }

  startTimer(): void {
    this.stopTimer();
    this.timerInterval = setInterval(() => {
      if (this.timeRemainingSeconds() > 0) {
        this.timeRemainingSeconds.update((t) => t - 1);
      }
    }, 1000);
  }

  stopTimer(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }

  nextQuestion(): void {
    const nextIdx = this.activeQuestionIndex() + 1;
    if (nextIdx < this.questions().length) {
      this.activeQuestionIndex.set(nextIdx);
      const q = this.questions()[nextIdx];

      this.metrics.update((m) => ({
        ...m,
        currentQuestionIndex: nextIdx + 1,
        completionPercentage: Math.round(((nextIdx + 1) / this.questions().length) * 100),
      }));

      // Add AI Question prompt to transcript
      this.transcripts.update((list) => [
        ...list,
        {
          id: 't_' + Date.now(),
          sender: 'AI_INTERVIEWER',
          speakerName: 'Spirit AI Evaluator',
          text: `Great explanation on the previous problem! Moving on to Question ${nextIdx + 1}: ${q.title}. ${q.description}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  }

  addCandidateSpeech(text: string): void {
    this.transcripts.update((list) => [
      ...list,
      {
        id: 't_' + Date.now(),
        sender: 'CANDIDATE',
        speakerName: 'Abhiram (Candidate)',
        text: text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }

  toggleMic(): void {
    this.isMicMuted.update((val) => !val);
  }

  toggleCamera(): void {
    this.isCameraOff.update((val) => !val);
  }
}
