import { describe, expect, it } from 'vitest';
import type { Category, Genre } from '../models';
import { getGenresFromCategory } from './index';

describe('getGenresFromCategory', () => {
  it('returns only genres associated with the selected category', () => {
    const category: Category = {
      id: 'category-1',
      name: 'Action',
      description: '',
      is_active: true,
      created_at: '',
      updated_at: '',
      deleted_at: null,
    };
    const matchingGenre: Genre = {
      id: 'genre-1',
      name: 'Adventure',
      is_active: 1,
      categories: [category],
      created_at: '',
      updated_at: '',
      deleted_at: null,
    };
    const unrelatedGenre: Genre = {
      ...matchingGenre,
      id: 'genre-2',
      categories: [],
    };

    expect(
      getGenresFromCategory([matchingGenre, unrelatedGenre], category),
    ).toEqual([matchingGenre]);
  });
});
