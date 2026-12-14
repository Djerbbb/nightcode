RegisterCommand('admin', function(source)
  if source > 0 then
    -- Для продакшена добавьте проверку прав (ACE / ESX / QBCore / Qbox).
    TriggerClientEvent('ceflab:openAdmin', source)
  end
end, false)
