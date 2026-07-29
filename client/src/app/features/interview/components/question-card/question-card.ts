import { Component, Input, OnChanges, SimpleChanges, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterviewQuestion } from '../../interfaces/interview.models';

@Component({
  selector: 'app-question-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './question-card.html',
  styleUrl: './question-card.css',
})
export class QuestionCard implements OnChanges {
  @Input() question!: InterviewQuestion;

  public displayedText = signal<string>('');
  public isTyping = signal<boolean>(false);
  public isNotesOpen = signal<boolean>(false);
  public notesText = signal<string>('');
  private typingInterval?: any;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['question'] && this.question) {
      this.startTypingAnimation(this.question.description);
    }
  }

  private startTypingAnimation(fullText: string): void {
    if (this.typingInterval) {
      clearInterval(this.typingInterval);
    }

    this.displayedText.set('');
    this.isTyping.set(true);

    let charIdx = 0;
    this.typingInterval = setInterval(() => {
      if (charIdx < fullText.length) {
        this.displayedText.update((text) => text + fullText[charIdx]);
        charIdx++;
      } else {
        this.isTyping.set(false);
        clearInterval(this.typingInterval);
      }
    }, 15);
  }
}
