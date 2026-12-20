import './training';
import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Color } from '../enums/Color';
import './collection';
import { CommonModule } from '@angular/common'; // Нужен для работы пайпа | date
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
  companyName: string = 'Р У М Т И Б Е Т';

  isLoading = signal(true);

  currentTime = signal(new Date());
  private timerId: any;

  liveText = '';

  showTimer = true;


  toggleWidget(): void {
    this.showTimer = !this.showTimer;
  }





  count = 0;

  increment(): void {
    this.count++;
  }

  decrement(): void {
    if (this.count > 0) {
      this.count--;
    }
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.isLoading.set(false); // <-- через 2 сек переключит экран
    }, 2000);


     this.timerId = setInterval(() => {
      this.currentTime.set(new Date()); // <-- обновляет время каждую секунду
    }, 1000);
  }


  ngOnDestroy(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }


  isMainColor(color: Color): boolean {
    return color === Color.RED || color === Color.GREEN || color === Color.BLUE;
  }

  saveLastVisitDate(): void {
    const lastTimeVisit: string = new Date().toLocaleString();
    localStorage.setItem('lastTimeVisit', lastTimeVisit);
  }

  setNumberVisits(): void {
    const savedCount: string | null = localStorage.getItem('visitCount');
    const currentCount: number = (Number(savedCount) || 0) + 1;
    localStorage.setItem('visitCount', String(currentCount));
    console.log('visitCount', currentCount);
  }
    
  features = [
    {
      id: 1,
      icon: 'images/icon_peoples.png',
      alt: 'icon peoples',
      title: 'Опытный гид',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    },
    {
      id: 2,
      icon: 'images/icon_shield.png',
      alt: 'icon shield',
      title: 'Безопасный поход',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    },
    {
      id: 3,
      icon: 'images/icon_mark.png',
      alt: 'icon mark',
      title: 'Лояльные цены',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    }
  ];

  selectedLocation = '';
  tourDate = '';
  participants = '';


}
