// kubejs/server_scripts/tinkers_butcher_knife_tallow.js

LootJS.modifiers(event => {
  const livestock = [
    'minecraft:cow',
    'minecraft:mooshroom',
    'minecraft:pig',
    'minecraft:sheep',
    'minecraft:chicken',
    'minecraft:goat',
    'minecraft:rabbit'
  ]

  // Replace this with the exact item ID from /kubejs hand or F3+H in JEI.
  // Keep .ignoreNBT(), because Tinkers tools usually store materials/modifiers in NBT.
  const butcherKnives = [
    Item.of('additionalweaponry:butcher_knife').ignoreNBT()
  ]

  livestock.forEach(entity => {
    butcherKnives.forEach(knife => {
      event.addEntityLootModifier(entity)
        .killedByPlayer()
        .matchMainHand(knife)
        .addLoot('occultism:tallow')
    })
  })
})