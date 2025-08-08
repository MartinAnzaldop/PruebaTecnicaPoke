import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PokemonService } from '../../services/pokemon.service';
import { Pokemon } from '../../models/pokemon.model';

@Component({
  selector: 'app-pokemon-search',
  templateUrl: './pokemon-search.component.html',
  styleUrls: ['./pokemon-search.component.css']
})
export class PokemonSearchComponent implements OnInit {
  searchForm: FormGroup;
  pokemon: Pokemon | null = null;
  loading = false;
  error: string | null = null;
  recentSearches: string[] = [];

  constructor(
    private fb: FormBuilder,
    private pokemonService: PokemonService
  ) {
    this.searchForm = this.fb.group({
      searchQuery: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(50)]]
    });
  }

  ngOnInit(): void {
    this.loadRecentSearches();
  }

  /**
   * Realiza la búsqueda del Pokémon
   */
  searchPokemon(): void {
    if (this.searchForm.invalid) {
      return;
    }

    const query = this.searchForm.get('searchQuery')?.value;
    if (!query) {
      return;
    }

    this.loading = true;
    this.error = null;
    this.pokemon = null;

    this.pokemonService.searchPokemon(query).subscribe({
      next: (pokemon) => {
        this.pokemon = pokemon;
        this.pokemonService.saveRecentSearch(query);
        this.loadRecentSearches();
        this.loading = false;
      },
      error: (error) => {
        this.error = error.message;
        this.loading = false;
      }
    });
  }

  /**
   * Busca un Pokémon desde las búsquedas recientes
   */
  searchFromRecent(query: string): void {
    this.searchForm.patchValue({ searchQuery: query });
    this.searchPokemon();
  }

  /**
   * Carga las búsquedas recientes
   */
  loadRecentSearches(): void {
    this.recentSearches = this.pokemonService.getRecentSearches();
  }

  /**
   * Limpia el cache
   */
  clearCache(): void {
    this.pokemonService.clearCache();
    this.loadRecentSearches(); // Recargar búsquedas recientes
    alert('Cache limpiado correctamente');
  }

  /**
   * Obtiene el color del tipo de Pokémon
   */
  getTypeColor(type: string): string {
    const typeColors: { [key: string]: string } = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC'
    };
    return typeColors[type] || '#777';
  }

  /**
   * Formatea el nombre del Pokémon
   */
  formatName(name: string): string {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  /**
   * Formatea el nombre de la estadística
   */
  formatStatName(statName: string): string {
    const statNames: { [key: string]: string } = {
      'hp': 'HP',
      'attack': 'Ataque',
      'defense': 'Defensa',
      'special-attack': 'Ataque Especial',
      'special-defense': 'Defensa Especial',
      'speed': 'Velocidad'
    };
    return statNames[statName] || statName;
  }
}
