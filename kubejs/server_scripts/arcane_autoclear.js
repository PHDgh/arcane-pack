// Arcane Forge: автоочистка мусора с земли каждые 5 минут
let arcTicks = 0
ServerEvents.tick(event => {
  arcTicks++
  let server = event.server
  if (arcTicks == 4800) server.runCommandSilent('tellraw @a {"text":"[Очистка] Через 60 секунд исчезнут лежащие на земле предметы","color":"yellow"}')
  if (arcTicks == 5800) server.runCommandSilent('tellraw @a {"text":"[Очистка] Через 10 секунд!","color":"red"}')
  if (arcTicks < 6000) return
  arcTicks = 0
  server.runCommandSilent('scoreboard objectives add arc_age dummy')
  server.runCommandSilent('execute as @e[type=item] store result score @s arc_age run data get entity @s Age')
  // остаются: свежие (меньше 2 минут), с NBT (зачарованные, именные, снаряжение) и ценные
  let keep = ['minecraft:diamond', 'minecraft:netherite_ingot', 'minecraft:netherite_scrap', 'minecraft:nether_star', 'minecraft:totem_of_undying', 'minecraft:elytra', 'minecraft:dragon_egg']
  let filter = 'type=item,scores={arc_age=2400..},nbt=!{Item:{tag:{}}}'
  keep.forEach(id => { filter += ',nbt=!{Item:{id:"' + id + '"}}' })
  server.runCommandSilent('kill @e[' + filter + ']')
  server.runCommandSilent('tellraw @a {"text":"[Очистка] Мусор убран","color":"green"}')
})