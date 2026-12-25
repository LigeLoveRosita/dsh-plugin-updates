# LiziDSH · Windows 启动器

[下载最新版 LiziDSH.exe](https://github.com/LigeLoveRosita/dsh-plugin-updates/releases/latest/download/LiziDSH.exe) · [版本日志](https://github.com/LigeLoveRosita/dsh-plugin-updates/releases) · [插件动态](https://dsh.lizi.click/updates)

双击 EXE 即可打开，无需安装 Node.js。已有 npm 的用户也可运行 `npx --yes lizi-dsh-launcher`。npm 入口将启动器放到本机应用数据目录，后续优先打开该目录中的最新版。

## 更新启动器

从 1.5.0 开始，启动、回到窗口和运行期间会通过 dsh.lizi.click 检查版本。发现新版时弹窗显示版本号和更新日志。「稍后」会在本次运行中暂缓提醒，点「刷新」可以重新检查。

点「立即更新」后，新 EXE 下载到原目录。通过 SHA-256 和程序集版本校验后，旧版退出，新窗口自动打开。新版窗口成功显示后将上一版移入回收站。请将启动器放在有写入权限的本地目录。若下载失败，旧版仍可使用。直接下载的用户下次请打开带新版本号的文件。

## 管理插件

勾选插件后点「安装所选」，或从右上角「更新动态」单独更新或全部更新。安装和卸载插件会重启 DSH，请先保存工作。更新启动器本身不重启 DSH。Bilibili 解析需要 Python 3.10+ 及 py。

每分钟检查一次轻量版本标记，有变化时重新读取插件列表。npm 搜索收录和缓存可能造成延迟。已安装列表读取当前 DSH 桌面配置，隐藏 dshmarket。仅本机发现的第三方插件请到原商店更新。

## 1.5.1

- 内置 lizi-clean 1.2.2，删除入口仅保留在会话旁的「…」菜单。已有用户在「更新动态」点击会话删除的「更新」。

## 1.5.0

- 新增启动器版本弹窗、发行说明和一键更新。
- 改用 Vercel 检查更新和提供下载入口。
- 插件目录有变化时自动刷新，保留多选、壁纸和独立的插件更新面板。
