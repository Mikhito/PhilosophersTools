// kubejs/server_scripts/projecte_mining_tags.js

ServerEvents.tags('block', event => {
  const blocks = [
    "projecte:dm_pedestal",
    "projecte:dark_matter_block",
    "projecte:dm_furnace",
    "projecte:dm_pedestal",
    "projecte:red_matter_block",
    "projecte:rm_furnace"
  ]

  // Put the exact ProjectE tags you found here.
  // Do NOT include the # symbol.
  const projecteRequirementTags = [
    'projecte:needs_dark_matter_tool',
    'projecte:needs_red_matter_tool',
    'projecte:mineable/dark_matter',
    'projecte:mineable/red_matter'
  ]

  // Clear ProjectE's special tool requirements
  projecteRequirementTags.forEach(tag => {
    event.removeAll(tag)
    console.log(`[ProjectE Mining] Cleared ${tag}`)
  })

  blocks.forEach(block => {
    // Make sure it is mineable by a pickaxe
    event.add('minecraft:mineable/pickaxe', block)

    // Remove this block from normal vanilla requirement tags for testing
    event.remove('minecraft:needs_stone_tool', block)
    event.remove('minecraft:needs_iron_tool', block)
    event.remove('minecraft:needs_diamond_tool', block)

    // Also remove common Forge/custom requirement candidates
    event.remove('forge:needs_netherite_tool', block)
    event.remove('forge:needs_dark_matter_tool', block)
    event.remove('forge:needs_red_matter_tool', block)

    console.log(`[ProjectE Mining] Made ${block} pickaxe-mineable with no tier requirement for testing.`)
  })
})