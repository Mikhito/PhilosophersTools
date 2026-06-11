// kubejs/server_scripts/qol_recipes.js

ServerEvents.recipes(event => {
    // shears are back    
    event.shaped('minecraft:shears', [
        ' I',
        'I '
    ], {
        I: 'minecraft:iron_ingot'
    }).id('kubejs:shears')
    // flint and steel is back
    event.shapeless('minecraft:flint_and_steel', [
        'minecraft:iron_ingot',
        'minecraft:flint'
    ]).id('kubejs:flint_and_steel')
})