import { projects } from './projects.js';
import { relicArticles } from './wiki/reliquified-goety.js';
import { christmasArticles } from './wiki/reliquified-christmas.js';
import { vampirismArticles } from './wiki/reliquified-vampirism.js';
import { backpackArticles } from './wiki/backpack.js';
import { cinematicArticles } from './wiki/cinematic.js';
import { frameFixArticles } from './wiki/relics-frame-fix.js';

export const wikiData = {
  mods: [
  {
    "id": "reliquified",
    "name": "Reliquified Goety",
    "repo": "reliquified-goety",
    "kind": "relic",
    "icon": "https://cdn.modrinth.com/data/406HdE7Y/5f06a072d9cd00b90a8e5ed46bab364dfcc5a6ca.gif",
    "initial": "RG",
    "version": "0.7 · 1.21.1 · NeoForge",
    "desc": [
      "Eleven relics, their abilities, rank bonuses and loot locations.",
      "11 реликвий, их способности, бонусы рангов и места добычи."
    ]
  },
  {
    "id": "reliquified-christmas",
    "name": "Reliquified Christmas",
    "repo": "Reliquified-Christmas",
    "kind": "relic",
    "icon": "assets/christmas/project-logo.gif",
    "initial": "RC",
    "version": "1.21.1 · NeoForge",
    "desc": [
      "Eight festive relics, their abilities and where to find them.",
      "Восемь праздничных реликвий, их способности и места добычи."
    ]
  },
  {
    "id": "reliquified-vampirism",
    "name": "Reliquified Vampirism",
    "repo": "Reliquified-Vampirism",
    "kind": "relic",
    "icon": "assets/relics/vampirism.gif",
    "initial": "RV",
    "version": "1.21.1 · NeoForge",
    "desc": [
      "Choose your faction in Vampirism, equip a relic in its Curios slot and research its ability in Relics. Each faction has two relics.",
      "Выберите фракцию в Vampirism, наденьте реликвию в подходящий слот Curios и изучите её способность в Relics. У каждой фракции две реликвии."
    ]
  },
  {
    "id": "relics-frame-fix",
    "name": "Relics: Frame Fix",
    "icon": projects.find(p => p.id === 'relics-frame-fix').icon,
    "initial": "RF",
    "version": "1.21.1 · NeoForge",
    "desc": [
      "Installation and compatibility with Relics and GeckoLib.",
      "Установка и совместимость с Relics и GeckoLib."
    ]
  },
  {
    "id": "backpacks",
    "name": "A Just a Backpack",
    "repo": "just-a-backpack",
    "icon": "https://media.forgecdn.net/avatars/thumbnails/2240/412/256/256/639312032688911453.png",
    "initial": "AB",
    "version": "1.21.1 / 26.3",
    "desc": [
      "Storage, styles and custom Blockbench models.",
      "Хранение, стили и собственные модели Blockbench."
    ]
  },
  {
    "id": "cinematic",
    "name": "NEO’s Cinematic API",
    "repo": "Neos-Cinematic-API",
    "icon": "https://media.forgecdn.net/avatars/thumbnails/2229/926/256/256/639309089367994059.png",
    "initial": "NC",
    "version": "1.21.1 · NeoForge",
    "desc": [
      "Java integration, scenes, actors and camera.",
      "Java-интеграция, сцены, актёры и камера."
    ]
  }
],
  articles: [...relicArticles, ...christmasArticles, ...vampirismArticles, ...frameFixArticles, ...backpackArticles, ...cinematicArticles]
};
