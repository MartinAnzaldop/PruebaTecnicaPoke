import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Pokemon, PokemonListResponse } from '../models/pokemon.model';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private readonly API_BASE_URL = 'https://pokeapi.co/api/v2';
  private readonly CACHE_KEY = 'pokemon_cache';
  private readonly CACHE_DURATION = 30 * 60 * 1000; // 30 minutos

  constructor(private http: HttpClient) {}

  /**
   * Busca un Pokémon por nombre o ID
   */
  searchPokemon(query: string): Observable<Pokemon> {
    // Validación de entrada para prevenir inyección
    const sanitizedQuery = this.sanitizeInput(query);

    if (!sanitizedQuery) {
      return throwError(() => new Error('Búsqueda inválida'));
    }

    // Verificar cache primero
    const cachedPokemon = this.getFromCache(sanitizedQuery);
    if (cachedPokemon) {
      return of(cachedPokemon);
    }

    return this.http.get<Pokemon>(`${this.API_BASE_URL}/pokemon/${sanitizedQuery.toLowerCase()}`).pipe(
      tap(pokemon => this.saveToCache(sanitizedQuery, pokemon)),
      catchError(this.handleError)
    );
  }

  /**
   * Obtiene la lista de Pokémon con paginación
   */
  getPokemonList(limit: number = 20, offset: number = 0): Observable<PokemonListResponse> {
    return this.http.get<PokemonListResponse>(`${this.API_BASE_URL}/pokemon?limit=${limit}&offset=${offset}`).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Obtiene búsquedas recientes del sessionStorage
   */
  getRecentSearches(): string[] {
    try {
      const recent = sessionStorage.getItem('recent_searches');
      return recent ? JSON.parse(recent) : [];
    } catch (error) {
      console.error('Error al obtener búsquedas recientes:', error);
      return [];
    }
  }

  /**
   * Guarda una búsqueda reciente
   */
  saveRecentSearch(query: string): void {
    try {
      const sanitizedQuery = this.sanitizeInput(query);
      if (!sanitizedQuery) return;

      const recent = this.getRecentSearches();
      const filtered = recent.filter(item => item.toLowerCase() !== sanitizedQuery.toLowerCase());
      const updated = [sanitizedQuery, ...filtered].slice(0, 10); // Mantener solo las últimas 10

      sessionStorage.setItem('recent_searches', JSON.stringify(updated));
    } catch (error) {
      console.error('Error al guardar búsqueda reciente:', error);
    }
  }

  /**
   * Limpia el cache
   */
  clearCache(): void {
    try {
      // Limpiar cache de Pokémon
      localStorage.removeItem(this.CACHE_KEY);
      // Limpiar búsquedas recientes
      sessionStorage.removeItem('recent_searches');
    } catch (error) {
      console.error('Error al limpiar cache:', error);
    }
  }

  /**
   * Sanitiza la entrada del usuario para prevenir inyección
   */
  private sanitizeInput(input: string): string {
    if (!input || typeof input !== 'string') {
      return '';
    }

    // Remover caracteres especiales y limitar longitud
    return input.trim()
      .replace(/[<>\"'&]/g, '') // Escapar HTML
      .substring(0, 50); // Limitar longitud
  }

  /**
   * Obtiene datos del cache
   */
  private getFromCache(key: string): Pokemon | null {
    try {
      const cache = localStorage.getItem(this.CACHE_KEY);
      if (!cache) return null;

      const cacheData = JSON.parse(cache);
      const cachedItem = cacheData[key];

      if (cachedItem && Date.now() - cachedItem.timestamp < this.CACHE_DURATION) {
        return cachedItem.data;
      }

      // Limpiar item expirado
      delete cacheData[key];
      localStorage.setItem(this.CACHE_KEY, JSON.stringify(cacheData));
      return null;
    } catch (error) {
      console.error('Error al obtener del cache:', error);
      return null;
    }
  }

  /**
   * Guarda datos en el cache
   */
  private saveToCache(key: string, data: Pokemon): void {
    try {
      const cache = localStorage.getItem(this.CACHE_KEY);
      const cacheData = cache ? JSON.parse(cache) : {};

      cacheData[key] = {
        data,
        timestamp: Date.now()
      };

      // Limpiar cache si es muy grande (más de 50 items)
      const keys = Object.keys(cacheData);
      if (keys.length > 50) {
        const oldestKey = keys.reduce((oldest, current) =>
          cacheData[current].timestamp < cacheData[oldest].timestamp ? current : oldest
        );
        delete cacheData[oldestKey];
      }

      localStorage.setItem(this.CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
      console.error('Error al guardar en cache:', error);
    }
  }

  /**
   * Maneja errores de HTTP
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Ocurrió un error inesperado';

    if (error.error instanceof ErrorEvent) {
      // Error del cliente
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Error del servidor
      switch (error.status) {
        case 404:
          errorMessage = 'Pokémon no encontrado';
          break;
        case 429:
          errorMessage = 'Demasiadas solicitudes. Intenta de nuevo en unos minutos';
          break;
        case 500:
          errorMessage = 'Error interno del servidor';
          break;
        default:
          errorMessage = `Error ${error.status}: ${error.message}`;
      }
    }

    return throwError(() => new Error(errorMessage));
  }
}
