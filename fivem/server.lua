RegisterCommand('admin', function(source)
  TriggerClientEvent('ceflab:openAdmin', source)
end, false)

RegisterNetEvent('ceflab:openAdmin', function()
  -- Этот event можно вызывать с сервера после проверки прав администратора.
  -- Клиент откроет админ-панель через NUI.
end)
