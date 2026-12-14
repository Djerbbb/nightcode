local hudVisible = true

local function openPhone()
  SetNuiFocus(true, true)
  SendNUIMessage({ action = 'openPhone' })
end

local function openAdmin()
  SetNuiFocus(true, true)
  SendNUIMessage({ action = 'openAdmin' })
end

RegisterNetEvent('ceflab:openAdmin', openAdmin)

RegisterCommand('ceflab_phone', openPhone, false)
RegisterCommand('ceflab_admin', openAdmin, false)

RegisterCommand('ceflab_hud', function()
  hudVisible = not hudVisible
  SendNUIMessage({ action = 'toggleHud', visible = hudVisible })
end, false)

RegisterKeyMapping('ceflab_phone', 'CEF.LAB: открыть телефон', 'keyboard', 'F1')
RegisterKeyMapping('ceflab_admin', 'CEF.LAB: открыть админ-панель', 'keyboard', 'F2')
RegisterKeyMapping('ceflab_hud', 'CEF.LAB: показать/скрыть HUD', 'keyboard', 'F6')

RegisterNUICallback('closePhone', function(_, cb)
  SetNuiFocus(false, false)
  cb('ok')
end)

RegisterNUICallback('closeAdmin', function(_, cb)
  SetNuiFocus(false, false)
  cb('ok')
end)

-- Демо-данные. В реальном ресурсе замените на данные с сервера/БД.
CreateThread(function()
  Wait(1000)
  SendNUIMessage({
    action = 'setPlayer',
    data = {
      id = GetPlayerServerId(PlayerId()),
      name = GetPlayerName(PlayerId()),
      job = 'Механик',
      cash = 12450,
      bank = 248900,
      health = 86,
      armor = 62,
      hunger = 71,
      thirst = 58,
      stamina = 84
    }
  })
end)
