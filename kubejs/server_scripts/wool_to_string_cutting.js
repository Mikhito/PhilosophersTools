ServerEvents.recipes(event => {
    // cutting wool to string
    event.custom({
    type: 'farmersdelight:cutting',
    ingredients: [
      {
        tag: 'minecraft:wool'
      }
    ],
    tool: {
      tag: 'forge:tools/knives'
    },
    result: [
      {
        item: 'minecraft:string',
        count: 4
      }
    ]
    }).id('kubejs:cutting/wool_to_string')
    }
)