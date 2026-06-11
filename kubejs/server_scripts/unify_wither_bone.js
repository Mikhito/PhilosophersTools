// kubejs/server_scripts/unify_wither_bones.js

ServerEvents.recipes(event => {
  const keep = 'iceandfire:witherbone'

  const remove = [
    'tconstruct:necrotic_bone',
    'bhc:wither_bone'
  ]

  remove.forEach(item => {
    // Any recipe input that used the duplicate bone now uses Ice and Fire's bone
    event.replaceInput({}, item, keep)

    // Remove recipes that directly output the duplicate bone
    event.remove({ output: item })

    // Optional conversion recipe, useful if the item still appears from loot before obliteration
    event.shapeless(keep, [item])
  })
})

