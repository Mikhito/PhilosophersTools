ServerEvents.recipes(event => {
  const keep = 'tconstruct:copper_nugget'
  const remove = 'iceandfire:copper_nugget'

  // Make recipes that use the unwanted nugget accept/use the kept one instead
  event.replaceInput({}, remove, keep)

  // Remove crafting recipes that directly output the unwanted nugget
  event.remove({ output: remove })

  // Add a conversion recipe in case the unwanted nugget still appears from loot/drops
  event.shapeless(keep, [remove])
})