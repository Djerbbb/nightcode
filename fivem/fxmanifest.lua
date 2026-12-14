fx_version 'cerulean'
game 'gta5'
lua54 'yes'

name 'ceflab-ui'
author 'CEF.LAB / NIGHTCODE'
description 'Open-source React UI kit demo for FiveM: HUD, phone, admin panel'
version '0.1.0'

ui_page 'web/index.html'

files {
  'web/index.html',
  'web/assets/*',
  'web/backdrop.jpg'
}

client_script 'client.lua'
server_script 'server.lua'
