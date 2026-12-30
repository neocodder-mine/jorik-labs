const stat = (label, first, best, target, unit) => ({ label, first, best, target, unit, decimals: 1 });

function relic({ id, title, slot, summary, accent, loot, tables, ability }) {
    const chests = tables.map(name => '<code>vampirism:chests/' + name + '</code>').join('<br>');
    return {
        mod: 'reliquified-vampirism',
        id, title, summary, accent, loot,
        desc: slot.map(label => label + ' · reliquified_vampirism:' + id),
        icon: 'assets/relics/' + id + '.png',
        group: 'relics',
        sections: [{
            title: ['Where to find', 'Где найти'],
            body: [
                '<p>By default, each eligible chest has a 20% chance to roll for a relic. Relics then picks one of the eligible items by weight. This relic has a weight of 250 in each table below.</p>' + chests,
                '<p>По умолчанию в каждом подходящем сундуке с шансом 20% появляется одна реликвия. Какую именно вы получите, зависит от веса всех подходящих предметов. Вес этой реликвии в каждой из таблиц ниже равен 250.</p>' + chests
            ]
        }],
        progression: {
            maxRank: 5, initial: 10, factor: 0.24, abilities: [ability],
            qualityHint: [
                'Each step adds half a star. The slider previews the same quality for all stats. In game, each stat rolls separately.',
                'Один шаг равен половине звезды. Ползунок задаёт одинаковое качество для всех характеристик. В игре качество каждой характеристики определяется отдельно.'
            ]
        }
    };
}

export const vampirismArticles = [
    relic({
        id: 'crimson_signet',
        title: ["Crimson Signet", "Алый перстень"],
        slot: ["Vampire · Curios ring", "Вампир · Curios, кольцо"],
        summary: ["Feed on a creature to heal your wounds.", "Пейте кровь существ, чтобы восстановить здоровье."],
        accent: '#ff6377',
        loot: ["Vampire altars and huts", "Алтари и хижины вампиров"],
        tables: ["vampire_altar", "vampire_hut"],
        ability: {
            name: ["Blood Tithe", "Кровавая десятина"],
            card: 'abilities/crimson_signet/blood_tithe',
            research: {
                coordinates: [[10, 3], [6, 10], [3, 16], [5, 22], [10, 26], [16, 22], [18, 16], [14, 10], [10, 18]],
                edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [4, 8]]
            },
            stats: [
                stat(["Healing", "Исцеление"], 1, 2, 5, 'HP'),
                stat(["Cooldown", "Перезарядка"], 16, 14, 8, 's')
            ],
            description: ["Feed on a creature while wounded to restore {0}. The signet recharges in {1}. Bottled blood does not trigger it.", "Если у вас неполное здоровье, укус существа восстанавливает {0}. Перезарядка занимает {1}. Кровь из бутылки не активирует перстень."],
            modifiers: [
                { rank: 1, text: ["Quickening — Gain Speed I for 3 s when healed.", "Учащённый пульс — После исцеления даёт Скорость I на 3 с."] },
                { rank: 3, text: ["Pure Blood — The signet also removes Poison.", "Чистая кровь — При исцелении снимает отравление."] },
                { rank: 5, text: ["Last Drop — Double the healing at or below 30% health.", "Последняя капля — При 30% здоровья или меньше исцеление удваивается."] }
            ],
            experience: ["Gain 4 XP when a bite restores health.", "+4 опыта за укус, восстановивший здоровье."]
        }
    }),
    relic({
        id: 'vesper_brooch',
        title: ["Vesper Brooch", "Брошь сумерек"],
        slot: ["Vampire · Curios necklace", "Вампир · Curios, ожерелье"],
        summary: ["Vanish for a few seconds when you leave bat form.", "Станьте невидимым на несколько секунд после выхода из формы летучей мыши."],
        accent: '#bc96fb',
        loot: ["Crypts and vampire dungeons", "Склепы и подземелья вампиров"],
        tables: ["crypt", "dungeon/vampire_dungeon"],
        ability: {
            name: ["Vanishing Flight", "На исходе ночи"],
            card: 'abilities/vesper_brooch/nightfall',
            research: {
                coordinates: [[1, 8], [6, 11], [10, 15], [15, 11], [20, 8], [17, 18], [13, 17], [10, 23], [7, 17], [4, 18]],
                edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0]]
            },
            stats: [
                stat(["Duration", "Длительность"], 3, 4, 8, 's'),
                stat(["Cooldown", "Перезарядка"], 35, 30, 18, 's')
            ],
            description: ["When you leave bat form, gain Invisibility for {0}. The brooch recharges in {1}.", "При выходе из формы летучей мыши вы получаете Невидимость на {0}. Перезарядка броши занимает {1}."],
            modifiers: [
                { rank: 1, text: ["Soft Landing — Also grants Slow Falling for the same duration.", "Мягкая посадка — На время действия даёт Плавное падение."] },
                { rank: 3, text: ["Tailwind — Also grants Speed II for the same duration.", "Попутный ветер — На время действия даёт Скорость II."] },
                { rank: 5, text: ["Eclipse — Gain Sunscreen from Vampirism for the same duration.", "Затмение — На время действия даёт защиту от солнца из Vampirism."] }
            ],
            experience: ["Gain 6 XP when the veil activates.", "+6 опыта за срабатывание броши."]
        }
    }),
    relic({
        id: 'dawn_sight',
        title: ["Dawn Monocle", "Монокль рассвета"],
        slot: ["Hunter · Curios head", "Охотник · Curios, голова"],
        summary: ["Reveal vampires and deal extra damage with Vampirism crossbow bolts.", "Болты арбалетов Vampirism подсвечивают вампиров и наносят им дополнительный урон."],
        accent: '#ffc262',
        loot: ["Hunter outposts · Smithy and special tower chests", "Аванпосты охотников · Кузница и особые сундуки в башнях"],
        tables: ["hunter_outpost_smith", "hunter_outpost_tower_special"],
        ability: {
            name: ["Silver Trajectory", "Серебряная траектория"],
            card: 'abilities/dawn_sight/silver_line',
            research: {
                coordinates: [[3, 25], [8, 19], [12, 14], [18, 6], [12, 7], [18, 12], [4, 18], [10, 24]],
                edges: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [6, 1], [1, 7]]
            },
            stats: [
                stat(["Bonus damage", "Дополнительный урон"], 2, 3, 6, ''),
                stat(["Duration", "Длительность"], 3, 4, 9, 's')
            ],
            description: ["Hit an enemy vampire with a Vampirism crossbow bolt to deal {0} extra damage and make the target glow for {1}.", "При попадании по враждебному вампиру болт арбалета Vampirism наносит дополнительно {0} урона и подсвечивает цель на {1}."],
            modifiers: [
                { rank: 1, text: ["Pin Down — Hits apply Slowness I for 2 s.", "Пригвоздить — Попадание накладывает Замедление I на 2 с."] },
                { rank: 3, text: ["Long Shot — At 12 blocks or more, the monocle’s damage bonus increases by 50%.", "Дальний выстрел — На расстоянии от 12 блоков бонус к урону монокля возрастает на 50%."] },
                { rank: 5, text: ["Last Light — Deal 3 more damage to targets at or below 25% health.", "Последний луч — Цели с 25% здоровья или меньше получают ещё 3 ед. урона."] }
            ],
            experience: ["Gain 2 XP for each bolt that damages a vampire.", "+2 опыта за попадание болтом по вампиру с нанесением урона."]
        }
    }),
    relic({
        id: 'garlic_censer',
        title: ["Garlic Censer", "Чесночное кадило"],
        slot: ["Hunter · Curios belt", "Охотник · Curios, пояс"],
        summary: ["Release garlic smoke when a vampire wounds you.", "Когда вампир ранит вас, кадило выпускает чесночный дым."],
        accent: '#72ddc9',
        loot: ["Hunter outposts · Alchemy and tent chests", "Аванпосты охотников · Алхимическая мастерская и палатки"],
        tables: ["hunter_outpost_alchemy", "hunter_outpost_tent"],
        ability: {
            name: ["White Smoke", "Белый дым"],
            card: 'abilities/garlic_censer/white_smoke',
            research: {
                coordinates: [[10, 4], [7, 10], [11, 14], [5, 18], [16, 18], [7, 24], [14, 24], [10, 27]],
                edges: [[0, 1], [1, 2], [2, 3], [2, 4], [3, 5], [5, 7], [7, 6], [6, 4], [3, 4]]
            },
            stats: [
                stat(["Radius", "Радиус"], 3, 4, 7, 'blocks'),
                stat(["Duration", "Длительность"], 4, 5, 10, 's'),
                stat(["Cooldown", "Перезарядка"], 35, 30, 16, 's')
            ],
            description: ["When a vampire hurts you, the censer releases smoke within {0}. The attacker and other vampire mobs targeting you must be in sight to receive Garlic I for {1}. The censer recharges in {2} if it affects a target.", "Когда вампир наносит вам урон, кадило выпускает дым в радиусе {0}. Нападающий и другие преследующие вас мобы-вампиры в пределах видимости получают эффект чеснока I на {1}. Если дым задел хотя бы одну цель, кадило перезаряжается {2}."],
            modifiers: [
                { rank: 1, text: ["Repulsion — The pulse knocks affected vampires back.", "Отпор — Дым отталкивает задетых вампиров."] },
                { rank: 3, text: ["Acrid Fumes — Applies Garlic II instead of Garlic I.", "Едкие пары — Усиливает эффект чеснока до II уровня."] },
                { rank: 5, text: ["Sanctuary — Gain Resistance I for 4 s when the censer activates.", "Убежище — При срабатывании даёт Сопротивление I на 4 с."] }
            ],
            experience: ["Gain 5 XP for each pulse that reaches a target.", "+5 опыта за вспышку, задевшую хотя бы одну цель."]
        }
    })
];
