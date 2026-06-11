// kubejs/server_scripts/punchy_weapon_and_shield_tags.js
//
// Secondary compatibility layer. The Better Combat fix is in kubejs/data/*/weapon_attributes/*.json.
// Keep this mostly for shields and any tag-based checks.

ServerEvents.tags('item', event => {
  function addTags(items, tags) {
    items.forEach(item => {
      if (item.includes('*')) {
        console.warn(`[Punchy Tags] Skipping wildcard item '${item}'. Use exact item IDs only.`)
        return
      }
      tags.forEach(tag => event.add(tag, item))
    })
  }

  const swords = [
    'additionalweaponry:cutlass',
    'tconstruct:pickaxe',
    'tconstruct:sword',
    'tinkers_katanas:katana',
    'sakuratinker:blade_convergence',
    'tinkers_advanced:electron_tuner'
  ]

  const axes = [
    'tconstruct:hand_axe',
    'tconstruct:pickadze',
    'tconstruct:mattock',
    'tconstruct:broadaxe',
    'tinkers_thinking:paxel'
  ]

  const daggers = [
    'additionalweaponry:butcher_knife',
    'additionalweaponry:sniffer_claws',
    'tconstruct:dagger',
    'tinkers_thinking:knife',
    // Add exact Tinkers Delight knife IDs here. Wildcards do not work in tags or weapon_attributes files.
    // 'tinkersdelight:example_knife',
    'sakuratinker:vampire_knife'
  ]

  const spears = [
    'tinkers_ingenuity:meteor_spear',
    'tcompat:glaive',
    'tconstruct:excavator',
    'tconstruct:javelin',
    'tinkers_things:halberd',
    'tinker_rapier:estoc_tic',
    'tinker_rapier:rapier_tic',
    'sakuratinker:swift_sword'
  ]

  const claymores = [
    'tconstruct:cleaver',
    'sakuratinker:great_sword'
  ]

  const hammers = [
    'tconstruct:sledge_hammer',
    'tconstruct:vein_hammer',
    'tinkers_thinking:mace'
  ]

  const scythes = [
    'tcompat:kama',
    'tconstruct:schyte',
    'tconstruct:scythe'
  ]

  const shields = [
    'tinkersinnovation:round_shield',
    'tinkersinnovation:heavy_shield',
    'tconstruct:plate_shield',
    'tinkers_things:laminar_shield'
  ]

  const bows = [
    // Add exact bow IDs here.
  ]

  const crossbows = [
    // Add exact crossbow IDs here.
  ]

  const tridents = [
    'additionalweaponry:pitchfork'
  ]

  addTags(swords, [
    'minecraft:swords',
    'forge:tools/swords',
    'forge:weapons',
    'forge:weapons/swords'
  ])

  addTags(axes, [
    'minecraft:axes',
    'forge:tools/axes',
    'forge:weapons',
    'forge:weapons/axes'
  ])

  addTags(daggers, [
    'forge:tools/knives',
    'forge:tools/daggers',
    'forge:weapons',
    'forge:weapons/knives',
    'forge:weapons/daggers'
  ])

  addTags(spears, [
    'forge:tools/spears',
    'forge:tools/lances',
    'forge:weapons',
    'forge:weapons/spears',
    'forge:weapons/lances'
  ])

  addTags(claymores, [
    'minecraft:swords',
    'forge:tools/swords',
    'forge:tools/claymores',
    'forge:tools/greatswords',
    'forge:weapons',
    'forge:weapons/claymores',
    'forge:weapons/greatswords'
  ])

  addTags(hammers, [
    'forge:tools/hammers',
    'forge:tools/maces',
    'forge:weapons',
    'forge:weapons/hammers',
    'forge:weapons/maces'
  ])

  addTags(scythes, [
    'forge:tools/scythes',
    'forge:tools/sickles',
    'forge:weapons',
    'forge:weapons/scythes',
    'forge:weapons/sickles'
  ])

  addTags(shields, [
    'minecraft:shields',
    'forge:shields',
    'forge:tools/shields',
    'forge:weapons',
    'forge:weapons/shields'
  ])

  addTags(bows, [
    'minecraft:bows',
    'forge:tools/bows',
    'forge:weapons',
    'forge:weapons/bows'
  ])

  addTags(crossbows, [
    'minecraft:crossbows',
    'forge:tools/crossbows',
    'forge:weapons',
    'forge:weapons/crossbows'
  ])

  addTags(tridents, [
    'minecraft:tridents',
    'forge:tools/tridents',
    'forge:weapons',
    'forge:weapons/tridents',
    'forge:tools/spears',
    'forge:weapons/spears'
  ])
})
