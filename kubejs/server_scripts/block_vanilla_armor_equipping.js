// kubejs/server_scripts/block_vanilla_armor_equipping.js

(() => {
  const EquipmentSlotClass = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')

  const blockedVanillaArmorIds = [
    'minecraft:leather_helmet',
    'minecraft:leather_chestplate',
    'minecraft:leather_leggings',
    'minecraft:leather_boots',

    'minecraft:chainmail_helmet',
    'minecraft:chainmail_chestplate',
    'minecraft:chainmail_leggings',
    'minecraft:chainmail_boots',

    'minecraft:iron_helmet',
    'minecraft:iron_chestplate',
    'minecraft:iron_leggings',
    'minecraft:iron_boots',

    'minecraft:golden_helmet',
    'minecraft:golden_chestplate',
    'minecraft:golden_leggings',
    'minecraft:golden_boots',

    'minecraft:diamond_helmet',
    'minecraft:diamond_chestplate',
    'minecraft:diamond_leggings',
    'minecraft:diamond_boots',

    'minecraft:netherite_helmet',
    'minecraft:netherite_chestplate',
    'minecraft:netherite_leggings',
    'minecraft:netherite_boots',

    'minecraft:turtle_helmet'
  ]

  const armorSlotsToCheck = [
    EquipmentSlotClass.HEAD,
    EquipmentSlotClass.CHEST,
    EquipmentSlotClass.LEGS,
    EquipmentSlotClass.FEET
  ]

  function isBlockedVanillaArmor(stack) {
    return stack && !stack.empty && blockedVanillaArmorIds.includes(stack.id)
  }

  function warnArmorBlocked(player) {
    player.tell(
      Text.of('Vanilla armor cannot be worn in this world.')
        .color(0xAA00FF)
        .bold(true)
    )
  }

  function unequipBlockedArmor(player) {
    let removedAny = false

    armorSlotsToCheck.forEach(slot => {
      const stack = player.getItemBySlot(slot)

      if (!isBlockedVanillaArmor(stack)) return

      const copy = stack.copy()

      player.setItemSlot(slot, Item.empty)
      player.give(copy)

      removedAny = true
    })

    if (removedAny) {
      warnArmorBlocked(player)
      player.sendInventoryUpdate()
    }
  }

  ItemEvents.rightClicked(event => {
    if (!event.player) return

    if (isBlockedVanillaArmor(event.item)) {
      event.cancel()
      warnArmorBlocked(event.player)
    }
  })

  PlayerEvents.inventoryChanged(event => {
    unequipBlockedArmor(event.player)
  })

  PlayerEvents.tick(event => {
    const player = event.player

    if (player.age % 10 !== 0) return

    unequipBlockedArmor(player)
  })
})()