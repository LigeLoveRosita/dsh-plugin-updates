import fs from 'node:fs'
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'))
const get=async url=>{
  const r=await fetch(url,{signal:AbortSignal.timeout(20000)})
  if(!r.ok)throw Error(r.status+' '+url)
  return r.json()
}
const notes=read('notes.json')
const old=fs.existsSync('updates.json')?read('updates.json').entries:[]
const entries=new Map(old.map(x=>[x.name+'@'+x.version,x]))
const catalog=await get('https://dsh.lizi.click/v1/plugins')
const search=await get('https://registry.npmjs.org/-/v1/search?text=maintainer:lige90098&size=250')
const names=new Set([...catalog.items.map(x=>x.name),...search.objects.map(x=>x.package.name)])
for(const name of names){
  if(!/^(?:@[a-z0-9._-]+\/)?[a-z0-9][a-z0-9._-]*$/.test(name))continue
  const pkg=await get('https://registry.npmjs.org/'+name.replace('/','%2F'))
  if(!pkg.maintainers?.some(m=>m.name==='lige90098'))continue
  const title=catalog.items.find(i=>i.name===name)?.displayName||name
  const versions=Object.values(pkg.versions).filter(v=>v.name===name&&v._npmUser?.name==='lige90098'&&v.dsh?.bundle&&/^\d+\.\d+\.\d+$/.test(v.version)&&pkg.time[v.version]).sort((a,b)=>pkg.time[a.version].localeCompare(pkg.time[b.version]))
  for(const [i,v] of versions.entries()){
    const key=name+'@'+v.version
    const detail=notes[key]||v.dsh?.releaseNotes||(i?'发布新版本，暂无详细说明。':v.description)
    entries.set(key,{name,title,version:v.version,kind:i?'更新':'新增',date:pkg.time[v.version],detail:String(detail||'新增 DSH 插件').slice(0,600)})
  }
}
const rows=[...entries.values()].sort((a,b)=>b.date.localeCompare(a.date))
if(!rows.length)throw Error('empty feed')
fs.writeFileSync('updates.json',JSON.stringify({schema:1,entries:rows},null,2)+'\n')
const clean=s=>String(s).replace(/[<>|\r\n]/g,' ')
fs.writeFileSync('README.md',[
'# DSH 插件动态','',
'[下载 Windows 启动器](https://github.com/LigeLoveRosita/dsh-plugin-updates/releases/latest/download/LiziDSH.exe) · [启动器使用说明](launcher/README.md) · [机器可读更新记录](updates.json)','',
'启动器右上角可查看新插件和版本说明。点击「更新」或「安装」会直接在本机执行，操作前请保存 DSH 中的工作。','',
'每小时检查 dsh.lizi.click 和 npm 账号 lige90098 发布的 DSH 插件。日期使用北京时间。可在 notes.json 里按 包名@版本 填写更新说明，也可在发布包的 dsh.releaseNotes 中提供。未提供说明时只记录版本。','',
'| 日期 | 类型 | 插件 | 版本 | 说明 |','| --- | --- | --- | --- | --- |',
...rows.map(x=>'| '+[new Date(Date.parse(x.date)+28800000).toISOString().slice(0,10),x.kind,x.title,x.version,x.detail].map(clean).join(' | ')+' |'),''].join('\n'))
