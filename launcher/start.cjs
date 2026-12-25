#!/usr/bin/env node
const fs=require('node:fs')
const path=require('node:path')
const {spawn}=require('node:child_process')
const root=path.join(process.env.LOCALAPPDATA,'Lizi','DshLauncher','app')
fs.mkdirSync(root,{recursive:true})
const bundled='LiziDSH-'+require('./package.json').version+'.exe'
const versions=fs.readdirSync(root).filter(n=>/^LiziDSH-\d+\.\d+\.\d+\.exe$/.test(n))
const latest=[...versions,bundled].sort((a,b)=>b.localeCompare(a,'en',{numeric:true}))[0]
const file=path.join(root,latest)
if(!fs.existsSync(file))fs.copyFileSync(path.join(__dirname,'LiziDSH.exe'),file,fs.constants.COPYFILE_EXCL)
spawn(file,[],{cwd:root,detached:true,stdio:'ignore'}).unref()
