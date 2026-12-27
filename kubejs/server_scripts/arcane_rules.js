// Arcane Forge: stand rules for every new world. Applied once; the owner can change them later.
ServerEvents.loaded(event => {
  const data = event.server.persistentData
  if (data.getBoolean('arcaneStandRules')) return
  event.server.runCommandSilent('gamerule standGriefing false')
  event.server.runCommandSilent('gamerule chanceMobSpawnsWithStand 0')
  data.putBoolean('arcaneStandRules', true)
})
