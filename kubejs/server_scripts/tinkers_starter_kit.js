// kubejs/server_scripts/tinkers_starter_kit.js

PlayerEvents.loggedIn(event => {
  const player = event.player
  const stage = 'got_tinkers_starter_kit'

  if (player.stages.has(stage)) {
    console.log(`[Starter Kit] ${player.username} already has starter kit stage.`)
    return
  }

  player.stages.add(stage)

  const starterTool = Item.of('tconstruct:mattock', 
    '{reinforce_level:0,reinforce_max:10,tic_materials:["tconstruct:rock#stone","tconstruct:wood","tconstruct:rock#stone"],tic_modifiers:[{level:1,name:"tconstruct:cultivated"},{level:1,name:"tconstruct:tilling"},{level:2,name:"tconstruct:stonebound"}],tic_multipliers:{"tconstruct:attack_damage":1.1f,"tconstruct:durability":1.25f,"tconstruct:mining_speed":1.1f},tic_persistent:{},tic_stats:{"tconstruct:attack_damage":2.75f,"tconstruct:attack_speed":0.9f,"tconstruct:durability":162.5f,"tconstruct:harvest_tier":"minecraft:stone","tconstruct:mining_speed":4.4f},tic_volatile_data:{abilities:1,upgrades:3}}'
  )

  const starterBundle = Item.of('minecraft:bundle', {
    Items: [
      { id: 'tconstruct:crafting_station', Count: 1 },
      { id: 'tconstruct:tinker_station', Count: 1 },
      { id: 'tconstruct:part_builder', Count: 1 },
      { id: 'tconstruct:seared_table', Count: 1 }, 
      { id: 'tconstruct:seared_faucet', Count: 1 },
      { id: 'tconstruct:seared_melter', Count: 1 },
      { id: 'tconstruct:seared_heater', Count: 1 },
      { id: 'tconstruct:pattern', Count: 8 },
      { id: 'minecraft:bread', Count: 16 },
      { id: 'minecraft:sand', Count: (64 - 31)}
    ]
  })

  player.give(starterBundle)
  player.give(starterTool)

  player.tell(
    Text.of('You received a Tinkers starter bundle.')
      .color(0xAA00FF)
      .bold(true)
  )

  console.log(`[Starter Kit] Gave Tinkers starter bundle to ${player.username}.`)
})