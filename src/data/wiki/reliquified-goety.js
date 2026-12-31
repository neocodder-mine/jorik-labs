export const relicArticles = [
  {
    "mod": "reliquified",
    "id": "boots_of_swiftness",
    "title": [
      "Boots of Swiftness",
      "Сапоги стремительности"
    ],
    "desc": [
      "Curios feet · relicgoety:boots_of_swiftness",
      "Curios: ноги · relicgoety:boots_of_swiftness"
    ],
    "sections": [
      {
        "title": [
          "Ability and use",
          "Способности и применение"
        ],
        "body": [
          "<p>Speed increases movement speed. Sky Walking unlocks at relic level 5: step off a ledge to walk on air, sneak to descend, then slow falling begins when the time expires. Cooldown: 5 seconds; land before starting again.</p>",
          "<p>Скорость увеличивает скорость движения. На 5-м уровне открывается хождение по воздуху: сойдите с края блока, приседайте для спуска; по истечении времени включается медленное падение. Откат 5 сек., перед новым проходом нужна опора.</p>"
        ]
      },
      {
        "title": [
          "Experience",
          "Опыт"
        ],
        "body": [
          "<p>1 relic XP for a second spent moving at least 2 blocks on foot.</p>",
          "<p>1 XP реликвии за секунду, в которую пройдено не менее 2 блоков пешком.</p>"
        ]
      },
      {
        "title": [
          "Where to find",
          "Где найти"
        ],
        "body": [
          "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/shrine_loot</code></li><li><code>goety:chests/shrine_treasure</code></li><li><code>goety:chests/wind_shrine_vault</code></li></ul>",
          "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/shrine_loot</code></li><li><code>goety:chests/shrine_treasure</code></li><li><code>goety:chests/wind_shrine_vault</code></li></ul>"
        ]
      }
    ],
    "group": "relics",
    "icon": "assets/relics/boots_of_swiftness.png",
    "progression": {
      "levelContributions": 1,
      "maxRank": 5,
      "initial": 10,
      "factor": 0.24,
      "abilities": [
        {
          "card": "abilities/boots_of_swiftness/attunement",
          "research": {
            "coordinates": [[3, 21], [8, 18], [10, 10], [16, 11], [14, 17], [12, 21], [5, 23], [16, 23], [20, 19]],
            "edges": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [5, 7], [7, 8]]
          },
          "name": [
            "Speed",
            "Скорость"
          ],
          "stats": [
            {
              "label": [
                "Movement speed",
                "Скорость движения"
              ],
              "first": 16,
              "best": 24,
              "target": 50,
              "unit": "%"
            }
          ],
          "requiredLevel": 0,
          "modifiers": [
            {
              "rank": 1,
              "text": [
                "Soul sand and honey blocks no longer slow the wearer while walking or running.",
                "Песок душ и блоки мёда больше не замедляют владельца при ходьбе и беге."
              ]
            },
            {
              "rank": 3,
              "text": [
                "Sprint for 5 seconds to gain a 25% chance to dodge the next attack. A successful dodge starts a 15-second cooldown.",
                "После 5 сек. непрерывного бега с вероятностью 25% уклоняетесь от следующей атаки. После успешного уклонения перезарядка длится 15 сек."
              ]
            }
          ],
          "description": [
            "Increases movement speed by {0}.",
            "Увеличивает скорость передвижения на {0}."
          ],
          "experience": [
            "+1 relic XP per second when moving at least 2 blocks on foot.",
            "+1 XP реликвии за секунду, в которую пройдено не менее 2 блоков пешком."
          ]
        },
        {
          "card": "abilities/boots_of_swiftness/slow_falling",
          "research": {
            "coordinates": [[5, 26], [8, 20], [13, 19], [11, 22], [6, 14], [10, 9], [14, 10], [17, 5]],
            "edges": [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 4], [6, 7]]
          },
          "name": [
            "Sky Walking",
            "Хождение по небесам"
          ],
          "stats": [
            {
              "label": [
                "Duration",
                "Длительность"
              ],
              "first": 6,
              "best": 10,
              "target": 30,
              "unit": "s"
            }
          ],
          "requiredLevel": 5,
          "modifiers": [
            {
              "rank": 5,
              "text": [
                "Jump while walking on air to gain height. Each jump costs 3 seconds of remaining air time and has a 5-second cooldown.",
                "Прыжок во время хождения по воздуху расходует 3 сек. оставшегося времени. Между прыжками должно пройти 5 сек."
              ]
            }
          ],
          "description": [
            "Step off a block to walk on air for up to {0}. Sneak to descend. When time expires, slow falling begins. Cooldown: 5 seconds; land before starting again.",
            "Сойдите с блока, чтобы ходить по воздуху до {0}. Shift позволяет опуститься. После окончания времени начинается медленное падение. Перезарядка длится 5 секунд. Для повторного применения нужна опора."
          ],
          "experience": null
        }
      ]
    },
    "summary": [
      "Run faster and walk across the air.",
      "Бегите быстрее и ходите по воздуху."
    ],
    "accent": "#65a8ec",
    "lootChance": "15%",
    "loot": [
      "Wind Shrines",
      "Святилища ветра"
    ]
  },
  {
    "mod": "reliquified",
    "id": "corrupted_seeds",
    "title": [
      "Corrupted Seeds",
      "Порченные семена"
    ],
    "desc": [
      "Hand · relicgoety:corrupted_seeds",
      "В руке · relicgoety:corrupted_seeds"
    ],
    "sections": [
      {
        "title": [
          "Ability and use",
          "Способности и применение"
        ],
        "body": [
          "<p>Right-click to throw the pouch. On impact it creates Poison I cloud and returns to your inventory. Cooldown: 30 seconds from throw. Rank 5 grants immunity to your own cloud.</p>",
          "<p>ПКМ бросает мешочек: при попадании возникает облако Яда I, а мешочек возвращается в инвентарь. Откат 30 сек. с броска. На 5-м ранге открывается иммунитет к собственному облаку.</p>"
        ]
      },
      {
        "title": [
          "Experience",
          "Опыт"
        ],
        "body": [
          "<p>12 relic XP per spawned cloud.</p>",
          "<p>12 XP за создание облака.</p>"
        ]
      },
      {
        "title": [
          "Where to find",
          "Где найти"
        ],
        "body": [
          "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/shack_loot</code></li><li><code>goety:chests/shack_basement</code></li><li><code>goety:chests/shack_treasure</code></li></ul>",
          "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/shack_loot</code></li><li><code>goety:chests/shack_basement</code></li><li><code>goety:chests/shack_treasure</code></li></ul>"
        ]
      }
    ],
    "group": "relics",
    "icon": "assets/relics/corrupted_seeds.png",
    "progression": {
      "maxRank": 5,
      "initial": 10,
      "factor": 0.24,
      "abilities": [
        {
          "card": "abilities/corrupted_seeds/attunement",
          "research": {
            "coordinates": [[9, 22], [13, 22], [10, 26], [12, 26], [15, 19], [7, 19], [7, 26], [15, 26]],
            "edges": [[6, 0], [5, 0], [4, 1], [1, 7], [3, 2]]
          },
          "name": [
            "Poison Cloud",
            "Ядовитое облако"
          ],
          "stats": [
            {
              "label": [
                "Duration",
                "Длительность"
              ],
              "first": 7,
              "best": 9,
              "target": 15,
              "unit": "s"
            }
          ],
          "requiredLevel": 0,
          "modifiers": [
            {
              "rank": 1,
              "text": [
                "The cloud inflicts Slowness I. The effect lasts for 2 more seconds after leaving the cloud.",
                "Облако накладывает Замедление I. После выхода из облака эффект сохраняется ещё 2 сек."
              ]
            },
            {
              "rank": 3,
              "text": [
                "When a poisoned target dies in the original cloud, a new poison cloud forms for 5 seconds in a 2-block radius. Up to 3 extra clouds can form per throw. They cannot spread further.",
                "Смерть отравленной цели внутри основного облака создаёт ядовитое облако радиусом 2 блока на 5 сек. До 3 дополнительных облаков за бросок. Они не распространяют заражение дальше."
              ]
            },
            {
              "rank": 5,
              "text": [
                "The cloud does not poison the thrower.",
                "Облако не отравляет бросившего мешочек игрока."
              ]
            }
          ],
          "description": [
            "Right-click to throw the reusable pouch. On impact it creates a Poison I cloud lasting {0} and returns to your inventory. Cooldown: 30 seconds from the throw.",
            "Бросьте мешочек ПКМ. При попадании создаётся облако Яда I на {0}, а мешочек возвращается в инвентарь. Откат: 30 сек. с момента броска."
          ],
          "experience": [
            "+12 relic XP for creating a poison cloud.",
            "+12 XP реликвии за создание облака яда."
          ]
        }
      ]
    },
    "summary": [
      "Throw a reusable pouch that releases poison.",
      "Бросайте многоразовый мешочек с ядовитым облаком."
    ],
    "accent": "#b8d549",
    "lootChance": "15%",
    "loot": [
      "Blighted Shacks",
      "Осквернённые хижины"
    ]
  },
  {
    "mod": "reliquified",
    "id": "soul_healer",
    "title": [
      "Soul Healer",
      "Исцелитель душ"
    ],
    "desc": [
      "Curios necklace · relicgoety:soul_healer",
      "Curios: ожерелье · relicgoety:soul_healer"
    ],
    "sections": [
      {
        "title": [
          "Ability and use",
          "Способности и применение"
        ],
        "body": [
          "<p>At half health or less, Soul Healer automatically heals its wearer. A full activation costs 100 souls. Rank 5 allows partial healing with 25–99 souls. The cooldown is 40 seconds.</p>",
          "<p>При половине здоровья и ниже амулет автоматически лечит носителя за 100 душ. На V ранге при запасе от 25 до 99 душ доступно частичное исцеление. Перезарядка длится 40 секунд.</p>"
        ]
      },
      {
        "title": [
          "Experience",
          "Опыт"
        ],
        "body": [
          "<p>16 relic XP for successful healing.</p>",
          "<p>16 XP за успешное лечение.</p>"
        ]
      },
      {
        "title": [
          "Where to find",
          "Где найти"
        ],
        "body": [
          "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/ruined_monastery_loot</code></li><li><code>goety:chests/ruined_monastery_alchemy</code></li></ul>",
          "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/ruined_monastery_loot</code></li><li><code>goety:chests/ruined_monastery_alchemy</code></li></ul>"
        ]
      }
    ],
    "group": "relics",
    "icon": "assets/relics/soul_healer.png",
    "progression": {
      "maxRank": 5,
      "initial": 10,
      "factor": 0.24,
      "abilities": [
        {
          "card": "abilities/soul_healer/attunement",
          "research": {
            "coordinates": [[7, 9], [14, 9], [11, 18], [5, 13], [16, 13], [10, 11]],
            "edges": [[0, 3], [1, 4], [0, 5], [5, 1], [3, 2], [2, 4]]
          },
          "name": [
            "Soul Healing",
            "Исцеление душой"
          ],
          "stats": [
            {
              "label": [
                "Health restored",
                "Восстановление здоровья"
              ],
              "first": 7,
              "best": 9,
              "target": 16,
              "unit": "HP"
            }
          ],
          "requiredLevel": 0,
          "modifiers": [
            {
              "rank": 1,
              "text": [
                "Healing removes one random active effect from the wearer among Poison, Wither, Weakness and Slowness.",
                "После исцеления снимает один случайный эффект из действующих на владельца — отравление, иссушение, слабость или замедление."
              ]
            },
            {
              "rank": 3,
              "text": [
                "Excess healing grants up to 4 absorption points for 15 seconds.",
                "Избыточное исцеление даёт до 4 ед. поглощения на 15 сек."
              ]
            },
            {
              "rank": 5,
              "text": [
                "With 25 to 99 souls, spends all remaining souls to heal in proportion to the amount spent. The cooldown stays the same.",
                "При запасе от 25 до 99 душ расходует их все и лечит пропорционально расходу. Перезарядка остаётся прежней."
              ]
            }
          ],
          "description": [
            "At half health or less, restore {0} to yourself. A full heal costs 100 souls. The cooldown is 40 seconds. At rank 5, you can also spend 25–99 souls for a smaller heal.",
            "Если осталось не больше половины здоровья, вы восстанавливаете {0}. Полное срабатывание стоит 100 душ. Перезарядка длится 40 секунд. На V ранге запас от 25 до 99 душ даёт частичное исцеление."
          ],
          "experience": [
            "+16 relic XP for successful healing.",
            "+16 XP реликвии за успешное лечение."
          ]
        }
      ]
    },
    "summary": [
      "Trade stored souls for emergency healing.",
      "Расходуйте души для экстренного лечения."
    ],
    "accent": "#8296ff",
    "lootChance": "15%",
    "loot": [
      "Ruined Monasteries",
      "Разрушенные монастыри"
    ]
  },
  {
    "mod": "reliquified",
    "id": "ghoste_cloack",
    "title": [
      "Ghost Cloak",
      "Призрачный плащ"
    ],
    "desc": [
      "Curios back · relicgoety:ghoste_cloack",
      "Curios: спина · relicgoety:ghoste_cloack"
    ],
    "sections": [
      {
        "title": [
          "Ability and use",
          "Способности и применение"
        ],
        "body": [
          "<p>Spectral Protection reduces every Nth qualifying hit from an entity. Ghost Breath (level 5) triggers when a hit drops you from above 3 hearts to 3 or fewer: pass through blocks and entities, immune to damage inside blocks; jump to rise up to 25 blocks above the starting point. Cooldown 30 s after exiting; toggleable. Soul Mending (level 5) saves tools and weapons from breaking, repairing one durability per soul. Without enough souls it leaves 1 durability and costs 2 hearts, or applies Hunger I if fatal. Rank 10 extends this to equipped armor.</p>",
          "<p>Призрачная защита ослабляет каждое N-е подходящее попадание сущности. Дуновение призрака (уровень 5) срабатывает, когда удар снижает здоровье с более 3 сердец до 3 или ниже: проход сквозь блоки и сущностей, защита от урона внутри блоков, прыжком можно подняться на 25 блоков. Откат 30 сек. после выхода; способность отключается. Починка души (уровень 5) спасает инструменты и оружие от поломки за 1 душу на единицу прочности. При нехватке душ оставляет 1 прочность и отнимает 2 сердца либо накладывает Голод I при угрозе смерти. Ранг 10 распространяет починку на надетую броню.</p>"
        ]
      },
      {
        "title": [
          "Experience",
          "Опыт"
        ],
        "body": [
          "<p>16 relic XP per softened hit.</p>",
          "<p>16 XP за ослабленный удар.</p>"
        ]
      },
      {
        "title": [
          "Where to find",
          "Где найти"
        ],
        "body": [
          "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/crypt_tomb</code></li><li><code>goety:chests/rich_crypt_loot</code></li></ul>",
          "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/crypt_tomb</code></li><li><code>goety:chests/rich_crypt_loot</code></li></ul>"
        ]
      }
    ],
    "group": "relics",
    "icon": "assets/relics/ghoste_cloack.png",
    "progression": {
      "maxRank": 5,
      "initial": 10,
      "factor": 0.24,
      "levelContributions": 2,
      "abilities": [
        {
          "card": "abilities/ghoste_cloack/attunement",
          "research": {
            "coordinates": [[11, 4], [19, 9], [18, 19], [11, 28], [4, 20], [3, 9], [8, 15], [14, 15]],
            "edges": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [5, 6], [6, 7], [7, 1]]
          },
          "name": [
            "Spectral Protection",
            "Призрачная защита"
          ],
          "stats": [
            {
              "label": [
                "Damage reduction",
                "Снижение урона"
              ],
              "first": 10,
              "best": 15,
              "target": 50,
              "unit": "%"
            },
            {
              "label": [
                "Hit interval",
                "Интервал попаданий"
              ],
              "first": 15,
              "best": 12,
              "target": 5,
              "unit": ""
            }
          ],
          "requiredLevel": 0,
          "modifiers": [
            {
              "rank": 1,
              "text": [
                "Converts half the damage prevented by Spectral Protection into souls. Grants 1 to 10 souls per activation.",
                "При срабатывании защиты половина предотвращённого урона превращается в души. От 1 до 10 душ за срабатывание."
              ]
            }
          ],
          "description": [
            "Reduces incoming damage by {0} every {1} qualifying hits. Only entity-attributed damage that does not bypass invulnerability counts.",
            "Уменьшает урон на {0} за каждые {1} подходящих попаданий. Учитывается только урон от сущностей, не обходящий неуязвимость."
          ],
          "experience": [
            "+16 relic XP for a softened hit.",
            "+16 XP реликвии за ослабленный удар."
          ]
        },
        {
          "card": "abilities/ghoste_cloack/ghost_breath",
          "research": {
            "coordinates": [[5, 9], [10, 9], [7, 15], [16, 27]],
            "edges": [[3, 2], [2, 1], [2, 0]]
          },
          "name": [
            "Ghost Breath",
            "Дуновение призрака"
          ],
          "stats": [
            {
              "label": [
                "Duration",
                "Длительность"
              ],
              "first": 3,
              "best": 4,
              "target": 20,
              "unit": "s"
            }
          ],
          "requiredLevel": 5,
          "modifiers": [
            {
              "rank": 3,
              "text": [
                "Entering ghost form inflicts Slowness II and Weakness I on hostile mobs within 5 blocks for 5 seconds. Spares the wearer's servants.",
                "При переходе в призрачную форму накладывает Замедление II и Слабость I на враждебных существ в радиусе 5 блоков на 5 сек. Не затрагивает слуг владельца."
              ]
            }
          ],
          "description": [
            "When damage drops health from above three hearts to three hearts or fewer, enter ghost form for {0}. Pass through blocks and creatures, avoid suffocation, and rise up to 25 blocks by jumping. Cooldown: 30 seconds after ghost form ends.",
            "Когда урон снижает здоровье с более чем трёх сердец до трёх или ниже, носитель становится призраком на {0}. Можно проходить через блоки и существ, не получая урон внутри блоков; прыжок поднимает до 25 блоков. Откат 30 сек. после выхода из формы."
          ],
          "experience": null,
          "modes": [
            {
              "name": [
                "Enabled",
                "Включено"
              ],
              "rank": 0,
              "description": [
                "When damage drops health from above three hearts to three hearts or fewer, enter ghost form for {0}. Pass through blocks and creatures, avoid suffocation, and rise up to 25 blocks by jumping. Cooldown: 30 seconds after ghost form ends.",
                "Когда урон снижает здоровье с более чем трёх сердец до трёх или ниже, носитель становится призраком на {0}. Можно проходить через блоки и существ, не получая урон внутри блоков; прыжок поднимает до 25 блоков. Откат 30 сек. после выхода из формы."
              ]
            },
            {
              "name": [
                "Disabled",
                "Выключено"
              ],
              "rank": 0,
              "description": [
                "Ghost form does not trigger when taking damage.",
                "При получении урона форма призрака не активируется."
              ]
            }
          ]
        },
        {
          "card": "abilities/ghoste_cloack/soul_mending",
          "research": {
            "coordinates": [[2, 19], [8, 13], [12, 22], [19, 14], [17, 20]],
            "edges": [[2, 4], [3, 4], [1, 0], [1, 4]]
          },
          "name": [
            "Soul Mending",
            "Починка души"
          ],
          "stats": [
            {
              "label": [
                "Durability restored",
                "Восстановление прочности"
              ],
              "first": 15,
              "best": 20,
              "target": 50,
              "unit": ""
            },
            {
              "label": [
                "Cooldown",
                "Перезарядка"
              ],
              "first": 120,
              "best": 110,
              "target": 90,
              "unit": "s"
            },
            {
              "label": [
                "Hunger duration",
                "Длительность голода"
              ],
              "first": 90,
              "best": 80,
              "target": 45,
              "unit": "s"
            }
          ],
          "requiredLevel": 5,
          "modifiers": [
            {
              "rank": 5,
              "text": [
                "Soul Mending also prevents equipped armor from breaking.",
                "Починка души также предотвращает поломку надетой брони."
              ]
            }
          ],
          "description": [
            "Prevents a tool or weapon from breaking, restoring up to {0} durability at one soul per point. Without sufficient souls, restores 1 durability at a cost of 2 hearts, or applies Hunger I for {2} if the damage would be fatal. Cooldown: {1}.",
            "Спасает инструмент или оружие от поломки, восстанавливая до {0} прочности за столько же душ. При нехватке душ оставляет 1 прочность и отнимает 2 сердца, либо накладывает Голод I на {2}, если урон был бы смертельным. Перезарядка: {1}."
          ],
          "experience": null
        }
      ]
    },
    "summary": [
      "Soften blows, mend equipment and become a ghost.",
      "Ослабляйте удары, чините снаряжение и становитесь призраком."
    ],
    "accent": "#b474ee",
    "lootChance": "15%",
    "loot": [
      "Crypts",
      "Склепы"
    ]
  },
  {
    "mod": "reliquified",
    "id": "flaming_quiver",
    "title": [
      "Flaming Quiver",
      "Огненный колчан"
    ],
    "desc": [
      "Curios back · relicgoety:flaming_quiver",
      "Curios: спина · relicgoety:flaming_quiver"
    ],
    "sections": [
      {
        "title": [
          "Ability and use",
          "Способности и применение"
        ],
        "body": [
          "<p>Ignites bow arrows until the supply is exhausted, then recharges. Rank 1 also ignites crossbow arrows using the same supply. Rank 5 fires a second ordinary arrow 11 ticks later without extra ammunition; it cannot be picked up.</p>",
          "<p>Поджигает стрелы лука до исчерпания запаса, затем перезаряжается. Ранг 1 добавляет арбалет с общим запасом. Ранг 5 выпускает через 11 тиков вторую обычную стрелу без расхода боеприпаса; подобрать её нельзя.</p>"
        ]
      },
      {
        "title": [
          "Experience",
          "Опыт"
        ],
        "body": [
          "<p>3 relic XP per ignited shot.</p>",
          "<p>3 XP за подожжённый выстрел.</p>"
        ]
      },
      {
        "title": [
          "Where to find",
          "Где найти"
        ],
        "body": [
          "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/blacksmith_loot</code></li><li><code>goety:chests/blacksmith_treasure</code></li></ul>",
          "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/blacksmith_loot</code></li><li><code>goety:chests/blacksmith_treasure</code></li></ul>"
        ]
      }
    ],
    "group": "relics",
    "icon": "assets/relics/flaming_quiver.png",
    "progression": {
      "maxRank": 5,
      "initial": 10,
      "factor": 0.24,
      "abilities": [
        {
          "card": "abilities/flaming_quiver/attunement",
          "research": {
            "coordinates": [[0, 1], [3, 6], [5, 4], [20, 21], [13, 2], [19, 8], [2, 18], [8, 24]],
            "edges": [[0, 1], [0, 2], [2, 3], [1, 3], [6, 7], [4, 5]]
          },
          "name": [
            "Flaming Arrows",
            "Огненные стрелы"
          ],
          "stats": [
            {
              "label": [
                "Flaming shots",
                "Огненные выстрелы"
              ],
              "first": 7,
              "best": 8,
              "target": 14,
              "unit": ""
            },
            {
              "label": [
                "Cooldown",
                "Перезарядка"
              ],
              "first": 17,
              "best": 13,
              "target": 10,
              "unit": "s"
            }
          ],
          "requiredLevel": 0,
          "modifiers": [
            {
              "rank": 1,
              "text": [
                "Also ignites crossbow arrows. Bows and crossbows share the same supply of flaming shots.",
                "Колчан также поджигает стрелы из арбалета. Запас огня общий для обоих видов оружия."
              ]
            },
            {
              "rank": 3,
              "text": [
                "Flaming arrows deal 2 extra magic damage to targets already on fire. Follow-up arrows cannot trigger this effect.",
                "Огненная стрела наносит 2 ед. дополнительного магического урона уже горящей цели. Дополнительная стрела двойного выстрела не вызывает этот эффект."
              ]
            },
            {
              "rank": 5,
              "text": [
                "A regular arrow follows the first 11 ticks after a flaming shot. It consumes no extra ammunition and cannot be picked up.",
                "Через 11 тиков после огненного выстрела вслед за первой стрелой летит обычная. Она не расходует боеприпасы и не подбирается."
              ]
            }
          ],
          "description": [
            "Ignites arrows fired from a bow. After {0} flaming shots, the quiver goes on cooldown for {1}.",
            "Поджигает стрелы при выстреле из лука. После {0} огненных выстрелов колчан уходит на перезарядку на {1}."
          ],
          "experience": [
            "+3 relic XP per arrow ignited by the quiver.",
            "+3 XP реликвии за подожжённую колчаном стрелу."
          ]
        }
      ]
    },
    "summary": [
      "Ignite arrows and unlock a follow-up shot.",
      "Поджигайте стрелы и открывайте дополнительный выстрел."
    ],
    "accent": "#f29d4f",
    "lootChance": "15%",
    "loot": [
      "Blacksmith chests",
      "Сундуки кузницы"
    ]
  },
  {
    "mod": "reliquified",
    "id": "absorption_ring",
    "title": [
      "Ring of Absorption",
      "Кольцо поглощения"
    ],
    "desc": [
      "Curios ring · relicgoety:absorption_ring",
      "Curios: кольцо · relicgoety:absorption_ring"
    ],
    "sections": [
      {
        "title": [
          "Ability and use",
          "Способности и применение"
        ],
        "body": [
          "<p>Absorption may double souls earned from kills. If gamerule relicgoetyRingPvp is enabled, weapon/tool hits against players can steal souls or heal the wearer if the target has none. Rank 5 guarantees an effect every fifth damaging weapon/tool hit within the PvP mechanic (up to 15 souls or 1 HP; stronger random effect wins). Torment fills one shared charge from bonus souls or restored health. At full charge an empty-hand strike damages and knocks back. Its rank-5 modifier allows sneak + right-click top of block underfoot with empty hand for a shockwave (3 damage, visible targets within 5 blocks). Torment can be disabled while charge accumulates.</p>",
          "<p>Поглощение может удвоить души за убийство. При включённом gamerule relicgoetyRingPvp удары оружием/инструментом по игрокам могут красть души либо лечить носителя, если у цели их нет. Ранг 5 гарантирует эффект каждого пятого подходящего удара в PvP (до 15 душ или 1 HP; более сильный случайный эффект имеет приоритет). Терзание копит единый заряд из бонусных душ и восстановленного здоровья. При полном заряде удар пустой рукой наносит урон и отбрасывает. Модификатор 5-го ранга: Shift + ПКМ пустой рукой по верхней стороне блока под ногами выпускает волну (3 урона, видимые цели в 5 блоках). Терзание можно отключить, сохранив накопление.</p>"
        ]
      },
      {
        "title": [
          "Experience",
          "Опыт"
        ],
        "body": [
          "<p>3 XP for bonus souls or successful healing; 8 XP for releasing Torment.</p>",
          "<p>3 XP за бонусные души или лечение; 8 XP за выпуск Терзания.</p>"
        ]
      },
      {
        "title": [
          "Where to find",
          "Где найти"
        ],
        "body": [
          "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/assembly_treasure</code></li></ul>",
          "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/assembly_treasure</code></li></ul>"
        ]
      }
    ],
    "group": "relics",
    "icon": "assets/relics/absorption_ring.png",
    "progression": {
      "maxRank": 5,
      "initial": 10,
      "factor": 0.24,
      "abilities": [
        {
          "card": "abilities/absorption_ring/attunement",
          "research": {
            "coordinates": [[4, 7], [8, 10], [16, 15], [17, 20], [11, 27], [4, 28], [2, 24], [8, 20], [19, 8]],
            "edges": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 3], [2, 8]]
          },
          "name": [
            "Absorption",
            "Поглощение"
          ],
          "stats": [
            {
              "label": [
                "Double souls chance",
                "Шанс удвоения душ"
              ],
              "first": 15,
              "best": 18,
              "target": 30,
              "unit": "%"
            },
            {
              "label": [
                "Steal chance",
                "Шанс кражи душ"
              ],
              "first": 10,
              "best": 12,
              "target": 25,
              "unit": "%"
            },
            {
              "label": [
                "Souls stolen",
                "Количество душ"
              ],
              "first": 10,
              "best": 13,
              "target": 25,
              "unit": ""
            },
            {
              "label": [
                "Leech chance",
                "Шанс лечения"
              ],
              "first": 5,
              "best": 7,
              "target": 15,
              "unit": "%"
            },
            {
              "label": [
                "Health restored",
                "Восстановление здоровья"
              ],
              "first": 1,
              "best": 2,
              "target": 6,
              "unit": "HP"
            }
          ],
          "requiredLevel": 0,
          "modifiers": [
            {
              "rank": 1,
              "text": [
                "When soul storage is full, every 10 excess bonus souls restore 1 health, up to 4 health at a time. Healing has a 10-second cooldown.",
                "При полном хранилище каждые 10 лишних душ от Поглощения восстанавливают 1 ед. здоровья, до 4 ед. за раз. Перезарядка лечения — 10 сек."
              ]
            },
            {
              "rank": 5,
              "text": [
                "Every fifth damaging hit with a weapon or tool guarantees a steal of up to 15 souls or restores 1 health. A stronger random effect takes precedence.",
                "Каждый пятый удар оружием или инструментом, который нанёс урон, гарантирует до 15 душ или восстанавливает 1 ед. здоровья. Более сильное случайное срабатывание сохраняется."
              ]
            }
          ],
          "description": [
            "Killing a mob has a {0} chance to double earned souls. If ring PvP is enabled, a weapon or tool hit on a player has a {1} chance to steal up to {2} souls. If the target has no souls, it has a {3} chance to restore up to {4}.",
            "Убийство моба с вероятностью {0} удваивает полученные души. При включённом PvP кольца удар оружием или инструментом по игроку с шансом {1} крадёт до {2} душ. Если душ нет, с шансом {3} восстанавливается до {4}."
          ],
          "experience": [
            "+3 relic XP for collecting bonus souls or successfully restoring health.",
            "+3 XP реликвии за получение дополнительных душ или восстановление здоровья."
          ]
        },
        {
          "card": "abilities/absorption_ring/torment",
          "research": {
            "coordinates": [[2, 12], [9, 9], [15, 6], [17, 12], [12, 18], [6, 21], [4, 16], [13, 10], [18, 22]],
            "edges": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [1, 7], [7, 4], [4, 8]]
          },
          "name": [
            "Torment",
            "Терзание"
          ],
          "stats": [
            {
              "label": [
                "Soul threshold",
                "Порог душ"
              ],
              "first": 300,
              "best": 270,
              "target": 150,
              "unit": ""
            },
            {
              "label": [
                "Health threshold",
                "Порог здоровья"
              ],
              "first": 40,
              "best": 36,
              "target": 20,
              "unit": "HP"
            },
            {
              "label": [
                "Strike damage",
                "Урон удара"
              ],
              "first": 2,
              "best": 3,
              "target": 8,
              "unit": "HP"
            }
          ],
          "requiredLevel": 0,
          "modifiers": [
            {
              "rank": 3,
              "text": [
                "A successful strike or shockwave retains 15% of Torment's charge, or 30% if it kills at least one target.",
                "После попадания сохраняет 15% заряда Терзания. Если удар или волна убивают хотя бы одну цель, сохраняет 30% заряда."
              ]
            },
            {
              "rank": 5,
              "text": [
                "Sneak and right-click the top of a block below your feet with an empty hand to release a shockwave. It deals 3 damage and knocks back visible targets within 5 blocks. Both attacks share the same charge.",
                "Shift + ПКМ пустой рукой по верхней стороне блока под уровнем ног выпускает ударную волну. Она наносит 3 ед. урона и отбрасывает видимые цели в радиусе 5 блоков. Оба приёма используют один заряд."
              ]
            }
          ],
          "description": [
            "Collect {0} bonus souls or restore {1} through Absorption to fill the charge. When full, an empty-handed strike deals {2} and knocks the target back.",
            "Наберите {0} дополнительных душ или восстановите {1} через Поглощение, чтобы заполнить заряд. При полном заряде удар пустой рукой наносит {2} и отбрасывает цель."
          ],
          "experience": [
            "+8 relic XP for releasing Torment.",
            "+8 XP реликвии за высвобождение Терзания."
          ],
          "modes": [
            {
              "name": [
                "Enabled",
                "Включено"
              ],
              "rank": 0,
              "description": [
                "Collect {0} bonus souls or restore {1} through Absorption to fill the charge. When full, an empty-handed strike deals {2} and knocks the target back.",
                "Наберите {0} дополнительных душ или восстановите {1} через Поглощение, чтобы заполнить заряд. При полном заряде удар пустой рукой наносит {2} и отбрасывает цель."
              ]
            },
            {
              "name": [
                "Disabled",
                "Выключено"
              ],
              "rank": 0,
              "description": [
                "Charge still builds. Enable Torment to release it.",
                "Заряд продолжает накапливаться. Включите Терзание для его высвобождения."
              ]
            }
          ]
        }
      ]
    },
    "summary": [
      "Gather extra souls and unleash Torment.",
      "Собирайте дополнительные души и высвобождайте Терзание."
    ],
    "accent": "#e3ba64",
    "lootChance": "15%",
    "loot": [
      "Assembly treasure",
      "Сокровищница сборочного комплекса"
    ]
  },
  {
    "mod": "reliquified",
    "id": "compulsion_pearl",
    "title": [
      "Pearl of Compulsion",
      "Жемчужина принуждения"
    ],
    "desc": [
      "Hand · relicgoety:compulsion_pearl",
      "В руке · relicgoety:compulsion_pearl"
    ],
    "sections": [
      {
        "title": [
          "Ability and use",
          "Способности и применение"
        ],
        "body": [
          "<p>Right-click the top of a block to control nearby mobs in 8 blocks; left-click a mob to control one target for longer. Set valid attack targets in Relics settings. Excludes bosses, minibosses, owned creatures and mobs over 75 maximum HP. Shared cooldown 30 seconds after control ends. Rank 1: 10 s grace against caster; rank 3: wild peaceful and neutral ground-AI mobs; rank 5: Strength I.</p>",
          "<p>ПКМ по верхней стороне блока подчиняет мобов в радиусе 8 блоков, ЛКМ по мобу — одну цель на более долгий срок. Настройте цели атак в Relics. Не действует на боссов, мини-боссов, приручённых существ и мобов с максимумом здоровья выше 75 HP. Общий откат 30 сек. после завершения контроля. Ранг 1: защита от подчинённых 10 сек.; ранг 3: дикие мирные и нейтральные мобы с наземным ИИ; ранг 5: Сила I.</p>"
        ]
      },
      {
        "title": [
          "Experience",
          "Опыт"
        ],
        "body": [
          "<p>12 relic XP per compelled mob.</p>",
          "<p>12 XP за каждого подчинённого моба.</p>"
        ]
      },
      {
        "title": [
          "Where to find",
          "Где найти"
        ],
        "body": [
          "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/sorcerous_keep_treasure</code></li></ul>",
          "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/sorcerous_keep_treasure</code></li></ul>"
        ]
      }
    ],
    "group": "relics",
    "icon": "assets/relics/compulsion_pearl.png",
    "progression": {
      "maxRank": 5,
      "initial": 10,
      "factor": 0.24,
      "abilities": [
        {
          "card": "abilities/compulsion_pearl/attunement",
          "research": {
            "coordinates": [[15, 7], [4, 19], [11, 27], [1, 27], [21, 15], [10, 14], [16, 19]],
            "edges": [[0, 5], [5, 6], [6, 4], [5, 1], [1, 2], [2, 3]]
          },
          "name": [
            "Kneel",
            "Падите ниц"
          ],
          "stats": [
            {
              "label": [
                "Target count",
                "Количество целей"
              ],
              "first": 3,
              "best": 4,
              "target": 15,
              "unit": ""
            },
            {
              "label": [
                "Area duration",
                "Длительность по области"
              ],
              "first": 15,
              "best": 20,
              "target": 60,
              "unit": "s"
            },
            {
              "label": [
                "Single duration",
                "Длительность одной цели"
              ],
              "first": 25,
              "best": 30,
              "target": 90,
              "unit": "s"
            }
          ],
          "requiredLevel": 0,
          "modifiers": [
            {
              "rank": 1,
              "text": [
                "Compelled mobs cannot attack their caster for another 10 seconds after control ends.",
                "Когда контроль заканчивается, подчинённые мобы ещё 10 сек. не могут атаковать заклинателя."
              ]
            },
            {
              "rank": 3,
              "text": [
                "The pearl can also compel wild peaceful and neutral mobs with ground AI.",
                "Жемчужина также подчиняет диких мирных и нейтральных мобов с наземным ИИ."
              ]
            },
            {
              "rank": 5,
              "text": [
                "Compelled mobs gain the Strength I melee damage bonus for the duration of compulsion.",
                "На время принуждения подчинённые мобы получают бонус Силы I к урону в ближнем бою."
              ]
            }
          ],
          "description": [
            "Right-click the top of a block to compel up to {0} mobs within 8 blocks for {1}. Left-click a mob to compel a single target for {2}. Both modes share a 30-second cooldown after control ends. Bosses, minibosses, owned creatures and mobs with more than 75 maximum health are excluded.",
            "ПКМ по верхней стороне блока подчиняет до {0} мобов в радиусе 8 блоков на {1}. ЛКМ по мобу подчиняет одну цель на {2}. Общий откат 30 сек. после завершения контроля. Не действует на боссов, мини-боссов, приручённых существ и мобов с максимальным здоровьем выше 75."
          ],
          "experience": [
            "+12 relic XP per compelled mob.",
            "+12 XP реликвии за каждого подчинённого моба."
          ]
        }
      ]
    },
    "summary": [
      "Temporarily bend hostile creatures to your will.",
      "Временно подчиняйте существ своей воле."
    ],
    "accent": "#cf8df1",
    "lootChance": "15%",
    "loot": [
      "Sorcerous Keep treasure",
      "Сокровищница колдовской крепости"
    ]
  },
  {
    "mod": "reliquified",
    "id": "scalk_mask",
    "title": [
      "Scalk Mask",
      "Скалковая маска"
    ],
    "desc": [
      "Curios head · relicgoety:scalk_mask",
      "Curios: голова · relicgoety:scalk_mask"
    ],
    "sections": [
      {
        "title": [
          "Ability and use",
          "Способности и применение"
        ],
        "body": [
          "<p>Hold Sneak + Use to prepare a sonic boom; releasing either cancels without soul cost. Release and press again for another volley. Rank 5 fires in four directions with one shared cost and cooldown; each target is hit at most once.</p>",
          "<p>Удерживайте Shift + ПКМ для подготовки звукового удара; отпускание любой клавиши отменяет подготовку без расхода душ. Для нового залпа отпустите и зажмите снова. Ранг 5 выпускает четыре волны с единой стоимостью и откатом; каждая цель получает урон не более раза.</p>"
        ]
      },
      {
        "title": [
          "Experience",
          "Опыт"
        ],
        "body": [
          "<p>12 relic XP per volley damaging at least one target.</p>",
          "<p>12 XP за залп с уроном хотя бы одной цели.</p>"
        ]
      },
      {
        "title": [
          "Where to find",
          "Где найти"
        ],
        "body": [
          "<p>Relics selects this item by weight. Its weight is 300. The chance depends on the other eligible relics.</p><ul><li><code>minecraft:chests/ancient_city</code></li></ul>",
          "<p>Relics выбирает реликвию по весу. Вес этого предмета — 300. Шанс зависит от других подходящих реликвий.</p><ul><li><code>minecraft:chests/ancient_city</code></li></ul>"
        ]
      }
    ],
    "group": "relics",
    "icon": "assets/relics/scalk_mask.png",
    "progression": {
      "maxRank": 5,
      "initial": 10,
      "factor": 0.24,
      "abilities": [
        {
          "card": "abilities/scalk_mask/attunement",
          "research": {
            "coordinates": [[3, 16], [8, 11], [10, 16], [8, 21], [12, 7], [16, 16], [12, 25], [16, 4], [20, 10], [20, 22], [16, 28], [20, 16]],
            "edges": [[0, 2], [1, 2], [2, 3], [4, 5], [5, 6], [7, 8], [9, 10], [2, 5], [8, 11], [11, 9], [5, 11]]
          },
          "name": [
            "Sonic Boom",
            "Звуковой удар"
          ],
          "stats": [
            {
              "label": [
                "Damage",
                "Урон"
              ],
              "first": 4,
              "best": 5,
              "target": 10,
              "unit": "HP"
            },
            {
              "label": [
                "Range",
                "Дальность"
              ],
              "first": 8,
              "best": 9,
              "target": 15,
              "unit": "blocks"
            },
            {
              "label": [
                "Preparation",
                "Подготовка"
              ],
              "first": 6,
              "best": 5,
              "target": 3,
              "unit": "s"
            },
            {
              "label": [
                "Cooldown",
                "Перезарядка"
              ],
              "first": 6,
              "best": 5,
              "target": 2,
              "unit": "s"
            },
            {
              "label": [
                "Soul cost",
                "Стоимость душ"
              ],
              "first": 32,
              "best": 28,
              "target": 16,
              "unit": ""
            }
          ],
          "requiredLevel": 0,
          "modifiers": [
            {
              "rank": 1,
              "text": [
                "While charging, only the wearer can see the outlines of hostile mobs through blocks within the range of the sonic boom.",
                "Во время подготовки владелец видит сквозь блоки силуэты враждебных существ в пределах дальности удара."
              ]
            },
            {
              "rank": 3,
              "text": [
                "The sonic boom passes through the first target and deals 50% damage to the second. Each direction can hit two targets. Each target can take damage only once per volley.",
                "Звуковой удар проходит сквозь первую цель и наносит второй 50% урона. До двух целей на направление. Каждая цель получает урон только один раз за залп."
              ]
            },
            {
              "rank": 5,
              "text": [
                "Releases four sonic booms simultaneously: forward, right, left and backward. All four share one soul cost and cooldown. Each target can take damage only once per volley.",
                "Выпускает четыре звуковых удара одновременно: вперёд, вправо, влево и назад. Стоимость душ и перезарядка общие. Одна цель получает урон не более одного раза за залп."
              ]
            }
          ],
          "description": [
            "Hold Sneak + Use for {2} to release a sonic boom that deals {0} at a range of {1}. Each volley costs {4} souls and has a cooldown of {3}. Releasing either key cancels preparation without spending souls.",
            "Удерживайте Shift + ПКМ в течение {2} для звукового удара с уроном {0} на дальность {1}. Залп расходует {4} душ, перезарядка {3}. Отпускание любой клавиши отменяет подготовку без затрат."
          ],
          "experience": [
            "+12 relic XP for a volley that damages at least one target.",
            "+12 XP реликвии за залп, нанёсший урон хотя бы одной цели."
          ]
        }
      ]
    },
    "summary": [
      "Charge and release a sonic blast.",
      "Подготовьте и выпустите звуковой удар."
    ],
    "accent": "#38c4c8",
    "loot": [
      "Ancient City chests",
      "Сундуки Древнего города"
    ]
  },
  {
    "mod": "reliquified",
    "id": "resonance_beads",
    "title": [
      "Beads of Two Schools",
      "Чётки двух школ"
    ],
    "desc": [
      "Off hand + Goety wand/staff in main hand · relicgoety:resonance_beads",
      "Вторая рука + жезл/посох Goety в основной · relicgoety:resonance_beads"
    ],
    "sections": [
      {
        "title": [
          "Ability and use",
          "Способности и применение"
        ],
        "body": [
          "<p>Hit an enemy with a Goety spell, then another school within the mark window. Shield mode absorbs half of the next hit, up to the health cap, for 6 seconds. Rank 5 unlocks Quickening: next non-channeled spell preparation is 25% shorter, valid for 12 seconds. A completed combo starts a 12-second cooldown.</p>",
          "<p>Попадите заклинанием Goety, затем заклинанием другой школы по той же цели до истечения метки. Режим «Щит» на 6 сек. поглощает половину следующего удара до лимита HP. Ранг 5 открывает «Подхват»: подготовка следующего обычного заклинания на 25% короче, бонус действует 12 сек. Успешная связка запускает откат 12 сек.</p>"
        ]
      },
      {
        "title": [
          "Experience",
          "Опыт"
        ],
        "body": [
          "<p>12 relic XP per completed combo.</p>",
          "<p>12 XP за успешную связку.</p>"
        ]
      },
      {
        "title": [
          "Where to find",
          "Где найти"
        ],
        "body": [
          "<p>Relics selects this item by weight. Its weight is 250. The chance depends on the other eligible relics.</p><ul><li><code>goety:chests/.*</code></li></ul>",
          "<p>Relics выбирает реликвию по весу. Вес этого предмета — 250. Шанс зависит от других подходящих реликвий.</p><ul><li><code>goety:chests/.*</code></li></ul>"
        ]
      }
    ],
    "group": "relics",
    "icon": "assets/relics/resonance_beads.png",
    "progression": {
      "maxRank": 5,
      "initial": 10,
      "factor": 0.24,
      "abilities": [
        {
          "card": "abilities/resonance_beads/attunement",
          "research": {
            "coordinates": [[3, 12], [6, 6], [14, 4], [18, 7], [14, 10], [19, 19], [16, 25], [8, 27], [4, 24], [8, 21], [11, 16]],
            "edges": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 10], [10, 9], [9, 8], [8, 7], [7, 6], [6, 5]]
          },
          "name": [
            "Resonance",
            "Созвучие"
          ],
          "stats": [
            {
              "label": [
                "Mark duration",
                "Длительность метки"
              ],
              "first": 6,
              "best": 7,
              "target": 10,
              "unit": "s"
            },
            {
              "label": [
                "Shield capacity",
                "Ёмкость щита"
              ],
              "first": 2,
              "best": 3,
              "target": 6,
              "unit": "HP"
            }
          ],
          "requiredLevel": 0,
          "modifiers": [
            {
              "rank": 1,
              "text": [
                "A second spell from the same school refreshes the mark once. A different school is still required to complete the combo.",
                "Повторное попадание заклинанием той же школы обновляет длительность метки один раз. Для завершения связки нужна другая школа."
              ]
            },
            {
              "rank": 3,
              "text": [
                "Completing a combo refunds 20% of the souls spent on the second spell, up to 50 souls. Free spells give no refund.",
                "Успешная связка возвращает 20% душ, потраченных на второе заклинание, но не более 50 душ. Бесплатные заклинания не возвращают души."
              ]
            },
            {
              "rank": 5,
              "text": [
                "Unlocks Quickening as an alternative to the shield.",
                "Открывает режим «Подхват» вместо щита."
              ]
            }
          ],
          "description": [
            "Hold the beads in your off hand and cast Goety spells using your main hand. Hits mark the target for {0}. Hitting it with a different school grants a shield for 6 seconds that absorbs half the next hit, up to {1}. Combo cooldown: 12 seconds.",
            "Держите чётки во второй руке и колдуйте жезлом или посохом Goety. Попадание оставляет метку на {0}. Заклинание другой школы по той же цели даёт щит на 6 сек., поглощающий половину следующего удара до {1}. Откат связки 12 сек."
          ],
          "experience": [
            "+12 relic XP for a completed combo.",
            "+12 XP реликвии за успешную связку."
          ],
          "modes": [
            {
              "name": [
                "Shield",
                "Щит"
              ],
              "rank": 0,
              "description": [
                "Hold the beads in your off hand and cast Goety spells using your main hand. Hits mark the target for {0}. Hitting it with a different school grants a shield for 6 seconds that absorbs half the next hit, up to {1}. Combo cooldown: 12 seconds.",
                "Держите чётки во второй руке и колдуйте жезлом или посохом Goety. Попадание оставляет метку на {0}. Заклинание другой школы по той же цели даёт щит на 6 сек., поглощающий половину следующего удара до {1}. Откат связки 12 сек."
              ]
            },
            {
              "name": [
                "Quickening",
                "Подхват"
              ],
              "rank": 5,
              "description": [
                "Hit the same enemy with a spell from a different school within {0} to shorten preparation of your next non-channeled spell by 25%. Use the bonus within 12 seconds. Combo cooldown: 12 seconds.",
                "Попадите по той же цели заклинанием другой школы в течение {0}, чтобы сократить подготовку следующего заклинания с обычным временем каста на 25%. Бонус действует 12 сек. Откат связки 12 сек."
              ]
            }
          ]
        }
      ]
    },
    "summary": [
      "Combine spells from different schools.",
      "Соединяйте заклинания разных школ."
    ],
    "accent": "#e8b263",
    "loot": [
      "Goety dungeon chests",
      "Сундуки подземелий Goety"
    ]
  },
  {
    "mod": "reliquified",
    "id": "underwater_whip",
    "title": [
      "Underwater Whip",
      "Подводный хлыст"
    ],
    "desc": [
      "Either hand · relicgoety:underwater_whip",
      "Любая рука · relicgoety:underwater_whip"
    ],
    "summary": [
      "Strike with a water tentacle that gains new effects underwater.",
      "Атакуйте водяным щупальцем, которое получает дополнительные свойства под водой."
    ],
    "sections": [
      {
        "title": [
          "Where to find",
          "Где найти"
        ],
        "body": [
          "<p>Each matching chest loot table has a 15% chance to include this relic.</p><ul><li><code>goety:chests/dark_manor_treasure</code></li></ul>",
          "<p>В каждой подходящей таблице добычи шанс получить эту реликвию составляет 15%.</p><ul><li><code>goety:chests/dark_manor_treasure</code></li></ul>"
        ]
      }
    ],
    "group": "relics",
    "icon": "assets/relics/underwater_whip.png",
    "accent": "#5cc8e7",
    "progression": {
      "maxRank": 5,
      "initial": 10,
      "factor": 0.24,
      "abilities": [
        {
          "card": "abilities/underwater_whip/attunement",
          "research": {
            "coordinates": [[20, 6], [15, 3], [9, 4], [5, 10], [4, 16], [9, 19], [15, 21], [16, 25], [10, 28]],
            "edges": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]
          },
          "name": [
            "Water Whip",
            "Водяной хлыст"
          ],
          "stats": [
            {
              "label": [
                "Damage",
                "Урон"
              ],
              "first": 4,
              "best": 5,
              "target": 8,
              "unit": "HP"
            },
            {
              "label": [
                "Base reach",
                "Базовая дальность"
              ],
              "first": 4,
              "best": 5,
              "target": 8,
              "unit": "blocks"
            },
            {
              "label": [
                "Cooldown",
                "Перезарядка"
              ],
              "first": 1.5,
              "best": 1.4,
              "target": 1,
              "unit": "s",
              "decimals": 2,
              "divisions": 20
            }
          ],
          "description": [
            "Use the whip in either hand to hit enemies in front of you for {0} within {1}. Hold Use to repeat after {2}. A swing can hit several targets once each and costs no souls. Rank bonuses apply while your head is submerged.",
            "Нажмите ПКМ с хлыстом в любой руке, чтобы нанести {0} урона противникам перед собой на расстоянии до {1}. Удерживайте ПКМ для повторных взмахов через {2}. Взмах поражает каждую цель один раз и не тратит души. Бонусы ранга действуют, когда голова под водой."
          ],
          "modifiers": [
            {
              "rank": 1,
              "text": [
                "While your head is submerged in water, the whip reaches 2 blocks farther.",
                "При погружении головы в воду длина хлыста увеличивается на 2 блока."
              ]
            },
            {
              "rank": 3,
              "text": [
                "Underwater hits slow targets by 30% for 1.5 seconds. Further hits refresh the duration.",
                "Подводные попадания замедляют цели на 30% на 1,5 сек. Повторные попадания обновляют длительность."
              ]
            },
            {
              "rank": 5,
              "text": [
                "A successful underwater hit produces one delayed return swing dealing 50% damage. It must hit targets itself, shares the original cooldown, and cannot produce another return swing.",
                "Успешное подводное попадание вызывает один отложенный обратный взмах с 50% урона. Он должен самостоятельно попасть по целям, использует общий откат и не вызывает следующие взмахи."
              ]
            }
          ],
          "experience": [
            "+3 relic XP per swing that hits at least one target. Extra targets and return swings grant no extra XP.",
            "+3 опыта реликвии за взмах, попавший хотя бы по одной цели. За дополнительные цели и обратный взмах опыт не начисляется."
          ]
        }
      ],
      "qualityHint": [
        "Quality affects starting values. The displayed values follow the same rounding rules as the game, so adjacent quality steps can match.",
        "Качество влияет на начальные характеристики. Из-за округления в игре соседние деления шкалы могут показывать одинаковые значения."
      ]
    },
    "loot": [
      "Dark Manor treasury",
      "Сокровищница Тёмного особняка"
    ],
    "lootChance": "15%"
  },
  {
    "mod": "reliquified",
    "id": "protective_belt",
    "title": [
      "Protective Belt",
      "Защитный пояс"
    ],
    "desc": [
      "Curios belt · relicgoety:protective_belt",
      "Curios: пояс · relicgoety:protective_belt"
    ],
    "summary": [
      "Equip the belt to gain rechargeable Goety shields.",
      "Наденьте пояс, чтобы получить восстанавливаемые щиты Goety."
    ],
    "sections": [
      {
        "title": [
          "Where to find",
          "Где найти"
        ],
        "body": [
          "<p>Each matching chest loot table has a 15% chance to include this relic.</p><ul><li><code>goety:chests/blacksmith_treasure</code></li><li><code>goety:chests/assembly_treasure</code></li></ul>",
          "<p>В каждой подходящей таблице добычи шанс получить эту реликвию составляет 15%.</p><ul><li><code>goety:chests/blacksmith_treasure</code></li><li><code>goety:chests/assembly_treasure</code></li></ul>"
        ]
      }
    ],
    "group": "relics",
    "icon": "assets/relics/protective_belt.png",
    "accent": "#bca1ef",
    "progression": {
      "maxRank": 5,
      "initial": 10,
      "factor": 0.24,
      "abilities": [
        {
          "card": "abilities/protective_belt/attunement",
          "research": {
            "coordinates": [[7, 11], [15, 11], [15, 18], [7, 18], [11, 22], [11, 27], [0, 8], [5, 3], [17, 3], [21, 8], [21, 18], [0, 18]],
            "edges": [[5, 11], [11, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 5], [0, 1], [1, 2], [0, 3], [3, 4], [4, 2]]
          },
          "name": [
            "Bulwark",
            "Оплот"
          ],
          "stats": [
            {
              "label": [
                "Shields",
                "Количество щитов"
              ],
              "first": 3,
              "best": 4,
              "target": 8,
              "unit": ""
            },
            {
              "label": [
                "Recovery time",
                "Время восстановления"
              ],
              "first": 120,
              "best": 114,
              "target": 90,
              "unit": "s"
            }
          ],
          "description": [
            "Grants {0} Goety shields while equipped, without spending souls or replacing shields from spells. Strong hits can break several shields. After the last shield breaks, the full pool returns after {1}. Removing the belt or disabling the ability clears its shields and starts recovery.",
            "Надетый пояс создаёт {0} щита Goety, не расходуя души и не заменяя щиты от заклинаний. Сильные удары могут разбить несколько щитов. После разрушения последнего щита весь запас восстанавливается за {1}. Снятие пояса или отключение способности убирает его щиты и запускает восстановление."
          ],
          "modifiers": [
            {
              "rank": 1,
              "text": [
                "Each belt shield broken by a creature attack grants 3 souls. Fire damage, fall damage and removing the belt grant no souls.",
                "Каждый щит пояса, разрушенный атакой существа, даёт 3 души. Урон от огня, падения и снятие пояса души не дают."
              ]
            },
            {
              "rank": 3,
              "text": [
                "Increases the damage required to break each additional belt shield by 5. With default Goety settings, the threshold rises from 15 to 20 damage. Shields from other sources are unchanged.",
                "Порог урона для разрушения каждого дополнительного щита пояса повышается на 5. При стандартных настройках Goety — с 15 до 20 ед. На щиты из других источников не влияет."
              ]
            },
            {
              "rank": 5,
              "text": [
                "When damage breaks the last belt shield, grants Resistance I for 3 seconds, reducing applicable damage by 20%.",
                "После разрушения последнего щита пояса уроном накладывает Сопротивление I на 3 сек., снижая подходящий урон на 20%."
              ]
            }
          ],
          "experience": [
            "+3 relic XP per belt shield broken by damage.",
            "+3 опыта реликвии за каждый щит пояса, разрушенный уроном."
          ]
        }
      ],
      "qualityHint": [
        "Quality affects starting values. The displayed values follow the same rounding rules as the game, so adjacent quality steps can match.",
        "Качество влияет на начальные характеристики. Из-за округления в игре соседние деления шкалы могут показывать одинаковые значения."
      ]
    },
    "loot": [
      "Blacksmith and Assembly treasuries",
      "Сокровищницы Зловещей кузницы и Чёрного собрания"
    ],
    "lootChance": "15%"
  }
];
