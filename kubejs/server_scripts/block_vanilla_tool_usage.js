// kubejs/server_scripts/block_vanilla_tool_usage.js

(() => {
  const blockedVanillaToolIds = [
    // Swords
    'minecraft:wooden_sword',
    'minecraft:stone_sword',
    'minecraft:iron_sword',
    'minecraft:golden_sword',
    'minecraft:diamond_sword',
    'minecraft:netherite_sword',

    // Pickaxes
    'minecraft:wooden_pickaxe',
    'minecraft:stone_pickaxe',
    'minecraft:iron_pickaxe',
    'minecraft:golden_pickaxe',
    'minecraft:diamond_pickaxe',
    'minecraft:netherite_pickaxe',

    // Axes
    'minecraft:wooden_axe',
    'minecraft:stone_axe',
    'minecraft:iron_axe',
    'minecraft:golden_axe',
    'minecraft:diamond_axe',
    'minecraft:netherite_axe',

    // Shovels
    'minecraft:wooden_shovel',
    'minecraft:stone_shovel',
    'minecraft:iron_shovel',
    'minecraft:golden_shovel',
    'minecraft:diamond_shovel',
    'minecraft:netherite_shovel',

    // Hoes
    'minecraft:wooden_hoe',
    'minecraft:stone_hoe',
    'minecraft:iron_hoe',
    'minecraft:golden_hoe',
    'minecraft:diamond_hoe',
    'minecraft:netherite_hoe',

    // Extra craftable vanilla combat gear
    'minecraft:shield',
    'minecraft:bow',
    'minecraft:crossbow'
  ]

  function isBlockedVanillaTool(stack) {
    return stack && !stack.empty && blockedVanillaToolIds.includes(stack.id)
  }

  function warnToolBlocked(player) {
    if (!player) return

    player.tell(
      Text.of('Vanilla tools and weapons cannot be used in this world. They are only crafting components.')
        .color(0xAA00FF)
        .bold(true)
    )
  }

  BlockEvents.leftClicked(event => {
    if (!event.player) return

    if (isBlockedVanillaTool(event.player.mainHandItem)) {
      event.cancel()
      warnToolBlocked(event.player)
    }
  })

  BlockEvents.broken(event => {
    if (!event.player) return

    if (isBlockedVanillaTool(event.player.mainHandItem)) {
      event.cancel()
      warnToolBlocked(event.player)
    }
  })

  BlockEvents.rightClicked(event => {
    if (!event.player) return

    if (isBlockedVanillaTool(event.player.mainHandItem)) {
      event.cancel()
      warnToolBlocked(event.player)
    }
  })

  ItemEvents.rightClicked(event => {
    if (isBlockedVanillaTool(event.item)) {
      event.cancel()
      warnToolBlocked(event.player)
    }
  })

  ItemEvents.entityInteracted(event => {
    if (isBlockedVanillaTool(event.item)) {
      event.cancel()
      warnToolBlocked(event.player)
    }
  })

  EntityEvents.hurt(event => {
    const attacker = event.source.player

    if (!attacker) return

    if (isBlockedVanillaTool(attacker.mainHandItem)) {
      event.cancel()
      warnToolBlocked(attacker)
    }
  })
})()