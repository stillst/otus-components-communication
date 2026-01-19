import { Injectable, signal } from '@angular/core';
import { Hero } from '../models/hero.model';

@Injectable({
  providedIn: 'root',
})
export class HeroesService {
  private readonly _heroes = signal<Hero[]>([
    {
      id: 1,
      name: 'Супермен',
      power: 'Суперсила',
      description: 'Криптонианин с невероятной силой и способностью летать',
    },
    {
      id: 2,
      name: 'Бэтмен',
      power: 'Интеллект',
      description: 'Гениальный детектив и мастер боевых искусств',
    },
    {
      id: 3,
      name: 'Чудо-женщина',
      power: 'Сила амазонки',
      description: 'Воительница амазонок с божественными способностями',
    },
    { id: 4, name: 'Флэш', power: 'Суперскорость', description: 'Самый быстрый человек на Земле' },
    {
      id: 5,
      name: 'Аквамен',
      power: 'Сила моря',
      description: 'Король Атлантиды, повелитель океанов',
    },
  ]);

  private readonly _favoriteHeroName = signal<string | null>(null);

  readonly heroes = this._heroes.asReadonly();
  readonly favoriteHeroName = this._favoriteHeroName.asReadonly();

  getHeroById(id: number): Hero | undefined {
    return this._heroes().find((h) => h.id === id);
  }

  addHero(hero: Hero): void {
    this._heroes.update((heroes) => [...heroes, hero]);
  }

  setFavoriteHeroName(name: string | null): void {
    this._favoriteHeroName.set(name);
  }
}
