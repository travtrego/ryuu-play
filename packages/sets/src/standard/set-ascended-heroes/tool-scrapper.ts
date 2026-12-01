import { ToolScrapper } from '../set-black-and-white/tool-scrapper';

// Ascended Heroes 212/217 has the same effect as Tool Scrapper (Dragons
// Exalted). A Pokémon can have only 1 Pokémon Tool attached in today's game,
// so "up to 2 Pokémon Tools" is "up to 2 Pokémon with a Tool", which is how the
// shared effect chooses them.
export class ToolScrapperASC extends ToolScrapper {
  public set: string = 'ASC';

  public name: string = 'Tool Scrapper';

  public fullName: string = 'Tool Scrapper ASC';

  public text: string =
    'Choose up to 2 Pokémon Tools attached to Pokémon (yours or your opponent\'s) and discard them.';
}
