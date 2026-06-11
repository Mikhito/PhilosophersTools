// kubejs/server_scripts/projecte_nether_gate.js

ServerEvents.recipes(event => {
  // Remove the normal Philosopher's Stone recipe
  event.remove({ output: 'projecte:philosophers_stone' })

  // New Nether-gated version
  event.shaped('projecte:philosophers_stone', [
    'GNG',
    'RDR',
    'GNG'
  ], {
    G: 'minecraft:glowstone_dust',
    R: 'minecraft:redstone',
    D: 'minecraft:diamond',
    N: 'minecraft:blaze_rod'
  })
})