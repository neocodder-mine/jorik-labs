export const frameFixArticles = [{
    mod: 'relics-frame-fix',
    id: 'installation',
    group: 'guide',
    branch: false,
    title: ['Installation and setup', 'Установка и настройка'],
    desc: [
        'Restore the original size of animated tooltip frames in Relics and its add-ons.',
        'Как вернуть анимированным рамкам подсказок в Relics и его аддонах исходный размер.'
    ],
    sections: [
        {
            title: ['Requirements for 1.1.0', 'Требования для версии 1.1.0'],
            body: [
                '<p>Use Minecraft 1.21.1 with NeoForge 21.1.265 or later in the 21.1 series. Install <a href="https://modrinth.com/mod/relics-mod">Relics</a> 0.12.15 or later and <a href="https://modrinth.com/mod/geckolib">GeckoLib</a> for the same Minecraft version and loader.</p>',
                '<p>Для Minecraft 1.21.1 нужен NeoForge версии 21.1.265 или новее из ветки 21.1. Установите <a href="https://modrinth.com/mod/relics-mod">Relics</a> версии 0.12.15 или новее и <a href="https://modrinth.com/mod/geckolib">GeckoLib</a> для той же версии игры и загрузчика.</p>'
            ]
        },
        {
            title: ['Install and verify', 'Установка и проверка'],
            body: [
                '<ol><li>Close the game. Download the Frame Fix JAR from <a href="https://www.curseforge.com/minecraft/mc-mods/relics-frame-fix/files/all">CurseForge</a> or <a href="https://modrinth.com/mod/relics-frame-fix/versions">Modrinth</a>.</li><li>Place it in the <code>mods</code> folder of your Minecraft instance and start the game.</li><li>Hover over a relic in your inventory. The animated border should fit the tooltip.</li></ol><p>Frame Fix detects new frames automatically, including Astral Satchel. Individual items need no configuration.</p>',
                '<ol><li>Закройте игру. Скачайте JAR-файл Frame Fix с <a href="https://www.curseforge.com/minecraft/mc-mods/relics-frame-fix/files/all">CurseForge</a> или <a href="https://modrinth.com/mod/relics-frame-fix/versions">Modrinth</a>.</li><li>Положите его в папку <code>mods</code> своей сборки и запустите игру.</li><li>Наведите курсор на реликвию в инвентаре. Анимированная рамка должна совпадать с границами подсказки.</li></ol><p>Мод автоматически распознаёт новые рамки, включая Astral Satchel. Настраивать каждый предмет отдельно не нужно.</p>'
            ]
        }
    ]
}];
