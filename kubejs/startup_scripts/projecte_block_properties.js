// kubejs/startup_scripts/projecte_block_properties.js

BlockEvents.modification(event => {
  const projecteBlocks = [
    'projecte:dm_pedestal',
    'projecte:dark_matter_block',
    'projecte:dm_furnace',
    'projecte:red_matter_block',
    'projecte:rm_furnace'
  ]

  projecteBlocks.forEach(blockId => {
    event.modify(blockId, block => {
      block.destroySpeed = 50.0
      block.explosionResistance = 1200.0
      block.requiresTool = true
    })
  })
})