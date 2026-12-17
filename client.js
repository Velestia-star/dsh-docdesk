window.__ModuleLoader__.load({
  id: 'dsh-docdesk',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } = React

    const PANEL_ID = 'materials'
    const NS = 'dsh-docdesk'
    const API_LIST = '/api/dsh-docdesk/list'
    const API_READ = '/api/dsh-docdesk/read'
    const API_WRITE = '/api/dsh-docdesk/write'
    const API_FILE = '/api/dsh-docdesk/file'
    const API_RESOLVE = '/api/dsh-docdesk/resolve'
    const MERMAID_URL = '/api/dsh-docdesk/mermaid.js'
    const STORAGE_KEY = 'dsh-docdesk.library.v2'
    const BOOKMARK_KEY = 'dsh-docdesk.bookmarks.v1'
    const HIGHLIGHT_KEY = 'dsh-docdesk.highlights.v1'
    const GUIDE_PATH = 'dsh-docdesk://guide'
    const GUIDE_SEEDED_KEY = 'dsh-docdesk.guide.v1'
    const GUIDE_MARKDOWN = `# 资料区使用说明

这份说明书随插件更新。只记常用操作，细节靠右键菜单探索。

## 文件类型
- 文档：Markdown、纯文本、代码与配置文件。点文档路径栏的「编辑」可以修改正文并保存覆盖原文件（先备份，2 MB 以内，UTF-8）；Markdown 编辑器带「预览」开关，Tab 插入两个空格。
- 网页：HTML 在沙箱里打开，同目录的样式、脚本和图片会一起加载；fetch/XHR 请求和表单提交被禁止。
- 图片：JPG、PNG、GIF、WebP、SVG 等；Shift+滚轮缩放，点图片进入全屏（沉浸模式铺满屏幕，普通模式铺满面板），再点或按 Esc 退出。点图片页的「编辑」可以左转/右转 90°、水平/垂直翻转、拖动裁剪（显示像素尺寸）、撤销/重置；保存前会确认，保存会覆盖原图并自动备份。JPG/PNG/WebP 可编辑，其他图片格式和工作区外文件只读。
- 其他：PDF 用浏览器阅读器打开，音频和视频可以直接播放。
- 办公文档、压缩包等无法在浏览器里预览的格式不会出现在「添加文件」里。

## 添加与整理
- 右上角「添加文件」打开选择器；文件只会加入资料区，不会移动磁盘文件。选择器上方的「全部 / 文档 / 图片 / 网页 / PDF / 媒体 / 其他」可以按类型过滤。
- 选择器每行右侧的眼睛按钮可以预览：Markdown/文本显示内容，图片看缩略图，HTML/PDF 和音视频直接打开；预览底部可以直接加入资料区。
- 拖到真正的空格时只移动拖动的文件；拖到图标之间的插入标线时，只把挡路的图标向后推：有空位就补空位，没空位就带着挡路图标一起移；多选整组始终占连续格子，不会跳过行尾的文件。
- 按住右键在空白处拖动可以框选；拖动任意选中项会整组移动。拖动时图标保持抓取点与鼠标同步；整组拖动时其他选中项会靠近并隐藏在被拖图标后面，松开后出现在最终位置。
- 新建文件夹后，可以把文件拖进去；右键菜单也能移动。右键文件夹可以「解散文件夹」或「删除文件夹」。
- 向上拖出桌面才会进入路径投放模式；把鼠标移到路径上松开，就能放进那个文件夹。进入后拖到左右边缘，或一直向下拉到底部边缘会退出；没到底部不会退出。
- 文件夹悬停 1 秒会显示里面有多少文件夹和文档。
- 文件夹拖到文件夹上默认交换位置；停住后点右键才是放入。拿着文件拖到文件夹上松开是放入，右键是交换。
- 顶部路径用箭头连接，最多显示两行；超过两行可以在路径区域滚动。
- 左侧中间有一个隐藏箭头，鼠标移到屏幕左边缘可以展开或收起侧栏。

## 阅读
- 双击文件打开；顶部标签切换文件，「资料区」回主页。
- Markdown 照常渲染表格、图表和 Mermaid；纯文本与代码用等宽滚动阅读器打开；图片、PDF、音频、视频各用自己的阅读界面。
- 图片按住 Shift 滚轮可以平滑缩放；点图片进入全屏（沉浸模式下铺满屏幕，普通模式铺满面板），再点图片或按 Esc 退出。
- 路径栏按钮下面带小字：复制、重读、打开、下载、沉浸；网页和 PDF 只能在沙箱或浏览器阅读器里看，需要保存时点下载。
- 按 F 进入或退出沉浸阅读；Esc 也可以退出。沉浸中每行图标数和普通模式相同，横向间距会拉大；退出后回到原来的位置。
- 按 B 或在右侧书签按钮添加书签（只对 Markdown）；书签面板可以跳转、改标题、写备注、删除。
- 滚动时自动记录上次阅读位置；重新打开 Markdown 或纯文本时顶部会显示「上次阅读」和「继续阅读」。
- 正文里右键某一行也可以插入书签（只对 Markdown）。
- 同一个右键菜单里可以「高亮此行」，永久保留；再次右键可取消，只显示底色，不显示侧边标记。
- 右侧滚动条左边的小横线是书签位置；鼠标移过去或滚轮经过会显示书签信息。
- 点书签跳转时，目标行会保持高亮 3 秒，然后慢慢消失。

## 快捷操作
- B：添加书签
- F：沉浸阅读开关
- Esc：关闭面板 / 退出沉浸
- ~：返回上一级文件夹
- F2：重命名
- Delete：把选中项移出资料区（不删文件）

## 数据和限制
- 文件顺序、文件夹、书签和阅读位置保存在当前浏览器。
- 书签位置按文件绝对路径保存；文件移动后旧书签不会自动跟随。
- 单个文本预览最多显示前 2 MB；更大的文件请用下载或新标签打开。
- 从文件卡片加入、位于工作区之外的文件通过 Harness 文件通道只读打开；HTML 会显示为文件卡片。
- 说明书本身也可以像普通文档一样重命名或移出资料区；移出后不会再次自动加入。`

    const ICON_W = 88
    const ICON_H = 104
    const ICON_CENTER_Y = 44
    const CELL_W = 96
    const CELL_H = 104
    const PAD = 10
    const GRID_DEBUG_VISUAL = true

    /* ------------------------------------------------------------- locale */

    const ZH = {
      'panel.title': '资料区',
      'tab.home': '资料区',
      'action.add': '添加文件',
      'action.newFolder': '新建文件夹',
      'action.open': '打开',
      'action.rename': '重命名',
      'action.copyPath': '复制路径',
      'action.remove': '从资料区移除',
      'action.deleteFolder': '删除文件夹',
      'action.dissolveFolder': '解散文件夹',
      'sidebar.hide': '收起侧栏',
      'sidebar.show': '展开侧栏',
      'action.back': '返回上一级',
      'action.close': '关闭',
      'action.cancel': '取消',
      'action.retry': '重试',
      'action.selectAll': '全选',
      'action.clearSelection': '清空',
      'action.addSelected': '加入所选',
      'action.refresh': '刷新',
      'action.refreshContent': '重新读取',
      'empty.title': '资料区还是空的',
      'empty.hint': '点右上角「添加文件」从工作区选择文档、图片、网页或媒体；以后生成的文件也可以在文件卡片上右键，选择「放入资料区」。',
      'empty.folderTitle': '这个文件夹还是空的',
      'empty.folderHint': '把文件拖到文件夹图标上，或右键文件选择「移动到文件夹」。',
      'folder.defaultName': '新建文件夹',
      'folder.root': '资料区',
      'picker.title': '添加文件',
      'picker.subtitle': '从工作区选择要放进资料区的文档、图片、网页或媒体',
      'picker.search': '搜索文件',
      'picker.empty': '没有可添加的文件；换个分类筛选试试',
      'picker.loading': '正在扫描工作区…',
      'picker.failed': '扫描失败：{reason}',
      'picker.added': '已加入',
      'picker.selected': '已选 {count} 个',
      'picker.roots': '{count} 个目录',
      'picker.partial': '部分目录未扫描完',
      'picker.preview': '预览',
      'picker.previewTitle': '文件预览',
      'picker.previewOnly': '仅预览，不会加入资料区',
      'picker.previewLoading': '正在加载预览…',
      'picker.previewFailed': '预览失败：{reason}',
      'picker.addThis': '加入资料区',
      'picker.filter.all': '全部',
      'picker.filter.doc': '文档',
      'picker.filter.image': '图片',
      'picker.filter.html': '网页',
      'picker.filter.pdf': 'PDF',
      'picker.filter.media': '媒体',
      'picker.filter.other': '其他',
      'tab.close': '关闭标签页',
      'doc.loading': '正在读取…',
      'doc.failed': '读取失败：{reason}',
      'doc.empty': '这个文件是空的',
      'doc.truncated': '文件较大，仅显示前 2 MB',
      'immersive.enter': '沉浸阅读 (F)',
      'immersive.exit': '退出沉浸阅读 (Esc)',
      'immersive.exitLabel': '退出沉浸',
      'immersive.short': '沉浸',
      'bookmarks.title': '书签',
      'bookmarks.open': '书签（B）',
      'bookmarks.lastRead': '上次阅读',
      'bookmarks.resume': '继续阅读',
      'bookmarks.clear': '清除位置',
      'bookmarks.addHere': '在当前位置添加书签',
      'bookmarks.added': '已添加书签',
      'bookmarks.empty': '还没有书签。按 B 或点上方按钮添加。',
      'bookmarks.noLast': '还没有阅读记录',
      'bookmarks.noLabel': '当前阅读位置',
      'bookmarks.positionLabel': '阅读位置 {percent}%',
      'bookmarks.lastReadAt': '{percent}% · {time}',
      'bookmarks.count': '{count} 个书签',
      'bookmarks.edit': '编辑',
      'bookmarks.delete': '删除',
      'bookmarks.deleted': '已删除书签',
      'bookmarks.cleared': '已清除阅读位置',
      'bookmarks.updated': '书签已更新',
      'bookmarks.label': '书签标题',
      'bookmarks.note': '备注（可选）',
      'bookmarks.save': '保存',
      'bookmarks.cancel': '取消',
      'guide.name': '资料区使用说明',
      'menu.parent': '返回上一级',
      'folder.tip': '{folders} 个文件夹 · {files} 个文件',
      'doc.addBookmark': '在此处插入书签',
      'doc.highlightLine': '高亮此行',
      'doc.unhighlightLine': '取消此行高亮',
      'doc.openExternal': '在新标签打开',
      'doc.download': '下载',
      'doc.htmlHint': '网页在沙箱中打开：脚本可以运行，但 fetch/XHR 请求、表单提交和跳出阅读器都被禁止。',
      'doc.pdfHint': '使用浏览器内置的 PDF 阅读器；需要保存时可以点下载。',
      'doc.externalTag': '外部',
      'doc.imageHint': 'Shift+滚轮缩放；点图片进入全屏，再点或按 Esc 退出。',
      'doc.imageEnterFull': '全屏查看',
      'doc.imageFull': '图片全屏',
      'doc.imageFullExit': '退出全屏',
      'doc.imageFullHint': 'Shift+滚轮缩放 · 点击图片或按 Esc 退出',
      'bar.copy': '复制',
      'bar.reload': '重读',
      'bar.open': '打开',
      'bar.download': '下载',
      'bar.immersive': '沉浸',
      'bar.edit': '编辑',
      'doc.edit': '编辑图片',
      'doc.editExternal': '外部文件是只读的，无法编辑',
      'doc.editUnsupported': '该图片格式暂不支持编辑（支持 JPG / PNG / WebP）',
      'doc.editTooLarge': '图片尺寸过大（超过 5000 万像素或单边 16384 px），无法在浏览器内编辑',
      'doc.editLoadFailed': '无法打开编辑器：{reason}',
      'doc.editText': '编辑文档',
      'doc.editTextTooLarge': '文件较大（超过 2 MB），无法编辑',
      'doc.editTextEncoding': '文件可能不是 UTF-8 编码，无法安全编辑',
      'textEdit.titleMarkdown': '编辑 Markdown',
      'textEdit.titleText': '编辑文本',
      'textEdit.edit': '编辑',
      'textEdit.preview': '预览',
      'textEdit.previewEmpty': '没有可预览的内容',
      'textEdit.textarea': '文档内容',
      'textEdit.placeholder': '在这里输入内容…',
      'textEdit.hint': '修改后点顶部「保存」；保存会覆盖原文件并自动备份。',
      'textEdit.unsavedHint': '有未保存的修改；点「保存」覆盖原文件并自动备份。',
      'textEdit.stats': '{lines} 行 · {chars} 字符',
      'textEdit.tooLarge': '文本太大（超过 2 MB），无法保存',
      'textEdit.invalid': '文本数据无效（需要 UTF-8 文本），未保存',
      'edit.title': '编辑图片',
      'edit.undo': '撤销',
      'edit.reset': '重置',
      'edit.rotateLeft': '左转 90°',
      'edit.rotateRight': '右转 90°',
      'edit.flipH': '水平翻转',
      'edit.flipV': '垂直翻转',
      'edit.crop': '裁剪',
      'edit.cropCancel': '取消裁剪',
      'edit.cropApply': '应用裁剪',
      'edit.cropHint': '在图片上拖动，选择要保留的区域',
      'edit.cropSize': '{width} × {height} px',
      'edit.introHint': '旋转、翻转或裁剪后点「保存」；保存会覆盖原图并自动备份。',
      'edit.unsavedHint': '有未保存的修改；点「保存」覆盖原图并自动备份。',
      'edit.saving': '保存中…',
      'edit.save': '保存',
      'edit.cancel': '取消',
      'edit.saved': '已保存',
      'edit.savedBackup': '已保存 · 原文件已备份到系统临时目录',
      'edit.encodeFailed': '图片编码失败',
      'edit.tooLarge': '图片太大（超过 40 MB），无法保存',
      'edit.changed': '文件在磁盘上已被修改；请关闭编辑器，重新读取图片后再编辑',
      'edit.invalid': '图片数据无效，未保存',
      'edit.notEditable': '这个文件无法写入（不在可编辑的工作区内）',
      'edit.writeFailed': '无法写入文件：可能被占用或没有写权限',
      'edit.backupFailed': '无法备份原图，已取消写入',
      'edit.savingFailed': '保存失败：{reason}',
      'edit.saveConfirmTitle': '保存修改？',
      'edit.saveConfirmText': '将覆盖原文件「{name}」。覆盖前会先备份到系统临时目录。',
      'edit.confirmSave': '覆盖保存',
      'edit.discardTitle': '放弃未保存的修改？',
      'edit.discardText': '关闭编辑器后，本次未保存的修改不会保留。',
      'edit.discard': '放弃修改',
      'edit.keepEditing': '继续编辑',
      'edit.missing': '原文件已不存在或被移动；请关闭编辑器并重新读取这个条目',
      'edit.timeout': '保存超时，请稍后重试',
      'doc.audioHint': '音频文件，可以直接播放。',
      'doc.videoHint': '视频文件，可以直接播放。',
      'doc.unsupported': '这个格式无法内嵌预览，可以在新标签打开或下载。',
      'doc.externalNote': '这个文件在当前工作区之外，通过 Harness 文件通道只读打开；相对资源、下载和拖动进度可能不可用。',
      'doc.externalHtml': '工作区外的 HTML 无法加载同目录的样式、脚本和图片，已显示为文件卡片；点「在新标签打开」查看它的内容。',
      'doc.mediaFailed': '这个文件没能加载：可能已被移动，或 Harness 文件通道拒绝了访问。',
      'pathDrop.title': '移动到文件夹',
      'pathDrop.hint': '移到路径上，松开鼠标放入',
      'pathDrop.current': '当前',
      'drag.hintFolder': '松开交换 · 右键放入文件夹',
      'drag.hintGroup': '松开移入 · 右键与文件夹交换',
      'chart.invalid': '图表数据无法解析，已显示原始代码。',
      'chart.source': '查看数据',
      'chart.empty': '图表没有可显示的数据',
      'chart.aria': '图表',
      'chart.other': '其他',
      'mermaid.loading': '正在渲染 Mermaid 图…',
      'mermaid.error': 'Mermaid 图渲染失败，已显示原始代码。',
      'mermaid.source': '查看 Mermaid 源码',
      'mermaid.scrollHint': '时间轴较长，可横向滚动查看完整甘特图',
      'selection.count': '已选 {count} 项',
      'action.removeSelected': '从资料区移除 {count} 项',
      'action.deselect': '取消选择',
      'confirm.removeTitle': '从资料区移除？',
      'confirm.removeMany': '选中的 {count} 项会从资料区移除，磁盘上的文件不会被删除；文件夹里的文档会移回上一级。',
      'confirm.remove': '移除',
      'status.count': '{count} 项',
      'toast.added': '已加入 {count} 个文件',
      'toast.already': '这些文档已经在资料区了',
      'toast.removed': '已从资料区移除',
      'toast.copied': '路径已复制',
      'toast.copyFailed': '复制失败，请手动选择路径',
      'toast.folderCreated': '已新建文件夹',
      'toast.folderDeleted': '已删除文件夹',
      'toast.noMove': '没有可移动的项',
      'context.addToLibrary': '放入资料区',
      'context.resolving': '正在加入…',
      'context.added': '已在资料区',
      'context.failed': '加入失败',
      'context.unsupported': '暂不支持该文件类型',
      'menu.moveHint': '当前没有其他文件夹',
      'menu.root': '资料区（根目录）',
      'menu.separator': '移动到',
      'menu.moveSelected': '把 {count} 项放入文件夹',
      'confirm.deleteTitle': '删除文件夹？',
      'confirm.dissolveTitle': '解散文件夹？',
      'confirm.dissolveMessage': '解散后，里面的文件和子文件夹会移到上一级，文件夹本身会被删除。',
      'confirm.dissolve': '解散',
      'toast.folderDissolved': '文件夹已解散',
      'confirm.deleteWithFiles': '文件夹里的 {count} 个文档会移回上一级，磁盘上的文件不会被删除。',
      'confirm.deleteEmpty': '这个文件夹是空的，删除后无法恢复。',
      'confirm.delete': '删除',
      'confirm.cancel': '取消',
      'error.unsupported': '不支持的文件类型',
      'error.externalDenied': '这个文件在工作区之外，Harness 文件通道拒绝了访问。',
      'error.hostStale': '宿主插件还是旧版本，完全退出并重新打开 DSH Desktop 后再试',
      'picker.staleHost': '宿主插件还是旧版本：图片、HTML、PDF 和音视频要等完全重启 DSH Desktop 后才能打开；只刷新页面只会更新客户端。',
    }

    const EN = {
      'panel.title': 'Materials',
      'tab.home': 'Materials',
      'action.add': 'Add files',
      'action.newFolder': 'New folder',
      'action.open': 'Open',
      'action.rename': 'Rename',
      'action.copyPath': 'Copy path',
      'action.remove': 'Remove from library',
      'action.deleteFolder': 'Delete folder',
      'action.dissolveFolder': 'Dissolve folder',
      'sidebar.hide': 'Collapse sidebar',
      'sidebar.show': 'Expand sidebar',
      'action.back': 'Back',
      'action.close': 'Close',
      'action.cancel': 'Cancel',
      'action.retry': 'Retry',
      'action.selectAll': 'Select all',
      'action.clearSelection': 'Clear',
      'action.addSelected': 'Add selected',
      'action.refresh': 'Refresh',
      'action.refreshContent': 'Reload',
      'empty.title': 'Your library is empty',
      'empty.hint': 'Use “Add files” in the top-right to pick documents, images, web pages or media from your workspaces. Generated files can also be right-clicked on their file card and added with “Add to library”.',
      'empty.folderTitle': 'This folder is empty',
      'empty.folderHint': 'Drag a file onto a folder icon, or right-click it and choose “Move to folder”.',
      'folder.defaultName': 'New folder',
      'folder.root': 'Materials',
      'picker.title': 'Add files',
      'picker.subtitle': 'Pick documents, images, web pages or media from your workspaces',
      'picker.search': 'Search files',
      'picker.empty': 'No files to add; try another filter',
      'picker.loading': 'Scanning workspaces…',
      'picker.failed': 'Scan failed: {reason}',
      'picker.added': 'Added',
      'picker.selected': '{count} selected',
      'picker.roots': '{count} directories',
      'picker.partial': 'Some directories were not scanned',
      'picker.preview': 'Preview',
      'picker.previewTitle': 'File preview',
      'picker.previewOnly': 'Preview only — nothing is added',
      'picker.previewLoading': 'Loading preview…',
      'picker.previewFailed': 'Preview failed: {reason}',
      'picker.addThis': 'Add to library',
      'picker.filter.all': 'All',
      'picker.filter.doc': 'Documents',
      'picker.filter.image': 'Images',
      'picker.filter.html': 'Web',
      'picker.filter.pdf': 'PDF',
      'picker.filter.media': 'Media',
      'picker.filter.other': 'Other',
      'tab.close': 'Close tab',
      'doc.loading': 'Reading…',
      'doc.failed': 'Read failed: {reason}',
      'doc.empty': 'This file is empty',
      'doc.truncated': 'Large file: showing the first 2 MB',
      'immersive.enter': 'Immersive reading (F)',
      'immersive.exit': 'Exit immersive reading (Esc)',
      'immersive.exitLabel': 'Exit immersive',
      'immersive.short': 'Immersive',
      'bookmarks.title': 'Bookmarks',
      'bookmarks.open': 'Bookmarks (B)',
      'bookmarks.lastRead': 'Last read',
      'bookmarks.resume': 'Resume reading',
      'bookmarks.clear': 'Clear position',
      'bookmarks.addHere': 'Add bookmark here',
      'bookmarks.added': 'Bookmark added',
      'bookmarks.empty': 'No bookmarks yet. Press B or use the button above.',
      'bookmarks.noLast': 'No reading position yet',
      'bookmarks.noLabel': 'Current reading position',
      'bookmarks.positionLabel': 'Reading position {percent}%',
      'bookmarks.lastReadAt': '{percent}% · {time}',
      'bookmarks.count': '{count} bookmarks',
      'bookmarks.edit': 'Edit',
      'bookmarks.delete': 'Delete',
      'bookmarks.deleted': 'Bookmark removed',
      'bookmarks.cleared': 'Reading position cleared',
      'bookmarks.updated': 'Bookmark updated',
      'bookmarks.label': 'Bookmark title',
      'bookmarks.note': 'Note (optional)',
      'bookmarks.save': 'Save',
      'bookmarks.cancel': 'Cancel',
      'guide.name': 'DocDesk guide',
      'menu.parent': 'Go up one level',
      'folder.tip': '{folders} folders · {files} files',
      'doc.addBookmark': 'Insert bookmark at this line',
      'doc.highlightLine': 'Highlight this line',
      'doc.unhighlightLine': 'Remove line highlight',
      'doc.openExternal': 'Open in new tab',
      'doc.download': 'Download',
      'doc.htmlHint': 'This page opens in a sandbox: scripts run, while fetch/XHR requests, form submits and escaping the reader are blocked.',
      'doc.pdfHint': 'Rendered by the browser’s built-in PDF viewer; use Download to save a copy.',
      'doc.externalTag': 'External',
      'doc.imageHint': 'Shift+wheel zooms; click the image for full screen, click again or press Esc to exit.',
      'doc.imageEnterFull': 'Full screen',
      'doc.imageFull': 'Image full screen',
      'doc.imageFullExit': 'Exit full screen',
      'doc.imageFullHint': 'Shift+wheel zooms · click the image or press Esc to exit',
      'bar.copy': 'Copy',
      'bar.reload': 'Reload',
      'bar.open': 'Open',
      'bar.download': 'Download',
      'bar.immersive': 'Full',
      'bar.edit': 'Edit',
      'doc.edit': 'Edit image',
      'doc.editExternal': 'External files are read-only and cannot be edited',
      'doc.editUnsupported': 'This image format cannot be edited (JPG / PNG / WebP only)',
      'doc.editTooLarge': 'This image is too large to edit in the browser (over 50 megapixels or a side over 16384 px)',
      'doc.editLoadFailed': 'Could not open the editor: {reason}',
      'doc.editText': 'Edit document',
      'doc.editTextTooLarge': 'This file is larger than 2 MB and cannot be edited',
      'doc.editTextEncoding': 'This file may not be UTF-8 and cannot be edited safely',
      'textEdit.titleMarkdown': 'Edit Markdown',
      'textEdit.titleText': 'Edit text',
      'textEdit.edit': 'Edit',
      'textEdit.preview': 'Preview',
      'textEdit.previewEmpty': 'Nothing to preview',
      'textEdit.textarea': 'Document text',
      'textEdit.placeholder': 'Type here…',
      'textEdit.hint': 'Edit, then Save at the top; saving overwrites the original and keeps a backup.',
      'textEdit.unsavedHint': 'Unsaved changes — Save overwrites the original and keeps a backup.',
      'textEdit.stats': '{lines} lines · {chars} chars',
      'textEdit.tooLarge': 'The text is too large to save (over 2 MB)',
      'textEdit.invalid': 'The text is invalid (UTF-8 text required) and was not saved',
      'edit.title': 'Edit image',
      'edit.undo': 'Undo',
      'edit.reset': 'Reset',
      'edit.rotateLeft': 'Rotate left 90°',
      'edit.rotateRight': 'Rotate right 90°',
      'edit.flipH': 'Flip horizontally',
      'edit.flipV': 'Flip vertically',
      'edit.crop': 'Crop',
      'edit.cropCancel': 'Cancel crop',
      'edit.cropApply': 'Apply crop',
      'edit.cropHint': 'Drag on the image to choose the area to keep',
      'edit.cropSize': '{width} × {height} px',
      'edit.introHint': 'Rotate, flip or crop, then Save; saving overwrites the original and keeps a backup.',
      'edit.unsavedHint': 'Unsaved changes — Save overwrites the original and keeps a backup.',
      'edit.saving': 'Saving…',
      'edit.save': 'Save',
      'edit.cancel': 'Cancel',
      'edit.saved': 'Saved',
      'edit.savedBackup': 'Saved · original backed up to the system temp folder',
      'edit.encodeFailed': 'Could not encode the image',
      'edit.tooLarge': 'The image is too large to save (over 40 MB)',
      'edit.changed': 'The file changed on disk; close the editor, reload the image and try again',
      'edit.invalid': 'The image data is invalid and was not saved',
      'edit.notEditable': 'This file cannot be written (outside the editable workspace roots)',
      'edit.writeFailed': 'Could not write the file: it may be in use or read-only',
      'edit.backupFailed': 'Could not back up the original; nothing was written',
      'edit.savingFailed': 'Save failed: {reason}',
      'edit.saveConfirmTitle': 'Save changes?',
      'edit.saveConfirmText': 'This will overwrite “{name}”. A backup of the original is kept in the system temp folder.',
      'edit.confirmSave': 'Overwrite and save',
      'edit.discardTitle': 'Discard unsaved changes?',
      'edit.discardText': 'Closing the editor drops the unsaved changes from this session.',
      'edit.discard': 'Discard changes',
      'edit.keepEditing': 'Keep editing',
      'edit.missing': 'The original file is missing or was moved; close the editor and reload this entry',
      'edit.timeout': 'Saving timed out; please try again',
      'doc.audioHint': 'Audio file, ready to play.',
      'doc.videoHint': 'Video file, ready to play.',
      'doc.unsupported': 'This format cannot be previewed inline. Open it in a new tab or download it.',
      'doc.externalNote': 'This file lives outside the scanned workspaces and opens read-only through the Harness file channel; relative assets, downloads and media seeking may be unavailable.',
      'doc.externalHtml': 'HTML outside the workspaces cannot load its sibling styles, scripts and images, so it is shown as a file card; use Open in new tab to read it.',
      'doc.mediaFailed': 'This file could not be loaded: it may have moved, or the Harness file channel denied access.',
      'pathDrop.title': 'Move to folder',
      'pathDrop.hint': 'Hover a path segment, then release to move',
      'pathDrop.current': 'Current',
      'drag.hintFolder': 'Release to swap · right-click to put inside',
      'drag.hintGroup': 'Release to move in · right-click to swap with folder',
      'chart.invalid': 'Chart data could not be parsed; the raw code is shown below.',
      'chart.source': 'View data',
      'chart.empty': 'The chart has no data to show',
      'chart.aria': 'Chart',
      'chart.other': 'Other',
      'mermaid.loading': 'Rendering Mermaid diagram…',
      'mermaid.error': 'The Mermaid diagram could not be rendered; the raw code is shown below.',
      'mermaid.source': 'View Mermaid source',
      'mermaid.scrollHint': 'The timeline is wide; scroll horizontally to see the full Gantt chart',
      'selection.count': '{count} selected',
      'action.removeSelected': 'Remove {count} from library',
      'action.deselect': 'Deselect',
      'confirm.removeTitle': 'Remove from library?',
      'confirm.removeMany': 'The selected {count} item(s) will be removed from the library. Files on disk are not deleted; documents inside removed folders return to the parent.',
      'confirm.remove': 'Remove',
      'status.count': '{count} items',
      'toast.added': '{count} files added',
      'toast.already': 'Those documents are already in the library',
      'toast.removed': 'Removed from the library',
      'toast.copied': 'Path copied',
      'toast.copyFailed': 'Copy failed; select the path manually',
      'toast.folderCreated': 'Folder created',
      'toast.folderDeleted': 'Folder deleted',
      'toast.noMove': 'Nothing could be moved',
      'context.addToLibrary': 'Add to library',
      'context.resolving': 'Adding…',
      'context.added': 'In the library',
      'context.failed': 'Could not add',
      'context.unsupported': 'This file type is not supported',
      'menu.moveHint': 'No other folders yet',
      'menu.root': 'Materials (root)',
      'menu.separator': 'Move to',
      'menu.moveSelected': 'Put {count} items into',
      'confirm.deleteTitle': 'Delete folder?',
      'confirm.dissolveTitle': 'Dissolve folder?',
      'confirm.dissolveMessage': 'Its files and subfolders will move up one level, then the folder itself will be removed.',
      'confirm.dissolve': 'Dissolve',
      'toast.folderDissolved': 'Folder dissolved',
      'confirm.deleteWithFiles': '{count} document(s) move back to the parent folder. Files on disk are not deleted.',
      'confirm.deleteEmpty': 'This folder is empty. Deleting it cannot be undone.',
      'confirm.delete': 'Delete',
      'confirm.cancel': 'Cancel',
      'error.unsupported': 'Unsupported file type',
      'error.externalDenied': 'This file is outside the scanned workspaces and the Harness file channel denied access.',
      'error.hostStale': 'The Host plugin is still on the previous build. Fully quit and reopen DSH Desktop, then try again.',
      'picker.staleHost': 'The Host plugin is still on the previous build: images, HTML, PDF and media need a full DSH Desktop restart. Refreshing the page only updates the client.',
    }

    let translate
    function detectZh() {
      try {
        return (document.documentElement.lang || navigator.language || '').toLowerCase().startsWith('zh')
      } catch {
        return false
      }
    }
    function t(key, values) {
      if (typeof translate === 'function') {
        try {
          const text = translate(key, values)
          if (typeof text === 'string') return text
        } catch {
          /* fall back to the built-in dictionary */
        }
      }
      let text = (detectZh() ? ZH : EN)[key] ?? EN[key] ?? key
      if (values) for (const [name, value] of Object.entries(values)) text = text.split(`{${name}}`).join(String(value))
      return text
    }

    /* -------------------------------------------------------------- store */

    function basename(value) {
      if (typeof value !== 'string') return ''
      const parts = value.split(/[\\/]/u)
      return parts[parts.length - 1] || value
    }

    /* ----------------------------------------------------------- file types */

    /*
     * The kind table mirrors the Host half (index.js). Keep the two in sync:
     * anything listed here must be servable by /api/dsh-docdesk/file, and
     * formats that a browser cannot preview stay out of the library.
     */
    const FILE_KINDS = {
      markdown: ['md', 'markdown', 'mdx', 'mdown', 'mkd'],
      html: ['html', 'htm', 'xhtml'],
      image: ['png', 'jpg', 'jpeg', 'jfif', 'gif', 'webp', 'bmp', 'svg', 'ico', 'avif', 'apng'],
      pdf: ['pdf'],
      audio: ['mp3', 'wav', 'ogg', 'oga', 'm4a', 'aac', 'flac', 'opus', 'weba'],
      video: ['mp4', 'webm', 'ogv', 'mov', 'm4v'],
      text: [
        'txt', 'log', 'csv', 'tsv', 'json', 'jsonc', 'jsonl', 'ndjson', 'yaml', 'yml', 'toml', 'ini', 'cfg', 'conf',
        'properties', 'xml', 'sql', 'graphql', 'gql', 'rst', 'tex', 'srt', 'vtt', 'js', 'mjs', 'cjs', 'jsx', 'ts', 'tsx',
        'css', 'scss', 'sass', 'less', 'vue', 'svelte', 'astro', 'py', 'pyi', 'rb', 'php', 'java', 'kt', 'kts', 'c', 'h',
        'cc', 'cpp', 'cxx', 'hpp', 'hh', 'cs', 'go', 'rs', 'swift', 'm', 'mm', 'scala', 'clj', 'cljs', 'lua', 'pl', 'pm',
        'r', 'jl', 'dart', 'ex', 'exs', 'erl', 'hrl', 'fs', 'fsx', 'vb', 'pas', 'asm', 's', 'sh', 'bash', 'zsh', 'fish',
        'ps1', 'psm1', 'bat', 'cmd', 'ipynb',
      ],
    }

    const FILE_KIND_BY_EXT = new Map()
    for (const [kind, extensions] of Object.entries(FILE_KINDS)) {
      for (const extension of extensions) FILE_KIND_BY_EXT.set(extension, kind)
    }

    const TEXT_BASENAMES = new Set([
      'readme', 'license', 'licence', 'notice', 'authors', 'contributing', 'changelog', 'makefile', 'dockerfile',
      'gemfile', 'procfile', 'rakefile', 'justfile',
    ])

    const KIND_ICON = {
      markdown: 'doc',
      text: 'code',
      html: 'globe',
      image: 'image',
      pdf: 'pdf',
      audio: 'audio',
      video: 'video',
      unknown: 'doc',
    }

    const KIND_CHIP = {
      markdown: 'MD',
      text: 'TXT',
      html: 'HTML',
      image: 'IMG',
      pdf: 'PDF',
      audio: 'AUDIO',
      video: 'VIDEO',
      unknown: 'FILE',
    }

    function fileExt(value) {
      const name = basename(value)
      const dot = name.lastIndexOf('.')
      return dot > 0 && dot < name.length - 1 ? name.slice(dot + 1).toLowerCase() : ''
    }

    function fileKind(value) {
      const extension = fileExt(value)
      if (extension !== '' && FILE_KIND_BY_EXT.has(extension)) return FILE_KIND_BY_EXT.get(extension)
      if (extension === '' && TEXT_BASENAMES.has(basename(value).toLowerCase())) return 'text'
      return 'unknown'
    }

    function fileKindIcon(value) {
      return KIND_ICON[fileKind(value)] || 'doc'
    }

    function fileKindChip(value) {
      const extension = fileExt(value)
      return extension !== '' ? extension.toUpperCase() : KIND_CHIP[fileKind(value)] || 'FILE'
    }

    /** Picker filter buckets: documents, images, web pages, PDFs, media, other. */
    function fileKindGroup(kind) {
      if (kind === 'markdown' || kind === 'text') return 'doc'
      if (kind === 'audio' || kind === 'video') return 'media'
      if (kind === 'image' || kind === 'html' || kind === 'pdf') return kind
      return 'other'
    }

    const DSH_FILE_ROUTE = '/api/file'
    const MAX_TEXT_BYTES = 2 * 1024 * 1024

    const PICKER_ROW_HEIGHT = 48
    const PICKER_OVERSCAN = 6

    /**
     * Visible slice for the virtualised picker list. `start`/`end` are clamped
     * to the row count; overscan keeps a few rows above and below the viewport
     * mounted so fast scrolling does not flash blank space.
     */
    function virtualRange(total, scrollTop, viewportHeight, rowHeight, overscan) {
      const count = Math.max(0, Math.floor(Number(total) || 0))
      const height = Math.max(1, Math.floor(Number(rowHeight) || 1))
      const top = Math.max(0, Number(scrollTop) || 0)
      const viewport = Math.max(0, Number(viewportHeight) || 0)
      const margin = Math.max(0, Math.floor(Number(overscan) || 0))
      const start = Math.min(count, Math.max(0, Math.floor(top / height) - margin))
      const end = Math.min(count, Math.max(start, Math.ceil((top + viewport) / height) + margin))
      return { start, end }
    }

    function fileUrl(value, download) {
      return `${API_FILE}?path=${encodeURIComponent(value)}${download ? '&download=1' : ''}`
    }

    /** DSH's browser-authenticated file channel, used by the chat file preview. */
    function harnessFileUrl(value) {
      return `${DSH_FILE_ROUTE}?path=${encodeURIComponent(value)}`
    }

    /**
     * A library entry can come from a delivered file card whose session
     * directory is no longer a scan root (the session went cold, or the folder
     * was never registered as a workspace). DSH's own `/api/file` channel is
     * authenticated by the browser session and reads workspace-external paths,
     * exactly like the chat preview, so out-of-root entries fall back to it
     * instead of failing with outside-workspace.
     */
    async function loadExternalDoc(pathValue, kind, signal) {
      const url = harnessFileUrl(pathValue)
      const base = {
        status: 'ready',
        path: pathValue,
        name: basename(pathValue),
        kind,
        ext: fileExt(pathValue),
        mime: '',
        url,
        external: true,
        content: '',
        truncated: false,
        size: undefined,
        mtime: undefined,
      }
      if (kind !== 'markdown' && kind !== 'text') return base
      const response = await fetch(url, { signal, credentials: 'same-origin' })
      if (!response.ok) {
        throw new Error(response.status === 401 || response.status === 403 ? t('error.externalDenied') : `HTTP ${response.status}`)
      }
      let content = await response.text()
      const bytes = new TextEncoder().encode(content)
      let truncated = false
      if (bytes.byteLength > MAX_TEXT_BYTES) {
        content = new TextDecoder().decode(bytes.subarray(0, MAX_TEXT_BYTES))
        /* A multi-byte character cut at the boundary leaves a replacement char. */
        content = content.replace(/\uFFFD$/u, '')
        truncated = true
      }
      return { ...base, content, truncated, size: bytes.byteLength }
    }

    function versionedUrl(url, version) {
      if (!url) return url
      return `${url}${url.includes('?') ? '&' : '?'}v=${version}`
    }

    /**
     * Pixel size for the image at the current zoom step. The zoom percentage is
     * relative to the fitted size (100% = fit inside the stage), so shrinking a
     * small image actually shrinks it and 600% never collapses back to natural
     * width under flex-shrink.
     */
    function imageSizing(fit, scale) {
      const sized = Boolean(fit) && fit.width > 0 && fit.height > 0
      const width = sized ? Math.max(1, Math.round(fit.width * scale)) : 0
      const height = sized ? Math.max(1, Math.round(fit.height * scale)) : 0
      const overflowing = sized && (width > fit.availableWidth || height > fit.availableHeight)
      return {
        sized,
        width,
        height,
        overflowing,
        style: sized
          ? { width: `${width}px`, height: `${height}px`, maxWidth: 'none', maxHeight: 'none', flex: 'none' }
          : { flex: 'none' },
      }
    }

    /* ------------------------------------------------------- image editing */

    const EDITABLE_IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'jfif', 'png', 'webp'])
    const MAX_IMAGE_EDIT_PIXELS = 50000000
    const MAX_IMAGE_EDIT_SIDE = 16384
    const MAX_IMAGE_EDIT_BYTES = 40 * 1024 * 1024
    const EMPTY_IMAGE_EDIT = {
      open: false,
      phase: 'idle',
      error: '',
      ops: [],
      cropMode: false,
      crop: null,
      saving: false,
      confirm: null,
      saveError: '',
      naturalWidth: 0,
      naturalHeight: 0,
    }

    function imageEditMime(extension) {
      if (extension === 'png') return 'image/png'
      if (extension === 'webp') return 'image/webp'
      if (extension === 'jpg' || extension === 'jpeg' || extension === 'jfif') return 'image/jpeg'
      return ''
    }

    function clampUnit(value) {
      const number = Number(value)
      if (!Number.isFinite(number)) return 0
      return Math.min(1, Math.max(0, number))
    }

    /** Normalise a drag between two 0..1 points into a positive crop rectangle. */
    function normalizeCropRect(start, end) {
      const x1 = clampUnit(start && start.x)
      const y1 = clampUnit(start && start.y)
      const x2 = clampUnit(end && end.x)
      const y2 = clampUnit(end && end.y)
      return { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) }
    }

    /**
     * Pixel rectangle for a normalized crop. The right/bottom edge is derived
     * from (x + w) and clamped to the source so rounding can never read past
     * the bitmap (which would leave a transparent / black fringe).
     */
    function cropPixelRect(width, height, rect) {
      const w = Math.max(1, Math.round(Number(width) || 0))
      const h = Math.max(1, Math.round(Number(height) || 0))
      const value = rect || {}
      const x = clampUnit(value.x)
      const y = clampUnit(value.y)
      const right = Math.min(1, x + clampUnit(value.w))
      const bottom = Math.min(1, y + clampUnit(value.h))
      const sx = Math.min(w - 1, Math.max(0, Math.round(x * w)))
      const sy = Math.min(h - 1, Math.max(0, Math.round(y * h)))
      const ex = Math.min(w, Math.max(sx + 1, Math.round(right * w)))
      const ey = Math.min(h, Math.max(sy + 1, Math.round(bottom * h)))
      return { sx, sy, sw: ex - sx, sh: ey - sy }
    }

    /** Pixel size after one edit operation; mirrors the rounding used by drawImageEdit. */
    function imageEditSize(width, height, op) {
      const w = Math.max(1, Math.round(Number(width) || 0))
      const h = Math.max(1, Math.round(Number(height) || 0))
      if (!op || typeof op !== 'object') return { width: w, height: h }
      if (op.type === 'rotate') return { width: h, height: w }
      if (op.type === 'crop') {
        const pixels = cropPixelRect(w, h, op.rect || {})
        return { width: pixels.sw, height: pixels.sh }
      }
      return { width: w, height: h }
    }

    function imageEditResultSize(width, height, ops) {
      let size = { width: Math.max(1, Math.round(Number(width) || 0)), height: Math.max(1, Math.round(Number(height) || 0)) }
      for (const op of Array.isArray(ops) ? ops : []) size = imageEditSize(size.width, size.height, op)
      return size
    }

    /**
     * Draw rotate / flip / crop operations from the untouched source into the
     * preview canvas. Each step gets a fresh intermediate canvas, so undo only
     * needs to drop the last operation and redraw from the source.
     */
    function drawImageEdit(source, ops, canvas) {
      let current = document.createElement('canvas')
      current.width = source.naturalWidth || source.width
      current.height = source.naturalHeight || source.height
      current.getContext('2d').drawImage(source, 0, 0)
      for (const op of Array.isArray(ops) ? ops : []) {
        const width = current.width
        const height = current.height
        let next = current
        if (op.type === 'rotate') {
          next = document.createElement('canvas')
          next.width = height
          next.height = width
          const context = next.getContext('2d')
          if (op.dir < 0) {
            context.translate(0, height)
            context.rotate(-Math.PI / 2)
          } else {
            context.translate(height, 0)
            context.rotate(Math.PI / 2)
          }
          context.drawImage(current, 0, 0)
        } else if (op.type === 'flip') {
          next = document.createElement('canvas')
          next.width = width
          next.height = height
          const context = next.getContext('2d')
          if (op.axis === 'v') {
            context.translate(0, height)
            context.scale(1, -1)
          } else {
            context.translate(width, 0)
            context.scale(-1, 1)
          }
          context.drawImage(current, 0, 0)
        } else if (op.type === 'crop') {
          const pixels = cropPixelRect(width, height, op.rect || {})
          next = document.createElement('canvas')
          next.width = pixels.sw
          next.height = pixels.sh
          next.getContext('2d').drawImage(current, pixels.sx, pixels.sy, pixels.sw, pixels.sh, 0, 0, pixels.sw, pixels.sh)
        }
        current = next
      }
      canvas.width = current.width
      canvas.height = current.height
      canvas.getContext('2d').drawImage(current, 0, 0)
      return { width: canvas.width, height: canvas.height }
    }


    /* -------------------------------------------------------- text editing */

    const MAX_TEXT_EDIT_BYTES = 2 * 1024 * 1024
    const EMPTY_TEXT_EDIT = {
      open: false,
      value: '',
      original: '',
      eol: '\n',
      bom: false,
      preview: false,
      saving: false,
      confirm: null,
      saveError: '',
    }

    /** Prepare editor text: strip UTF-8 BOM from view, remember BOM and EOL style. */
    function textEditDraft(content) {
      const source = typeof content === 'string' ? content : ''
      const bom = source.charCodeAt(0) === 0xfeff
      const raw = bom ? source.slice(1) : source
      const hasCrlf = raw.includes('\r\n')
      const hasBareLf = /(^|[^\r])\n/.test(raw)
      const eol = hasCrlf && !hasBareLf ? '\r\n' : '\n'
      const value = raw.replace(/\r\n?/g, '\n')
      return { value, eol, bom }
    }

    /** Rebuild the exact text to write: original BOM and EOL style are restored. */
    function textEditSerialize(value, eol, bom) {
      const normalized = String(value ?? '').replace(/\r\n?/g, '\n')
      return (bom ? '\uFEFF' : '') + normalized.replace(/\n/g, eol === '\r\n' ? '\r\n' : '\n')
    }

    /** FileReader base64 with a timeout; resolves to the payload after the comma. */
    function blobToBase64(blob) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        let settled = false
        let timer = 0
        const finish = (error, value) => {
          if (settled) return
          settled = true
          window.clearTimeout(timer)
          if (error) reject(error)
          else resolve(value)
        }
        timer = window.setTimeout(() => {
          try {
            reader.abort()
          } catch {
            /* ignore */
          }
          finish(new Error('timeout'))
        }, 30000)
        reader.onload = () => {
          const text = String(reader.result || '')
          const marker = text.indexOf(',')
          finish(null, marker >= 0 ? text.slice(marker + 1) : '')
        }
        reader.onerror = () => finish(reader.error || new Error('encode-failed'))
        reader.onabort = () => finish(new Error('timeout'))
        reader.readAsDataURL(blob)
      })
    }

    function emptyLibrary() {
      return { version: 2, folders: {}, items: {}, openTabs: [], activeTab: 'home' }
    }

    function loadLineHighlights() {
      try {
        const raw = localStorage.getItem(HIGHLIGHT_KEY)
        if (!raw) return {}
        const parsed = JSON.parse(raw)
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
        const result = {}
        for (const [path, list] of Object.entries(parsed)) {
          if (typeof path !== 'string' || !Array.isArray(list)) continue
          const blocks = [...new Set(list.filter((value) => Number.isInteger(value) && value >= 0))].sort((left, right) => left - right)
          if (blocks.length > 0) result[path] = blocks
        }
        return result
      } catch {
        return {}
      }
    }

    function saveLineHighlights(highlights) {
      try {
        localStorage.setItem(HIGHLIGHT_KEY, JSON.stringify(highlights))
      } catch {
        /* storage may be unavailable */
      }
    }

    function loadLibrary() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) return emptyLibrary()
        const parsed = JSON.parse(raw)
        if (!parsed || parsed.version !== 2) return emptyLibrary()
        const folders = {}
        for (const [id, value] of Object.entries(parsed.folders || {})) {
          if (typeof id !== 'string' || !value || typeof value.name !== 'string') continue
          folders[id] = {
            id,
            name: value.name.trim().slice(0, 80) || t('folder.defaultName'),
            parentId: null,
            x: Number.isFinite(value.x) ? value.x : null,
            y: Number.isFinite(value.y) ? value.y : null,
            highlight: Boolean(value.highlight),
          }
        }
        for (const [id, value] of Object.entries(parsed.folders || {})) {
          const parent = value && typeof value.parentId === 'string' ? value.parentId : null
          if (parent && parent !== id && folders[parent]) folders[id].parentId = parent
        }
        const items = {}
        for (const [path, value] of Object.entries(parsed.items || {})) {
          if (typeof path !== 'string' || !value || typeof value.path !== 'string') continue
          if (path !== value.path) continue
          items[path] = {
            path,
            name: typeof value.name === 'string' && value.name.trim() !== '' ? value.name.trim().slice(0, 80) : basename(path),
            folderId: typeof value.folderId === 'string' && folders[value.folderId] ? value.folderId : null,
            x: Number.isFinite(value.x) ? value.x : null,
            y: Number.isFinite(value.y) ? value.y : null,
            addedAt: Number.isFinite(value.addedAt) ? value.addedAt : Date.now(),
            fresh: Boolean(value.fresh),
            highlight: Boolean(value.highlight),
          }
        }
        const seen = new Set()
        const openTabs = []
        for (const path of Array.isArray(parsed.openTabs) ? parsed.openTabs : []) {
          if (typeof path !== 'string' || !items[path] || seen.has(path)) continue
          seen.add(path)
          openTabs.push(path)
        }
        let activeTab = parsed.activeTab
        if (activeTab !== 'home' && (!items[activeTab] || !seen.has(activeTab))) activeTab = openTabs[0] || 'home'
        return { version: 2, folders, items, openTabs, activeTab }
      } catch {
        return emptyLibrary()
      }
    }

    function createLibraryStore() {
      let state = loadLibrary()
      const listeners = new Set()
      const save = () => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
        } catch {
          /* storage may be unavailable */
        }
      }
      const emit = () => {
        for (const listener of [...listeners]) {
          try {
            listener()
          } catch {
            /* a bad subscriber must not break the store */
          }
        }
      }
      const set = (next) => {
        state = next
        save()
        emit()
        return state
      }
      const update = (mutator) => {
        const next = mutator(state)
        return next && next !== state ? set(next) : state
      }
      return {
        getState: () => state,
        subscribe(listener) {
          listeners.add(listener)
          return () => listeners.delete(listener)
        },
        addFiles(files, folderId = null) {
          const candidates = (Array.isArray(files) ? files : []).filter((file) => file && typeof file.path === 'string' && !state.items[file.path])
          if (candidates.length === 0) return 0
          update((previous) => {
            const items = { ...previous.items }
            for (const file of candidates) {
              items[file.path] = {
                path: file.path,
                name: String(file.name || basename(file.path)).trim().slice(0, 80) || basename(file.path),
                folderId: folderId ?? null,
                x: null,
                y: null,
                addedAt: Date.now(),
                fresh: Boolean(folderId),
                highlight: false,
              }
            }
            return { ...previous, items }
          })
          return candidates.length
        },
        removeItem(path) {
          update((previous) => {
            if (!previous.items[path]) return previous
            const items = { ...previous.items }
            delete items[path]
            const openTabs = previous.openTabs.filter((entry) => entry !== path)
            const activeTab = previous.activeTab === path ? openTabs[openTabs.length - 1] || 'home' : previous.activeTab
            return { ...previous, items, openTabs, activeTab }
          })
        },
        addFolder(name, parentId = null) {
          const id = `f_${Date.now().toString(36)}_${Math.floor(Math.random() * 1e6).toString(36)}`
          update((previous) => ({
            ...previous,
            folders: {
              ...previous.folders,
              [id]: { id, name: String(name || t('folder.defaultName')).trim().slice(0, 80), parentId: parentId ?? null, x: null, y: null, highlight: false },
            },
          }))
          return id
        },
        removeFolder(id) {
          let parentId = null
          update((previous) => {
            const folder = previous.folders[id]
            if (!folder) return previous
            parentId = folder.parentId ?? null
            const scope = descendantFolders(previous.folders, id)
            const folders = { ...previous.folders }
            for (const folderId of scope) delete folders[folderId]
            const items = { ...previous.items }
            for (const [path, item] of Object.entries(items)) {
              if (item.folderId && scope.has(item.folderId)) items[path] = { ...item, folderId: parentId, x: null, y: null, fresh: false, highlight: true }
            }
            return { ...previous, folders, items }
          })
          return parentId
        },
        dissolveFolder(id) {
          let parentId = null
          update((previous) => {
            const folder = previous.folders[id]
            if (!folder) return previous
            parentId = folder.parentId ?? null
            const folders = { ...previous.folders }
            delete folders[id]
            for (const [folderId, child] of Object.entries(folders)) {
              if ((child.parentId ?? null) === id) folders[folderId] = { ...child, parentId, x: null, y: null, highlight: true }
            }
            const items = { ...previous.items }
            for (const [path, item] of Object.entries(items)) {
              if ((item.folderId ?? null) === id) items[path] = { ...item, folderId: parentId, x: null, y: null, fresh: false, highlight: true }
            }
            return { ...previous, folders, items }
          })
          return parentId
        },
        rename(kind, id, name) {
          const text = String(name || '').trim().slice(0, 80)
          if (!text) return
          update((previous) => {
            if (kind === 'folder') {
              const folder = previous.folders[id]
              if (!folder) return previous
              return { ...previous, folders: { ...previous.folders, [id]: { ...folder, name: text } } }
            }
            const item = previous.items[id]
            if (!item) return previous
            return { ...previous, items: { ...previous.items, [id]: { ...item, name: text } } }
          })
        },
        move(kind, id, targetFolderId) {
          update((previous) => {
            if (kind === 'folder') {
              const folder = previous.folders[id]
              if (!folder) return previous
              if (targetFolderId === id) return previous
              if (descendantFolders(previous.folders, id).has(targetFolderId)) return previous
              return { ...previous, folders: { ...previous.folders, [id]: { ...folder, parentId: targetFolderId ?? null, x: null, y: null, highlight: Boolean(targetFolderId) } } }
            }
            const item = previous.items[id]
            if (!item) return previous
            return { ...previous, items: { ...previous.items, [id]: { ...item, folderId: targetFolderId ?? null, x: null, y: null, fresh: false, highlight: Boolean(targetFolderId) } } }
          })
        },
        clearFresh(paths) {
          if (!Array.isArray(paths) || paths.length === 0) return
          update((previous) => {
            let changed = false
            const items = { ...previous.items }
            for (const path of paths) {
              if (items[path] && items[path].fresh) {
                items[path] = { ...items[path], fresh: false }
                changed = true
              }
            }
            return changed ? { ...previous, items } : previous
          })
        },
        clearHighlights(entries) {
          if (!Array.isArray(entries) || entries.length === 0) return
          update((previous) => {
            let changed = false
            const items = { ...previous.items }
            const folders = { ...previous.folders }
            for (const entry of entries) {
              if (!entry) continue
              if (entry.kind === 'file' && items[entry.id] && items[entry.id].highlight) {
                items[entry.id] = { ...items[entry.id], highlight: false }
                changed = true
              } else if (entry.kind === 'folder' && folders[entry.id] && folders[entry.id].highlight) {
                folders[entry.id] = { ...folders[entry.id], highlight: false }
                changed = true
              }
            }
            return changed ? { ...previous, items, folders } : previous
          })
        },
        setPositions(updates) {
          if (!Array.isArray(updates) || updates.length === 0) return
          update((previous) => {
            const items = { ...previous.items }
            const folders = { ...previous.folders }
            for (const updateItem of updates) {
              if (!updateItem) continue
              if (updateItem.kind === 'folder' && folders[updateItem.id]) folders[updateItem.id] = { ...folders[updateItem.id], x: updateItem.x, y: updateItem.y }
              if (updateItem.kind === 'file' && items[updateItem.id]) items[updateItem.id] = { ...items[updateItem.id], x: updateItem.x, y: updateItem.y }
            }
            return { ...previous, items, folders }
          })
        },
        openDoc(path) {
          update((previous) => {
            if (!previous.items[path]) return previous
            const openTabs = previous.openTabs.includes(path) ? previous.openTabs : [...previous.openTabs, path]
            return { ...previous, openTabs, activeTab: path }
          })
        },
        setActive(tab) {
          update((previous) => {
            if (tab === 'home') return previous.activeTab === 'home' ? previous : { ...previous, activeTab: 'home' }
            if (!previous.items[tab] || !previous.openTabs.includes(tab)) return previous
            return previous.activeTab === tab ? previous : { ...previous, activeTab: tab }
          })
        },
        closeTab(path) {
          update((previous) => {
            const index = previous.openTabs.indexOf(path)
            if (index < 0) return previous
            const openTabs = previous.openTabs.filter((entry) => entry !== path)
            let activeTab = previous.activeTab
            if (previous.activeTab === path) activeTab = openTabs[Math.max(0, index - 1)] || openTabs[0] || 'home'
            return { ...previous, openTabs, activeTab }
          })
        },
      }
    }

    const store = createLibraryStore()

    function ensureGuide() {
      try {
        const localizedName = t('guide.name')
        const existing = store.getState().items[GUIDE_PATH]
        if (existing) {
          if ((existing.name === 'DocDesk guide' || existing.name === '资料区使用说明') && existing.name !== localizedName) {
            store.rename('file', GUIDE_PATH, localizedName)
          }
          return
        }
        if (localStorage.getItem(GUIDE_SEEDED_KEY) === '1') return
        localStorage.setItem(GUIDE_SEEDED_KEY, '1')
        store.addFiles([{ path: GUIDE_PATH, name: localizedName }])
      } catch {
        /* storage may be unavailable */
      }
    }

    function useLibrary() {
      const [snapshot, setSnapshot] = useState(store.getState())
      useEffect(() => store.subscribe(() => setSnapshot(store.getState())), [])
      return snapshot
    }

    /* ----------------------------------------------------------- bookmarks */

    function emptyBookmarks() {
      return { version: 1, positions: {}, bookmarks: {} }
    }

    function loadBookmarks() {
      try {
        const raw = localStorage.getItem(BOOKMARK_KEY)
        if (!raw) return emptyBookmarks()
        const parsed = JSON.parse(raw)
        if (!parsed || parsed.version !== 1) return emptyBookmarks()
        const positions = {}
        for (const [path, value] of Object.entries(parsed.positions || {})) {
          if (typeof path !== 'string' || !value || !Number.isFinite(value.ratio)) continue
          positions[path] = {
            ratio: clamp(value.ratio, 0, 1),
            blockIndex: Number.isFinite(value.blockIndex) ? Math.max(0, Math.floor(value.blockIndex)) : 0,
            label: typeof value.label === 'string' ? value.label.slice(0, 120) : '',
            updatedAt: Number.isFinite(value.updatedAt) ? value.updatedAt : Date.now(),
          }
        }
        const bookmarks = {}
        for (const [path, list] of Object.entries(parsed.bookmarks || {})) {
          if (typeof path !== 'string' || !Array.isArray(list)) continue
          const entries = []
          for (const value of list) {
            if (!value || typeof value.id !== 'string' || !Number.isFinite(value.ratio)) continue
            entries.push({
              id: value.id,
              ratio: clamp(value.ratio, 0, 1),
              blockIndex: Number.isFinite(value.blockIndex) ? Math.max(0, Math.floor(value.blockIndex)) : 0,
              label: typeof value.label === 'string' ? value.label.slice(0, 120) : '',
              note: typeof value.note === 'string' ? value.note.slice(0, 300) : '',
              createdAt: Number.isFinite(value.createdAt) ? value.createdAt : Date.now(),
            })
          }
          if (entries.length > 0) bookmarks[path] = entries.slice(0, 200)
        }
        return { version: 1, positions, bookmarks }
      } catch {
        return emptyBookmarks()
      }
    }

    function createBookmarkStore() {
      let state = loadBookmarks()
      const listeners = new Set()
      const save = () => {
        try {
          localStorage.setItem(BOOKMARK_KEY, JSON.stringify(state))
        } catch {
          /* storage may be unavailable */
        }
      }
      const emit = () => {
        for (const listener of [...listeners]) {
          try {
            listener()
          } catch {
            /* a bad subscriber must not break the store */
          }
        }
      }
      const update = (mutator) => {
        const next = mutator(state)
        if (!next || next === state) return state
        state = next
        save()
        emit()
        return state
      }
      return {
        getState: () => state,
        subscribe(listener) {
          listeners.add(listener)
          return () => listeners.delete(listener)
        },
        // Reading positions are saved silently; scrolling should not re-render the document.
        savePosition(path, position) {
          if (typeof path !== 'string' || !position) return
          state = {
            ...state,
            positions: {
              ...state.positions,
              [path]: {
                ratio: clamp(Number(position.ratio) || 0, 0, 1),
                blockIndex: Number.isFinite(position.blockIndex) ? Math.max(0, Math.floor(position.blockIndex)) : 0,
                label: typeof position.label === 'string' ? position.label.slice(0, 120) : '',
                updatedAt: Date.now(),
              },
            },
          }
          save()
        },
        addBookmark(path, position) {
          if (typeof path !== 'string' || !position) return null
          const entry = {
            id: `b_${Date.now().toString(36)}_${Math.floor(Math.random() * 1e6).toString(36)}`,
            ratio: clamp(Number(position.ratio) || 0, 0, 1),
            blockIndex: Number.isFinite(position.blockIndex) ? Math.max(0, Math.floor(position.blockIndex)) : 0,
            label: typeof position.label === 'string' ? position.label.slice(0, 120) : '',
            note: '',
            createdAt: Date.now(),
          }
          update((previous) => ({
            ...previous,
            bookmarks: {
              ...previous.bookmarks,
              [path]: [entry, ...(previous.bookmarks[path] || [])].slice(0, 200),
            },
          }))
          return entry
        },
        updateBookmark(path, id, patch) {
          update((previous) => {
            const list = previous.bookmarks[path]
            if (!list) return previous
            const next = list.map((entry) =>
              entry.id === id
                ? {
                    ...entry,
                    label: typeof patch?.label === 'string' ? patch.label.slice(0, 120) : entry.label,
                    note: typeof patch?.note === 'string' ? patch.note.slice(0, 300) : entry.note,
                  }
                : entry,
            )
            return { ...previous, bookmarks: { ...previous.bookmarks, [path]: next } }
          })
        },
        removeBookmark(path, id) {
          update((previous) => {
            const list = previous.bookmarks[path]
            if (!list) return previous
            const next = list.filter((entry) => entry.id !== id)
            const bookmarks = { ...previous.bookmarks }
            if (next.length > 0) bookmarks[path] = next
            else delete bookmarks[path]
            return { ...previous, bookmarks }
          })
        },
        clearPosition(path) {
          update((previous) => {
            if (!previous.positions[path]) return previous
            const positions = { ...previous.positions }
            delete positions[path]
            return { ...previous, positions }
          })
        },
      }
    }

    const bookmarkStore = createBookmarkStore()

    function useBookmarks() {
      const [snapshot, setSnapshot] = useState(bookmarkStore.getState())
      useEffect(() => bookmarkStore.subscribe(() => setSnapshot(bookmarkStore.getState())), [])
      return snapshot
    }

    /* ------------------------------------------------------------ helpers */

    function formatTime(value) {
      if (!value) return ''
      try {
        return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(value))
      } catch {
        return new Date(value).toLocaleString()
      }
    }

    function formatSize(bytes) {
      if (!Number.isFinite(bytes)) return ''
      if (bytes < 1024) return `${bytes} B`
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(bytes < 10240 ? 1 : 0)} KB`
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    }

    function clamp(value, min, max) {
      return Math.min(Math.max(value, min), Math.max(min, max))
    }

    function descendantFolders(folders, id) {
      const result = new Set([id])
      let changed = true
      while (changed) {
        changed = false
        for (const [folderId, folder] of Object.entries(folders)) {
          if (!result.has(folderId) && folder.parentId && result.has(folder.parentId)) {
            result.add(folderId)
            changed = true
          }
        }
      }
      return result
    }

    function folderChain(folders, id) {
      const chain = []
      let cursor = id
      const seen = new Set()
      while (cursor && folders[cursor] && !seen.has(cursor)) {
        seen.add(cursor)
        chain.unshift(folders[cursor])
        cursor = folders[cursor].parentId ?? null
      }
      return chain
    }

    function countChildren(library, folderId) {
      let count = 0
      for (const folder of Object.values(library.folders)) if ((folder.parentId ?? null) === folderId) count += 1
      for (const item of Object.values(library.items)) if ((item.folderId ?? null) === folderId) count += 1
      return count
    }

    function countFilesIn(folders, items, folderId) {
      const scope = descendantFolders(folders, folderId)
      let count = 0
      for (const item of Object.values(items)) if (item.folderId && scope.has(item.folderId)) count += 1
      return count
    }

    function uniqueFolderName(folders, parentId, base) {
      const siblings = new Set(
        Object.values(folders)
          .filter((folder) => (folder.parentId ?? null) === parentId)
          .map((folder) => folder.name),
      )
      if (!siblings.has(base)) return base
      for (let index = 2; index < 200; index += 1) {
        const candidate = `${base} ${index}`
        if (!siblings.has(candidate)) return candidate
      }
      return `${base} ${Date.now().toString(36)}`
    }

    function gridColumns(width) {
      return Math.max(1, Math.floor((width - PAD * 2) / CELL_W))
    }

    function getTargetCell(dragRect, pointer, grid) {
      const rect = {
        x: Number.isFinite(dragRect.x) ? dragRect.x : Number.isFinite(dragRect.left) ? dragRect.left : 0,
        y: Number.isFinite(dragRect.y) ? dragRect.y : Number.isFinite(dragRect.top) ? dragRect.top : 0,
        width: Number.isFinite(dragRect.width) ? dragRect.width : Math.max(0, (dragRect.right ?? 0) - (dragRect.left ?? 0)),
        height: Number.isFinite(dragRect.height) ? dragRect.height : Math.max(0, (dragRect.bottom ?? 0) - (dragRect.top ?? 0)),
      }
      const boxArea = Math.max(1, rect.width * rect.height)
      const originX = Number.isFinite(grid.gridOriginX) ? grid.gridOriginX : Number.isFinite(grid.originX) ? grid.originX : 0
      const originY = Number.isFinite(grid.gridOriginY) ? grid.gridOriginY : Number.isFinite(grid.originY) ? grid.originY : 0
      const cellW = Math.max(1, Number.isFinite(grid.cellW) ? grid.cellW : CELL_W)
      const cellH = Math.max(1, Number.isFinite(grid.cellH) ? grid.cellH : CELL_H)
      const columns = Math.max(1, Math.floor(grid.columns ?? grid.cols ?? 1))
      const rows = Math.max(1, Math.floor(grid.rows ?? 1))
      const snapThreshold = Math.max(0, Number.isFinite(grid.snapThreshold) ? grid.snapThreshold : 8)
      const hysteresis = Math.max(0, Number.isFinite(grid.hysteresis) ? grid.hysteresis : 0.14)
      const minOverlap = clamp(Number.isFinite(grid.minOverlap) ? grid.minOverlap : 0.35, 0, 1)
      const current = grid.current && Number.isInteger(grid.current.row) && Number.isInteger(grid.current.col)
        ? { row: clamp(grid.current.row, 0, rows - 1), col: clamp(grid.current.col, 0, columns - 1) }
        : null
      const cellRect = (row, col) => ({
        x: originX + col * cellW,
        y: originY + row * cellH,
        width: cellW,
        height: cellH,
      })
      const overlapRatio = (row, col) => {
        const cell = cellRect(row, col)
        const overlapX = Math.max(0, Math.min(rect.x + rect.width, cell.x + cell.width) - Math.max(rect.x, cell.x))
        const overlapY = Math.max(0, Math.min(rect.y + rect.height, cell.y + cell.height) - Math.max(rect.y, cell.y))
        return (overlapX * overlapY) / boxArea
      }
      const finish = (row, col, reason) => ({
        row,
        col,
        reason,
        overlapRatio: overlapRatio(row, col),
        centerCell: {
          x: originX + col * cellW + cellW / 2,
          y: originY + row * cellH + cellH / 2,
        },
      })
      const cellForPoint = (x, y) => ({
        col: clamp(Math.floor((x - originX) / cellW), 0, columns - 1),
        row: clamp(Math.floor((y - originY) / cellH), 0, rows - 1),
      })
      const inside = pointer.x >= originX &&
        pointer.x < originX + columns * cellW &&
        pointer.y >= originY &&
        pointer.y < originY + rows * cellH
      const raw = cellForPoint(pointer.x, pointer.y)
      if (inside) {
        let target = raw
        let reason = current && current.row === raw.row && current.col === raw.col ? 'pointer-stable' : 'pointer'
        if (current && (current.row !== raw.row || current.col !== raw.col)) {
          const boundaryBlocked = (from, to, point, origin, size) => {
            if (from === to) return false
            const direction = Math.sign(to - from)
            const boundary = direction > 0 ? origin + (from + 1) * size : origin + from * size
            const beyond = direction > 0 ? point - boundary : boundary - point
            return beyond < Math.max(snapThreshold, size * hysteresis)
          }
          const blockedX = boundaryBlocked(current.col, raw.col, pointer.x, originX, cellW)
          const blockedY = boundaryBlocked(current.row, raw.row, pointer.y, originY, cellH)
          if (blockedX || blockedY) {
            target = current
            reason = 'hysteresis'
          }
        }
        return finish(target.row, target.col, reason)
      }
      let best = null
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < columns; col += 1) {
          const ratio = overlapRatio(row, col)
          if (!best || ratio > best.ratio) best = { row, col, ratio }
        }
      }
      if (best && best.ratio > minOverlap) {
        return finish(best.row, best.col, 'overlap')
      }
      if (current) return finish(current.row, current.col, 'outside-sticky')
      return finish(raw.row, raw.col, 'clamped')
    }

    if (typeof window !== 'undefined') {
      window.__dshDocdeskGrid = { getTargetCell }
    }

    function placeFloatingTip(anchorRect, width = 240, height = 64) {
      const pad = 8
      const gap = 8
      const items = [...document.querySelectorAll('.dsd-item')]
        .map((element) => element.getBoundingClientRect())
        .filter((rect) => rect.width > 0 && rect.height > 0)
      const overlapArea = (left, top) => {
        const right = left + width
        const bottom = top + height
        return items.reduce((total, rect) => {
          const x = Math.max(0, Math.min(right, rect.right) - Math.max(left, rect.left))
          const y = Math.max(0, Math.min(bottom, rect.bottom) - Math.max(top, rect.top))
          return total + x * y
        }, 0)
      }
      const candidates = [
        { left: clamp(anchorRect.left, pad, window.innerWidth - width - pad), top: anchorRect.top - height - gap },
        { left: clamp(anchorRect.left, pad, window.innerWidth - width - pad), top: anchorRect.bottom + gap },
        { left: clamp(anchorRect.right + gap, pad, window.innerWidth - width - pad), top: anchorRect.top },
        { left: clamp(anchorRect.left - width - gap, pad, window.innerWidth - width - pad), top: anchorRect.top },
        { left: pad, top: window.innerHeight - height - pad },
        { left: window.innerWidth - width - pad, top: window.innerHeight - height - pad },
      ]
      const inside = candidates.filter((candidate) => candidate.top >= pad && candidate.top + height <= window.innerHeight - pad)
      const free = inside.find((candidate) => overlapArea(candidate.left, candidate.top) === 0)
      if (free) return free
      return inside.sort((left, right) => overlapArea(left.left, left.top) - overlapArea(right.left, right.top))[0] || { left: pad, top: pad }
    }

    function slotPosition(index, columns, cellW = CELL_W, cellH = CELL_H) {
      const col = index % columns
      const row = Math.floor(index / columns)
      return { index, col, row, x: PAD + col * cellW, y: PAD + row * cellH }
    }

    function positionSlot(x, y, columns, cellW = CELL_W, cellH = CELL_H) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return null
      const col = Math.round((x - PAD) / cellW)
      const row = Math.round((y - PAD) / cellH)
      if (col < 0 || col >= columns || row < 0) return null
      const snappedX = PAD + col * cellW
      const snappedY = PAD + row * cellH
      if (Math.abs(x - snappedX) > 0.6 || Math.abs(y - snappedY) > 0.6) return null
      return { index: row * columns + col, col, row, x: snappedX, y: snappedY }
    }

    function nearestSlot(x, y, columns, rows, cellW = CELL_W, cellH = CELL_H) {
      const col = clamp(Math.round((x - PAD) / cellW), 0, columns - 1)
      const row = clamp(Math.round((y - PAD) / cellH), 0, Math.max(0, rows - 1))
      return slotPosition(row * columns + col, columns, cellW, cellH)
    }

    function clampToCanvas(x, y, width, height) {
      return {
        x: clamp(Number.isFinite(x) ? x : PAD, PAD, Math.max(PAD, width - ICON_W - PAD)),
        y: clamp(Number.isFinite(y) ? y : PAD, PAD, Math.max(PAD, height - ICON_H - PAD)),
      }
    }

    function entryKey(entry) {
      return `${entry.kind}:${entry.id}`
    }

    function rectsIntersect(left, right) {
      return left.left < right.right && left.right > right.left && left.top < right.bottom && left.bottom > right.top
    }

    function findGroupPlacement(group, desiredDc, desiredDr, columns, occupied) {
      for (let radius = 0; radius <= 6; radius += 1) {
        for (let ddc = -radius; ddc <= radius; ddc += 1) {
          const remaining = radius - Math.abs(ddc)
          const rowOffsets = remaining === 0 ? [0] : [remaining, -remaining]
          for (const ddr of rowOffsets) {
            const updates = []
            const used = new Set()
            let valid = true
            for (const item of group) {
              const origin = positionSlot(item.originX, item.originY, columns)
              if (!origin) {
                valid = false
                break
              }
              const col = origin.col + desiredDc + ddc
              const row = origin.row + desiredDr + ddr
              if (col < 0 || col >= columns || row < 0) {
                valid = false
                break
              }
              const index = row * columns + col
              if (used.has(index) || occupied.has(index)) {
                valid = false
                break
              }
              used.add(index)
              updates.push({ kind: item.kind, id: item.id, x: PAD + col * CELL_W, y: PAD + row * CELL_H })
            }
            if (valid) return updates
          }
        }
      }
      return null
    }

    /* --------------------------------------------------------------- icons */

    function icon(name, size) {
      const s = size || 16
      const base = {
        width: s,
        height: s,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: false,
      }
      const paths = (list) => h('svg', base, list.map((d, index) => h('path', { key: index, d })))
      switch (name) {
        case 'plus':
          return paths(['M12 5v14', 'M5 12h14'])
        case 'refresh':
          return paths(['M20 11a8 8 0 1 0-2.34 6.34', 'M20 4.8v6.2h-6.2'])
        case 'search':
          return h('svg', base, [h('circle', { key: 'c', cx: 11, cy: 11, r: 6.4 }), h('path', { key: 'l', d: 'M16 16l4.2 4.2' })])
        case 'back':
          return paths(['M14.5 5.5L8 12l6.5 6.5'])
        case 'forward':
          return paths(['M9.5 5.5L16 12l-6.5 6.5'])
        case 'close':
          return paths(['M6 6l12 12', 'M18 6L6 18'])
        case 'copy':
          return h('svg', base, [
            h('rect', { key: 'r1', x: 8.6, y: 8.6, width: 11, height: 11, rx: 2 }),
            h('path', { key: 'p1', d: 'M15.4 8.6V6.4a1.8 1.8 0 0 0-1.8-1.8H6.4a1.8 1.8 0 0 0-1.8 1.8v7.2a1.8 1.8 0 0 0 1.8 1.8h2.2' }),
          ])
        case 'trash':
          return paths(['M4 7h16', 'M9.5 7V4.6h5V7', 'M6.5 7l1 13h9l1-13', 'M10 11v5.5', 'M14 11v5.5'])
        case 'folder-plus':
          return paths(['M3.2 6.6a1.6 1.6 0 0 1 1.6-1.6h4.1l1.8 2.1H19.2a1.6 1.6 0 0 1 1.6 1.6v9.1a1.6 1.6 0 0 1-1.6 1.6H4.8a1.6 1.6 0 0 1-1.6-1.6z', 'M12 11v5', 'M9.5 13.5h5'])
        case 'doc':
          return paths(['M6.2 3.2h7.2l4.4 4.4v13.2H6.2z', 'M13.2 3.4v4.4h4.4', 'M9 12.4h6', 'M9 15.4h6', 'M9 9.4h2.4'])
        case 'folder':
          return paths(['M3.2 6.4a1.6 1.6 0 0 1 1.6-1.6h4.1l1.8 2.2H19.2a1.6 1.6 0 0 1 1.6 1.6v9.2a1.6 1.6 0 0 1-1.6 1.6H4.8a1.6 1.6 0 0 1-1.6-1.6z'])
        case 'home':
          return paths(['M3.6 11.2L12 4l8.4 7.2', 'M6.2 9.6V20h11.6V9.6', 'M10 20v-5.4h4V20'])
        case 'panel':
          return h('svg', base, [
            h('rect', { key: 'r', x: 3.2, y: 4.2, width: 17.6, height: 15.6, rx: 2 }),
            h('path', { key: 'l', d: 'M9.2 4.4v15.2' }),
            h('path', { key: 'c', d: 'M6.2 9.6l1.4 2.4-1.4 2.4' }),
          ])
        case 'check':
          return paths(['M5 12.5l4.3 4.3L19 7.2'])
        case 'file-plus':
          return h('svg', base, [
            h('path', { key: 'a', d: 'M6.2 3.2h7.2l4.4 4.4v13.2H6.2z' }),
            h('path', { key: 'b', d: 'M13.2 3.4v4.4h4.4' }),
            h('path', { key: 'c', d: 'M9.4 14.2h5.2' }),
            h('path', { key: 'd', d: 'M12 11.6v5.2' }),
          ])
        case 'expand':
          return paths(['M9 4H4v5', 'M15 4h5v5', 'M20 15v5h-5', 'M9 20H4v-5'])
        case 'collapse':
          return paths(['M9 4v5H4', 'M15 4v5h5', 'M20 15h-5v5', 'M4 15h5v5'])
        case 'bookmark':
          return paths(['M6.5 4h11v17l-5.5-3.8L6.5 21z'])
        case 'highlight':
          return paths(['M6.2 18.6l-1.1 2.8 2.8-1.1L19 9.1 14.9 5z', 'M13.5 6.4l4.1 4.1'])
        case 'chevron':
          return paths(['M9 6l6 6-6 6'])
        case 'image':
          return h('svg', base, [
            h('rect', { key: 'r', x: 3.4, y: 4.4, width: 17.2, height: 15.2, rx: 2.2 }),
            h('circle', { key: 'c', cx: 8.6, cy: 9.6, r: 1.6 }),
            h('path', { key: 'm', d: 'M4 17.4l4.6-4.6 3.4 3.4 3-2.8 4.6 4.2' }),
          ])
        case 'globe':
          return h('svg', base, [
            h('circle', { key: 'c', cx: 12, cy: 12, r: 8.4 }),
            h('path', { key: 'e', d: 'M3.6 12h16.8' }),
            h('path', { key: 'v', d: 'M12 3.6c2.4 2.4 3.6 5.2 3.6 8.4s-1.2 6-3.6 8.4c-2.4-2.4-3.6-5.2-3.6-8.4s1.2-6 3.6-8.4z' }),
          ])
        case 'pdf':
          return h('svg', base, [
            h('path', { key: 'a', d: 'M6.2 3.2h7.2l4.4 4.4v13.2H6.2z' }),
            h('path', { key: 'b', d: 'M13.2 3.4v4.4h4.4' }),
            h('path', { key: 'p', d: 'M9.6 17.4v-4.6h1.9a1.7 1.7 0 0 1 0 3.4H9.6' }),
          ])
        case 'audio':
          return h('svg', base, [
            h('path', { key: 's', d: 'M9 17.4V6.4l8-2v11' }),
            h('circle', { key: 'a', cx: 6.8, cy: 17.6, r: 2.2 }),
            h('circle', { key: 'b', cx: 14.8, cy: 15.6, r: 2.2 }),
          ])
        case 'video':
          return h('svg', base, [
            h('rect', { key: 'r', x: 3.4, y: 5.6, width: 12.2, height: 12.8, rx: 2 }),
            h('path', { key: 'p', d: 'M15.8 12.4l4.6-3v5.2z' }),
          ])
        case 'code':
          return paths(['M9 8l-4 4 4 4', 'M15 8l4 4-4 4', 'M13.2 6.4l-2.4 11.2'])
        case 'external':
          return h('svg', base, [
            h('path', { key: 'a', d: 'M14 4h6v6' }),
            h('path', { key: 'b', d: 'M20 4l-9 9' }),
            h('path', { key: 'c', d: 'M18 14.4V18a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 18V7.8A1.8 1.8 0 0 1 5.8 6H10' }),
          ])
        case 'eye':
          return h('svg', base, [
            h('path', { key: 'a', d: 'M2.8 12s3.4-6.1 9.2-6.1S21.2 12 21.2 12 17.8 18.1 12 18.1 2.8 12 2.8 12z' }),
            h('circle', { key: 'c', cx: 12, cy: 12, r: 2.6 }),
          ])
        case 'download':
          return paths(['M12 4v10', 'M8 10.4l4 4 4-4', 'M5 19h14'])
        case 'edit':
          return paths(['M4 20l1.2-4.6L16.7 3.9a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L8.6 18.8z', 'M14.7 5.9l3.4 3.4'])
        case 'undo':
          return paths(['M9 7.5L4 12.5l5 5', 'M4.2 12.5h9.6a5.5 5.5 0 0 1 0 11h-3.4'])
        case 'rotate-left':
          return paths(['M4.4 4.6v5h5', 'M4.8 9.6A8.3 8.3 0 1 1 5.4 16.9'])
        case 'rotate-right':
          return paths(['M19.6 4.6v5h-5', 'M19.2 9.6A8.3 8.3 0 1 0 18.6 16.9'])
        case 'flip-h':
          return paths(['M12 3.2v17.6', 'M9 7.5L4 12l5 4.5z', 'M15 7.5L20 12l-5 4.5z'])
        case 'flip-v':
          return paths(['M3.2 12h17.6', 'M7.5 9L12 4l4.5 5z', 'M7.5 15L12 20l4.5-5z'])
        case 'crop':
          return paths(['M6 3.2v14.6h14.8', 'M3.2 6H18v14.8'])
        default:
          return paths(['M12 5v14', 'M5 12h14'])
      }
    }

    function PanelIcon({ size }) {
      const s = typeof size === 'number' && size > 0 ? size : 16
      return h(
        'svg',
        {
          width: s,
          height: s,
          viewBox: '0 0 16 16',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.2,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
          'data-dsh-panel-entry': PANEL_ID,
        },
        h('path', { d: 'M1.9 3.6h4.2l1.2 1.5h6.8v8.2a1 1 0 0 1-1 1H2.9a1 1 0 0 1-1-1z' }),
        h('path', { d: 'M5 7.3h6M5 9.5h4.2' }),
      )
    }

    /* ----------------------------------------------------------- markdown */

    function resolveAssetPath(baseDir, rawSrc) {
      if (!baseDir) return ''
      let src = String(rawSrc || '')
      try {
        src = decodeURIComponent(src)
      } catch {
        /* keep the raw text when percent-decoding fails */
      }
      if (src === '' || /^[a-z][\w+.-]*:/i.test(src) || src.startsWith('//')) return ''
      if (/^[A-Za-z]:[\\/]/u.test(src) || src.startsWith('/')) return ''
      const parts = baseDir.split(/[\\/]/u).filter((part) => part !== '')
      for (const segment of src.split(/[\\/]/u)) {
        if (segment === '' || segment === '.') continue
        if (segment === '..') parts.pop()
        else parts.push(segment)
      }
      const separator = baseDir.includes('\\') ? '\\' : '/'
      const joined = parts.join(separator)
      return baseDir.startsWith('/') ? `${separator}${joined}` : joined
    }

    function renderInline(text, keyPrefix, imageBase) {
      const nodes = []
      const pattern = /(!\[[^\]\n]*\]\([^)\s]+\))|(`[^`\n]+`)|(\*\*[^*\n]+\*\*)|(\*[^*\n]+\*)|(\[[^\]\n]+\]\([^)\s]+\))/g
      let cursor = 0
      let counter = 0
      let match
      while ((match = pattern.exec(text)) !== null) {
        if (match.index > cursor) nodes.push(text.slice(cursor, match.index))
        const token = match[0]
        const key = `${keyPrefix}-${counter++}`
        if (token.startsWith('![')) {
          const image = /^!\[([^\]]*)\]\(([^)]+)\)$/u.exec(token)
          const alt = image ? image[1] : ''
          const rawSrc = image ? image[2] : ''
          const remote = /^(https?:|data:|blob:)/i.test(rawSrc)
          const resolved = remote ? rawSrc : resolveAssetPath(imageBase, rawSrc)
          if (resolved) nodes.push(h('img', { key, className: 'dsd-md-image', src: remote ? resolved : fileUrl(resolved), alt, title: alt, loading: 'lazy' }))
          else nodes.push(token)
        } else if (token.startsWith('`')) nodes.push(h('code', { key, className: 'dsd-md-inline-code' }, token.slice(1, -1)))
        else if (token.startsWith('**')) nodes.push(h('strong', { key }, token.slice(2, -2)))
        else if (token.startsWith('*')) nodes.push(h('em', { key }, token.slice(1, -1)))
        else {
          const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token)
          const href = link ? link[2] : ''
          if (link && /^(https?:\/\/|mailto:|#)/i.test(href)) nodes.push(h('a', { key, href, target: '_blank', rel: 'noreferrer noopener' }, link[1]))
          else nodes.push(link ? link[1] : token)
        }
        cursor = match.index + token.length
      }
      if (cursor < text.length) nodes.push(text.slice(cursor))
      return nodes
    }

    function splitTableRow(text) {
      return String(text)
        .trim()
        .replace(/^\|/u, '')
        .replace(/\|$/u, '')
        .split('|')
        .map((cell) => cell.trim())
    }

    function isTableSeparator(text) {
      if (!String(text).includes('|')) return false
      const cells = splitTableRow(text)
      return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/u.test(cell))
    }

    function tableAlignments(text) {
      return splitTableRow(text).map((cell) => {
        const left = cell.startsWith(':')
        const right = cell.endsWith(':')
        if (left && right) return 'center'
        if (right) return 'right'
        if (left) return 'left'
        return undefined
      })
    }

    function renderMarkdown(source, baseKey, imageBase) {
      const lines = String(source ?? '').replace(/^\uFEFF/u, '').replace(/\r\n?/g, '\n').split('\n')
      const blocks = []
      let index = 0
      let key = 0
      let paragraph = []
      const prefix = baseKey || 'md'
      const inline = (text, prefixKey) => renderInline(text, prefixKey, imageBase)
      const flush = () => {
        if (paragraph.length === 0) return
        const text = paragraph.join(' ')
        blocks.push(h('p', { key: `${prefix}-p${key++}`, className: 'dsd-md-p' }, inline(text, `${prefix}-p${key}`)))
        paragraph = []
      }
      while (index < lines.length) {
        const line = lines[index]
        const fence = /^```([\w+#.:-]*)\s*$/.exec(line)
        if (fence) {
          flush()
          const code = []
          index += 1
          while (index < lines.length && !/^```\s*$/.test(lines[index])) {
            code.push(lines[index])
            index += 1
          }
          if (index < lines.length) index += 1
          const codeText = code.join('\n')
          const language = String(fence[1] || '').toLowerCase()
          if (language === 'mermaid') {
            blocks.push(h(MermaidBlock, { key: `${prefix}-mermaid${key++}`, source: codeText }))
          } else {
            const chart = parseChartBlock(fence[1], codeText)
            if (chart) {
              blocks.push(h(ChartBlock, { key: `${prefix}-chart${key++}`, spec: chart }))
            } else {
              blocks.push(h('pre', { key: `${prefix}-pre${key++}`, className: 'dsd-md-pre' }, h('code', null, codeText)))
            }
          }
          continue
        }
        if (/^\s*$/.test(line)) {
          flush()
          index += 1
          continue
        }
        const heading = /^(#{1,6})\s+(.*)$/.exec(line)
        if (heading) {
          flush()
          const level = Math.min(6, heading[1].length)
          blocks.push(h(`h${level}`, { key: `${prefix}-h${key++}`, className: 'dsd-md-heading' }, inline(heading[2], `${prefix}-h${key}`)))
          index += 1
          continue
        }
        if (/^(-{3,}|\*{3,}|_{3,})$/.test(line.trim())) {
          flush()
          blocks.push(h('hr', { key: `${prefix}-hr${key++}`, className: 'dsd-md-hr' }))
          index += 1
          continue
        }
        if (line.includes('|') && index + 1 < lines.length && isTableSeparator(lines[index + 1])) {
          flush()
          const header = splitTableRow(line)
          const alignments = tableAlignments(lines[index + 1])
          const rows = []
          index += 2
          while (index < lines.length && lines[index].trim() !== '' && lines[index].includes('|')) {
            rows.push(splitTableRow(lines[index]))
            index += 1
          }
          blocks.push(
            h(
              'div',
              { key: `${prefix}-table${key++}`, className: 'dsd-md-table-wrap' },
              h(
                'table',
                { className: 'dsd-md-table' },
                h(
                  'thead',
                  null,
                  h(
                    'tr',
                    null,
                    header.map((cell, column) =>
                      h(
                        'th',
                        { key: `${prefix}-th${column}`, style: alignments[column] ? { textAlign: alignments[column] } : undefined },
                        inline(cell, `${prefix}-th${column}`),
                      ),
                    ),
                  ),
                ),
                h(
                  'tbody',
                  null,
                  rows.map((row, rowIndex) =>
                    h(
                      'tr',
                      { key: `${prefix}-tr${rowIndex}` },
                      header.map((_, column) =>
                        h(
                          'td',
                          { key: `${prefix}-td${rowIndex}-${column}`, style: alignments[column] ? { textAlign: alignments[column] } : undefined },
                          inline(row[column] ?? '', `${prefix}-td${rowIndex}-${column}`),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          )
          continue
        }
        if (/^>\s?/.test(line)) {
          flush()
          const quote = []
          while (index < lines.length && /^>\s?/.test(lines[index])) {
            quote.push(lines[index].replace(/^>\s?/, ''))
            index += 1
          }
          blocks.push(h('blockquote', { key: `${prefix}-q${key++}`, className: 'dsd-md-quote' }, inline(quote.join(' '), `${prefix}-q${key}`)))
          continue
        }
        if (/^[-*+]\s+/.test(line)) {
          flush()
          const items = []
          while (index < lines.length && /^[-*+]\s+/.test(lines[index])) {
            items.push(h('li', { key: `${prefix}-li${key++}` }, inline(lines[index].replace(/^[-*+]\s+/, ''), `${prefix}-li${key}`)))
            index += 1
          }
          blocks.push(h('ul', { key: `${prefix}-ul${key++}`, className: 'dsd-md-list' }, items))
          continue
        }
        if (/^\d+[.)]\s+/.test(line)) {
          flush()
          const items = []
          while (index < lines.length && /^\d+[.)]\s+/.test(lines[index])) {
            items.push(h('li', { key: `${prefix}-li${key++}` }, inline(lines[index].replace(/^\d+[.)]\s+/, ''), `${prefix}-li${key}`)))
            index += 1
          }
          blocks.push(h('ol', { key: `${prefix}-ol${key++}`, className: 'dsd-md-list' }, items))
          continue
        }
        paragraph.push(line.trim())
        index += 1
      }
      flush()
      return blocks
    }

    /* -------------------------------------------------------------- charts */

    const CHART_PALETTE = ['#7aaaff', '#4fd1c5', '#f6ad55', '#f687b3', '#9f7aea', '#f6e05e', '#68d391', '#fc8181']
    const CHART_TYPES = new Set(['bar', 'line', 'area', 'pie', 'donut'])
    let mermaidLoader = null
    let mermaidRenderQueue = Promise.resolve()
    let mermaidSequence = 0

    function parseChartBlock(language, source) {
      const lower = String(language || '').toLowerCase()
      if (lower !== 'chart' && !lower.startsWith('chart:')) return null
      const requested = lower.startsWith('chart:') ? lower.slice(6) : ''
      let raw = null
      try {
        const parsed = JSON.parse(source)
        if (parsed && typeof parsed === 'object' && Array.isArray(parsed.data)) raw = parsed
      } catch {
        /* not JSON; try the simple CSV shape below */
      }
      if (!raw) {
        const data = []
        for (const line of String(source).split(/\r?\n/u)) {
          const text = line.trim()
          if (!text || text.startsWith('#')) continue
          const parts = text.split(/[,\t;]/u).map((part) => part.trim())
          if (parts.length < 2) continue
          const value = Number(parts[1])
          if (!Number.isFinite(value)) continue
          data.push({ label: parts[0], value })
        }
        if (data.length > 0) raw = { data }
      }
      if (!raw) return { invalid: true, source, type: 'bar', data: [] }
      const typeCandidate = (requested || raw.type || 'bar').toLowerCase()
      const type = CHART_TYPES.has(typeCandidate) ? typeCandidate : 'bar'
      const data = (raw.data || [])
        .map((item, index) => {
          if (Array.isArray(item)) return { label: String(item[0] ?? index + 1).slice(0, 40), value: Number(item[1]) }
          return { label: String(item?.label ?? item?.name ?? index + 1).slice(0, 40), value: Number(item?.value ?? item?.count) }
        })
        .filter((item) => Number.isFinite(item.value))
        .slice(0, 60)
      if (data.length === 0) return { invalid: true, source, type, data: [] }
      return {
        invalid: false,
        type,
        data,
        title: typeof raw.title === 'string' ? raw.title : '',
        unit: typeof raw.unit === 'string' ? raw.unit : '',
        source,
      }
    }

    function formatChartNumber(value) {
      if (!Number.isFinite(value)) return ''
      const abs = Math.abs(value)
      if (abs >= 1000000) return `${(value / 1000000).toFixed(1)}M`
      if (abs >= 1000) return `${(value / 1000).toFixed(1)}K`
      if (Number.isInteger(value)) return String(value)
      return value.toFixed(1)
    }

    function chartValueLabel(value, unit) {
      return `${formatChartNumber(value)}${unit ? ` ${unit}` : ''}`
    }

    function loadMermaid() {
      if (typeof window !== 'undefined' && window.mermaid) return Promise.resolve(window.mermaid)
      if (mermaidLoader) return mermaidLoader
      mermaidLoader = new Promise((resolve, reject) => {
        const script = document.createElement('script')
        script.src = MERMAID_URL
        script.async = true
        script.dataset.dsdMermaid = 'true'
        script.onload = () => {
          if (window.mermaid) resolve(window.mermaid)
          else reject(new Error('Mermaid global missing'))
        }
        script.onerror = () => reject(new Error('Mermaid script failed to load'))
        document.head.appendChild(script)
      }).catch((error) => {
        mermaidLoader = null
        throw error
      })
      return mermaidLoader
    }

    function mermaidThemeName() {
      try {
        const parts = getComputedStyle(document.body).backgroundColor.match(/\d+(?:\.\d+)?/gu)
        if (parts && parts.length >= 3) {
          const [red, green, blue] = parts.map(Number)
          return (red * 299 + green * 587 + blue * 114) / 1000 < 128 ? 'dark' : 'default'
        }
      } catch {
        /* fall through */
      }
      return 'dark'
    }

    function initializeMermaid(mermaid) {
      if (mermaid.__dsdInitialized) return
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        theme: mermaidThemeName(),
        fontFamily: 'inherit',
        gantt: {
          useMaxWidth: false,
          barHeight: 22,
          barGap: 6,
          topPadding: 50,
          leftPadding: 90,
          rightPadding: 40,
          gridLineStartPadding: 35,
          fontSize: 11,
          sectionFontSize: 11,
        },
        xyChart: { useMaxWidth: true },
      })
      mermaid.__dsdInitialized = true
    }

    function renderMermaidDiagram(mermaid, source) {
      const id = `dsd-mermaid-${Date.now().toString(36)}-${(mermaidSequence += 1)}`
      const task = mermaidRenderQueue.then(() => Promise.resolve(mermaid.render(id, source)))
      mermaidRenderQueue = task.then(
        () => undefined,
        () => undefined,
      )
      return task
    }

    function MermaidBlock({ source }) {
      const hostRef = useRef(null)
      const [state, setState] = useState({ status: 'loading' })
      const kind = String(source).trim().split(/\s+/u)[0].toLowerCase()
      useEffect(() => {
        let cancelled = false
        const host = hostRef.current
        if (!host) return undefined
        host.innerHTML = ''
        setState({ status: 'loading' })
        loadMermaid()
          .then((mermaid) => {
            initializeMermaid(mermaid)
            return renderMermaidDiagram(mermaid, source)
          })
          .then((result) => {
            if (cancelled) return
            const svg = typeof result === 'string' ? result : result && result.svg
            if (!svg) throw new Error('Mermaid returned no SVG')
            host.innerHTML = svg
            if (result && typeof result.bindFunctions === 'function') result.bindFunctions(host)
            setState({ status: 'ready' })
          })
          .catch((error) => {
            if (!cancelled) setState({ status: 'error', message: error && error.message ? error.message : String(error) })
          })
        return () => {
          cancelled = true
          if (host) host.innerHTML = ''
        }
      }, [source])
      return h(
        'figure',
        { className: 'dsd-mermaid', 'data-status': state.status, 'data-kind': kind },
        state.status === 'loading' ? h('div', { className: 'dsd-mermaid-loading' }, t('mermaid.loading')) : null,
        state.status === 'error' ? h('div', { className: 'dsd-mermaid-error' }, t('mermaid.error')) : null,
        kind === 'gantt' ? h('div', { className: 'dsd-mermaid-hint' }, t('mermaid.scrollHint')) : null,
        h('div', { className: 'dsd-mermaid-svg', ref: hostRef }),
        state.status === 'error'
          ? h('details', { className: 'dsd-chart-source' }, h('summary', null, t('mermaid.source')), h('pre', null, source))
          : null,
      )
    }

    function ChartSource({ source }) {
      if (!source) return null
      return h('details', { className: 'dsd-chart-source' }, h('summary', null, t('chart.source')), h('pre', null, source))
    }

    function ChartBlock({ spec }) {
      if (!spec) return null
      if (spec.invalid) {
        return h(
          'figure',
          { className: 'dsd-chart dsd-chart-invalid' },
          h('div', { className: 'dsd-chart-error' }, t('chart.invalid')),
          h(ChartSource, { source: spec.source }),
        )
      }
      if (spec.type === 'pie' || spec.type === 'donut') return h(PieChart, { spec })
      return h(AxisChart, { spec })
    }

    function AxisChart({ spec }) {
      const data = spec.data
      const width = 640
      const height = 300
      const margin = { left: 48, right: 18, top: 18, bottom: 50 }
      const plotW = width - margin.left - margin.right
      const plotH = height - margin.top - margin.bottom
      const values = data.map((item) => item.value)
      const rawMin = Math.min(0, ...values)
      const rawMax = Math.max(0, ...values)
      const domainSpan = rawMax - rawMin || 1
      const tickCount = 4
      const roughStep = domainSpan / tickCount
      const magnitude = 10 ** Math.floor(Math.log10(roughStep))
      const normalized = roughStep / magnitude
      const stepMultiplier = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10
      const step = stepMultiplier * magnitude
      const axisMin = Math.floor(rawMin / step) * step
      const axisMax = Math.ceil(rawMax / step) * step
      const span = axisMax - axisMin || 1
      const yOf = (value) => margin.top + plotH - ((value - axisMin) / span) * plotH
      const baseline = yOf(0)
      const ticks = Math.max(1, Math.round(span / step))
      const tickValues = Array.from({ length: ticks + 1 }, (_, index) => axisMin + step * index)
      const slot = plotW / Math.max(1, data.length)
      const labelEvery = Math.max(1, Math.ceil(data.length / 12))
      const isLine = spec.type === 'line' || spec.type === 'area'
      const color = CHART_PALETTE[0]
      const points = data.map((item, index) => ({ ...item, x: margin.left + slot * index + slot / 2, y: yOf(item.value) }))
      const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(2)},${point.y.toFixed(2)}`).join(' ')
      const areaPath =
        points.length > 0
          ? `${linePath} L${points[points.length - 1].x.toFixed(2)},${baseline.toFixed(2)} L${points[0].x.toFixed(2)},${baseline.toFixed(2)} Z`
          : ''
      const elements = []
      tickValues.forEach((value, index) => {
        const py = yOf(value)
        elements.push(h('line', { key: `grid-${index}`, x1: margin.left, x2: width - margin.right, y1: py, y2: py, stroke: 'var(--dsw-alias-border-l1,#e4e4ea)', strokeWidth: 1 }))
        elements.push(
          h('text', { key: `tick-${index}`, x: margin.left - 8, y: py + 4, textAnchor: 'end', fontSize: 10, fill: 'var(--dsw-alias-label-secondary,#6b6b76)' }, formatChartNumber(value)),
        )
      })
      elements.push(h('line', { key: 'zero', x1: margin.left, x2: width - margin.right, y1: baseline, y2: baseline, stroke: 'var(--dsw-alias-border-l2,#d0d0d8)', strokeWidth: 1 }))
      if (isLine) {
        if (spec.type === 'area' && points.length > 0) elements.push(h('path', { key: 'area', d: areaPath, fill: color, fillOpacity: 0.16, stroke: 'none' }))
        if (points.length > 0) elements.push(h('path', { key: 'line', d: linePath, fill: 'none', stroke: color, strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' }))
        points.forEach((point, index) => {
          elements.push(
            h('circle', { key: `point-${index}`, cx: point.x, cy: point.y, r: 3.2, fill: color, stroke: 'var(--dsw-alias-bg-layer-1,#fff)', strokeWidth: 1.5 }, h('title', null, `${point.label}: ${chartValueLabel(point.value, spec.unit)}`)),
          )
        })
      } else {
        const barWidth = Math.max(4, Math.min(44, slot * 0.55))
        points.forEach((point, index) => {
          const top = point.value >= 0 ? point.y : baseline
          const barHeight = Math.max(0.8, Math.abs(baseline - point.y))
          elements.push(
            h('rect', { key: `bar-${index}`, x: point.x - barWidth / 2, y: top, width: barWidth, height: barHeight, rx: Math.min(4, barWidth / 2), fill: color, fillOpacity: 0.86 }, h('title', null, `${point.label}: ${chartValueLabel(point.value, spec.unit)}`)),
          )
          if (data.length <= 16) {
            elements.push(h('text', { key: `value-${index}`, x: point.x, y: top - 5, textAnchor: 'middle', fontSize: 10, fill: 'var(--dsw-alias-label-secondary,#6b6b76)' }, formatChartNumber(point.value)))
          }
        })
      }
      points.forEach((point, index) => {
        if (index % labelEvery !== 0) return
        const label = point.label.length > 10 ? `${point.label.slice(0, 9)}…` : point.label
        elements.push(h('text', { key: `label-${index}`, x: point.x, y: height - margin.bottom + 18, textAnchor: 'middle', fontSize: 10, fill: 'var(--dsw-alias-label-secondary,#6b6b76)' }, label))
      })
      return h(
        'figure',
        { className: 'dsd-chart' },
        spec.title ? h('figcaption', { className: 'dsd-chart-title' }, spec.title) : null,
        h('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': spec.title || t('chart.aria') }, elements),
        h(ChartSource, { source: spec.source }),
      )
    }

    function PieChart({ spec }) {
      const positive = spec.data.filter((item) => item.value > 0)
      if (positive.length === 0) {
        return h('figure', { className: 'dsd-chart' }, h('div', { className: 'dsd-chart-empty' }, t('chart.empty')), h(ChartSource, { source: spec.source }))
      }
      const limited =
        positive.length > 12
          ? [...positive.slice(0, 11), { label: t('chart.other'), value: positive.slice(11).reduce((sum, item) => sum + item.value, 0) }]
          : positive
      const total = limited.reduce((sum, item) => sum + item.value, 0)
      const cx = 190
      const cy = 150
      const outer = 108
      const inner = spec.type === 'donut' ? 62 : 0
      const donutRadius = (outer + inner) / 2
      const circumference = 2 * Math.PI * donutRadius
      let angle = -Math.PI / 2
      const elements = []
      limited.forEach((item, index) => {
        const sweep = (item.value / total) * Math.PI * 2
        const color = CHART_PALETTE[index % CHART_PALETTE.length]
        const percent = ((item.value / total) * 100).toFixed(1)
        if (spec.type === 'donut') {
          const length = (item.value / total) * circumference
          elements.push(
            h('circle', {
              key: `donut-${index}`,
              cx,
              cy,
              r: donutRadius,
              fill: 'none',
              stroke: color,
              strokeWidth: outer - inner,
              strokeDasharray: `${length} ${circumference - length}`,
              strokeDashoffset: -((angle + Math.PI / 2) / (Math.PI * 2)) * circumference,
              transform: `rotate(-90 ${cx} ${cy})`,
            }, h('title', null, `${item.label}: ${chartValueLabel(item.value, spec.unit)} (${percent}%)`)),
          )
        } else if (sweep >= Math.PI * 2 - 0.0001) {
          elements.push(h('circle', { key: `pie-${index}`, cx, cy, r: outer, fill: color }, h('title', null, `${item.label}: ${chartValueLabel(item.value, spec.unit)} (${percent}%)`)))
        } else {
          const startX = cx + outer * Math.cos(angle)
          const startY = cy + outer * Math.sin(angle)
          const endX = cx + outer * Math.cos(angle + sweep)
          const endY = cy + outer * Math.sin(angle + sweep)
          const large = sweep > Math.PI ? 1 : 0
          const d = `M${cx},${cy} L${startX.toFixed(2)},${startY.toFixed(2)} A${outer},${outer} 0 ${large} 1 ${endX.toFixed(2)},${endY.toFixed(2)} Z`
          elements.push(h('path', { key: `pie-${index}`, d, fill: color }, h('title', null, `${item.label}: ${chartValueLabel(item.value, spec.unit)} (${percent}%)`)))
        }
        angle += sweep
        const rowY = 42 + index * 19
        elements.push(h('rect', { key: `legend-${index}`, x: 352, y: rowY - 8, width: 10, height: 10, rx: 2, fill: color }))
        const label = item.label.length > 14 ? `${item.label.slice(0, 13)}…` : item.label
        elements.push(h('text', { key: `legend-label-${index}`, x: 370, y: rowY, fontSize: 11, fill: 'var(--dsw-alias-label-primary,#1b1b1f)' }, label))
        elements.push(h('text', { key: `legend-value-${index}`, x: 616, y: rowY, textAnchor: 'end', fontSize: 10.5, fill: 'var(--dsw-alias-label-secondary,#6b6b76)' }, `${chartValueLabel(item.value, spec.unit)} · ${percent}%`))
      })
      return h(
        'figure',
        { className: 'dsd-chart' },
        spec.title ? h('figcaption', { className: 'dsd-chart-title' }, spec.title) : null,
        h('svg', { viewBox: '0 0 640 300', role: 'img', 'aria-label': spec.title || t('chart.aria') }, elements),
        h(ChartSource, { source: spec.source }),
      )
    }

    /* ---------------------------------------------------------------- css */

    const CSS = `
.dsd-panel { position:relative; display:flex; flex-direction:column; height:100%; max-height:100%; min-height:0; overflow:hidden; background:var(--dsw-alias-bg-base,#fff); color:var(--dsw-alias-label-primary,#1b1b1f); font-family:inherit; }
.dsd-panel[data-immersive="true"] { position:fixed; inset:0; width:100vw; height:100vh; max-width:none; min-width:0; margin:0; z-index:9999; border-radius:0; box-shadow:none; }
.dsd-panel[data-immersive="true"] .dsd-doc-inner { max-width:980px; }
body.dsd-immersive { overflow:hidden !important; }
.dsd-tabbar { flex:none; display:flex; align-items:flex-end; gap:4px; height:38px; padding:4px 8px 0; background:var(--dsw-alias-bg-layer-1,#f6f6f8); border-bottom:1px solid var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-tabs { display:flex; align-items:flex-end; gap:2px; flex:1; min-width:0; overflow-x:auto; overflow-y:hidden; scrollbar-width:thin; }
.dsd-tab { display:inline-flex; align-items:center; gap:6px; height:30px; max-width:210px; padding:0 6px 0 9px; border:1px solid transparent; border-bottom:none; border-radius:8px 8px 0 0; background:transparent; color:var(--dsw-alias-label-secondary,#6b6b76); font:inherit; font-size:12px; cursor:pointer; white-space:nowrap; flex:none; }
.dsd-tab:hover { color:var(--dsw-alias-label-primary,#1b1b1f); background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 7%, transparent); }
.dsd-tab[data-active=true] { color:var(--dsw-alias-label-primary,#1b1b1f); background:var(--dsw-alias-bg-base,#fff); border-color:var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-tab-label { overflow:hidden; text-overflow:ellipsis; }
.dsd-tab-close { display:inline-flex; align-items:center; justify-content:center; width:16px; height:16px; border:none; border-radius:4px; background:transparent; color:inherit; cursor:pointer; padding:0; }
.dsd-tab-close:hover { background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 10%, transparent); }
.dsd-tabbar-actions { flex:none; display:flex; align-items:center; gap:6px; padding-bottom:4px; }
.dsd-btn { display:inline-flex; align-items:center; justify-content:center; gap:5px; height:28px; min-width:28px; padding:0 9px; border-radius:8px; border:1px solid var(--dsw-alias-border-l2,#d0d0d8); background:transparent; color:var(--dsw-alias-label-primary,#1b1b1f); font:inherit; font-size:12px; cursor:pointer; white-space:nowrap; }
.dsd-btn:hover:not(:disabled) { background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 7%, transparent); }
.dsd-btn:focus-visible { outline:2px solid var(--dsw-alias-state-business-primary,#2f6fed); outline-offset:1px; }
.dsd-btn:disabled { opacity:.5; cursor:default; }
.dsd-btn[data-primary] { background:var(--dsw-alias-button-primary-fill,var(--dsw-alias-brand-primary,#f9fafb)); border-color:transparent; color:var(--dsw-alias-label-primary-foreground,#0f1115); font-weight:600; }
.dsd-btn[data-primary]:hover:not(:disabled) { filter:brightness(1.04); background:var(--dsw-alias-button-primary-fill,var(--dsw-alias-brand-primary,#f9fafb)); }
.dsd-btn[data-quiet] { border-color:transparent; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-btn[data-quiet]:hover:not(:disabled) { color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-btn[data-active="true"] { color:var(--dsw-alias-state-business-primary,#2f6fed); border-color:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 38%, transparent); background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 10%, transparent); }
.dsd-btn[data-danger] { background:var(--dsw-alias-state-error-primary,#c62f45); border-color:transparent; color:#fff; font-weight:600; }
.dsd-btn[data-danger]:hover:not(:disabled) { background:var(--dsw-alias-state-error-primary,#c62f45); filter:brightness(1.06); }
.dsd-home { flex:1; min-height:0; overflow:hidden; display:flex; flex-direction:column; position:relative; }
.dsd-toolbar { flex:none; display:flex; align-items:flex-start; gap:8px; padding:6px 12px 5px; }
.dsd-toolbar-main { flex:1 1 auto; min-width:0; display:flex; align-items:flex-start; gap:7px; }
.dsd-toolbar-actions { flex:none; display:flex; align-items:center; gap:7px; }
.dsd-crumb { display:flex; align-items:center; gap:3px; min-width:0; max-height:calc(1.55em * 2 + 5px); overflow-y:auto; overflow-x:hidden; scrollbar-width:thin; font-size:12px; color:var(--dsw-alias-label-secondary,#6b6b76); flex-wrap:wrap; align-content:flex-start; line-height:1.55; }
.dsd-crumb-btn { border:none; background:transparent; color:inherit; font:inherit; font-size:12px; padding:1px 5px; border-radius:5px; cursor:pointer; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dsd-crumb-btn:hover { background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 8%, transparent); color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-crumb-current { padding:1px 5px; color:var(--dsw-alias-label-primary,#1b1b1f); font-weight:600; max-width:220px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dsd-crumb-sep { display:inline-flex; align-items:center; opacity:.55; flex:none; }
.dsd-crumb-back { display:inline-flex; align-items:center; justify-content:center; width:22px; height:22px; margin-right:1px; border:none; border-radius:6px; background:transparent; color:inherit; cursor:pointer; padding:0; flex:none; }
.dsd-crumb-back:hover { background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 8%, transparent); }
.dsd-toolbar-spacer { flex:1; min-width:4px; }
.dsd-count { font-size:11px; color:var(--dsw-alias-label-secondary,#6b6b76); white-space:nowrap; }
.dsd-search { position:relative; display:flex; align-items:center; }
.dsd-search svg { position:absolute; left:8px; color:var(--dsw-alias-label-secondary,#6b6b76); pointer-events:none; }
.dsd-search input { width:156px; height:28px; padding:0 8px 0 27px; border-radius:8px; border:1px solid var(--dsw-alias-border-l2,#d0d0d8); background:var(--dsw-specific-input-major,var(--dsw-alias-bg-base,#fff)); color:inherit; font:inherit; font-size:12px; outline:none; }
.dsd-search input:focus { border-color:var(--dsw-alias-state-business-primary,#2f6fed); }
.dsd-search input::placeholder { color:var(--dsw-alias-label-secondary,#6b6b76); opacity:.8; }
.dsd-desktop-wrap { flex:1; min-height:0; display:flex; padding:0 10px 10px; }
.dsd-desktop { position:relative; flex:1; min-height:0; overflow-y:auto; overflow-x:hidden; overscroll-behavior:contain; box-sizing:border-box; border-radius:12px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); scrollbar-width:thin; }
.dsd-desktop[data-scrollable="false"] { overflow-y:hidden; }
.dsd-desktop-canvas { position:relative; width:100%; min-height:100%; background-color:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#f6f6f8) 62%, transparent); background-image:radial-gradient(circle, color-mix(in srgb, var(--dsw-alias-border-l2,#d0d0d8) 72%, transparent) 1px, transparent 1px); background-size:22px 22px; background-position:7px 7px; }
.dsd-slot-ghost { position:absolute; width:88px; height:104px; border-radius:10px; border:1px dashed var(--dsw-alias-state-business-primary,#2f6fed); background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 9%, transparent); pointer-events:none; z-index:1; }
.dsd-insert-caret { position:absolute; width:24px; height:104px; color:#fff; pointer-events:none; z-index:24; filter:drop-shadow(0 0 2px rgba(0,0,0,.7)) drop-shadow(0 0 1px rgba(0,0,0,.5)); }
.dsd-marquee { position:absolute; border:1px solid var(--dsw-alias-state-business-primary,#2f6fed); background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 12%, transparent); border-radius:4px; pointer-events:none; z-index:20; }
.dsd-selection-pill { display:inline-flex; align-items:center; gap:4px; height:24px; padding:0 8px; border-radius:999px; border:1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 40%, transparent); background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 12%, transparent); color:var(--dsw-alias-state-business-primary,#2f6fed); font:inherit; font-size:11px; cursor:pointer; white-space:nowrap; }
.dsd-selection-pill:hover { background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 20%, transparent); }
.dsd-item { position:absolute; width:88px; box-sizing:border-box; padding:5px 3px 6px; border-radius:10px; border:1px solid transparent; display:flex; flex-direction:column; align-items:center; gap:5px; cursor:default; user-select:none; touch-action:none; }
.dsd-item[data-pending=true] { opacity:0; }
.dsd-item:hover { background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 6%, transparent); }
.dsd-item:focus-visible { outline:2px solid var(--dsw-alias-state-business-primary,#2f6fed); outline-offset:1px; }
.dsd-item[data-selected=true] { background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 13%, transparent); border-color:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 42%, transparent); }
.dsd-item[data-move-highlight=true] { background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 18%, transparent); border-color:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 52%, transparent); box-shadow:0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 20%, transparent); }
.dsd-item[data-dragging=true] { z-index:9; cursor:grabbing; opacity:.94; background:var(--dsw-alias-bg-layer-1,#fff); box-shadow:0 12px 26px rgba(0,0,0,.18); }
.dsd-item[data-dragging=true][data-drag-follower=true] { opacity:0; pointer-events:none; }
.dsd-item[data-new=true]::before { content:""; position:absolute; inset:-3px; border-radius:12px; pointer-events:none; animation:dsd-new-item 4.2s ease-out forwards; }
.dsd-grid-debug-lines { position:absolute; pointer-events:none; z-index:1; opacity:.55; background-image:linear-gradient(to right, color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 35%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 35%, transparent) 1px, transparent 1px); }
.dsd-grid-debug-cell { position:absolute; pointer-events:none; z-index:6; box-sizing:border-box; border:2px dashed color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 85%, transparent); border-radius:8px; background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 9%, transparent); }
.dsd-grid-debug-line { position:absolute; pointer-events:none; z-index:11; background:var(--dsw-alias-state-business-primary,#2f6fed); opacity:.9; }
.dsd-grid-debug-point { position:absolute; pointer-events:none; z-index:12; width:9px; height:9px; border:2px solid var(--dsw-alias-state-business-primary,#2f6fed); border-radius:50%; transform:translate(-50%,-50%); background:var(--dsw-alias-bg-layer-1,#fff); }
@keyframes dsd-new-item { 0%,70% { background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 24%, transparent); box-shadow:0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 42%, transparent); opacity:1; } 100% { background:transparent; box-shadow:none; opacity:0; } }
.dsd-folder-tip { position:fixed; z-index:55; max-width:220px; padding:7px 9px; border-radius:8px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); background:var(--dsw-alias-bg-layer-2,#fff); color:var(--dsw-alias-label-primary,#1b1b1f); box-shadow:0 8px 24px rgba(0,0,0,.2); pointer-events:none; display:flex; flex-direction:column; gap:3px; }
.dsd-folder-tip strong { display:block; font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.dsd-folder-tip span { display:block; font-size:11px; color:var(--dsw-alias-label-secondary,#6b6b76); white-space:nowrap; margin-top:2px; }
.dsd-drag-hint { position:absolute; z-index:40; max-width:220px; padding:5px 8px; border-radius:7px; border:1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 35%, var(--dsw-alias-border-l1,#e4e4ea)); background:var(--dsw-alias-bg-layer-2,#fff); color:var(--dsw-alias-label-primary,#1b1b1f); box-shadow:0 8px 22px rgba(0,0,0,.18); font-size:10.5px; line-height:1.35; pointer-events:none; }
.dsd-path-drop { position:absolute; inset:0; z-index:75; display:flex; flex-direction:column; gap:24px; padding:34px 30px; background:var(--dsw-alias-bg-layer-1,#fff); overflow:auto; }
.dsd-path-drop-head { display:flex; align-items:center; gap:10px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-path-drop-head > svg { color:var(--dsw-alias-state-business-primary,#2f6fed); flex:none; }
.dsd-path-drop-head strong { color:var(--dsw-alias-label-primary,#1b1b1f); font-size:14px; }
.dsd-path-drop-head span { font-size:12px; }
.dsd-path-drop-path { display:flex; align-items:center; align-content:flex-start; flex-wrap:wrap; gap:18px 22px; max-width:1000px; }
.dsd-path-drop-arrow { display:inline-flex; align-items:center; color:var(--dsw-alias-label-secondary,#6b6b76); opacity:.55; flex:none; }
.dsd-path-drop-seg { display:inline-flex; align-items:center; gap:8px; padding:12px 18px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); border-radius:12px; background:var(--dsw-alias-bg-layer-2,#fff); color:var(--dsw-alias-label-primary,#1b1b1f); font-size:20px; font-weight:600; line-height:1.2; cursor:default; }
.dsd-path-drop-seg[data-current=true] { border-color:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 35%, var(--dsw-alias-border-l1,#e4e4ea)); }
.dsd-path-drop-seg[data-active=true] { border-color:var(--dsw-alias-state-business-primary,#2f6fed); background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 15%, transparent); box-shadow:0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 20%, transparent); }
.dsd-path-drop-seg em { font-style:normal; font-size:10px; font-weight:700; line-height:1; padding:3px 5px; border-radius:999px; background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 16%, transparent); color:var(--dsw-alias-state-business-primary,#2f6fed); }
.dsd-item[data-drop=true] .dsd-glyph { outline:3px solid var(--dsw-alias-state-business-primary,#2f6fed); outline-offset:2px; }
.dsd-glyph { position:relative; display:flex; align-items:center; justify-content:center; width:54px; height:54px; border-radius:14px; flex:none; }
.dsd-glyph[data-kind=file] { background:var(--dsw-alias-bg-layer-1,#f6f6f8); border:1px solid var(--dsw-alias-border-l1,#e4e4ea); color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-glyph[data-kind=folder] { background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 15%, var(--dsw-alias-bg-layer-1,#f6f6f8)); border:1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 30%, transparent); color:var(--dsw-alias-state-business-primary,#2f6fed); }
.dsd-glyph[data-type=text] { color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-glyph[data-type=image] { color:var(--dsw-alias-state-success-primary,#2e9e6b); }
.dsd-glyph[data-type=html] { color:var(--dsw-alias-state-business-primary,#2f6fed); }
.dsd-glyph[data-type=pdf] { color:var(--dsw-alias-state-error-primary,#c62f45); }
.dsd-glyph[data-type=audio], .dsd-glyph[data-type=video] { color:var(--dsw-alias-state-warn-primary,#b06a00); }
.dsd-badge { position:absolute; right:-5px; bottom:-5px; min-width:17px; height:17px; padding:0 4px; border-radius:9px; background:var(--dsw-alias-state-business-primary,#2f6fed); color:var(--dsw-alias-label-primary-foreground,#0f1115); font-size:10px; line-height:17px; font-weight:700; text-align:center; }
.dsd-label { font-size:11.5px; line-height:1.3; text-align:center; max-width:84px; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; word-break:break-word; color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-rename-input { width:82px; height:23px; padding:1px 3px; border-radius:6px; border:1px solid var(--dsw-alias-state-business-primary,#2f6fed); background:var(--dsw-alias-bg-base,#fff); color:inherit; font:inherit; font-size:11.5px; text-align:center; outline:none; }
.dsd-empty { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; padding:28px; text-align:center; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-empty-icon { display:flex; align-items:center; justify-content:center; width:64px; height:64px; margin-bottom:2px; border-radius:18px; background:var(--dsw-alias-bg-layer-2,#f0f0f4); color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-empty-title { margin:0; font-size:14px; font-weight:600; color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-empty-hint { margin:0; max-width:420px; font-size:12px; line-height:1.65; }
.dsd-no-match { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; color:var(--dsw-alias-label-secondary,#6b6b76); font-size:12.5px; }
.dsd-doc { flex:1; min-height:0; display:flex; flex-direction:column; position:relative; }
.dsd-readbar { flex:none; display:flex; align-items:center; gap:8px; min-height:46px; padding:4px 12px; border-bottom:1px solid var(--dsw-alias-border-l1,#e4e4ea); background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 7%, var(--dsw-alias-bg-layer-1,#fff)); font-size:11.5px; }
.dsd-readbar > svg { flex:none; color:var(--dsw-alias-state-business-primary,#2f6fed); }
.dsd-readbar-title { font-size:11.5px; white-space:nowrap; }
.dsd-readbar-meta { color:var(--dsw-alias-label-secondary,#6b6b76); white-space:nowrap; }
.dsd-readbar-label { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-readbar-spacer { flex:1; min-width:4px; }
.dsd-readbar .dsd-btn { flex:none; height:24px; margin-left:0; }
.dsd-readbar .dsd-bookmark-toggle { height:38px; }
.dsd-doc-reader { flex:1; min-height:0; position:relative; display:flex; }
.dsd-doc-reader .dsd-doc-scroll { flex:1; min-height:0; }
.dsd-bookmark-rail { position:absolute; top:0; bottom:0; right:18px; width:18px; z-index:6; cursor:pointer; }
.dsd-bookmark-mark { position:absolute; right:2px; width:10px; height:2px; padding:0; border:none; border-radius:2px; background:var(--dsw-alias-label-secondary,#6b6b76); opacity:.7; transform:translateY(-50%); cursor:pointer; }
.dsd-bookmark-mark[data-kind=last] { width:14px; height:3px; background:var(--dsw-alias-state-business-primary,#2f6fed); opacity:.9; }
.dsd-bookmark-mark:hover { width:16px; background:var(--dsw-alias-state-business-primary,#2f6fed); opacity:1; }
.dsd-bookmark-rail-tip { position:absolute; right:20px; width:230px; max-width:calc(100vw - 80px); padding:7px 9px; border-radius:8px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); background:var(--dsw-alias-bg-layer-2,#fff); color:var(--dsw-alias-label-primary,#1b1b1f); box-shadow:0 10px 30px rgba(0,0,0,.24); transform:translateY(-50%); z-index:20; pointer-events:none; display:flex; flex-direction:column; gap:2px; }
.dsd-bookmark-rail-tip strong { font-size:11.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dsd-bookmark-tip-meta { font-size:10.5px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-bookmark-tip-note { font-size:10.5px; line-height:1.45; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-bookmark-toggle { position:relative; flex-direction:column; gap:0; height:38px; min-width:40px; padding:2px 5px; font-size:9.5px; line-height:1.15; }
.dsd-bookmark-toggle-label { font-size:9.5px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-bookmark-toggle .dsd-bookmark-count { position:absolute; top:1px; right:1px; min-width:12px; height:12px; padding:0 3px; line-height:12px; font-size:8px; }
.dsd-doc-body .dsd-line-flash { animation:dsd-line-flash 4.2s ease-out; border-radius:5px; }
.dsd-doc-body .dsd-line-permanent { background-color:color-mix(in srgb, #f5c542 24%, transparent); border-radius:5px; }
@keyframes dsd-line-flash { 0%,70% { background-color:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 22%, transparent); box-shadow:0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 26%, transparent); } 100% { background-color:transparent; box-shadow:none; } }
.dsd-doc-scroll { flex:1; min-height:0; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; }
.dsd-doc-inner { max-width:880px; margin:0 auto; padding:18px 30px 64px; }
.dsd-doc-pathbar { display:flex; align-items:center; gap:8px; margin-bottom:16px; padding-bottom:10px; border-bottom:1px solid var(--dsw-alias-border-l1,#e4e4ea); color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-doc-pathbar .dsd-btn { flex-direction:column; gap:1px; height:auto; min-height:38px; padding:3px 6px; }
.dsd-bar-label { font-size:9px; line-height:1.1; color:var(--dsw-alias-label-secondary,#6b6b76); white-space:nowrap; }
.dsd-doc-pathbar > svg { flex:none; }
.dsd-bookmark-count { min-width:15px; height:15px; padding:0 4px; border-radius:999px; background:var(--dsw-alias-state-business-primary,#2f6fed); color:var(--dsw-alias-label-primary-foreground,#0f1115); font-size:9.5px; line-height:15px; font-weight:700; text-align:center; }
.dsd-resume { display:flex; align-items:flex-start; gap:10px; margin:0 0 16px; padding:10px 12px; border:1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 28%, var(--dsw-alias-border-l1,#e4e4ea)); border-radius:10px; background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 8%, transparent); color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-resume > svg { flex:none; margin-top:2px; color:var(--dsw-alias-state-business-primary,#2f6fed); }
.dsd-resume-main { flex:1; min-width:0; display:flex; flex-direction:column; gap:2px; }
.dsd-resume-meta { font-size:11px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-resume-label { font-size:11.5px; color:var(--dsw-alias-label-secondary,#6b6b76); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dsd-resume-actions { flex:none; display:flex; align-items:center; gap:4px; }
.dsd-bookmarks-popover { position:absolute; top:56px; right:12px; z-index:70; width:min(340px, calc(100% - 24px)); max-height:min(72vh, 560px); overflow:auto; padding:10px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); border-radius:12px; background:var(--dsw-alias-bg-layer-2,#fff); color:var(--dsw-alias-label-primary,#1b1b1f); box-shadow:0 16px 40px rgba(0,0,0,.22); }
.dsd-bookmarks-head { display:flex; align-items:center; gap:8px; padding:2px 2px 8px; }
.dsd-bookmarks-head strong { font-size:13px; }
.dsd-bookmarks-head-count { flex:1; min-width:0; font-size:10.5px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-bookmarks-last { padding:9px 10px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); border-radius:9px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#f6f6f8) 58%, transparent); }
.dsd-bookmarks-section-title { margin-bottom:5px; font-size:10.5px; font-weight:700; letter-spacing:.4px; text-transform:uppercase; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-bookmarks-last-meta { font-size:11px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-bookmarks-last-label { margin:4px 0 7px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:12px; color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-bookmarks-last-actions { display:flex; flex-wrap:wrap; gap:5px; }
.dsd-bookmarks-hint { font-size:11.5px; color:var(--dsw-alias-label-secondary,#6b6b76); line-height:1.5; }
.dsd-bookmarks-add { display:flex; align-items:center; gap:8px; margin:10px 0; }
.dsd-bookmarks-add .dsd-btn { flex:1; justify-content:flex-start; }
.dsd-bookmark-kbd { flex:none; padding:1px 5px; border:1px solid var(--dsw-alias-border-l2,#d0d0d8); border-radius:4px; color:var(--dsw-alias-label-secondary,#6b6b76); font-size:10px; line-height:1.4; }
.dsd-bookmarks-list { display:flex; flex-direction:column; gap:6px; }
.dsd-bookmarks-empty { padding:12px 4px; text-align:center; color:var(--dsw-alias-label-secondary,#6b6b76); font-size:11.5px; line-height:1.5; }
.dsd-bookmark-item { display:flex; align-items:flex-start; gap:8px; padding:7px 0; border-top:1px solid var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-bookmark-main { flex:1; min-width:0; padding:0; border:none; background:transparent; color:inherit; font:inherit; text-align:left; cursor:pointer; }
.dsd-bookmark-label { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:12px; color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-bookmark-note { margin-top:2px; font-size:11px; line-height:1.5; color:var(--dsw-alias-label-secondary,#6b6b76); white-space:normal; }
.dsd-bookmark-meta { margin-top:3px; font-size:10.5px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-bookmark-actions { flex:none; display:flex; gap:2px; }
.dsd-bookmark-action { padding:3px 4px; border:none; border-radius:4px; background:transparent; color:var(--dsw-alias-label-secondary,#6b6b76); font:inherit; font-size:10.5px; cursor:pointer; }
.dsd-bookmark-action:hover { background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 8%, transparent); color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-bookmark-action[data-danger] { color:var(--dsw-alias-state-error-primary,#c62f45); }
.dsd-bookmark-editor { display:flex; flex-direction:column; gap:6px; margin:4px 0 8px; padding:8px; border:1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 35%, var(--dsw-alias-border-l1,#e4e4ea)); border-radius:8px; background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 5%, transparent); }
.dsd-bookmark-editor-title { font-size:10.5px; font-weight:700; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-bookmark-editor input, .dsd-bookmark-editor textarea { width:100%; box-sizing:border-box; padding:6px 7px; border:1px solid var(--dsw-alias-border-l2,#d0d0d8); border-radius:6px; background:var(--dsw-specific-input-major,var(--dsw-alias-bg-base,#fff)); color:inherit; font:inherit; font-size:12px; outline:none; }
.dsd-bookmark-editor textarea { min-height:44px; resize:vertical; }
.dsd-bookmark-editor input:focus, .dsd-bookmark-editor textarea:focus { border-color:var(--dsw-alias-state-business-primary,#2f6fed); }
.dsd-bookmark-editor-actions { display:flex; justify-content:flex-end; gap:6px; }
.dsd-doc-path { flex:1; min-width:0; font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; font-size:10.5px; line-height:1.5; word-break:break-all; }
.dsd-doc-body { font-size:13.5px; line-height:1.75; }
.dsd-doc-note { margin-bottom:14px; padding:7px 10px; border-radius:8px; border:1px dashed var(--dsw-alias-border-l2,#d0d0d8); font-size:11.5px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-doc-loading { padding:36px 8px; text-align:center; color:var(--dsw-alias-label-secondary,#6b6b76); font-size:12.5px; }
.dsd-doc-error { margin:18px 0; padding:16px; border-radius:10px; border:1px solid var(--dsw-alias-state-error-primary,#c62f45); color:var(--dsw-alias-state-error-primary,#c62f45); font-size:12.5px; line-height:1.6; display:flex; flex-direction:column; align-items:flex-start; gap:10px; }
.dsd-doc-error-actions { display:flex; flex-wrap:wrap; gap:8px; }
.dsd-doc-empty { padding:36px 8px; text-align:center; color:var(--dsw-alias-label-secondary,#6b6b76); font-size:12.5px; }
.dsd-md-heading { margin:1.5em 0 .6em; line-height:1.3; font-weight:700; }
.dsd-md-heading:first-child { margin-top:0; }
.dsd-md-p { margin:.72em 0; }
.dsd-md-list { margin:.6em 0; padding-left:1.5em; }
.dsd-md-list li { margin:.22em 0; }
.dsd-md-pre { margin:.9em 0; padding:11px 13px; border-radius:8px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); background:var(--dsw-alias-bg-layer-2,#f0f0f4); overflow:auto; font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; font-size:12px; line-height:1.58; tab-size:2; }
.dsd-md-inline-code { padding:1px 5px; border-radius:5px; background:var(--dsw-alias-bg-layer-2,#f0f0f4); font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; font-size:.9em; }
.dsd-md-image { display:block; max-width:100%; height:auto; margin:8px 0; border-radius:8px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-md-quote { margin:.8em 0; padding:2px 0 2px 12px; border-left:3px solid var(--dsw-alias-border-l2,#d0d0d8); color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-md-hr { height:1px; margin:1.3em 0; border:none; background:var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-chart { margin:1.2em 0 1.5em; padding:12px 14px 8px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); border-radius:12px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#f6f6f8) 55%, transparent); }
.dsd-chart-title { margin:0 0 4px; font-size:13px; font-weight:650; color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-chart svg { display:block; width:100%; height:auto; overflow:visible; }
.dsd-chart-source { margin-top:5px; font-size:11px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-chart-source summary { cursor:pointer; }
.dsd-chart-source pre { margin:6px 0 0; padding:8px 10px; border-radius:6px; background:var(--dsw-alias-bg-layer-2,#f0f0f4); overflow:auto; font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; font-size:11px; line-height:1.5; }
.dsd-chart-error { padding:10px 12px; border-radius:8px; border:1px dashed var(--dsw-alias-state-warn-primary,#b06a00); color:var(--dsw-alias-state-warn-primary,#b06a00); font-size:12px; line-height:1.6; }
.dsd-chart-empty { padding:22px 10px; text-align:center; color:var(--dsw-alias-label-secondary,#6b6b76); font-size:12.5px; }
.dsd-mermaid { margin:1.2em 0 1.5em; padding:8px 10px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); border-radius:12px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#f6f6f8) 44%, transparent); overflow:hidden; }
.dsd-mermaid-svg { overflow:auto; }
.dsd-mermaid[data-kind="gantt"] .dsd-mermaid-svg { max-height:72vh; }
.dsd-mermaid-hint { padding:2px 4px 6px; color:var(--dsw-alias-label-secondary,#6b6b76); font-size:11px; line-height:1.5; }
.dsd-mermaid svg { display:block; max-width:none !important; height:auto; }
.dsd-mermaid-loading { padding:18px 10px; color:var(--dsw-alias-label-secondary,#6b6b76); font-size:12.5px; }
.dsd-mermaid-error { margin:6px 0 8px; padding:10px 12px; border-radius:8px; border:1px dashed var(--dsw-alias-state-error-primary,#c62f45); color:var(--dsw-alias-state-error-primary,#c62f45); font-size:12px; line-height:1.6; }
.dsd-md-table-wrap { margin:1.1em 0 1.4em; overflow:auto; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); border-radius:10px; }
.dsd-md-table { width:100%; border-collapse:collapse; font-size:12.5px; line-height:1.6; }
.dsd-md-table th, .dsd-md-table td { padding:8px 10px; border-bottom:1px solid var(--dsw-alias-border-l1,#e4e4ea); border-right:1px solid var(--dsw-alias-border-l1,#e4e4ea); vertical-align:top; text-align:left; }
.dsd-md-table th:last-child, .dsd-md-table td:last-child { border-right:none; }
.dsd-md-table tbody tr:last-child td { border-bottom:none; }
.dsd-md-table th { background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 7%, transparent); font-weight:650; white-space:nowrap; }
.dsd-md-table tbody tr:nth-child(even) td { background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 3%, transparent); }
.dsd-doc-body a { color:var(--dsw-alias-state-business-primary,#2f6fed); text-decoration:none; }
.dsd-doc-body a:hover { text-decoration:underline; }
.dsd-doc-inner[data-wide=true] { max-width:1180px; }
.dsd-panel[data-immersive="true"] .dsd-doc-inner[data-wide=true] { max-width:none; }
.dsd-doc-text { margin:0; padding:13px 15px; border-radius:10px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); background:var(--dsw-alias-bg-layer-2,#f0f0f4); overflow:auto; font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; font-size:12.5px; line-height:1.65; white-space:pre-wrap; word-break:break-word; tab-size:2; }
.dsd-media { display:flex; flex-direction:column; align-items:center; gap:10px; padding:4px 0 20px; }
.dsd-image-head { flex:none; display:flex; align-items:center; gap:9px; padding:7px 12px; border-bottom:1px solid var(--dsw-alias-border-l1,#e4e4ea); background:var(--dsw-alias-bg-layer-1,#f6f6f8); }
.dsd-image-head > svg { flex:none; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-image-head-text { flex:1; min-width:0; display:flex; align-items:baseline; gap:8px; }
.dsd-image-name { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:12.5px; font-weight:600; }
.dsd-image-meta { flex:none; font-size:10.5px; color:var(--dsw-alias-label-secondary,#6b6b76); white-space:nowrap; }
.dsd-image-actions { flex:none; display:flex; align-items:center; gap:4px; }
.dsd-image-actions .dsd-btn { flex-direction:column; gap:0; height:auto; min-height:34px; padding:2px 6px; }
.dsd-image-stage { position:relative; flex:1; min-height:0; display:flex; align-items:center; justify-content:center; overflow:auto; padding:14px 16px 38px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#f6f6f8) 42%, transparent); }
.dsd-image-stage[data-zoom=true] { align-items:flex-start; justify-content:flex-start; }
.dsd-image-main { display:block; max-width:100%; max-height:100%; object-fit:contain; border-radius:8px; cursor:zoom-in; flex:none; }
.dsd-image-main:focus-visible { outline:2px solid var(--dsw-alias-state-business-primary,#2f6fed); outline-offset:2px; }
.dsd-doc-image > .dsd-doc-loading, .dsd-doc-image > .dsd-doc-error { margin-left:16px; margin-right:16px; }
.dsd-image-stage-hint { position:absolute; left:50%; bottom:10px; transform:translateX(-50%); max-width:calc(100% - 32px); padding:3px 10px; border-radius:999px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); background:color-mix(in srgb, var(--dsw-alias-bg-layer-2,#fff) 88%, transparent); color:var(--dsw-alias-label-secondary,#6b6b76); font-size:10.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; pointer-events:none; }
.dsd-image-stage-error { display:flex; flex-direction:column; align-items:center; gap:10px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-image-full { position:absolute; inset:0; z-index:78; display:flex; flex-direction:column; background:color-mix(in srgb, var(--dsw-alias-bg-base,#fff) 97%, transparent); outline:none; }
.dsd-image-full-stage { flex:1; min-height:0; display:flex; align-items:center; justify-content:center; overflow:auto; padding:16px 18px 46px; }
.dsd-image-full-stage[data-zoom=true] { align-items:flex-start; justify-content:flex-start; }
.dsd-image-full-img { display:block; max-width:100%; max-height:100%; object-fit:contain; border-radius:8px; cursor:zoom-out; flex:none; }
.dsd-image-full-img:focus-visible { outline:2px solid var(--dsw-alias-state-business-primary,#2f6fed); outline-offset:2px; }
.dsd-image-full-hint { position:absolute; left:50%; bottom:12px; transform:translateX(-50%); max-width:calc(100% - 180px); padding:4px 11px; border-radius:999px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); background:var(--dsw-alias-bg-layer-2,#fff); color:var(--dsw-alias-label-secondary,#6b6b76); font-size:11px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; pointer-events:none; }
.dsd-image-editor { position:absolute; inset:0; z-index:82; display:flex; flex-direction:column; background:var(--dsw-alias-bg-base,#fff); outline:none; }
.dsd-image-editor:focus { outline:none; }
.dsd-image-edit-head { flex:none; display:flex; align-items:center; gap:8px; padding:7px 12px; border-bottom:1px solid var(--dsw-alias-border-l1,#e4e4ea); min-height:44px; box-sizing:border-box; }
.dsd-image-edit-head > svg { flex:none; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-image-edit-title { flex:none; font-size:12.5px; }
.dsd-image-edit-name { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:11.5px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-image-edit-tools { flex:none; display:flex; align-items:center; flex-wrap:wrap; gap:3px 4px; padding:6px 12px; border-bottom:1px solid var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-image-edit-tools .dsd-btn { height:30px; min-height:30px; padding:0 8px; font-size:11.5px; gap:5px; }
.dsd-image-edit-sep { flex:none; width:1px; height:18px; margin:0 4px; background:var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-image-edit-body { flex:1; min-height:0; display:flex; flex-direction:column; overflow:hidden; }
.dsd-image-edit-stage { flex:1; min-height:0; display:flex; align-items:center; justify-content:center; padding:18px; overflow:hidden; background-color:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 4%, transparent); background-image:linear-gradient(45deg, color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 5%, transparent) 25%, transparent 25%, transparent 75%, color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 5%, transparent) 75%), linear-gradient(45deg, color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 5%, transparent) 25%, transparent 25%, transparent 75%, color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 5%, transparent) 75%); background-size:16px 16px; background-position:0 0, 8px 8px; }
.dsd-image-edit-canvas-wrap { position:relative; flex:none; max-width:100%; max-height:100%; border-radius:8px; overflow:hidden; box-shadow:0 10px 34px rgba(0,0,0,.22); background:#fff; }
.dsd-image-edit-canvas { display:block; width:100%; height:100%; }
.dsd-image-edit-crop { position:absolute; inset:0; overflow:hidden; cursor:crosshair; touch-action:none; user-select:none; }
.dsd-image-edit-crop-box { position:absolute; box-sizing:border-box; border:2px solid #fff; outline:1px solid rgba(0,0,0,.55); box-shadow:0 0 0 9999px rgba(0,0,0,.48); pointer-events:none; }
.dsd-image-edit-crop-label { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); padding:2px 7px; border-radius:999px; background:rgba(0,0,0,.68); color:#fff; font-size:10.5px; white-space:nowrap; font-variant-numeric:tabular-nums; }
.dsd-image-edit-status { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; padding:22px; text-align:center; font-size:12.5px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-image-edit-foot { flex:none; display:flex; align-items:center; flex-wrap:wrap; gap:8px 10px; padding:9px 12px; border-top:1px solid var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-image-edit-hint { flex:1 1 180px; min-width:0; font-size:11px; line-height:1.45; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-image-edit-error { flex:1 1 100%; font-size:11.5px; color:var(--dsw-alias-state-error-primary,#c62f45); overflow-wrap:anywhere; }
.dsd-text-editor { position:absolute; inset:0; z-index:82; display:flex; flex-direction:column; background:var(--dsw-alias-bg-base,#fff); outline:none; }
.dsd-text-editor:focus { outline:none; }
.dsd-text-edit-head { flex:none; display:flex; align-items:center; gap:8px; padding:7px 12px; border-bottom:1px solid var(--dsw-alias-border-l1,#e4e4ea); min-height:44px; box-sizing:border-box; }
.dsd-text-edit-head > svg { flex:none; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-text-edit-title { flex:none; font-size:12.5px; }
.dsd-text-edit-name { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:11.5px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-text-edit-tools { flex:none; display:flex; align-items:center; flex-wrap:wrap; gap:4px; padding:5px 12px; border-bottom:1px solid var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-text-edit-tools .dsd-btn { height:28px; min-height:28px; padding:0 9px; font-size:11.5px; gap:5px; }
.dsd-text-edit-body { flex:1; min-height:0; display:flex; flex-direction:column; overflow:hidden; }
.dsd-text-edit-textarea { flex:1; width:100%; min-height:0; box-sizing:border-box; resize:none; border:none; outline:none; padding:14px 16px; background:transparent; color:var(--dsw-alias-label-primary,#1b1b1f); font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; font-size:13px; line-height:1.65; tab-size:2; white-space:pre; overflow:auto; caret-color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-text-edit-textarea::placeholder { color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-text-edit-preview { flex:1; min-height:0; overflow:auto; padding:16px 22px 40px; }
.dsd-text-edit-foot { flex:none; display:flex; align-items:center; flex-wrap:wrap; gap:6px 12px; padding:9px 12px; border-top:1px solid var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-text-edit-hint { flex:1 1 180px; min-width:0; font-size:11px; line-height:1.45; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-text-edit-stats { flex:none; font-size:10.5px; color:var(--dsw-alias-label-secondary,#6b6b76); font-variant-numeric:tabular-nums; }
.dsd-text-edit-error { flex:1 1 100%; font-size:11.5px; color:var(--dsw-alias-state-error-primary,#c62f45); overflow-wrap:anywhere; }
.dsd-media-badge { display:flex; align-items:center; justify-content:center; width:76px; height:76px; border-radius:20px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 10%, var(--dsw-alias-bg-layer-1,#f6f6f8)); color:var(--dsw-alias-state-business-primary,#2f6fed); }
.dsd-media-title { font-size:13px; font-weight:600; text-align:center; word-break:break-all; }
.dsd-media-note { max-width:620px; color:var(--dsw-alias-label-secondary,#6b6b76); font-size:11px; line-height:1.6; text-align:center; }
.dsd-audio { width:min(560px,100%); }
.dsd-video { width:min(960px,100%); max-height:calc(100vh - 320px); border-radius:10px; background:#000; }
.dsd-embed { display:flex; flex-direction:column; gap:8px; }
.dsd-embed-note { display:flex; align-items:center; gap:6px; padding:6px 9px; border-radius:8px; border:1px dashed var(--dsw-alias-border-l2,#d0d0d8); color:var(--dsw-alias-label-secondary,#6b6b76); font-size:11px; line-height:1.5; }
.dsd-embed-note > svg { flex:none; }
.dsd-doc-frame { width:100%; height:calc(100vh - 320px); min-height:420px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); border-radius:10px; background:#fff; }
.dsd-pdf-frame { height:calc(100vh - 300px); min-height:520px; }
.dsd-filecard { display:flex; flex-direction:column; align-items:center; gap:10px; padding:34px 20px; border:1px dashed var(--dsw-alias-border-l2,#d0d0d8); border-radius:14px; text-align:center; }
.dsd-filecard-meta { font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; font-size:11px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-filecard-actions { display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:4px; }
.dsd-menu { position:fixed; z-index:2000; min-width:196px; max-width:264px; max-height:min(72vh,420px); overflow:auto; padding:5px; border-radius:10px; background:var(--dsw-alias-bg-layer-2,#fff); border:1px solid var(--dsw-alias-border-l1,#e4e4ea); box-shadow:0 14px 36px rgba(0,0,0,.2); animation:dsd-pop .12s ease-out; }
.dsd-menu-title { padding:6px 9px 4px; font-size:11px; font-weight:700; color:var(--dsw-alias-label-secondary,#6b6b76); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dsd-menu-item { display:flex; align-items:center; gap:8px; width:100%; padding:7px 9px; border:none; border-radius:7px; background:transparent; color:var(--dsw-alias-label-primary,#1b1b1f); font:inherit; font-size:12.5px; text-align:left; cursor:pointer; }
.dsd-menu-item:hover { background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 8%, transparent); }
.dsd-menu-item svg { flex:none; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-menu-item[data-danger] { color:var(--dsw-alias-state-error-primary,#c62f45); }
.dsd-menu-item[data-danger] svg { color:currentColor; }
.dsd-menu-sep { height:1px; margin:5px 4px; background:var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-menu-heading { padding:7px 9px 3px; font-size:10px; font-weight:700; letter-spacing:.5px; text-transform:uppercase; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-menu-hint { padding:5px 9px 7px; font-size:11px; color:var(--dsw-alias-label-secondary,#6b6b76); line-height:1.5; }
.dsd-picker { position:absolute; inset:0; z-index:80; display:flex; align-items:center; justify-content:center; padding:22px; background:rgba(9,13,22,.42); animation:dsd-fade .12s ease-out; }
.dsd-picker-card { display:flex; flex-direction:column; width:min(760px,100%); height:min(650px,100%); overflow:hidden; border-radius:14px; background:var(--dsw-alias-bg-layer-1,#fff); border:1px solid var(--dsw-alias-border-l1,#e4e4ea); box-shadow:0 20px 54px rgba(0,0,0,.28); }
.dsd-picker-head { flex:none; display:flex; align-items:flex-start; gap:10px; padding:14px 16px 10px; border-bottom:1px solid var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-picker-heading { flex:1; min-width:0; }
.dsd-picker-title { margin:0; font-size:15px; font-weight:700; }
.dsd-picker-sub { margin-top:2px; font-size:11.5px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-picker-tools { flex:none; display:flex; align-items:center; gap:8px; padding:10px 16px 6px; }
.dsd-picker-list { position:relative; flex:1; min-height:0; overflow:auto; padding:0 10px 10px; scrollbar-width:thin; }
.dsd-picker-virtual { position:relative; width:100%; }
.dsd-picker-slot { position:absolute; left:0; right:0; height:48px; }
.dsd-picker-row { display:flex; align-items:center; gap:10px; width:100%; height:100%; box-sizing:border-box; padding:8px 10px; border-radius:8px; background:transparent; color:inherit; font:inherit; text-align:left; cursor:default; }
.dsd-picker-row:hover { background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 7%, transparent); }
.dsd-picker-row[data-added=true] .dsd-picker-name { color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-picker-check { display:flex; align-items:center; justify-content:center; width:17px; height:17px; flex:none; padding:0; border-radius:5px; border:1px solid var(--dsw-alias-border-l2,#d0d0d8); background:transparent; color:transparent; cursor:pointer; }
.dsd-picker-check:disabled { opacity:.45; cursor:default; }
.dsd-picker-check[aria-checked=true] { background:var(--dsw-alias-state-business-primary,#2f6fed); border-color:transparent; color:var(--dsw-alias-label-primary-foreground,#0f1115); }
.dsd-picker-preview { flex:none; display:inline-flex; align-items:center; justify-content:center; width:24px; height:24px; padding:0; border:none; border-radius:6px; background:transparent; color:var(--dsw-alias-label-secondary,#6b6b76); cursor:pointer; }
.dsd-picker-preview:hover { background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 9%, transparent); color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-picker-text { min-width:0; display:flex; flex-direction:column; gap:1px; flex:1; padding:0; border:none; background:transparent; color:inherit; font:inherit; text-align:left; cursor:pointer; }
.dsd-picker-name { font-size:12.5px; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dsd-picker-path { font-size:10.5px; color:var(--dsw-alias-label-secondary,#6b6b76); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dsd-picker-meta { flex:none; margin-left:8px; font-size:10.5px; color:var(--dsw-alias-label-secondary,#6b6b76); white-space:nowrap; }
.dsd-picker-added { flex:none; margin-left:8px; font-size:10.5px; color:var(--dsw-alias-state-success-primary,#2e9e6b); }
.dsd-picker-kind { flex:none; min-width:40px; padding:1px 5px; border-radius:5px; border:1px solid var(--dsw-alias-border-l1,#e4e4ea); background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 4%, transparent); color:var(--dsw-alias-label-secondary,#6b6b76); font-size:9px; font-weight:700; letter-spacing:.3px; text-align:center; }
.dsd-picker-kind[data-kind=markdown] { color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-picker-kind[data-kind=image] { color:var(--dsw-alias-state-success-primary,#2e9e6b); }
.dsd-picker-kind[data-kind=html] { color:var(--dsw-alias-state-business-primary,#2f6fed); }
.dsd-picker-kind[data-kind=pdf] { color:var(--dsw-alias-state-error-primary,#c62f45); }
.dsd-picker-kind[data-kind=audio], .dsd-picker-kind[data-kind=video] { color:var(--dsw-alias-state-warn-primary,#b06a00); }
.dsd-picker-filters { flex:none; display:flex; flex-wrap:wrap; gap:5px; padding:0 16px 8px; }
.dsd-filter { height:24px; padding:0 10px; border-radius:999px; border:1px solid var(--dsw-alias-border-l2,#d0d0d8); background:transparent; color:var(--dsw-alias-label-secondary,#6b6b76); font:inherit; font-size:11px; cursor:pointer; }
.dsd-filter:hover { color:var(--dsw-alias-label-primary,#1b1b1f); background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 7%, transparent); }
.dsd-filter[data-active=true] { color:var(--dsw-alias-state-business-primary,#2f6fed); border-color:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 38%, transparent); background:color-mix(in srgb, var(--dsw-alias-state-business-primary,#2f6fed) 11%, transparent); }
.dsd-picker-status { padding:26px 12px; text-align:center; font-size:12.5px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-picker-warn { flex:none; display:flex; align-items:flex-start; gap:7px; margin:0 16px 8px; padding:8px 10px; border-radius:8px; border:1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary,#b06a00) 38%, transparent); background:color-mix(in srgb, var(--dsw-alias-state-warn-primary,#b06a00) 9%, transparent); color:var(--dsw-alias-state-warn-primary,#b06a00); font-size:11.5px; line-height:1.55; }
.dsd-picker-warn > svg { flex:none; margin-top:1px; }
.dsd-picker-foot { flex:none; display:flex; align-items:center; gap:10px; padding:10px 16px; border-top:1px solid var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-picker-foot-meta { flex:1; min-width:0; font-size:11px; color:var(--dsw-alias-label-secondary,#6b6b76); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dsd-preview { position:absolute; inset:0; z-index:5; display:flex; align-items:center; justify-content:center; padding:16px; background:rgba(9,13,22,.42); animation:dsd-fade .12s ease-out; }
.dsd-preview-card { display:flex; flex-direction:column; width:min(760px,100%); height:min(600px,100%); overflow:hidden; border-radius:14px; background:var(--dsw-alias-bg-layer-1,#fff); border:1px solid var(--dsw-alias-border-l1,#e4e4ea); box-shadow:0 20px 50px rgba(0,0,0,.28); }
.dsd-preview-head { flex:none; display:flex; align-items:center; gap:9px; padding:11px 14px; border-bottom:1px solid var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-preview-icon { flex:none; display:flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:8px; background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 6%, transparent); color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-preview-heading { flex:1; min-width:0; display:flex; flex-direction:column; gap:1px; }
.dsd-preview-name { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; }
.dsd-preview-meta { font-size:10.5px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-preview-body { flex:1; min-height:0; display:flex; flex-direction:column; overflow:hidden; }
.dsd-preview-scroll { flex:1; min-height:0; overflow:auto; padding:12px 16px; }
.dsd-preview-text { margin:0; }
.dsd-preview-media { flex:1; min-height:0; display:flex; align-items:center; justify-content:center; padding:16px; }
.dsd-preview-image { max-width:100%; max-height:100%; object-fit:contain; border-radius:8px; }
.dsd-preview-frame { flex:1; width:100%; min-height:0; border:none; background:#fff; }
.dsd-preview-foot { flex:none; display:flex; align-items:center; flex-wrap:wrap; gap:8px 10px; padding:9px 14px; border-top:1px solid var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-preview-path { flex:1 1 140px; min-width:0; font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; font-size:10.5px; color:var(--dsw-alias-label-secondary,#6b6b76); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dsd-preview-only { flex:none; font-size:10.5px; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-modal { position:absolute; inset:0; z-index:90; display:flex; align-items:center; justify-content:center; padding:24px; background:rgba(9,13,22,.36); animation:dsd-fade .12s ease-out; }
.dsd-modal-card { width:min(390px,100%); padding:18px; border-radius:14px; background:var(--dsw-alias-bg-layer-1,#fff); border:1px solid var(--dsw-alias-border-l1,#e4e4ea); box-shadow:0 20px 50px rgba(0,0,0,.24); }
.dsd-modal-title { margin:0 0 8px; font-size:14.5px; font-weight:700; }
.dsd-modal-text { margin:0; font-size:12.5px; line-height:1.65; color:var(--dsw-alias-label-secondary,#6b6b76); }
.dsd-modal-actions { display:flex; justify-content:flex-end; gap:8px; margin-top:16px; }
.dsd-toast { position:absolute; left:50%; bottom:18px; z-index:100; transform:translateX(-50%); max-width:calc(100% - 40px); padding:7px 14px; border-radius:999px; background:rgba(18,23,33,.9); color:#fff; font-size:12px; line-height:1.4; text-align:center; pointer-events:none; animation:dsd-fade .15s ease-out; }
.dsd-sidebar-toggle { position:fixed; left:0; top:50%; transform:translateY(-50%); z-index:1200; display:flex; align-items:center; justify-content:center; width:17px; height:42px; padding:0; border:none; border-radius:0 9px 9px 0; background:var(--dsw-alias-bg-layer-2,#fff); color:var(--dsw-alias-label-secondary,#6b6b76); cursor:pointer; pointer-events:auto; opacity:0; box-shadow:0 4px 14px rgba(0,0,0,.16); transition:width .15s ease, opacity .15s ease; }
.dsd-sidebar-toggle:hover, .dsd-sidebar-toggle:focus-visible { width:24px; opacity:1; color:var(--dsw-alias-label-primary,#1b1b1f); }
.dsd-sidebar-toggle:focus-visible { outline:2px solid var(--dsw-alias-state-business-primary,#2f6fed); outline-offset:1px; }
.dsd-sidebar-toggle-arrow { display:inline-flex; align-items:center; justify-content:center; transition:transform .15s ease; }
.dsd-immersive-exit { position:fixed; top:12px; right:108px; z-index:60; display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 10px; border-radius:999px; border:1px solid var(--dsw-alias-border-l2,#d0d0d8); background:var(--dsw-alias-bg-layer-2,#fff); color:var(--dsw-alias-label-primary,#1b1b1f); font:inherit; font-size:11.5px; cursor:pointer; box-shadow:0 8px 24px rgba(0,0,0,.18); }
.dsd-immersive-exit:hover { background:var(--dsw-alias-bg-layer-1,#f6f6f8); border-color:var(--dsw-alias-border-l1,#e4e4ea); }
.dsd-immersive-exit:focus-visible { outline:2px solid var(--dsw-alias-state-business-primary,#2f6fed); outline-offset:1px; }
.dsd-file-action { display:inline-flex; align-items:center; gap:4px; height:24px; padding:0 8px; border-radius:6px; border:1px solid var(--dsw-alias-border-l2,#d0d0d8); background:transparent; color:var(--dsw-alias-label-primary,#1b1b1f); font:inherit; font-size:11.5px; cursor:pointer; white-space:nowrap; }
.dsd-file-action:hover:not(:disabled) { background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 8%, transparent); }
.dsd-file-action:disabled { opacity:.55; cursor:default; }
.dsd-file-menu { position:fixed; z-index:2200; min-width:168px; padding:5px; border-radius:9px; background:var(--dsw-alias-bg-layer-2,#fff); border:1px solid var(--dsw-alias-border-l1,#e4e4ea); box-shadow:0 14px 34px rgba(0,0,0,.24); animation:dsd-pop .12s ease-out; }
.dsd-file-menu button { display:flex; align-items:center; gap:8px; width:100%; padding:7px 9px; border:none; border-radius:6px; background:transparent; color:var(--dsw-alias-label-primary,#1b1b1f); font:inherit; font-size:12.5px; text-align:left; cursor:pointer; }
.dsd-file-menu button:hover { background:color-mix(in srgb, var(--dsw-alias-label-primary,#1b1b1f) 8%, transparent); }
@keyframes dsd-fade { from { opacity:0; } to { opacity:1; } }
@keyframes dsd-pop { from { opacity:0; transform:translateY(-4px) scale(.985); } to { opacity:1; transform:none; } }
@media (max-width: 720px) {
  .dsd-count { display:none; }
  .dsd-search input { width:112px; }
  .dsd-toolbar { padding:6px 10px 5px; flex-wrap:wrap; }
  .dsd-toolbar-main { width:100%; }
  .dsd-toolbar-actions { width:100%; justify-content:flex-end; }
  .dsd-crumb { max-height:calc(1.55em * 2 + 5px); }
  .dsd-doc-inner { padding:14px 16px 48px; }
  .dsd-picker { padding:8px; }
}
`

    /* ------------------------------------------------------------ components */

    function SidebarToggle({ toggleSidebar }) {
      const [open, setOpen] = useState(true)
      useEffect(() => {
        const sidebar = document.querySelector('.mP3x-q_sidebarCol')
        if (!sidebar) return undefined
        const update = () => setOpen(sidebar.getBoundingClientRect().width > 100)
        update()
        if (typeof ResizeObserver !== 'function') return undefined
        const observer = new ResizeObserver(update)
        observer.observe(sidebar)
        return () => observer.disconnect()
      }, [])
      const label = open ? t('sidebar.hide') : t('sidebar.show')
      return h(
        'button',
        {
          className: 'dsd-sidebar-toggle',
          type: 'button',
          title: label,
          'aria-label': label,
          'data-open': open ? 'true' : 'false',
          onClick: () => toggleSidebar?.(),
        },
        h('span', { className: 'dsd-sidebar-toggle-arrow', style: { transform: open ? 'rotate(180deg)' : 'none' } }, icon('chevron', 13)),
      )
    }

    function FileAction({ actionUrl }) {
      const [status, setStatus] = useState('idle')
      const [menu, setMenu] = useState(null)
      const ref = useRef(null)
      const coords = useMemo(() => {
        try {
          const url = new URL(String(actionUrl || ''), window.location.href)
          const sessionId = url.searchParams.get('sessionId')
          const seq = url.searchParams.get('seq')
          const index = url.searchParams.get('index')
          if (!sessionId || !seq || !index) return null
          return { sessionId, seq, index }
        } catch {
          return null
        }
      }, [actionUrl])

      const add = useCallback(async () => {
        setMenu(null)
        if (!coords) {
          setStatus('failed')
          return
        }
        setStatus('resolving')
        try {
          const query = new URLSearchParams(coords).toString()
          const response = await fetch(`${API_RESOLVE}?${query}`, { credentials: 'same-origin' })
          const body = await response.json().catch(() => null)
          if (!response.ok || !body || typeof body.path !== 'string') throw new Error('resolve')
          if (fileKind(body.path) === 'unknown') {
            setStatus('unsupported')
            return
          }
          const added = store.addFiles([{ path: body.path, name: body.name || basename(body.path) }], null)
          setStatus(added > 0 ? 'added' : 'already')
        } catch {
          setStatus('failed')
        }
      }, [coords])

      useEffect(() => {
        const card = ref.current && ref.current.closest ? ref.current.closest('[data-presented-file]') : null
        if (!card) return undefined
        const onContext = (event) => {
          event.preventDefault()
          const width = 188
          const height = 54
          setMenu({
            x: Math.max(8, Math.min(event.clientX, window.innerWidth - width - 8)),
            y: Math.max(8, Math.min(event.clientY, window.innerHeight - height - 8)),
          })
        }
        card.addEventListener('contextmenu', onContext)
        return () => card.removeEventListener('contextmenu', onContext)
      }, [])

      useEffect(() => {
        if (!menu) return undefined
        const onDown = (event) => {
          const target = event.target
          if (target && target.closest && target.closest('.dsd-file-menu')) return
          setMenu(null)
        }
        const onKey = (event) => {
          if (event.key === 'Escape') setMenu(null)
        }
        document.addEventListener('pointerdown', onDown, true)
        document.addEventListener('keydown', onKey)
        return () => {
          document.removeEventListener('pointerdown', onDown, true)
          document.removeEventListener('keydown', onKey)
        }
      }, [menu])

      const label =
        status === 'resolving'
          ? t('context.resolving')
          : status === 'added' || status === 'already'
            ? t('context.added')
            : status === 'failed'
              ? t('context.failed')
              : status === 'unsupported'
                ? t('context.unsupported')
                : t('context.addToLibrary')

      return h(
        React.Fragment,
        null,
        h(
          'button',
          {
            ref,
            className: 'dsd-file-action',
            type: 'button',
            onClick: add,
            disabled: status === 'resolving' || status === 'added' || status === 'already',
            title: label,
          },
          icon('file-plus', 12),
          h('span', null, label),
        ),
        menu
          ? h(
              'div',
              { className: 'dsd-file-menu', style: { left: `${menu.x}px`, top: `${menu.y}px` }, role: 'menu' },
              h('button', { type: 'button', role: 'menuitem', onClick: add }, icon('file-plus', 13), h('span', null, t('context.addToLibrary'))),
            )
          : null,
      )
    }

    function PanelPage({ toggleHostSidebar }) {
      const library = useLibrary()
      const bookmarks = useBookmarks()
      const [currentFolder, setCurrentFolder] = useState(null)
      const [viewport, setViewport] = useState({ width: 0, height: 0 })
      const [selected, setSelected] = useState(() => new Set())
      const [immersive, setImmersive] = useState(false)
      const [bookmarksOpen, setBookmarksOpen] = useState(false)
      const [bookmarkEdit, setBookmarkEdit] = useState(null)
      const [bookmarkHover, setBookmarkHover] = useState(null)
      const [lineHighlights, setLineHighlights] = useState(() => loadLineHighlights())
      const [docMenu, setDocMenu] = useState(null)
      const [folderTip, setFolderTip] = useState(null)
      const [newHighlights, setNewHighlights] = useState(() => new Set())
      const [moveHighlights, setMoveHighlights] = useState(() => new Set())
      const [pathDrop, setPathDrop] = useState(false)
      const [pathDropHover, setPathDropHover] = useState(null)
      const [gridDebug, setGridDebug] = useState(null)
      const [menu, setMenu] = useState(null)
      const [renaming, setRenaming] = useState(null)
      const [drag, setDrag] = useState(null)
      const [marquee, setMarquee] = useState(null)
      const [dropFolder, setDropFolder] = useState(null)
      const [dropSlot, setDropSlot] = useState(null)
      const [picker, setPicker] = useState({ open: false, status: 'idle', files: [], roots: [], truncated: false, partial: false, error: null, query: '', filter: 'all', staleHost: false, selected: new Set() })
      const [previewFile, setPreviewFile] = useState(null)
      const [previewDoc, setPreviewDoc] = useState({ status: 'idle' })
      const [pickerView, setPickerView] = useState({ top: 0, height: 520 })
      const [doc, setDoc] = useState({ status: 'idle' })
      const [docReload, setDocReload] = useState(0)
      const [imageScale, setImageScale] = useState(1)
      const [imageFit, setImageFit] = useState({ width: 0, height: 0, availableWidth: 0, availableHeight: 0 })
      const [imageFull, setImageFull] = useState(false)
      const [imageEdit, setImageEdit] = useState(EMPTY_IMAGE_EDIT)
      const [textEdit, setTextEdit] = useState(EMPTY_TEXT_EDIT)
      const [editViewport, setEditViewport] = useState({ width: 960, height: 520 })
      const [mediaError, setMediaError] = useState(false)
      const [search, setSearch] = useState('')
      const [toast, setToast] = useState(null)
      const [confirmState, setConfirmState] = useState(null)

      const panelRef = useRef(null)
      const desktopRef = useRef(null)
      const docScrollRef = useRef(null)
      const docScrollSaveTimer = useRef(0)
      const readingReadyRef = useRef(false)
      const positionSaveBlockedUntil = useRef(0)
      const folderTipTimer = useRef(0)
      const newHighlightTimer = useRef(0)
      const flashTimer = useRef(0)
      const dragRef = useRef(null)
      const marqueeRef = useRef(null)
      const pathDropRef = useRef({ active: false, folderId: undefined, suppressed: false })
      const suppressContextMenuRef = useRef(false)
      const selectedRef = useRef(selected)
      selectedRef.current = selected
      const immersiveRef = useRef(false)
      immersiveRef.current = immersive
      const scrollLockRef = useRef(null)
      const sidebarToggledRef = useRef(false)
      const renameRef = useRef(null)
      const toastTimer = useRef(0)
      const pickerToken = useRef(0)
      const pickerListRef = useRef(null)
      const pickerScrollFrame = useRef(0)
      const previewCache = useRef(new Map())
      const docCache = useRef(new Map())
      const docAbort = useRef(null)
      const imageStageRef = useRef(null)
      const imageFullStageRef = useRef(null)
      const imageElRef = useRef(null)
      const imageFullElRef = useRef(null)
      const imageFullRef = useRef(null)
      const imageFullSeen = useRef(false)
      const editSourceRef = useRef(null)
      const editCanvasRef = useRef(null)
      const editStageRef = useRef(null)
      const editDragRef = useRef(null)
      const editSavingRef = useRef(false)
      const editDialogRef = useRef(null)
      const textEditAreaRef = useRef(null)
      const textSavingRef = useRef(false)
      const normalColumnsRef = useRef(0)
      const gridMetricsRef = useRef(null)
      const skipGridLayoutRef = useRef(false)

      const showToast = useCallback((text) => {
        window.clearTimeout(toastTimer.current)
        setToast(text)
        toastTimer.current = window.setTimeout(() => setToast(null), 2300)
      }, [])

      useEffect(() => {
        ensureGuide()
      }, [])

      useEffect(() => () => {
        window.clearTimeout(toastTimer.current)
        window.clearTimeout(docScrollSaveTimer.current)
        window.clearTimeout(folderTipTimer.current)
        window.clearTimeout(newHighlightTimer.current)
        window.clearTimeout(flashTimer.current)
        try {
          docAbort.current?.abort()
        } catch {
          /* ignore */
        }
      }, [])

      useEffect(() => {
        if (currentFolder && !library.folders[currentFolder]) setCurrentFolder(null)
      }, [library.folders, currentFolder])

      useEffect(() => {
        const element = desktopRef.current
        if (!element) return undefined
        const measure = () => {
          const width = element.clientWidth
          const height = element.clientHeight
          if (width > 0 && height > 0) setViewport((previous) => (previous.width === width && previous.height === height ? previous : { width, height }))
        }
        // 只有真的需要滚动时才让浏览器画出滚动条：几像素的假溢出不再常驻一条空轨
        const syncScrollable = () => {
          const overflow = element.scrollHeight - element.clientHeight
          const next = overflow > 4 ? 'true' : 'false'
          if (element.dataset.scrollable !== next) element.dataset.scrollable = next
        }
        measure()
        syncScrollable()
        const observer = new ResizeObserver(() => {
          measure()
          syncScrollable()
        })
        observer.observe(element)
        const canvas = element.firstElementChild
        if (canvas) observer.observe(canvas)
        return () => observer.disconnect()
      }, [library.activeTab])

      useEffect(() => {
        if (desktopRef.current) desktopRef.current.scrollTop = 0
      }, [currentFolder])

      const allEntries = useMemo(() => {
        const folders = Object.values(library.folders)
          .filter((folder) => (folder.parentId ?? null) === currentFolder)
          .map((folder) => ({ kind: 'folder', key: folder.id, id: folder.id, name: folder.name, x: folder.x, y: folder.y, count: countChildren(library, folder.id), addedAt: 0, highlight: Boolean(folder.highlight) }))
        const files = Object.values(library.items)
          .filter((item) => (item.folderId ?? null) === currentFolder)
          .map((item) => ({ kind: 'file', key: item.path, id: item.path, name: item.name || basename(item.path), path: item.path, x: item.x, y: item.y, addedAt: item.addedAt || 0, fresh: Boolean(item.fresh), highlight: Boolean(item.highlight) }))
        return [...folders, ...files]
      }, [library, currentFolder])

      const normalColumns = Math.max(1, normalColumnsRef.current || gridColumns(viewport.width))
      const columns = immersive ? normalColumns : Math.max(1, gridColumns(viewport.width))
      const cellW = immersive ? Math.max(CELL_W, (viewport.width - PAD * 2) / columns) : CELL_W
      const cellH = CELL_H
      const maxRow = allEntries.reduce((max, entry) => {
        const slot = positionSlot(entry.x, entry.y, columns, cellW, cellH)
        return slot ? Math.max(max, slot.row) : max
      }, 0)
      const rowCount = Math.max(1, Math.ceil(allEntries.length / columns), maxRow + 1)
      const visibleRows = Math.max(1, Math.floor((viewport.height - PAD * 2) / cellH))
      const targetRows = Math.max(rowCount, visibleRows)
      const canvasHeight = Math.max(viewport.height, PAD * 2 + rowCount * cellH)

      const entries = useMemo(() => {
        const query = search.trim().toLowerCase()
        const filtered = query
          ? allEntries.filter((entry) => entry.name.toLowerCase().includes(query) || (entry.kind === 'file' && entry.path.toLowerCase().includes(query)))
          : allEntries
        return filtered.slice().sort((left, right) => (left.y ?? 0) - (right.y ?? 0) || (left.x ?? 0) - (right.x ?? 0))
      }, [allEntries, search])

      const selectedEntries = useMemo(() => allEntries.filter((entry) => selected.has(entryKey(entry))), [allEntries, selected])

      useEffect(() => {
        const visible = new Set(entries.map(entryKey))
        setSelected((previous) => {
          if (previous.size === 0) return previous
          const next = new Set([...previous].filter((key) => visible.has(key)))
          return next.size === previous.size ? previous : next
        })
      }, [entries])

      const lastHighlightFolderRef = useRef(currentFolder)
      useEffect(() => {
        if (lastHighlightFolderRef.current === currentFolder) return
        lastHighlightFolderRef.current = currentFolder
        window.clearTimeout(newHighlightTimer.current)
        setNewHighlights(new Set())
        setMoveHighlights(new Set())
      }, [currentFolder])

      useEffect(() => {
        if (!currentFolder) return
        const freshPaths = allEntries.filter((entry) => entry.kind === 'file' && entry.fresh).map((entry) => entry.path)
        if (freshPaths.length === 0) return
        window.clearTimeout(newHighlightTimer.current)
        setNewHighlights((previous) => new Set([...previous, ...freshPaths]))
        store.clearFresh(freshPaths)
        newHighlightTimer.current = window.setTimeout(() => setNewHighlights(new Set()), 4200)
      }, [allEntries, currentFolder])

      useEffect(() => {
        const highlighted = allEntries.filter((entry) => entry.highlight)
        if (highlighted.length === 0) return
        setMoveHighlights((previous) => {
          const next = new Set(previous)
          for (const entry of highlighted) next.add(entryKey(entry))
          return next
        })
        store.clearHighlights(highlighted.map((entry) => ({ kind: entry.kind, id: entry.id })))
      }, [allEntries])

      useEffect(() => {
        window.clearTimeout(folderTipTimer.current)
        setFolderTip(null)
      }, [currentFolder])

      useEffect(() => {
        if (!drag && !marquee) return
        window.clearTimeout(folderTipTimer.current)
        setFolderTip(null)
      }, [drag, marquee])

      useEffect(() => {
        if (!immersive && viewport.width >= ICON_W + PAD * 2) {
          normalColumnsRef.current = Math.max(1, gridColumns(viewport.width))
        }
      }, [immersive, viewport.width])

      useLayoutEffect(() => {
        if (viewport.width < ICON_W + PAD * 2) return
        const nextMetrics = { immersive, columns, cellW, cellH }
        const previous = gridMetricsRef.current
        gridMetricsRef.current = nextMetrics
        if (!previous) return
        if (Math.abs(previous.cellW - cellW) < 0.5 && Math.abs(previous.cellH - cellH) < 0.5) return
        const updates = []
        const collect = (kind, id, x, y) => {
          if (!Number.isFinite(x) || !Number.isFinite(y)) return
          const col = Math.round((x - PAD) / previous.cellW)
          const row = Math.round((y - PAD) / previous.cellH)
          const nextX = PAD + col * cellW
          const nextY = PAD + row * cellH
          if (nextX !== x || nextY !== y) updates.push({ kind, id, x: nextX, y: nextY })
        }
        for (const item of Object.values(library.items)) collect('file', item.path, item.x, item.y)
        for (const folder of Object.values(library.folders)) collect('folder', folder.id, folder.x, folder.y)
        if (updates.length === 0) return
        skipGridLayoutRef.current = true
        store.setPositions(updates)
      }, [immersive, columns, cellW, cellH, viewport.width, library.items, library.folders])

      useEffect(() => {
        if (viewport.width < ICON_W + PAD * 2) return
        if (skipGridLayoutRef.current) {
          skipGridLayoutRef.current = false
          return
        }
        const ordered = allEntries.slice().sort((left, right) => {
          const leftSlot = positionSlot(left.x, left.y, columns, cellW, cellH)
          const rightSlot = positionSlot(right.x, right.y, columns, cellW, cellH)
          const leftIndex = leftSlot ? leftSlot.index : Number.MAX_SAFE_INTEGER
          const rightIndex = rightSlot ? rightSlot.index : Number.MAX_SAFE_INTEGER
          return leftIndex - rightIndex || (left.addedAt ?? 0) - (right.addedAt ?? 0) || left.name.localeCompare(right.name)
        })
        const used = new Set()
        const targets = new Map()
        // Never reflow the whole desktop just because the panel became wider or
        // narrower (immersive mode). Keep every valid existing slot untouched;
        // only entries without a valid slot are placed into free slots.
        for (const entry of ordered) {
          const slot = positionSlot(entry.x, entry.y, columns, cellW, cellH)
          if (!slot || used.has(slot.index)) continue
          used.add(slot.index)
          targets.set(entry.key, slot)
        }
        let cursor = 0
        for (const entry of ordered) {
          if (targets.has(entry.key)) continue
          while (used.has(cursor)) cursor += 1
          const slot = slotPosition(cursor, columns, cellW, cellH)
          used.add(cursor)
          targets.set(entry.key, slot)
          cursor += 1
        }
        const updates = []
        for (const entry of allEntries) {
          const target = targets.get(entry.key)
          if (!target) continue
          if (entry.x !== target.x || entry.y !== target.y) updates.push({ kind: entry.kind, id: entry.id, x: target.x, y: target.y })
        }
        if (updates.length > 0) store.setPositions(updates)
      }, [viewport, allEntries, currentFolder, columns, cellW, cellH])

      const activePath = library.activeTab === 'home' ? null : library.activeTab
      const activeItem = activePath ? library.items[activePath] : null
      const docReady = doc.status === 'ready' && doc.path === activePath
      const activeKind = activePath ? (docReady && typeof doc.kind === 'string' ? doc.kind : fileKind(activePath)) : null
      const bookmarkable = activeKind === 'markdown'
      const readable = activeKind === 'markdown' || activeKind === 'text'
      const measureImageFit = useCallback(() => {
        const image = imageFull ? imageFullElRef.current : imageElRef.current
        const stage = imageFull ? imageFullStageRef.current : imageStageRef.current
        if (!image || !stage) return
        const naturalWidth = image.naturalWidth
        const naturalHeight = image.naturalHeight
        if (!naturalWidth || !naturalHeight) return
        let computed = null
        try {
          computed = window.getComputedStyle(stage)
        } catch {
          computed = null
        }
        const padX = computed ? (parseFloat(computed.paddingLeft) || 0) + (parseFloat(computed.paddingRight) || 0) : 0
        const padY = computed ? (parseFloat(computed.paddingTop) || 0) + (parseFloat(computed.paddingBottom) || 0) : 0
        const availableWidth = Math.max(1, stage.clientWidth - padX)
        const availableHeight = Math.max(1, stage.clientHeight - padY)
        const fitScale = Math.min(availableWidth / naturalWidth, availableHeight / naturalHeight, 1)
        const width = Math.max(1, Math.round(naturalWidth * fitScale))
        const height = Math.max(1, Math.round(naturalHeight * fitScale))
        setImageFit((previous) =>
          previous.width === width &&
          previous.height === height &&
          previous.availableWidth === availableWidth &&
          previous.availableHeight === availableHeight
            ? previous
            : { width, height, availableWidth, availableHeight },
        )
      }, [imageFull])

      useEffect(() => {
        if (activeKind !== 'image' || !docReady) return undefined
        const stage = imageFull ? imageFullStageRef.current : imageStageRef.current
        if (!stage) return undefined
        let frame = 0
        const schedule = () => {
          window.cancelAnimationFrame(frame)
          frame = window.requestAnimationFrame(() => measureImageFit())
        }
        schedule()
        let observer
        if (typeof ResizeObserver === 'function') {
          observer = new ResizeObserver(schedule)
          observer.observe(stage)
        } else {
          window.addEventListener('resize', schedule)
        }
        return () => {
          window.cancelAnimationFrame(frame)
          if (observer) observer.disconnect()
          else window.removeEventListener('resize', schedule)
        }
      }, [activeKind, docReady, activePath, imageFull, measureImageFit])

      useEffect(() => {
        if (imageFull) {
          imageFullSeen.current = true
          try {
            imageFullRef.current?.focus?.()
          } catch {
            /* focus is best effort */
          }
        } else if (imageFullSeen.current) {
          try {
            imageElRef.current?.focus?.()
          } catch {
            /* focus is best effort */
          }
        }
      }, [imageFull])
      useEffect(() => {
        if (activeKind !== 'image' || !docReady) return undefined
        const node = imageFull ? imageFullStageRef.current : imageStageRef.current
        if (!node) return undefined
        const onWheel = (event) => {
          if (!event.shiftKey) return
          const delta = event.deltaY !== 0 ? event.deltaY : event.deltaX
          if (delta === 0) return
          event.preventDefault()
          setImageScale((value) => {
            const factor = delta < 0 ? 1.12 : 1 / 1.12
            return Math.min(6, Math.max(0.2, Math.round(value * factor * 100) / 100))
          })
        }
        node.addEventListener('wheel', onWheel, { passive: false })
        return () => node.removeEventListener('wheel', onWheel)
      }, [activeKind, docReady, activePath, docReload, mediaError, imageFull])
      const lastPosition = activePath ? bookmarkStore.getState().positions[activePath] || null : null
      const activeBookmarks = useMemo(() => {
        if (!activePath) return []
        return [...(bookmarks.bookmarks[activePath] || [])].sort((left, right) => left.ratio - right.ratio || left.createdAt - right.createdAt)
      }, [bookmarks, activePath])
      const bookmarkMarks = useMemo(() => {
        const marks = []
        if (lastPosition && lastPosition.ratio > 0.005) marks.push({ ...lastPosition, id: '__last__', kind: 'last' })
        for (const entry of activeBookmarks) marks.push({ ...entry, kind: 'bookmark' })
        return marks.sort((left, right) => left.ratio - right.ratio)
      }, [lastPosition, activeBookmarks])

      useEffect(() => {
        if (!activePath || !docReady || activeKind !== 'markdown') return
        const body = docScrollRef.current ? docScrollRef.current.querySelector('.dsd-doc-body') : null
        if (!body) return
        const selectedBlocks = new Set(lineHighlights[activePath] || [])
        Array.from(body.children).forEach((block, index) => {
          block.classList.toggle('dsd-line-permanent', selectedBlocks.has(index))
        })
      })

      const captureDocPosition = useCallback(() => {
        const scroll = docScrollRef.current
        if (!scroll) return null
        const max = Math.max(0, scroll.scrollHeight - scroll.clientHeight)
        const ratio = max > 0 ? clamp(scroll.scrollTop / max, 0, 1) : 0
        let blockIndex = 0
        let label = ''
        const body = scroll.querySelector('.dsd-doc-body')
        if (body) {
          const children = Array.from(body.children)
          const viewportTop = scroll.getBoundingClientRect().top
          let headingLabel = ''
          for (const heading of body.querySelectorAll('h1,h2,h3,h4')) {
            if (heading.getBoundingClientRect().top - viewportTop <= 8) {
              headingLabel = (heading.innerText || heading.textContent || '').replace(/\s+/gu, ' ').trim()
            } else {
              break
            }
          }
          let best = 0
          for (let index = 0; index < children.length; index += 1) {
            const rect = children[index].getBoundingClientRect()
            if (rect.top - viewportTop <= 28) best = index
            else break
          }
          const block = children[best]
          blockIndex = best
          const blockLabel = (block?.innerText || block?.textContent || '').replace(/\s+/gu, ' ').trim()
          if (headingLabel) label = headingLabel
          else if (blockLabel) label = blockLabel.replace(/`{2,}[A-Za-z0-9_-]*/gu, ' ').replace(/\s+/gu, ' ').trim()
        }
        if (!label) label = t('bookmarks.positionLabel', { percent: Math.round(ratio * 100) })
        return { ratio, blockIndex, label: label.slice(0, 80), updatedAt: Date.now() }
      }, [])

      const flashBlock = useCallback((position) => {
        const scroll = docScrollRef.current
        const body = scroll?.querySelector('.dsd-doc-body')
        if (!body || !position) return
        let block = Number.isInteger(position.blockIndex) ? body.children[position.blockIndex] || null : null
        if (!block) {
          const target = clamp(Number(position.ratio) || 0, 0, 1) * Math.max(1, scroll.scrollHeight)
          for (const child of body.children) {
            if (child.offsetTop <= target) block = child
            else break
          }
        }
        if (!block) return
        block.classList.remove('dsd-line-flash')
        void block.offsetWidth
        block.classList.add('dsd-line-flash')
        window.clearTimeout(flashTimer.current)
        flashTimer.current = window.setTimeout(() => block.classList.remove('dsd-line-flash'), 4200)
      }, [])

      const jumpToPosition = useCallback((position) => {
        const scroll = docScrollRef.current
        if (!scroll || !position) return
        const max = Math.max(0, scroll.scrollHeight - scroll.clientHeight)
        const top = clamp(Number(position.ratio) || 0, 0, 1) * max
        try {
          scroll.scrollTo({ top, behavior: 'smooth' })
        } catch {
          scroll.scrollTop = top
        }
        flashBlock(position)
        setBookmarksOpen(false)
        setBookmarkEdit(null)
        setDocMenu(null)
      }, [flashBlock])

      const addBookmark = useCallback(() => {
        if (!activePath || !docReady || activeKind !== 'markdown') return
        const position = captureDocPosition()
        if (!position) return
        bookmarkStore.addBookmark(activePath, position)
        showToast(t('bookmarks.added'))
      }, [activePath, docReady, activeKind, captureDocPosition, showToast])

      const positionForBlock = useCallback((block, body, scroll) => {
        if (!block || !body || !scroll) return null
        const children = Array.from(body.children)
        const blockIndex = Math.max(0, children.indexOf(block))
        const scrollRect = scroll.getBoundingClientRect()
        const blockRect = block.getBoundingClientRect()
        const max = Math.max(1, scroll.scrollHeight - scroll.clientHeight)
        const ratio = clamp((scroll.scrollTop + blockRect.top - scrollRect.top) / max, 0, 1)
        let headingLabel = ''
        for (const heading of body.querySelectorAll('h1,h2,h3,h4')) {
          if (heading.getBoundingClientRect().top <= blockRect.top + 4) {
            headingLabel = (heading.innerText || heading.textContent || '').replace(/\s+/gu, ' ').trim()
          } else {
            break
          }
        }
        const blockLabel = (block.innerText || block.textContent || '').replace(/\s+/gu, ' ').trim()
        const label = headingLabel || blockLabel.replace(/`{2,}[A-Za-z0-9_-]*/gu, ' ').replace(/\s+/gu, ' ').trim()
        return {
          ratio,
          blockIndex,
          label: (label || t('bookmarks.positionLabel', { percent: Math.round(ratio * 100) })).slice(0, 80),
          updatedAt: Date.now(),
        }
      }, [])

      const onDocContextMenu = useCallback((event) => {
        if (!activePath || !docReady || activeKind !== 'markdown') return
        const body = event.currentTarget
        const target = event.target
        const block = Array.from(body.children).find((child) => child === target || child.contains(target))
        if (!block) return
        event.preventDefault()
        const scroll = docScrollRef.current
        const position = positionForBlock(block, body, scroll)
        if (!position) return
        setBookmarksOpen(false)
        setBookmarkEdit(null)
        setMenu(null)
        setDocMenu({
          x: clamp(event.clientX, 8, window.innerWidth - 240),
          y: clamp(event.clientY, 8, window.innerHeight - 150),
          position,
        })
      }, [activePath, docReady, activeKind, positionForBlock])

      useEffect(() => {
        if (!docMenu) return undefined
        const onDown = (event) => {
          const target = event.target
          if (target && target.closest && target.closest('.dsd-doc-context-menu')) return
          setDocMenu(null)
        }
        document.addEventListener('pointerdown', onDown, true)
        return () => document.removeEventListener('pointerdown', onDown, true)
      }, [docMenu])

      const handleDocScroll = useCallback(() => {
        if (!activePath || !readable || !readingReadyRef.current || Date.now() < positionSaveBlockedUntil.current) return
        window.clearTimeout(docScrollSaveTimer.current)
        docScrollSaveTimer.current = window.setTimeout(() => {
          if (!activePath || !readable || !readingReadyRef.current || Date.now() < positionSaveBlockedUntil.current) return
          const position = captureDocPosition()
          if (position) bookmarkStore.savePosition(activePath, position)
        }, 250)
      }, [activePath, readable, captureDocPosition])

      useEffect(() => {
        readingReadyRef.current = false
        window.clearTimeout(docScrollSaveTimer.current)
        if (!activePath || !docReady) return undefined
        const timer = window.setTimeout(() => {
          readingReadyRef.current = true
        }, 500)
        return () => {
          window.clearTimeout(timer)
          readingReadyRef.current = false
        }
      }, [activePath, docReady])

      useEffect(() => {
        setBookmarksOpen(false)
        setBookmarkEdit(null)
        setDocMenu(null)
        if (docScrollRef.current) docScrollRef.current.scrollTop = 0
      }, [activePath])

      useEffect(() => {
        if (!bookmarksOpen) return undefined
        const onDown = (event) => {
          const target = event.target
          if (target && target.closest && (target.closest('.dsd-bookmarks-popover') || target.closest('[data-dsd-bookmark-toggle]'))) return
          setBookmarksOpen(false)
          setBookmarkEdit(null)
        }
        document.addEventListener('pointerdown', onDown, true)
        return () => document.removeEventListener('pointerdown', onDown, true)
      }, [bookmarksOpen])

      const restoreImmersive = useCallback(() => {
        const saved = scrollLockRef.current
        if (saved) {
          document.body.style.overflow = saved.body
          document.documentElement.style.overflow = saved.html
          scrollLockRef.current = null
        }
        document.body.classList.remove('dsd-immersive')
      }, [])

      const restoreSidebar = useCallback(() => {
        if (!sidebarToggledRef.current) return
        sidebarToggledRef.current = false
        const invoke = () => {
          try {
            toggleHostSidebar?.()
          } catch {
            /* layout may be gone */
          }
        }
        window.setTimeout(invoke, 50)
      }, [toggleHostSidebar])

      const exitImmersive = useCallback(() => {
        if (!immersiveRef.current) return
        immersiveRef.current = false
        setImmersive(false)
        restoreImmersive()
        if (document.fullscreenElement === panelRef.current) {
          try {
            const promise = document.exitFullscreen?.()
            if (promise && typeof promise.then === 'function') promise.then(restoreSidebar, restoreSidebar)
            else restoreSidebar()
          } catch {
            restoreSidebar()
          }
        } else {
          restoreSidebar()
        }
      }, [restoreImmersive, restoreSidebar])

      const enterImmersive = useCallback(() => {
        if (immersiveRef.current) return
        const element = panelRef.current
        if (!element || element.getClientRects().length === 0) return
        if (viewport.width >= ICON_W + PAD * 2) {
          normalColumnsRef.current = Math.max(1, gridColumns(viewport.width))
        }
        immersiveRef.current = true
        setImmersive(true)
        if (!scrollLockRef.current) {
          scrollLockRef.current = {
            body: document.body.style.overflow,
            html: document.documentElement.style.overflow,
          }
        }
        document.body.style.overflow = 'hidden'
        document.documentElement.style.overflow = 'hidden'
        document.body.classList.add('dsd-immersive')
        if (typeof toggleHostSidebar === 'function') {
          sidebarToggledRef.current = true
          try {
            toggleHostSidebar()
          } catch {
            /* layout may be unmounted */
          }
        }
        if (element && !document.fullscreenElement && typeof element.requestFullscreen === 'function' && document.fullscreenEnabled !== false) {
          try {
            const promise = element.requestFullscreen({ navigationUI: 'hide' })
            if (promise && typeof promise.catch === 'function') promise.catch(() => {})
          } catch {
            /* CSS immersive mode is the fallback */
          }
        }
      }, [toggleHostSidebar, viewport.width])

      const toggleImmersive = useCallback(() => {
        if (immersiveRef.current) exitImmersive()
        else enterImmersive()
      }, [enterImmersive, exitImmersive])

      useEffect(() => {
        const onChange = () => {
          if (!document.fullscreenElement && immersiveRef.current) exitImmersive()
        }
        document.addEventListener('fullscreenchange', onChange)
        return () => document.removeEventListener('fullscreenchange', onChange)
      }, [exitImmersive])

      useEffect(
        () => () => {
          restoreImmersive()
          const finish = () => restoreSidebar()
          if (document.fullscreenElement === panelRef.current) {
            try {
              const promise = document.exitFullscreen?.()
              if (promise && typeof promise.then === 'function') promise.then(finish, finish)
              else finish()
            } catch {
              finish()
            }
          } else {
            finish()
          }
        },
        [restoreImmersive, restoreSidebar],
      )

      useEffect(() => {
        if (!activePath) {
          setDoc({ status: 'idle' })
          return undefined
        }
        const cached = docCache.current.get(activePath)
        if (cached) {
          setDoc(cached)
          return undefined
        }
        if (activePath === GUIDE_PATH) {
          const guide = {
            status: 'ready',
            path: GUIDE_PATH,
            name: t('guide.name'),
            kind: 'markdown',
            ext: 'md',
            mime: 'text/markdown',
            url: null,
            content: GUIDE_MARKDOWN,
            truncated: false,
            size: GUIDE_MARKDOWN.length,
            mtime: Date.now(),
          }
          docCache.current.set(activePath, guide)
          setDoc(guide)
          return undefined
        }
        const controller = new AbortController()
        docAbort.current = controller
        setDoc({ status: 'loading', path: activePath })
        fetch(`${API_READ}?path=${encodeURIComponent(activePath)}`, { signal: controller.signal, credentials: 'same-origin' })
          .then(async (response) => {
            const body = await response.json().catch(() => null)
            if (!response.ok) {
              const code = body && body.error
              const kind = fileKind(activePath)
              if (code === 'outside-workspace' && kind !== 'unknown') {
                const external = await loadExternalDoc(activePath, kind, controller.signal)
                docCache.current.set(activePath, external)
                setDoc(external)
                return
              }
              const reason =
                code === 'not-markdown'
                  ? t('error.hostStale')
                  : code === 'unsupported-type'
                    ? t('error.unsupported')
                    : code || `HTTP ${response.status}`
              throw new Error(reason)
            }
            const next = {
              status: 'ready',
              path: activePath,
              name: body.name || basename(activePath),
              kind: typeof body.kind === 'string' ? body.kind : fileKind(activePath),
              ext: typeof body.ext === 'string' ? body.ext : fileExt(activePath),
              mime: typeof body.mime === 'string' ? body.mime : '',
              url: typeof body.url === 'string' && body.url !== '' ? body.url : fileUrl(body.path || activePath),
              content: body.content || '',
              truncated: Boolean(body.truncated),
              size: body.size,
              mtime: body.mtime,
            }
            docCache.current.set(activePath, next)
            setDoc(next)
          })
          .catch((error) => {
            if (error && error.name === 'AbortError') return
            setDoc({ status: 'error', path: activePath, error: error && error.message ? error.message : String(error) })
          })
        return () => controller.abort()
      }, [activePath, docReload])

      useEffect(() => {
        setImageScale(1)
        setImageFull(false)
        setMediaError(false)
        setImageFit({ width: 0, height: 0, availableWidth: 0, availableHeight: 0 })
      }, [activePath, docReload])

      /* --------------------------------------------------------- image editor */

      const reloadDoc = useCallback(() => {
        if (!activePath) return
        docCache.current.delete(activePath)
        previewCache.current.delete(activePath)
        setDocReload((value) => value + 1)
      }, [activePath])

      useEffect(() => {
        editDragRef.current = null
        editSavingRef.current = false
        editSourceRef.current = null
        setImageEdit(EMPTY_IMAGE_EDIT)
      }, [activePath, docReload])

      useEffect(() => {
        textSavingRef.current = false
        setTextEdit(EMPTY_TEXT_EDIT)
      }, [activePath, docReload])

      const imageEditDirty = imageEdit.open && imageEdit.ops.length > 0
      const textEditDirty = textEdit.open && textEdit.value !== textEdit.original

      /* Each editor is a modal over the panel: make every sibling inert so Tab,
       * Enter and clicks cannot reach the page underneath while it is open. */
      useEffect(() => {
        if (!imageEdit.open && !textEdit.open) return undefined
        const dialog = editDialogRef.current
        const panel = panelRef.current
        if (!dialog || !panel) return undefined
        const blocked = []
        for (const child of Array.from(panel.children)) {
          if (child === dialog || child.classList.contains('dsd-toast')) continue
          if (child.hasAttribute('inert')) continue
          child.setAttribute('inert', '')
          blocked.push(child)
        }
        return () => {
          for (const child of blocked) child.removeAttribute('inert')
        }
      }, [imageEdit.open, imageEdit.phase, textEdit.open])

      useEffect(() => {
        if (imageEdit.open) {
          const dialog = editDialogRef.current
          if (!dialog) return undefined
          const focusTarget = imageEdit.confirm ? dialog.querySelector('.dsd-modal button') : dialog
          try {
            focusTarget?.focus?.({ preventScroll: true })
          } catch {
            /* focus is best effort */
          }
          return undefined
        }
        if (textEdit.open) {
          const dialog = editDialogRef.current
          if (!dialog) return undefined
          const focusTarget = textEdit.confirm ? dialog.querySelector('.dsd-modal button') : textEdit.preview ? dialog : textEditAreaRef.current || dialog
          try {
            focusTarget?.focus?.({ preventScroll: true })
          } catch {
            /* focus is best effort */
          }
        }
        return undefined
      }, [imageEdit.open, imageEdit.confirm, textEdit.open, textEdit.confirm, textEdit.preview])

      useEffect(() => {
        if (!imageEditDirty && !textEditDirty) return undefined
        const onBeforeUnload = (event) => {
          event.preventDefault()
          event.returnValue = ''
        }
        window.addEventListener('beforeunload', onBeforeUnload)
        return () => window.removeEventListener('beforeunload', onBeforeUnload)
      }, [imageEditDirty, textEditDirty])

      useLayoutEffect(() => {
        if (!imageEdit.open || imageEdit.phase !== 'ready') return undefined
        const node = editStageRef.current
        if (!node) return undefined
        const measure = () =>
          setEditViewport((previous) => {
            const width = node.clientWidth
            const height = node.clientHeight
            return previous.width === width && previous.height === height ? previous : { width, height }
          })
        measure()
        let observer
        if (typeof ResizeObserver === 'function') {
          observer = new ResizeObserver(measure)
          observer.observe(node)
        } else {
          window.addEventListener('resize', measure)
        }
        return () => {
          if (observer) observer.disconnect()
          else window.removeEventListener('resize', measure)
        }
      }, [imageEdit.open, imageEdit.phase])

      useLayoutEffect(() => {
        if (!imageEdit.open || imageEdit.phase !== 'ready') return
        const source = editSourceRef.current
        const canvas = editCanvasRef.current
        if (!source || !canvas) return
        try {
          drawImageEdit(source, imageEdit.ops, canvas)
        } catch (error) {
          setImageEdit((previous) =>
            previous.open ? { ...previous, phase: 'error', error: error && error.message ? error.message : String(error) } : previous,
          )
        }
      }, [imageEdit.open, imageEdit.phase, imageEdit.ops])

      const openImageEditor = useCallback(() => {
        if (imageEdit.open || textEdit.open) return
        if (!activePath || !docReady || activeKind !== 'image') return
        if (doc.external) {
          showToast(t('doc.editExternal'))
          return
        }
        const extension = fileExt(activePath)
        if (!EDITABLE_IMAGE_EXTENSIONS.has(extension)) {
          showToast(t('doc.editUnsupported'))
          return
        }
        const source = imageElRef.current
        if (!source || !source.complete || !source.naturalWidth || !source.naturalHeight) {
          showToast(t('doc.editLoadFailed', { reason: t('doc.mediaFailed') }))
          return
        }
        const width = source.naturalWidth
        const height = source.naturalHeight
        if (width * height > MAX_IMAGE_EDIT_PIXELS || Math.max(width, height) > MAX_IMAGE_EDIT_SIDE) {
          showToast(t('doc.editTooLarge'))
          return
        }
        editSourceRef.current = source
        editDragRef.current = null
        textSavingRef.current = false
        setImageFull(false)
        setDocMenu(null)
        setTextEdit(EMPTY_TEXT_EDIT)
        setImageEdit({ ...EMPTY_IMAGE_EDIT, open: true, phase: 'ready', naturalWidth: width, naturalHeight: height })
      }, [activePath, activeKind, docReady, doc.external, showToast, t, imageEdit.open, textEdit.open])

      const requestCloseImageEditor = useCallback(() => {
        editDragRef.current = null
        setImageEdit((previous) => {
          if (!previous.open || previous.saving) return previous
          if (previous.confirm) return { ...previous, confirm: null }
          if (previous.ops.length > 0) return { ...previous, confirm: 'close' }
          return EMPTY_IMAGE_EDIT
        })
      }, [])

      const pushImageEditOp = useCallback((op) => {
        editDragRef.current = null
        setImageEdit((previous) => {
          if (!previous.open || previous.phase !== 'ready' || previous.saving) return previous
          return { ...previous, ops: [...previous.ops, op], cropMode: false, crop: null, confirm: null, saveError: '' }
        })
      }, [])

      const undoImageEdit = useCallback(() => {
        editDragRef.current = null
        setImageEdit((previous) => {
          if (!previous.open || previous.phase !== 'ready' || previous.saving) return previous
          if (previous.cropMode) return { ...previous, cropMode: false, crop: null, saveError: '' }
          if (previous.ops.length === 0) return previous
          return { ...previous, ops: previous.ops.slice(0, -1), confirm: null, saveError: '' }
        })
      }, [])

      const resetImageEdit = useCallback(() => {
        editDragRef.current = null
        setImageEdit((previous) =>
          previous.open && previous.phase === 'ready' && !previous.saving
            ? { ...previous, ops: [], cropMode: false, crop: null, confirm: null, saveError: '' }
            : previous,
        )
      }, [])

      const toggleImageCrop = useCallback(() => {
        editDragRef.current = null
        setImageEdit((previous) => {
          if (!previous.open || previous.phase !== 'ready' || previous.saving) return previous
          if (previous.cropMode) return { ...previous, cropMode: false, crop: null, saveError: '' }
          return { ...previous, cropMode: true, crop: null, confirm: null, saveError: '' }
        })
      }, [])

      const applyImageCrop = useCallback(() => {
        editDragRef.current = null
        setImageEdit((previous) => {
          if (!previous.open || previous.phase !== 'ready' || previous.saving || !previous.crop) return previous
          const size = imageEditResultSize(previous.naturalWidth, previous.naturalHeight, previous.ops)
          if (previous.crop.w * size.width < 8 || previous.crop.h * size.height < 8) return previous
          return {
            ...previous,
            ops: [...previous.ops, { type: 'crop', rect: previous.crop }],
            cropMode: false,
            crop: null,
            confirm: null,
            saveError: '',
          }
        })
      }, [])

      const editCropPoint = (event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        if (!rect.width || !rect.height) return null
        return { x: clampUnit((event.clientX - rect.left) / rect.width), y: clampUnit((event.clientY - rect.top) / rect.height) }
      }

      const onEditCropDown = (event) => {
        if (!imageEdit.cropMode || imageEdit.saving || (event.button !== undefined && event.button !== 0)) return
        const point = editCropPoint(event)
        if (!point) return
        event.preventDefault()
        try {
          event.currentTarget.setPointerCapture(event.pointerId)
        } catch {
          /* pointer capture is optional */
        }
        editDragRef.current = { x0: point.x, y0: point.y, x1: point.x, y1: point.y }
        setImageEdit((previous) =>
          previous.open && previous.cropMode ? { ...previous, crop: { x: point.x, y: point.y, w: 0, h: 0 }, saveError: '' } : previous,
        )
      }

      const onEditCropMove = (event) => {
        const drag = editDragRef.current
        if (!drag) return
        const point = editCropPoint(event)
        if (!point) return
        drag.x1 = point.x
        drag.y1 = point.y
        const rect = normalizeCropRect({ x: drag.x0, y: drag.y0 }, point)
        setImageEdit((previous) => (previous.open && previous.cropMode ? { ...previous, crop: rect } : previous))
      }

      const onEditCropUp = (event) => {
        const drag = editDragRef.current
        if (!drag) return
        editDragRef.current = null
        try {
          event.currentTarget.releasePointerCapture?.(event.pointerId)
        } catch {
          /* ignore */
        }
        const end = editCropPoint(event) || { x: drag.x1, y: drag.y1 }
        const rect = normalizeCropRect({ x: drag.x0, y: drag.y0 }, end)
        setImageEdit((previous) => {
          if (!previous.open || !previous.cropMode) return previous
          const size = imageEditResultSize(previous.naturalWidth, previous.naturalHeight, previous.ops)
          const tooSmall = rect.w * size.width < 8 || rect.h * size.height < 8
          return { ...previous, crop: tooSmall ? null : rect }
        })
      }

      const onEditCropCancel = () => {
        editDragRef.current = null
        setImageEdit((previous) => (previous.open ? { ...previous, crop: null } : previous))
      }

      const saveImageEdit = useCallback(async () => {
        if (!activePath || imageEdit.phase !== 'ready' || imageEdit.saving || editSavingRef.current) return
        const canvas = editCanvasRef.current
        const mime = imageEditMime(fileExt(activePath))
        if (!canvas || !mime) return
        editSavingRef.current = true
        setImageEdit((previous) => ({ ...previous, saving: true, confirm: null, saveError: '' }))
        const controller = new AbortController()
        const timeoutId = window.setTimeout(() => controller.abort(), 30000)
        try {
          const blob = await new Promise((resolve, reject) => {
            canvas.toBlob(
              (value) => (value ? resolve(value) : reject(new Error(t('edit.encodeFailed')))),
              mime,
              mime === 'image/png' ? undefined : 0.92,
            )
          })
          if (!blob) throw new Error(t('edit.encodeFailed'))
          if (blob.size > MAX_IMAGE_EDIT_BYTES) throw new Error(t('edit.tooLarge'))
          const dataUrl = await new Promise((resolve, reject) => {
            const reader = new FileReader()
            const abortTimer = window.setTimeout(() => {
              try {
                reader.abort()
              } catch {
                /* ignore */
              }
              reject(new Error(t('edit.timeout')))
            }, 30000)
            const settle = (callback) => (value) => {
              window.clearTimeout(abortTimer)
              callback(value)
            }
            reader.onload = settle(() => resolve(String(reader.result || '')))
            reader.onerror = settle(() => reject(reader.error || new Error(t('edit.encodeFailed'))))
            reader.onabort = settle(() => reject(new Error(t('edit.timeout'))))
            reader.readAsDataURL(blob)
          })
          const marker = dataUrl.indexOf(',')
          const data = marker >= 0 ? dataUrl.slice(marker + 1) : ''
          if (!data) throw new Error(t('edit.encodeFailed'))
          const response = await fetch(API_WRITE, {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ path: activePath, data, expectedMtime: doc.mtime }),
            signal: controller.signal,
          })
          const body = await response.json().catch(() => null)
          if (!response.ok) {
            const code = body && body.error
            if (code === 'not-found') throw new Error(t('edit.missing'))
            if (response.status === 404 || response.status === 405) throw new Error(t('error.hostStale'))
            if (code === 'changed-on-disk') throw new Error(t('edit.changed'))
            if (code === 'too-large') throw new Error(t('edit.tooLarge'))
            if (code === 'unsupported-edit' || code === 'invalid-image' || code === 'unsupported-media-type' || code === 'invalid-image-data') {
              throw new Error(t('edit.invalid'))
            }
            if (code === 'outside-workspace' || code === 'hidden-path') throw new Error(t('edit.notEditable'))
            if (code === 'write-failed') throw new Error(t('edit.writeFailed'))
            if (code === 'backup-failed') throw new Error(t('edit.backupFailed'))
            throw new Error(code || `HTTP ${response.status}`)
          }
          editDragRef.current = null
          editSavingRef.current = false
          setImageEdit(EMPTY_IMAGE_EDIT)
          reloadDoc()
          showToast(body && body.backupPath ? t('edit.savedBackup') : t('edit.saved'))
        } catch (error) {
          editSavingRef.current = false
          const message = error && error.name === 'AbortError' ? t('edit.timeout') : error && error.message ? error.message : String(error)
          setImageEdit((previous) => (previous.open ? { ...previous, saving: false, saveError: message } : previous))
        } finally {
          window.clearTimeout(timeoutId)
        }
      }, [activePath, imageEdit.phase, imageEdit.saving, doc.mtime, reloadDoc, showToast, t])

      const requestSaveImageEdit = useCallback(() => {
        setImageEdit((previous) =>
          previous.open && previous.ops.length > 0 && !previous.saving ? { ...previous, confirm: 'save', saveError: '' } : previous,
        )
      }, [])

      const discardImageEdit = useCallback(() => {
        editDragRef.current = null
        editSavingRef.current = false
        setImageEdit(EMPTY_IMAGE_EDIT)
      }, [])

      /* ---------------------------------------------------------- text editor */

      const openTextEditor = useCallback(() => {
        if (imageEdit.open || textEdit.open) return
        if (!activePath || !docReady || (activeKind !== 'markdown' && activeKind !== 'text')) return
        if (activePath === GUIDE_PATH) return
        if (doc.external) {
          showToast(t('doc.editExternal'))
          return
        }
        if (doc.truncated || (Number.isFinite(doc.size) && doc.size > MAX_TEXT_EDIT_BYTES)) {
          showToast(t('doc.editTextTooLarge'))
          return
        }
        if (typeof doc.content !== 'string' || doc.content.includes('\uFFFD') || doc.content.includes('\u0000')) {
          showToast(t('doc.editTextEncoding'))
          return
        }
        const draft = textEditDraft(doc.content)
        textSavingRef.current = false
        setImageFull(false)
        setDocMenu(null)
        setImageEdit(EMPTY_IMAGE_EDIT)
        setTextEdit({ ...EMPTY_TEXT_EDIT, open: true, value: draft.value, original: draft.value, eol: draft.eol, bom: draft.bom })
      }, [imageEdit.open, textEdit.open, activePath, activeKind, docReady, doc.external, doc.content, doc.truncated, doc.size, showToast, t])

      const requestCloseTextEditor = useCallback(() => {
        setTextEdit((previous) => {
          if (!previous.open || previous.saving) return previous
          if (previous.confirm) return { ...previous, confirm: null }
          if (previous.value !== previous.original) return { ...previous, confirm: 'close' }
          return EMPTY_TEXT_EDIT
        })
      }, [])

      const discardTextEdit = useCallback(() => {
        textSavingRef.current = false
        setTextEdit(EMPTY_TEXT_EDIT)
      }, [])

      const resetTextEdit = useCallback(() => {
        setTextEdit((previous) => (previous.open && !previous.saving ? { ...previous, value: previous.original, saveError: '' } : previous))
      }, [])

      const setTextPreview = useCallback((preview) => {
        setTextEdit((previous) =>
          previous.open && !previous.saving && previous.preview !== preview ? { ...previous, preview, saveError: '' } : previous,
        )
      }, [])

      const onTextEditChange = (event) => {
        const value = event.currentTarget.value
        setTextEdit((previous) => (previous.open ? { ...previous, value, saveError: '' } : previous))
      }

      const onTextEditAreaKeyDown = (event) => {
        if (event.key !== 'Tab' || event.shiftKey || event.ctrlKey || event.altKey || event.metaKey) return
        if (textEdit.saving) return
        event.preventDefault()
        event.stopPropagation()
        const element = event.currentTarget
        const start = typeof element.selectionStart === 'number' ? element.selectionStart : textEdit.value.length
        const end = typeof element.selectionEnd === 'number' ? element.selectionEnd : start
        const next = textEdit.value.slice(0, start) + '  ' + textEdit.value.slice(end)
        setTextEdit((previous) => (previous.open ? { ...previous, value: next, saveError: '' } : previous))
        window.requestAnimationFrame(() => {
          try {
            element.selectionStart = start + 2
            element.selectionEnd = start + 2
          } catch {
            /* selection is best effort */
          }
        })
      }

      const requestSaveTextEdit = useCallback(() => {
        setTextEdit((previous) =>
          previous.open && previous.value !== previous.original && !previous.saving ? { ...previous, confirm: 'save', saveError: '' } : previous,
        )
      }, [])

      const saveTextEdit = useCallback(async () => {
        if (!activePath || !textEdit.open || textEdit.saving || textSavingRef.current) return
        if (textEdit.value === textEdit.original) return
        textSavingRef.current = true
        setTextEdit((previous) => ({ ...previous, saving: true, confirm: null, saveError: '' }))
        const controller = new AbortController()
        const timeoutId = window.setTimeout(() => controller.abort(), 30000)
        try {
          const text = textEditSerialize(textEdit.value, textEdit.eol, textEdit.bom)
          const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
          if (blob.size > MAX_TEXT_EDIT_BYTES) throw new Error(t('textEdit.tooLarge'))
          const data = await blobToBase64(blob)
          const response = await fetch(API_WRITE, {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ path: activePath, data, expectedMtime: doc.mtime }),
            signal: controller.signal,
          })
          const body = await response.json().catch(() => null)
          if (!response.ok) {
            const code = body && body.error
            if (code === 'not-found') throw new Error(t('edit.missing'))
            if (response.status === 404 || response.status === 405) throw new Error(t('error.hostStale'))
            if (code === 'changed-on-disk') throw new Error(t('edit.changed'))
            if (code === 'too-large') throw new Error(t('textEdit.tooLarge'))
            if (code === 'invalid-text' || code === 'invalid-text-data' || code === 'unsupported-edit' || code === 'unsupported-media-type') {
              throw new Error(t('textEdit.invalid'))
            }
            if (code === 'outside-workspace' || code === 'hidden-path') throw new Error(t('edit.notEditable'))
            if (code === 'write-failed') throw new Error(t('edit.writeFailed'))
            if (code === 'backup-failed') throw new Error(t('edit.backupFailed'))
            throw new Error(code || `HTTP ${response.status}`)
          }
          textSavingRef.current = false
          setTextEdit(EMPTY_TEXT_EDIT)
          reloadDoc()
          showToast(body && body.backupPath ? t('edit.savedBackup') : t('edit.saved'))
        } catch (error) {
          textSavingRef.current = false
          const message =
            error && (error.name === 'AbortError' || error.message === 'timeout')
              ? t('edit.timeout')
              : error && error.message
                ? error.message
                : String(error)
          setTextEdit((previous) => (previous.open ? { ...previous, saving: false, saveError: message } : previous))
        } finally {
          window.clearTimeout(timeoutId)
        }
      }, [activePath, textEdit.open, textEdit.saving, textEdit.value, textEdit.original, textEdit.eol, textEdit.bom, doc.mtime, reloadDoc, showToast, t])

      useEffect(() => {
        if (bookmarkable) return
        setBookmarksOpen(false)
        setBookmarkEdit(null)
        setDocMenu(null)
      }, [bookmarkable])

      const copyText = useCallback(
        (text) => {
          const done = () => showToast(t('toast.copied'))
          const failed = () => showToast(t('toast.copyFailed'))
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(text).then(done).catch(failed)
              return
            }
          } catch {
            /* fall through */
          }
          failed()
        },
        [showToast],
      )

      const openPicker = useCallback(async () => {
        const token = (pickerToken.current += 1)
        setPreviewFile(null)
        setPicker({ open: true, status: 'loading', files: [], roots: [], truncated: false, partial: false, error: null, query: '', filter: 'all', staleHost: false, selected: new Set() })
        try {
          const response = await fetch(`${API_LIST}?refresh=1`, { credentials: 'same-origin' })
          const body = await response.json().catch(() => null)
          if (!response.ok) throw new Error(body && body.error ? body.error : `HTTP ${response.status}`)
          if (token !== pickerToken.current) return
          const files = Array.isArray(body.files) ? body.files : []
          setPicker((previous) => ({
            ...previous,
            status: 'ready',
            files,
            roots: Array.isArray(body.roots) ? body.roots : [],
            truncated: Boolean(body.truncated),
            partial: Boolean(body.partial),
            error: null,
            staleHost: files.length > 0 && files.every((file) => !file || typeof file !== 'object' || !('kind' in file)),
          }))
        } catch (error) {
          if (token !== pickerToken.current) return
          setPicker((previous) => ({ ...previous, status: 'error', error: error && error.message ? error.message : String(error) }))
        }
      }, [])

      const closePicker = useCallback(() => {
        pickerToken.current += 1
        setPreviewFile(null)
        setPicker((previous) => ({ ...previous, open: false }))
      }, [])

      const openPreview = useCallback((file) => {
        if (!file || typeof file.path !== 'string') return
        setPreviewFile(file)
      }, [])

      const closePreview = useCallback(() => {
        setPreviewFile(null)
      }, [])

      useEffect(() => {
        if (!previewFile) {
          setPreviewDoc({ status: 'idle' })
          return undefined
        }
        const cached = previewCache.current.get(previewFile.path)
        if (cached) {
          setPreviewDoc(cached)
          return undefined
        }
        const controller = new AbortController()
        setPreviewDoc({ status: 'loading', path: previewFile.path })
        fetch(`${API_READ}?path=${encodeURIComponent(previewFile.path)}`, { signal: controller.signal, credentials: 'same-origin' })
          .then(async (response) => {
            const body = await response.json().catch(() => null)
            if (!response.ok) throw new Error(body && body.error ? body.error : `HTTP ${response.status}`)
            const next = {
              status: 'ready',
              path: previewFile.path,
              name: body.name || basename(previewFile.path),
              kind: typeof body.kind === 'string' ? body.kind : fileKind(previewFile.path),
              ext: typeof body.ext === 'string' ? body.ext : fileExt(previewFile.path),
              url: typeof body.url === 'string' && body.url !== '' ? body.url : fileUrl(previewFile.path),
              content: body.content || '',
              truncated: Boolean(body.truncated),
              size: body.size,
              mtime: body.mtime,
            }
            previewCache.current.set(previewFile.path, next)
            setPreviewDoc(next)
          })
          .catch((error) => {
            if (error && error.name === 'AbortError') return
            setPreviewDoc({ status: 'error', path: previewFile.path, error: error && error.message ? error.message : String(error) })
          })
        return () => controller.abort()
      }, [previewFile])

      useLayoutEffect(() => {
        if (!picker.open) return undefined
        const node = pickerListRef.current
        if (!node) return undefined
        const measure = () =>
          setPickerView((previous) => {
            const height = node.clientHeight
            return previous.height === height ? previous : { ...previous, height }
          })
        measure()
        let observer
        if (typeof ResizeObserver === 'function') {
          observer = new ResizeObserver(measure)
          observer.observe(node)
        } else {
          window.addEventListener('resize', measure)
        }
        return () => {
          if (observer) observer.disconnect()
          else window.removeEventListener('resize', measure)
        }
      }, [picker.open])

      useEffect(() => {
        if (!picker.open) return
        const node = pickerListRef.current
        if (!node) return
        if (node.scrollTop !== 0) node.scrollTop = 0
        setPickerView((previous) => (previous.top === 0 ? previous : { ...previous, top: 0 }))
      }, [picker.open, picker.query, picker.filter, picker.status])

      const onPickerScroll = useCallback((event) => {
        const node = event.currentTarget
        if (pickerScrollFrame.current) return
        pickerScrollFrame.current = window.requestAnimationFrame(() => {
          pickerScrollFrame.current = 0
          const top = node.scrollTop
          setPickerView((previous) => (Math.abs(previous.top - top) < PICKER_ROW_HEIGHT / 2 ? previous : { ...previous, top }))
        })
      }, [])

      useEffect(
        () => () => {
          if (pickerScrollFrame.current) window.cancelAnimationFrame(pickerScrollFrame.current)
        },
        [],
      )

      const addPreviewFile = useCallback(() => {
        if (!previewFile) return
        const added = store.addFiles([{ path: previewFile.path, name: previewFile.name }], currentFolder)
        setPreviewFile(null)
        showToast(added > 0 ? t('toast.added', { count: added }) : t('toast.already'))
      }, [previewFile, currentFolder, showToast])

      const addSelected = useCallback(() => {
        const chosen = picker.files.filter((file) => picker.selected.has(file.path))
        if (chosen.length === 0) return
        const added = store.addFiles(chosen.map((file) => ({ path: file.path, name: file.name })), currentFolder)
        closePicker()
        showToast(added > 0 ? t('toast.added', { count: added }) : t('toast.already'))
      }, [picker.files, picker.selected, currentFolder, closePicker, showToast])

      const createFolder = useCallback(() => {
        const name = uniqueFolderName(library.folders, currentFolder, t('folder.defaultName'))
        const id = store.addFolder(name, currentFolder)
        renameRef.current = { kind: 'folder', key: id }
        setRenaming({ kind: 'folder', key: id })
        showToast(t('toast.folderCreated'))
      }, [library.folders, currentFolder, showToast])

      const commitRename = useCallback((raw) => {
        const pending = renameRef.current
        renameRef.current = null
        setRenaming(null)
        if (!pending) return
        const text = String(raw ?? '').trim().slice(0, 80)
        if (!text) return
        store.rename(pending.kind, pending.key, text)
      }, [])

      const startRename = useCallback((entry) => {
        const pending = { kind: entry.kind, key: entry.id }
        renameRef.current = pending
        setRenaming(pending)
        setMenu(null)
      }, [])

      const openEntry = useCallback((entry) => {
        if (entry.kind === 'folder') {
          setCurrentFolder(entry.id)
          setSelected(new Set())
          setMenu(null)
          return
        }
        store.openDoc(entry.path)
        setMenu(null)
      }, [])

      const removeItem = useCallback(
        (path) => {
          store.removeItem(path)
          setMenu(null)
          setSelected((previous) => {
            if (!previous.has(`file:${path}`)) return previous
            const next = new Set(previous)
            next.delete(`file:${path}`)
            return next
          })
          showToast(t('toast.removed'))
        },
        [showToast],
      )

      const moveEntry = useCallback((entry, targetFolderId) => {
        store.move(entry.kind, entry.id, targetFolderId)
        setMenu(null)
        setSelected(new Set())
        window.clearTimeout(newHighlightTimer.current)
        setNewHighlights(new Set())
      }, [])

      const requestDissolveFolder = useCallback(
        (folder) => {
          setMenu(null)
          setConfirmState({
            title: t('confirm.dissolveTitle'),
            message: t('confirm.dissolveMessage'),
            confirmLabel: t('confirm.dissolve'),
            onConfirm: () => {
              store.dissolveFolder(folder.id)
              setSelected(new Set())
              window.clearTimeout(newHighlightTimer.current)
              setNewHighlights(new Set())
              setConfirmState(null)
              showToast(t('toast.folderDissolved'))
            },
          })
        },
        [showToast],
      )

      const requestDeleteFolder = useCallback(
        (folder) => {
          setMenu(null)
          const scope = descendantFolders(library.folders, folder.id)
          const count = Object.values(library.items).filter((item) => item.folderId && scope.has(item.folderId)).length
          setConfirmState({
            title: t('confirm.deleteTitle'),
            message: count > 0 ? t('confirm.deleteWithFiles', { count }) : t('confirm.deleteEmpty'),
            confirmLabel: t('confirm.delete'),
            onConfirm: () => {
              const parentId = folder.parentId ?? null
              store.removeFolder(folder.id)
              if (currentFolder && scope.has(currentFolder)) setCurrentFolder(parentId)
              setSelected(new Set())
              window.clearTimeout(newHighlightTimer.current)
              setNewHighlights(new Set())
              setConfirmState(null)
              showToast(t('toast.folderDeleted'))
            },
          })
        },
        [library.folders, library.items, currentFolder, showToast],
      )

      const deleteSelection = useCallback(() => {
        const chosen = allEntries.filter((entry) => selectedRef.current.has(entryKey(entry)))
        if (chosen.length === 0) return
        if (chosen.length === 1 && chosen[0].kind === 'file') {
          store.removeItem(chosen[0].id)
          setSelected(new Set())
          setMenu(null)
          showToast(t('toast.removed'))
          return
        }
        setMenu(null)
        setConfirmState({
          title: t('confirm.removeTitle'),
          message: t('confirm.removeMany', { count: chosen.length }),
          confirmLabel: t('confirm.remove'),
          onConfirm: () => {
            for (const entry of chosen) {
              if (entry.kind === 'file') store.removeItem(entry.id)
              else store.removeFolder(entry.id)
            }
            setSelected(new Set())
            setConfirmState(null)
            showToast(t('toast.removed'))
          },
        })
      }, [allEntries, showToast])

      const moveSelection = useCallback(
        (targetFolderId) => {
          const chosen = allEntries.filter((entry) => selectedRef.current.has(entryKey(entry)))
          if (chosen.length === 0) return 0
          let moved = 0
          for (const entry of chosen) {
            if (entry.kind === 'folder') {
              if (targetFolderId === entry.id) continue
              if (targetFolderId && descendantFolders(library.folders, entry.id).has(targetFolderId)) continue
            }
            store.move(entry.kind, entry.id, targetFolderId)
            moved += 1
          }
          setSelected(new Set())
          window.clearTimeout(newHighlightTimer.current)
          setNewHighlights(new Set())
          setMenu(null)
          if (moved === 0) showToast(t('toast.noMove'))
          return moved
        },
        [allEntries, library.folders, showToast],
      )

      const swapGroupWithFolder = useCallback(
        (group, targetFolderId) => {
          const target = allEntries.find((entry) => entry.kind === 'folder' && entry.id === targetFolderId)
          if (!target || !Array.isArray(group) || group.length === 0) return false
          if (group.some((item) => item.kind === 'folder' && (item.id === targetFolderId || descendantFolders(library.folders, item.id).has(targetFolderId)))) return false
          const slotIndex = (entry) => {
            const slot = positionSlot(entry.x, entry.y, columns, cellW, cellH)
            return slot ? slot.index : null
          }
          const targetSlot = slotIndex(target)
          if (targetSlot === null) return false
          const groupKeys = new Set(group.map((item) => item.key))
          const groupOrdered = group.slice().sort((left, right) => (slotIndex(left) ?? Number.MAX_SAFE_INTEGER) - (slotIndex(right) ?? Number.MAX_SAFE_INTEGER))
          const after = allEntries.filter((entry) => {
            if (groupKeys.has(entryKey(entry))) return false
            const index = slotIndex(entry)
            return index !== null && index > targetSlot
          })
          const updates = []
          let cursor = targetSlot
          const place = (entry) => {
            const slot = slotPosition(cursor, columns, cellW, cellH)
            updates.push({ kind: entry.kind, id: entry.id, x: slot.x, y: slot.y })
            cursor += 1
          }
          for (const item of groupOrdered) place(item)
          place(target)
          for (const entry of after) place(entry)
          store.setPositions(updates)
          return true
        },
        [allEntries, columns, library.folders],
      )

      const insertGroupAt = useCallback(
        (group, insertion) => {
          if (!Array.isArray(group) || group.length === 0 || !insertion) return false
          const slotIndex = (entry) => {
            const slot = positionSlot(entry.x, entry.y, columns, cellW, cellH)
            return slot ? slot.index : null
          }
          const target = insertion.targetKey ? allEntries.find((entry) => entryKey(entry) === insertion.targetKey) : null
          let startSlot = null
          if (target) {
            const targetSlot = positionSlot(target.x, target.y, columns, cellW, cellH)
            if (targetSlot) startSlot = targetSlot.index + (insertion.side === 'after' ? 1 : 0)
          }
          if (startSlot === null) {
            const fallbackIndex = Number.isInteger(insertion.dropIndex)
              ? insertion.dropIndex
              : Number.isInteger(insertion.fallbackSlot)
                ? insertion.fallbackSlot
                : null
            if (fallbackIndex === null) return false
            startSlot = Math.max(0, fallbackIndex)
          }
          const groupKeys = new Set(group.map((item) => item.key))
          const sortedGroup = group.slice().sort((left, right) => (slotIndex(left) ?? Number.MAX_SAFE_INTEGER) - (slotIndex(right) ?? Number.MAX_SAFE_INTEGER))
          const anchorItem = insertion.anchorKey ? sortedGroup.find((item) => item.key === insertion.anchorKey) : null
          const ordered = anchorItem ? [anchorItem, ...sortedGroup.filter((item) => item.key !== insertion.anchorKey)] : sortedGroup
          const occupants = new Map()
          for (const entry of allEntries) {
            if (groupKeys.has(entryKey(entry))) continue
            const index = slotIndex(entry)
            if (index !== null) occupants.set(index, entry)
          }
          let pending = [...ordered]
          let blocked = []
          let cursor = startSlot
          const updates = []
          // The group always occupies consecutive slots. Any icon already in
          // that run is queued behind the group; a free slot absorbs the shift,
          // otherwise the blocking icons are carried along until there is room.
          // The group therefore never skips over icons at a row edge.
          while (pending.length > 0) {
            const occupant = occupants.get(cursor)
            if (occupant) {
              occupants.delete(cursor)
              blocked.push(occupant)
            }
            const item = pending.shift()
            const slot = slotPosition(cursor, columns, cellW, cellH)
            updates.push({ kind: item.kind, id: item.id, x: slot.x, y: slot.y })
            if (pending.length === 0 && blocked.length > 0) {
              pending = blocked
              blocked = []
            }
            cursor += 1
          }
          store.setPositions(updates)
          return true
        },
        [allEntries, columns, cellW, cellH],
      )

      const onPointerDown = useCallback(
        (event, entry) => {
          suppressContextMenuRef.current = false
          if (event.button !== 0 && event.pointerType === 'mouse') return
          if (renameRef.current) return
          window.clearTimeout(folderTipTimer.current)
          setFolderTip(null)
          try {
            event.currentTarget.setPointerCapture(event.pointerId)
          } catch {
            /* ignore */
          }
          const key = entryKey(entry)
          const currentSelected = selectedRef.current
          const groupEntries =
            currentSelected.has(key) && currentSelected.size > 1
              ? entries.filter((candidate) => currentSelected.has(entryKey(candidate)))
              : [entry]
          if (!currentSelected.has(key) || currentSelected.size === 1) setSelected(new Set([key]))
          const frame = desktopRef.current
          let startCanvasX = event.clientX
          let startCanvasY = event.clientY
          if (frame) {
            const rect = frame.getBoundingClientRect()
            startCanvasX = event.clientX - rect.left + frame.scrollLeft
            startCanvasY = event.clientY - rect.top + frame.scrollTop
          }
          const anchorEntry = groupEntries.find((candidate) => entryKey(candidate) === key) || groupEntries[0]
          const anchorX = Number.isFinite(anchorEntry.x) ? anchorEntry.x : PAD
          const anchorY = Number.isFinite(anchorEntry.y) ? anchorEntry.y : PAD
          dragRef.current = {
            anchorKey: key,
            group: groupEntries.map((candidate) => {
              const originX = Number.isFinite(candidate.x) ? candidate.x : PAD
              const originY = Number.isFinite(candidate.y) ? candidate.y : PAD
              const delay = Math.min(60, Math.round((Math.abs(originX - anchorX) + Math.abs(originY - anchorY)) / cellW * 18))
              return {
                kind: candidate.kind,
                id: candidate.id,
                key: entryKey(candidate),
                originX,
                originY,
                delay,
              }
            }),
            startCanvasX,
            startCanvasY,
            grabOffsetX: startCanvasX - anchorX,
            grabOffsetY: startCanvasY - anchorY,
            targetCell: null,
            moved: false,
          }
          setDropSlot(null)
          setGridDebug(null)
          setMenu(null)
        },
        [entries],
      )

      const onDesktopPointerDown = useCallback((event) => {
        suppressContextMenuRef.current = false
        if (event.button !== 2) return
        const target = event.target
        if (target && target.closest && target.closest('.dsd-item')) return
        const frame = desktopRef.current
        if (!frame) return
        event.preventDefault()
        const rect = frame.getBoundingClientRect()
        const x = event.clientX - rect.left + frame.scrollLeft
        const y = event.clientY - rect.top + frame.scrollTop
        marqueeRef.current = {
          startX: x,
          startY: y,
          currentX: x,
          currentY: y,
          initial: new Set(selectedRef.current),
          additive: event.ctrlKey || event.metaKey,
          moved: false,
        }
        setMarquee({ left: x, top: y, width: 0, height: 0 })
        setMenu(null)
        try {
          frame.setPointerCapture(event.pointerId)
        } catch {
          /* ignore */
        }
      }, [])

      const onPointerMove = useCallback(
        (event) => {
          if (marqueeRef.current) {
            const frame = desktopRef.current
            if (!frame) return
            const current = marqueeRef.current
            const rect = frame.getBoundingClientRect()
            const x = event.clientX - rect.left + frame.scrollLeft
            const y = event.clientY - rect.top + frame.scrollTop
            current.currentX = x
            current.currentY = y
            if (Math.abs(x - current.startX) > 3 || Math.abs(y - current.startY) > 3) current.moved = true
            const left = Math.min(current.startX, x)
            const top = Math.min(current.startY, y)
            const width = Math.abs(x - current.startX)
            const height = Math.abs(y - current.startY)
            setMarquee({ left, top, width, height })
            const selectionRect = { left, top, right: left + width, bottom: top + height }
            const keys = entries
              .filter(
                (entry) =>
                  Number.isFinite(entry.x) &&
                  Number.isFinite(entry.y) &&
                  rectsIntersect({ left: entry.x, top: entry.y, right: entry.x + ICON_W, bottom: entry.y + ICON_H }, selectionRect),
              )
              .map(entryKey)
            setSelected(current.additive ? new Set([...current.initial, ...keys]) : new Set(keys))
            return
          }
          const current = dragRef.current
          const frame = desktopRef.current
          if (!current || !frame) return
          const rect = frame.getBoundingClientRect()
          const canvasX = event.clientX - rect.left + frame.scrollLeft
          const canvasY = event.clientY - rect.top + frame.scrollTop
          const moveDx = canvasX - current.startCanvasX
          const moveDy = canvasY - current.startCanvasY
          if (!current.moved && Math.hypot(moveDx, moveDy) < 4) return
          current.moved = true
          const frameRect = frame.getBoundingClientRect()
          const overlay = document.querySelector('.dsd-path-drop')
          const overlayRect = overlay ? overlay.getBoundingClientRect() : null
          const panelRect = panelRef.current ? panelRef.current.getBoundingClientRect() : null
          const bounds = overlayRect || panelRect
          const insideDesktop = event.clientX > frameRect.left && event.clientX < frameRect.right && event.clientY > frameRect.top + 20 && event.clientY < frameRect.bottom
          if (insideDesktop && !pathDropRef.current.active && !overlay) pathDropRef.current.suppressed = false
          if (pathDropRef.current.active && bounds) {
            const nearSide = event.clientX < bounds.left + 18 || event.clientX > bounds.right - 18
            const tooLow = event.clientY > bounds.bottom - 28
            if (nearSide || tooLow) {
              pathDropRef.current.active = false
              pathDropRef.current.folderId = undefined
              pathDropRef.current.suppressed = true
              setPathDrop(false)
              setPathDropHover(null)
            }
          }
          const hit = document.elementFromPoint(event.clientX, event.clientY)
          const overPath = Boolean(hit && hit.closest && hit.closest('.dsd-path-drop'))
          const outsideUp = event.clientY < frameRect.top - 2
          if (!pathDropRef.current.suppressed && (outsideUp || overPath)) {
            setPathDrop(true)
            pathDropRef.current.active = true
            pathDropRef.current.suppressed = false
            setDropSlot(null)
            setDropFolder(null)
            setGridDebug(null)
            current.targetCell = null
            const segment = hit && hit.closest ? hit.closest('[data-path-drop-id]') : null
            const value = segment ? segment.getAttribute('data-path-drop-id') : null
            const folderId = value === null ? undefined : value === '__root__' ? null : value
            pathDropRef.current.folderId = folderId
            setPathDropHover(value)
            return
          }
          if (pathDropRef.current.active) {
            pathDropRef.current.active = false
            pathDropRef.current.folderId = undefined
            setPathDrop(false)
            setPathDropHover(null)
          }
          const group = current.group
          const anchor = group.find((item) => item.key === current.anchorKey) || group[0]
          const grabOffsetX = Number.isFinite(current.grabOffsetX) ? current.grabOffsetX : 0
          const grabOffsetY = Number.isFinite(current.grabOffsetY) ? current.grabOffsetY : 0
          const anchorPoint = clampToCanvas(canvasX - grabOffsetX, canvasY - grabOffsetY, frame.clientWidth, canvasHeight)
          const hideFollowers = group.length > 1
          const items = {}
          const trail = {}
          items[anchor.key] = anchorPoint
          trail[anchor.key] = 0
          for (const item of group) {
            if (item.key === anchor.key) continue
            items[item.key] = anchorPoint
            trail[item.key] = 0
          }
          setDrag({ items, anchorKey: current.anchorKey, trail, hideFollowers })
          const groupKeys = new Set(group.map((item) => item.key))
          const gridOriginX = PAD - (cellW - ICON_W) / 2
          const gridOriginY = PAD - (cellH - ICON_H) / 2
          const targetInfo = getTargetCell(
            { x: anchorPoint.x, y: anchorPoint.y, width: ICON_W, height: ICON_H },
            { x: canvasX, y: canvasY },
            {
              gridOriginX,
              gridOriginY,
              cellW,
              cellH,
              columns,
              rows: targetRows,
              current: current.targetCell,
              snapThreshold: 8,
              hysteresis: 0.14,
              minOverlap: 0.35,
            },
          )
          current.targetCell = { row: targetInfo.row, col: targetInfo.col }
          if (GRID_DEBUG_VISUAL) setGridDebug({ ...targetInfo, pointerX: canvasX, pointerY: canvasY })
          const nearest = slotPosition(targetInfo.row * columns + targetInfo.col, columns, cellW, cellH)
          const occupant = nearest
            ? allEntries.find((entry) => {
                if (groupKeys.has(entryKey(entry))) return false
                if (!Number.isFinite(entry.x) || !Number.isFinite(entry.y)) return false
                const slot = positionSlot(entry.x, entry.y, columns, cellW, cellH)
                return Boolean(slot && slot.index === nearest.index)
              }) || null
            : null
          const folderHit = Boolean(
            occupant &&
            occupant.kind === 'folder' &&
            Math.abs(canvasX - (occupant.x + ICON_W / 2)) <= ICON_W * 0.31 &&
            Math.abs(canvasY - (occupant.y + ICON_CENTER_Y)) <= ICON_H * 0.31,
          )
          let folderId = null
          if (folderHit) {
            const forbidden = group.some((item) => item.kind === 'folder' && (item.id === occupant.id || descendantFolders(library.folders, item.id).has(occupant.id)))
            if (!forbidden) folderId = occupant.id
          }
          if (folderId) {
            current.insertion = null
            setDropSlot(null)
            setDropFolder(folderId)
          } else {
            setDropFolder(null)
            let insertion
            let slot
            if (occupant) {
              const dx = canvasX - (occupant.x + ICON_W / 2)
              const dy = canvasY - (occupant.y + ICON_CENTER_Y)
              const side = Math.abs(dx) >= Math.abs(dy)
                ? (dx < 0 ? 'before' : 'after')
                : (dy < 0 ? 'before' : 'after')
              insertion = { targetKey: entryKey(occupant), side, fallbackSlot: null, dropIndex: nearest ? nearest.index : 0, anchorKey: current.anchorKey }
              slot = slotPosition(nearest.index + (side === 'after' ? 1 : 0), columns, cellW, cellH)
            } else {
              insertion = { targetKey: null, side: 'after', fallbackSlot: nearest ? nearest.index : 0, dropIndex: nearest ? nearest.index : 0, anchorKey: current.anchorKey }
              slot = nearest
            }
            current.insertion = insertion
            setDropSlot(slot)
          }
        },
        [canvasHeight, columns, targetRows, dropFolder, entries, allEntries, library.folders],
      )

      const onPointerUp = useCallback(
        (event) => {
          if (marqueeRef.current) {
            const frame = desktopRef.current
            const current = marqueeRef.current
            marqueeRef.current = null
            setMarquee(null)
            if (!current.moved) setSelected(new Set())
            if (current.moved) {
              suppressContextMenuRef.current = true
              window.setTimeout(() => {
                suppressContextMenuRef.current = false
              }, 350)
            }
            try {
              frame?.releasePointerCapture(event.pointerId)
            } catch {
              /* ignore */
            }
            return
          }
          const current = dragRef.current
          const frame = desktopRef.current
          dragRef.current = null
          setDropSlot(null)
          setGridDebug(null)
          if (!current || !frame) {
            setDrag(null)
            setDropFolder(null)
            return
          }
          if (pathDropRef.current.active) {
            const targetFolderId = pathDropRef.current.folderId
            const activeGroup = current.group
            pathDropRef.current = { active: false, folderId: undefined, suppressed: false }
            setPathDrop(false)
            setPathDropHover(null)
            setDropSlot(null)
            setDropFolder(null)
            setDrag(null)
            if (targetFolderId !== undefined && targetFolderId !== currentFolder) {
              if (activeGroup.length === 1) {
                const item = activeGroup[0]
                const forbidden = item.kind === 'folder' && targetFolderId && (item.id === targetFolderId || descendantFolders(library.folders, item.id).has(targetFolderId))
                if (!forbidden) {
                  store.move(item.kind, item.id, targetFolderId)
                  setSelected(new Set())
                }
              } else {
                moveSelection(targetFolderId)
              }
            }
            return
          }
          if (current.moved) {
            const group = current.group
            const anchor = group.find((item) => item.key === current.anchorKey) || group[0]
            const forbiddenFolder = Boolean(dropFolder && group.some((item) => item.kind === 'folder' && (item.id === dropFolder || descendantFolders(library.folders, item.id).has(dropFolder))))
            if (dropFolder && !forbiddenFolder) {
              if (group.length === 1 && anchor.kind === 'folder') {
                const targetFolder = allEntries.find((entry) => entry.kind === 'folder' && entry.id === dropFolder)
                if (targetFolder && Number.isFinite(targetFolder.x) && Number.isFinite(targetFolder.y)) {
                  store.setPositions([
                    { kind: 'folder', id: anchor.id, x: targetFolder.x, y: targetFolder.y },
                    { kind: 'folder', id: targetFolder.id, x: anchor.originX, y: anchor.originY },
                  ])
                }
              } else if (group.every((item) => item.kind === 'folder')) {
                swapGroupWithFolder(group, dropFolder)
              } else {
                moveSelection(dropFolder)
              }
            } else {
              let insertion = current.insertion
              if (!insertion) {
                const fallbackIndex = current.targetCell ? current.targetCell.row * columns + current.targetCell.col : 0
                insertion = { targetKey: null, side: 'after', fallbackSlot: fallbackIndex, dropIndex: fallbackIndex, anchorKey: current.anchorKey }
              }
              insertGroupAt(group, insertion)
            }
            setSelected(new Set())
            window.clearTimeout(newHighlightTimer.current)
            setNewHighlights(new Set())
          }
          setDrag(null)
          setDropFolder(null)
        },
        [allEntries, columns, dropFolder, library.folders, targetRows, moveSelection, currentFolder, swapGroupWithFolder, insertGroupAt],
      )

      useEffect(() => {
        if (!menu) return undefined
        const onDown = (event) => {
          const target = event.target
          if (target && target.closest && target.closest('.dsd-menu')) return
          setMenu(null)
        }
        document.addEventListener('pointerdown', onDown, true)
        return () => document.removeEventListener('pointerdown', onDown, true)
      }, [menu])

      useEffect(() => {
        const onKey = (event) => {
          const target = event.target
          const editing = Boolean(target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable))
          const panel = panelRef.current
          const panelVisible = Boolean(panel && panel.isConnected && panel.getClientRects().length > 0)
          if (textEdit.open) {
            if (event.key === 'Escape') {
              event.preventDefault()
              if (textEdit.confirm) {
                setTextEdit((previous) => ({ ...previous, confirm: null }))
                return
              }
              if (textEdit.saving) return
              requestCloseTextEditor()
              return
            }
            if ((event.ctrlKey || event.metaKey) && !event.altKey && (event.key === 's' || event.key === 'S')) {
              event.preventDefault()
              if (!textEdit.saving) requestSaveTextEdit()
              return
            }
            if (event.key === 'Tab') {
              const dialog = editDialogRef.current
              const scope = textEdit.confirm && dialog ? dialog.querySelector('.dsd-modal') : dialog
              if (scope) {
                const focusables = [...scope.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')].filter((node) => node.getClientRects().length > 0)
                if (focusables.length === 0) {
                  event.preventDefault()
                  try {
                    scope.focus?.({ preventScroll: true })
                  } catch {
                    /* ignore */
                  }
                  return
                }
                const first = focusables[0]
                const last = focusables[focusables.length - 1]
                const active = document.activeElement
                if (event.shiftKey) {
                  if (active === first || !scope.contains(active)) {
                    event.preventDefault()
                    last.focus()
                  }
                } else if (active === last || !scope.contains(active)) {
                  event.preventDefault()
                  first.focus()
                }
              }
              return
            }
            return
          }
          if (imageEdit.open) {
            if (event.key === 'Escape') {
              event.preventDefault()
              if (imageEdit.confirm) {
                setImageEdit((previous) => ({ ...previous, confirm: null }))
                return
              }
              if (imageEdit.saving) return
              if (imageEdit.cropMode) {
                editDragRef.current = null
                setImageEdit((previous) => (previous.open ? { ...previous, cropMode: false, crop: null } : previous))
                return
              }
              requestCloseImageEditor()
              return
            }
            if (event.key === 'Tab') {
              const dialog = editDialogRef.current
              const scope = imageEdit.confirm && dialog ? dialog.querySelector('.dsd-modal') : dialog
              if (scope) {
                const focusables = [...scope.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')].filter((node) => node.getClientRects().length > 0)
                if (focusables.length === 0) {
                  event.preventDefault()
                  try {
                    scope.focus?.({ preventScroll: true })
                  } catch {
                    /* ignore */
                  }
                  return
                }
                const first = focusables[0]
                const last = focusables[focusables.length - 1]
                const active = document.activeElement
                if (event.shiftKey) {
                  if (active === first || !scope.contains(active)) {
                    event.preventDefault()
                    last.focus()
                  }
                } else if (active === last || !scope.contains(active)) {
                  event.preventDefault()
                  first.focus()
                }
              }
              return
            }
            if ((event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey && (event.key === 'z' || event.key === 'Z')) {
              event.preventDefault()
              undoImageEdit()
              return
            }
            return
          }
          if ((event.key === 'f' || event.key === 'F') && !event.repeat && !editing && panelVisible && !picker.open && !renaming && !confirmState && !menu && !event.ctrlKey && !event.metaKey && !event.altKey) {
            event.preventDefault()
            toggleImmersive()
            return
          }
          if ((event.key === 'b' || event.key === 'B') && !event.repeat && !editing && panelVisible && activePath && activeKind === 'markdown' && docReady && !picker.open && !renaming && !confirmState && !menu && !event.ctrlKey && !event.metaKey && !event.altKey) {
            event.preventDefault()
            addBookmark()
            return
          }
          if ((event.code === 'Backquote' || event.key === '`' || event.key === '~') && !event.repeat && !editing && panelVisible && library.activeTab === 'home' && currentFolder && !picker.open && !renaming && !confirmState && !menu && !event.ctrlKey && !event.metaKey && !event.altKey) {
            const folder = library.folders[currentFolder]
            event.preventDefault()
            setCurrentFolder(folder ? folder.parentId ?? null : null)
            setSelected(new Set())
            setMenu(null)
            return
          }
          if (event.key === 'Escape') {
            if (menu) return setMenu(null)
            if (renaming) {
              renameRef.current = null
              return setRenaming(null)
            }
            if (confirmState) return setConfirmState(null)
            if (previewFile) return setPreviewFile(null)
            if (picker.open) return closePicker()
            if (docMenu) return setDocMenu(null)
            if (bookmarksOpen) {
              setBookmarksOpen(false)
              setBookmarkEdit(null)
              return
            }
            if (imageFull) {
              event.preventDefault()
              return setImageFull(false)
            }
            if (immersive) {
              event.preventDefault()
              return exitImmersive()
            }
            if (selected.size > 0) return setSelected(new Set())
            return
          }
          if ((event.key === 'Delete' || event.key === 'Backspace') && library.activeTab === 'home') {
            if (picker.open || renaming || confirmState) return
            if (editing) return
            if (selectedRef.current.size === 0) return
            event.preventDefault()
            deleteSelection()
          }
        }
        document.addEventListener('keydown', onKey)
        return () => document.removeEventListener('keydown', onKey)
      }, [menu, renaming, confirmState, picker.open, previewFile, selected, library.activeTab, deleteSelection, closePicker, immersive, toggleImmersive, exitImmersive, bookmarksOpen, docMenu, activePath, activeKind, docReady, imageFull, imageEdit.open, imageEdit.confirm, imageEdit.saving, imageEdit.cropMode, textEdit.open, textEdit.confirm, textEdit.saving, requestCloseImageEditor, undoImageEdit, requestCloseTextEditor, requestSaveTextEdit, addBookmark])

      const chain = useMemo(() => folderChain(library.folders, currentFolder), [library.folders, currentFolder])
      const pathSegments = useMemo(() => {
        const segments = [{ id: null, name: t('folder.root'), current: currentFolder === null }]
        for (const folder of chain) segments.push({ id: folder.id, name: folder.name, current: currentFolder === folder.id })
        return segments
      }, [chain, currentFolder])
      const contextEntry = useMemo(() => {
        if (!menu) return null
        return allEntries.find((entry) => entry.kind === menu.kind && entry.id === menu.key) || null
      }, [menu, allEntries])

      const menuBulk = Boolean(contextEntry && selectedEntries.length > 1 && selected.has(entryKey(contextEntry)))

      const menuFolders = useMemo(() => {
        if (!contextEntry) return []
        const blocked = contextEntry.kind === 'folder' ? descendantFolders(library.folders, contextEntry.id) : new Set()
        const result = []
        if (currentFolder) {
          const parentId = library.folders[currentFolder]?.parentId ?? null
          if (parentId) result.push({ id: parentId, name: t('menu.parent'), up: true })
          result.push({ id: null, name: t('menu.root') })
        }
        for (const folder of Object.values(library.folders).sort((left, right) => left.name.localeCompare(right.name))) {
          if (folder.id === currentFolder) continue
          if (blocked.has(folder.id)) continue
          result.push({ id: folder.id, name: folder.name })
        }
        return result
      }, [contextEntry, library.folders, currentFolder])

      const bulkMoveFolders = useMemo(() => {
        if (!menuBulk) return []
        const blocked = new Set()
        for (const entry of selectedEntries) {
          if (entry.kind !== 'folder') continue
          blocked.add(entry.id)
          for (const descendant of descendantFolders(library.folders, entry.id)) blocked.add(descendant)
        }
        const result = []
        if (currentFolder) {
          const parentId = library.folders[currentFolder]?.parentId ?? null
          if (parentId) result.push({ id: parentId, name: t('menu.parent'), up: true })
          result.push({ id: null, name: t('menu.root') })
        }
        for (const folder of Object.values(library.folders).sort((left, right) => left.name.localeCompare(right.name))) {
          if (folder.id === currentFolder) continue
          if (blocked.has(folder.id)) continue
          result.push({ id: folder.id, name: folder.name })
        }
        return result
      }, [menuBulk, selectedEntries, library.folders, currentFolder])

      const pickerRows = useMemo(() => {
        const query = picker.query.trim().toLowerCase()
        const filter = picker.filter
        return picker.files.filter((file) => {
          const kind = typeof file.kind === 'string' && file.kind !== '' ? file.kind : fileKind(file.path)
          if (filter !== 'all' && fileKindGroup(kind) !== filter) return false
          if (!query) return true
          return file.name.toLowerCase().includes(query) || file.rel.toLowerCase().includes(query) || file.rootTitle.toLowerCase().includes(query)
        })
      }, [picker.files, picker.query, picker.filter])

      const togglePicked = useCallback(
        (path) => {
          setPicker((previous) => {
            if (library.items[path]) return previous
            const selectedSet = new Set(previous.selected)
            if (selectedSet.has(path)) selectedSet.delete(path)
            else selectedSet.add(path)
            return { ...previous, selected: selectedSet }
          })
        },
        [library.items],
      )

      const selectAllVisible = useCallback(() => {
        setPicker((previous) => {
          const selectedSet = new Set(previous.selected)
          const query = previous.query.trim().toLowerCase()
          for (const file of previous.files) {
            if (library.items[file.path]) continue
            const kind = typeof file.kind === 'string' && file.kind !== '' ? file.kind : fileKind(file.path)
            if (previous.filter !== 'all' && fileKindGroup(kind) !== previous.filter) continue
            if (query && !(file.name.toLowerCase().includes(query) || file.rel.toLowerCase().includes(query) || file.rootTitle.toLowerCase().includes(query))) continue
            selectedSet.add(file.path)
          }
          return { ...previous, selected: selectedSet }
        })
      }, [library.items])

      const renderTab = (tab) => {
        if (tab === 'home') {
          return h(
            'button',
            { key: 'home', className: 'dsd-tab', type: 'button', 'data-active': library.activeTab === 'home' ? 'true' : 'false', onClick: () => store.setActive('home') },
            icon('home', 13),
            h('span', { className: 'dsd-tab-label' }, t('tab.home')),
          )
        }
        const item = library.items[tab]
        if (!item) return null
        return h(
          'button',
          { key: tab, className: 'dsd-tab', type: 'button', 'data-active': library.activeTab === tab ? 'true' : 'false', title: tab, onClick: () => store.setActive(tab) },
          icon(fileKindIcon(tab), 13),
          h('span', { className: 'dsd-tab-label' }, item.name || basename(tab)),
          h(
            'span',
            {
              className: 'dsd-tab-close',
              role: 'button',
              tabIndex: -1,
              title: t('tab.close'),
              'aria-label': t('tab.close'),
              onClick: (event) => {
                event.stopPropagation()
                store.closeTab(tab)
              },
            },
            icon('close', 11),
          ),
        )
      }

      const renderEntry = (entry) => {
        const key = entryKey(entry)
        const dragPosition = drag && drag.items ? drag.items[key] : null
        const isDragging = Boolean(dragPosition)
        const isDragAnchor = Boolean(isDragging && drag.anchorKey === key)
        const isDragFollower = Boolean(isDragging && drag.hideFollowers && !isDragAnchor)
        const x = dragPosition ? dragPosition.x : entry.x
        const y = dragPosition ? dragPosition.y : entry.y
        const isSelected = selected.has(key)
        const isMoveHighlighted = moveHighlights.has(key)
        const isDropTarget = entry.kind === 'folder' && dropFolder === entry.id
        const isRenaming = renaming && renaming.kind === entry.kind && renaming.key === entry.id
        const folderAttrs = entry.kind === 'folder' ? { 'data-dsd-folder-id': entry.id } : {}
        return h(
          'div',
          {
            key,
            className: 'dsd-item',
            role: 'button',
            tabIndex: 0,
            style: {
              left: `${Number.isFinite(x) ? x : -999}px`,
              top: `${Number.isFinite(y) ? y : -999}px`,
              transition: isDragging
                ? isDragFollower
                  ? `left 90ms cubic-bezier(.2,.8,.2,1), top 90ms cubic-bezier(.2,.8,.2,1), opacity 80ms ease-out`
                  : 'none'
                : undefined,
            },
            title: entry.kind === 'file' ? entry.path : entry.name,
            'data-selected': isSelected ? 'true' : 'false',
            'data-move-highlight': isMoveHighlighted ? 'true' : 'false',
            'data-dragging': isDragging ? 'true' : 'false',
            'data-drag-follower': isDragFollower ? 'true' : 'false',
            'data-drop': isDropTarget ? 'true' : 'false',
            'data-pending': !Number.isFinite(x) || !Number.isFinite(y) ? 'true' : 'false',
            'data-new': entry.kind === 'file' && newHighlights.has(entry.path) ? 'true' : 'false',
            ...folderAttrs,
            onPointerDown: (event) => onPointerDown(event, entry),
            onPointerMove,
            onPointerUp,
            onPointerCancel: onPointerUp,
            onPointerEnter: entry.kind === 'folder'
              ? (event) => {
                  if (dragRef.current || marqueeRef.current) return
                  window.clearTimeout(folderTipTimer.current)
                  const tipX = event.clientX
                  const tipY = event.clientY
                  const tipRect = event.currentTarget.getBoundingClientRect()
                  folderTipTimer.current = window.setTimeout(() => {
                    const placed = placeFloatingTip(tipRect)
                    setFolderTip({ id: entry.id, x: tipX, y: tipY, left: placed.left, top: placed.top, entryLeft: tipRect.left, entryTop: tipRect.top, entryBottom: tipRect.bottom })
                  }, 1000)
                }
              : undefined,
            onPointerLeave: entry.kind === 'folder'
              ? () => {
                  window.clearTimeout(folderTipTimer.current)
                  setFolderTip(null)
                }
              : undefined,
            onDoubleClick: () => openEntry(entry),
            onContextMenu: (event) => {
              event.preventDefault()
              if (suppressContextMenuRef.current) {
                suppressContextMenuRef.current = false
                return
              }
              if (dragRef.current) {
                const activeDrag = dragRef.current
                if (dropFolder) {
                  const group = activeDrag.group
                  if (group.length === 1 && group[0].kind === 'folder') {
                    store.move('folder', group[0].id, dropFolder)
                  } else {
                    swapGroupWithFolder(group, dropFolder)
                  }
                }
                dragRef.current = null
                setDrag(null)
                setDropFolder(null)
                setGridDebug(null)
                setDropSlot(null)
                setSelected(new Set())
                setMenu(null)
                setPathDrop(false)
                setPathDropHover(null)
                pathDropRef.current = { active: false, folderId: undefined, suppressed: false }
                return
              }
              const currentSelected = selectedRef.current
              if (!currentSelected.has(key) || currentSelected.size === 1) setSelected(new Set([key]))
              setMenu({
                kind: entry.kind,
                key: entry.id,
                x: Math.max(8, Math.min(event.clientX, window.innerWidth - 258)),
                y: Math.max(8, Math.min(event.clientY, window.innerHeight - 340)),
              })
            },
            onKeyDown: (event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                openEntry(entry)
              } else if (event.key === 'F2') {
                event.preventDefault()
                startRename(entry)
              }
            },
          },
          h(
            'div',
            { className: 'dsd-glyph', 'data-kind': entry.kind, 'data-type': entry.kind === 'file' ? fileKind(entry.path) : undefined },
            icon(entry.kind === 'folder' ? 'folder' : fileKindIcon(entry.path), 30),
            entry.kind === 'folder' && entry.count > 0 ? h('span', { className: 'dsd-badge' }, entry.count > 99 ? '99+' : String(entry.count)) : null,
          ),
          isRenaming
            ? h('input', {
                className: 'dsd-rename-input',
                defaultValue: entry.name,
                autoFocus: true,
                spellCheck: false,
                onFocus: (event) => event.currentTarget.select(),
                onPointerDown: (event) => event.stopPropagation(),
                onClick: (event) => event.stopPropagation(),
                onDoubleClick: (event) => event.stopPropagation(),
                onBlur: (event) => commitRename(event.currentTarget.value),
                onKeyDown: (event) => {
                  event.stopPropagation()
                  if (event.key === 'Enter') commitRename(event.currentTarget.value)
                  else if (event.key === 'Escape') {
                    renameRef.current = null
                    setRenaming(null)
                  }
                },
              })
            : h('div', { className: 'dsd-label' }, entry.name),
        )
      }

      const renderHome = () =>
        h(
          'div',
          { className: 'dsd-home' },
          h(
            'div',
            { className: 'dsd-toolbar' },
            h(
              'div',
              { className: 'dsd-toolbar-main' },
              currentFolder
                ? h(
                    'button',
                    {
                      className: 'dsd-crumb-back',
                      type: 'button',
                      title: t('action.back'),
                      'aria-label': t('action.back'),
                      onClick: () => {
                        const folder = library.folders[currentFolder]
                        setCurrentFolder(folder ? folder.parentId ?? null : null)
                        setSelected(new Set())
                      },
                    },
                    icon('back', 14),
                  )
                : null,
              h(
                'div',
                { className: 'dsd-crumb' },
                h(
                  'button',
                  {
                    className: 'dsd-crumb-btn',
                    type: 'button',
                    onClick: () => {
                      setCurrentFolder(null)
                      setSelected(new Set())
                    },
                  },
                  t('folder.root'),
                ),
                chain.map((folder, index) =>
                  h(
                    React.Fragment,
                    { key: folder.id },
                    h('span', { className: 'dsd-crumb-sep' }, icon('chevron', 11)),
                    index === chain.length - 1
                      ? h('span', { className: 'dsd-crumb-current' }, folder.name)
                      : h(
                          'button',
                          {
                            className: 'dsd-crumb-btn',
                            type: 'button',
                            onClick: () => {
                              setCurrentFolder(folder.id)
                              setSelected(new Set())
                            },
                          },
                          folder.name,
                        ),
                  ),
                ),
              ),
              h('span', { className: 'dsd-count' }, t('status.count', { count: Object.keys(library.items).length })),
              selectedEntries.length > 1
                ? h(
                    'button',
                    { className: 'dsd-selection-pill', type: 'button', onClick: () => deleteSelection(), title: t('action.removeSelected', { count: selectedEntries.length }) },
                    icon('trash', 12),
                    h('span', null, t('selection.count', { count: selectedEntries.length })),
                  )
                : null,
            ),
            h(
              'div',
              { className: 'dsd-toolbar-actions' },
              h(
                'div',
                { className: 'dsd-search' },
                icon('search', 13),
                h('input', {
                  value: search,
                  placeholder: t('picker.search'),
                  'aria-label': t('picker.search'),
                  spellCheck: false,
                  onChange: (event) => setSearch(event.currentTarget.value),
                }),
              ),
              h(
                'button',
                { className: 'dsd-btn', type: 'button', onClick: createFolder, title: t('action.newFolder') },
                icon('folder-plus', 14),
                h('span', null, t('action.newFolder')),
              ),
              h(
                'button',
                {
                  className: 'dsd-btn',
                  type: 'button',
                  'data-quiet': true,
                  'data-active': immersive ? 'true' : 'false',
                  title: immersive ? t('immersive.exit') : t('immersive.enter'),
                  'aria-label': immersive ? t('immersive.exit') : t('immersive.enter'),
                  'aria-pressed': immersive,
                  onClick: toggleImmersive,
                },
                icon(immersive ? 'collapse' : 'expand', 14),
                h('span', null, t('immersive.short')),
              ),
            ),
          ),
          h(
            'div',
            { className: 'dsd-desktop-wrap' },
            h(
              'div',
              {
                className: 'dsd-desktop',
                ref: desktopRef,
                onPointerDown: onDesktopPointerDown,
                onPointerMove,
                onPointerUp,
                onPointerCancel: onPointerUp,
                onContextMenu: (event) => event.preventDefault(),
                onClick: (event) => {
                  const target = event.target
                  if (target === event.currentTarget || (target && target.classList && target.classList.contains('dsd-desktop-canvas'))) {
                    setSelected(new Set())
                    setMenu(null)
                  }
                },
              },
              h(
                'div',
                { className: 'dsd-desktop-canvas', style: { height: `${canvasHeight}px` } },
                marquee ? h('div', { className: 'dsd-marquee', style: { left: `${marquee.left}px`, top: `${marquee.top}px`, width: `${marquee.width}px`, height: `${marquee.height}px` } }) : null,
                drag && showInsertCaret
                  ? h(
                      'svg',
                      {
                        className: 'dsd-insert-caret',
                        viewBox: '0 0 24 104',
                        style: { left: `${Math.max(2, dropSlot.x - (cellW - ICON_W) / 2 - 12)}px`, top: `${dropSlot.y}px` },
                        'aria-hidden': 'true',
                      },
                      h('path', { d: 'M12 9V95', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' }),
                      h('path', { d: 'M5.5 2L12 9L18.5 2', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }),
                      h('path', { d: 'M5.5 102L12 95L18.5 102', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }),
                    )
                  : null,
                entries.map(renderEntry),
                GRID_DEBUG_VISUAL && drag && gridDebug
                  ? h(
                      React.Fragment,
                      null,
                      h('div', {
                        className: 'dsd-grid-debug-lines',
                        style: {
                          left: `${debugGridOriginX}px`,
                          top: `${debugGridOriginY}px`,
                          width: `${columns * cellW}px`,
                          height: `${targetRows * cellH}px`,
                          backgroundSize: `${cellW}px ${cellH}px`,
                        },
                      }),
                      h('div', {
                        className: 'dsd-grid-debug-cell',
                        style: {
                          left: `${debugGridOriginX + gridDebug.col * cellW}px`,
                          top: `${debugGridOriginY + gridDebug.row * cellH}px`,
                          width: `${cellW}px`,
                          height: `${cellH}px`,
                        },
                      }),
                      h('div', {
                        className: 'dsd-grid-debug-line',
                        style: {
                          left: `${gridDebug.pointerX - 9}px`,
                          top: `${gridDebug.pointerY}px`,
                          width: '18px',
                          height: '1px',
                        },
                      }),
                      h('div', {
                        className: 'dsd-grid-debug-line',
                        style: {
                          left: `${gridDebug.pointerX}px`,
                          top: `${gridDebug.pointerY - 9}px`,
                          width: '1px',
                          height: '18px',
                        },
                      }),
                      h('div', {
                        className: 'dsd-grid-debug-point',
                        style: { left: `${gridDebug.pointerX}px`, top: `${gridDebug.pointerY}px` },
                      }),
                    )
                  : null,
                allEntries.length === 0
                  ? h(
                      'div',
                      { className: 'dsd-empty' },
                      h('div', { className: 'dsd-empty-icon' }, icon('folder', 30)),
                      h('p', { className: 'dsd-empty-title' }, currentFolder ? t('empty.folderTitle') : t('empty.title')),
                      h('p', { className: 'dsd-empty-hint' }, currentFolder ? t('empty.folderHint') : t('empty.hint')),
                      !currentFolder
                        ? h(
                            'button',
                            { className: 'dsd-btn', type: 'button', 'data-primary': true, onClick: openPicker },
                            icon('plus', 14),
                            h('span', null, t('action.add')),
                          )
                        : null,
                    )
                  : null,
                allEntries.length > 0 && entries.length === 0 ? h('div', { className: 'dsd-no-match' }, t('picker.empty')) : null,
                dragHintEntry && Number.isFinite(dragHintEntry.x) && Number.isFinite(dragHintEntry.y) && !pathDrop
                  ? h(
                      'div',
                      {
                        className: 'dsd-drag-hint',
                        style: {
                          left: `${clamp(dragHintEntry.x, PAD, Math.max(PAD, viewport.width - 220))}px`,
                          top: `${dragHintEntry.y < 34 ? dragHintEntry.y + ICON_H + 8 : dragHintEntry.y - 30}px`,
                        },
                      },
                      dragHintText,
                    )
                  : null,
              ),
            ),
          ),
          pathDrop
            ? h(
                'div',
                { className: 'dsd-path-drop' },
                h(
                  'div',
                  { className: 'dsd-path-drop-head' },
                  icon('folder', 20),
                  h('strong', null, t('pathDrop.title')),
                  h('span', null, t('pathDrop.hint')),
                ),
                h(
                  'div',
                  { className: 'dsd-path-drop-path' },
                  pathSegments.map((segment, index) => {
                    const value = segment.id === null ? '__root__' : segment.id
                    return h(
                      React.Fragment,
                      { key: value },
                      index > 0 ? h('span', { className: 'dsd-path-drop-arrow' }, icon('chevron', 18)) : null,
                      h(
                        'div',
                        {
                          className: 'dsd-path-drop-seg',
                          'data-path-drop-id': value,
                          'data-active': pathDropHover === value ? 'true' : 'false',
                          'data-current': segment.current ? 'true' : 'false',
                        },
                        h('span', null, segment.name),
                        segment.current ? h('em', null, t('pathDrop.current')) : null,
                      ),
                    )
                  }),
                ),
              )
            : null,
        )

      const renderBookmarksPanel = () => {
        if (!activePath) return null
        const close = () => {
          setBookmarksOpen(false)
          setBookmarkEdit(null)
        }
        const saveEdit = () => {
          if (!bookmarkEdit) return
          bookmarkStore.updateBookmark(activePath, bookmarkEdit.id, { label: bookmarkEdit.label.trim(), note: bookmarkEdit.note.trim() })
          setBookmarkEdit(null)
          showToast(t('bookmarks.updated'))
        }
        const removeBookmark = (entry) => {
          bookmarkStore.removeBookmark(activePath, entry.id)
          if (bookmarkEdit?.id === entry.id) setBookmarkEdit(null)
          showToast(t('bookmarks.deleted'))
        }
        return h(
          'div',
          { className: 'dsd-bookmarks-popover', 'data-dsd-bookmarks': 'true' },
          h(
            'div',
            { className: 'dsd-bookmarks-head' },
            h('strong', null, t('bookmarks.title')),
            activeBookmarks.length > 0 ? h('span', { className: 'dsd-bookmarks-head-count' }, t('bookmarks.count', { count: activeBookmarks.length })) : null,
            h(
              'button',
              { className: 'dsd-btn', type: 'button', 'data-quiet': true, title: t('action.close'), 'aria-label': t('action.close'), onClick: close },
              icon('close', 14),
            ),
          ),
          h(
            'div',
            { className: 'dsd-bookmarks-last' },
            h('div', { className: 'dsd-bookmarks-section-title' }, t('bookmarks.lastRead')),
            lastPosition
              ? h(
                  'div',
                  { className: 'dsd-bookmarks-last-body' },
                  h('div', { className: 'dsd-bookmarks-last-meta' }, t('bookmarks.lastReadAt', { percent: Math.round(lastPosition.ratio * 100), time: formatTime(lastPosition.updatedAt) })),
                  h('div', { className: 'dsd-bookmarks-last-label' }, lastPosition.label || t('bookmarks.noLabel')),
                  h(
                    'div',
                    { className: 'dsd-bookmarks-last-actions' },
                    h(
                      'button',
                      { className: 'dsd-btn', type: 'button', 'data-primary': true, onClick: () => jumpToPosition(lastPosition) },
                      icon('bookmark', 13),
                      h('span', null, t('bookmarks.resume')),
                    ),
                    h(
                      'button',
                      {
                        className: 'dsd-btn',
                        type: 'button',
                        'data-quiet': true,
                        onClick: () => {
                          positionSaveBlockedUntil.current = Date.now() + 800
                          window.clearTimeout(docScrollSaveTimer.current)
                          bookmarkStore.clearPosition(activePath)
                          showToast(t('bookmarks.cleared'))
                        },
                      },
                      h('span', null, t('bookmarks.clear')),
                    ),
                  ),
                )
              : h('div', { className: 'dsd-bookmarks-hint' }, t('bookmarks.noLast')),
          ),
          h(
            'div',
            { className: 'dsd-bookmarks-add' },
            h(
              'button',
              { className: 'dsd-btn', type: 'button', 'data-primary': true, onClick: addBookmark },
              icon('bookmark', 14),
              h('span', null, t('bookmarks.addHere')),
            ),
            h('span', { className: 'dsd-bookmark-kbd' }, 'B'),
          ),
          bookmarkEdit
            ? h(
                'div',
                { className: 'dsd-bookmark-editor' },
                h('div', { className: 'dsd-bookmark-editor-title' }, t('bookmarks.edit')),
                h('input', {
                  value: bookmarkEdit.label,
                  placeholder: t('bookmarks.label'),
                  spellCheck: false,
                  onChange: (event) => {
                    const value = event.currentTarget.value
                    setBookmarkEdit((previous) => (previous ? { ...previous, label: value } : previous))
                  },
                  onKeyDown: (event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault()
                      saveEdit()
                    } else if (event.key === 'Escape') {
                      event.preventDefault()
                      setBookmarkEdit(null)
                    }
                  },
                }),
                h('textarea', {
                  value: bookmarkEdit.note,
                  placeholder: t('bookmarks.note'),
                  rows: 2,
                  onChange: (event) => {
                    const value = event.currentTarget.value
                    setBookmarkEdit((previous) => (previous ? { ...previous, note: value } : previous))
                  },
                }),
                h(
                  'div',
                  { className: 'dsd-bookmark-editor-actions' },
                  h('button', { className: 'dsd-btn', type: 'button', 'data-primary': true, onClick: saveEdit }, h('span', null, t('bookmarks.save'))),
                  h('button', { className: 'dsd-btn', type: 'button', 'data-quiet': true, onClick: () => setBookmarkEdit(null) }, h('span', null, t('bookmarks.cancel'))),
                ),
              )
            : null,
          h(
            'div',
            { className: 'dsd-bookmarks-list' },
            activeBookmarks.length === 0
              ? h('div', { className: 'dsd-bookmarks-empty' }, t('bookmarks.empty'))
              : activeBookmarks.map((entry) =>
                  h(
                    'div',
                    { className: 'dsd-bookmark-item', key: entry.id },
                    h(
                      'button',
                      { className: 'dsd-bookmark-main', type: 'button', onClick: () => jumpToPosition(entry) },
                      h('div', { className: 'dsd-bookmark-label' }, entry.label || t('bookmarks.noLabel')),
                      entry.note ? h('div', { className: 'dsd-bookmark-note' }, entry.note) : null,
                      h('div', { className: 'dsd-bookmark-meta' }, t('bookmarks.lastReadAt', { percent: Math.round(entry.ratio * 100), time: formatTime(entry.createdAt) })),
                    ),
                    h(
                      'div',
                      { className: 'dsd-bookmark-actions' },
                      h(
                        'button',
                        { className: 'dsd-bookmark-action', type: 'button', onClick: () => setBookmarkEdit({ id: entry.id, label: entry.label, note: entry.note }) },
                        t('bookmarks.edit'),
                      ),
                      h('button', { className: 'dsd-bookmark-action', type: 'button', 'data-danger': true, onClick: () => removeBookmark(entry) }, t('bookmarks.delete')),
                    ),
                  ),
                ),
          ),
        )
      }

      const renderBookmarkRail = () => {
        if (bookmarkMarks.length === 0) return null
        const nearest = (clientY, rail) => {
          const rect = rail.getBoundingClientRect()
          const y = clamp(clientY - rect.top, 0, rect.height)
          let result = null
          for (const mark of bookmarkMarks) {
            const markY = clamp(mark.ratio, 0, 1) * rect.height
            const distance = Math.abs(markY - y)
            if (!result || distance < result.distance) result = { mark, y: markY, distance }
          }
          return result && result.distance <= 14 ? result : null
        }
        const setNearest = (event) => {
          const result = nearest(event.clientY, event.currentTarget)
          setBookmarkHover(result ? { mark: result.mark, y: result.y } : null)
        }
        return h(
          'div',
          {
            className: 'dsd-bookmark-rail',
            onPointerMove: setNearest,
            onPointerLeave: () => setBookmarkHover(null),
            onWheel: (event) => {
              const result = nearest(event.clientY, event.currentTarget)
              setBookmarkHover(result ? { mark: result.mark, y: result.y } : null)
              const scroll = docScrollRef.current
              if (scroll) {
                scroll.scrollTop += event.deltaY
              }
            },
            onClick: (event) => {
              const result = nearest(event.clientY, event.currentTarget)
              if (result) jumpToPosition(result.mark)
            },
          },
          bookmarkMarks.map((mark) =>
            h('button', {
              key: mark.id,
              className: 'dsd-bookmark-mark',
              type: 'button',
              'data-kind': mark.kind,
              style: { top: `${clamp(mark.ratio, 0.01, 0.99) * 100}%` },
              title: mark.label || t('bookmarks.noLabel'),
              onClick: (event) => {
                event.stopPropagation()
                jumpToPosition(mark)
              },
            }),
          ),
          bookmarkHover
            ? h(
                'div',
                { className: 'dsd-bookmark-rail-tip', style: { top: `${bookmarkHover.y}px` } },
                h('strong', null, bookmarkHover.mark.label || t('bookmarks.noLabel')),
                h('span', { className: 'dsd-bookmark-tip-meta' }, t('bookmarks.lastReadAt', { percent: Math.round(bookmarkHover.mark.ratio * 100), time: formatTime(bookmarkHover.mark.updatedAt || bookmarkHover.mark.createdAt) })),
                bookmarkHover.mark.note ? h('span', { className: 'dsd-bookmark-tip-note' }, bookmarkHover.mark.note) : null,
              )
            : null,
        )
      }

      const mediaUrlFor = (docValue, pathValue) => {
        const value = docValue && docValue.status === 'ready' && docValue.url ? docValue.url : fileUrl(pathValue)
        return docValue && docValue.external ? `${value}${value.includes('?') ? '&' : '?'}r=${docReload}` : versionedUrl(value, docReload)
      }

      const renderImageFull = () => {
        if (!activePath) return null
        const mediaUrl = mediaUrlFor(doc, activePath)
        const sizing = imageSizing(imageFit, imageScale)
        return h(
          'div',
          {
            className: 'dsd-image-full',
            ref: imageFullRef,
            tabIndex: -1,
            role: 'dialog',
            'aria-modal': true,
            'aria-label': t('doc.imageFull'),
            onClick: (event) => {
              if (event.target === event.currentTarget) setImageFull(false)
            },
          },
          h(
            'div',
            {
              className: 'dsd-image-full-stage',
              ref: imageFullStageRef,
              'data-zoom': sizing.overflowing ? 'true' : 'false',
              onClick: (event) => {
                if (event.target === event.currentTarget) setImageFull(false)
              },
            },
            h('img', {
              className: 'dsd-image-full-img',
              ref: imageFullElRef,
              src: mediaUrl,
              alt: doc.name || basename(activePath),
              draggable: false,
              tabIndex: 0,
              role: 'button',
              'aria-label': t('doc.imageFullExit'),
              style: sizing.style,
              title: t('doc.imageFullExit'),
              onLoad: measureImageFit,
              onClick: (event) => {
                if (event.detail > 1) return
                setImageFull(false)
              },
              onKeyDown: (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setImageFull(false)
                }
              },
              onError: () => {
                setMediaError(true)
                setImageFull(false)
              },
            }),
          ),
          h(
            'div',
            { className: 'dsd-image-full-hint' },
            `${imageScale === 1 ? '' : `${Math.round(imageScale * 100)}% · `}${t('doc.imageFullHint')}`,
          ),
        )
      }

      const renderImageEditor = () => {
        if (!imageEdit.open) return null
        const name = (docReady && doc.name) || basename(activePath)
        const ready = imageEdit.phase === 'ready'
        const result = ready ? imageEditResultSize(imageEdit.naturalWidth, imageEdit.naturalHeight, imageEdit.ops) : { width: 0, height: 0 }
        const availableWidth = Math.max(120, editViewport.width - 36)
        const availableHeight = Math.max(120, editViewport.height - 36)
        const fitScale = result.width > 0 && result.height > 0 ? Math.min(1, availableWidth / result.width, availableHeight / result.height) : 1
        const displayWidth = Math.max(1, Math.round(result.width * fitScale))
        const displayHeight = Math.max(1, Math.round(result.height * fitScale))
        const crop = imageEdit.crop
        const cropWidth = crop ? Math.round(crop.w * result.width) : 0
        const cropHeight = crop ? Math.round(crop.h * result.height) : 0
        const cropValid = Boolean(crop && cropWidth >= 8 && cropHeight >= 8)
        const dirty = imageEdit.ops.length > 0
        const busy = imageEdit.saving
        const cropMode = imageEdit.cropMode
        const tool = (iconName, label, onClick, options = {}) =>
          h(
            'button',
            {
              className: 'dsd-btn',
              type: 'button',
              'data-quiet': options.primary ? undefined : true,
              'data-primary': options.primary ? true : undefined,
              'data-active': options.active ? 'true' : 'false',
              'aria-pressed': options.pressed === undefined ? undefined : options.pressed ? 'true' : 'false',
              disabled: Boolean(options.disabled) || busy,
              title: options.title || label,
              'aria-label': options.title || label,
              onClick,
            },
            icon(iconName, 14),
            h('span', null, label),
          )
        return h(
          'div',
          { className: 'dsd-image-editor', ref: editDialogRef, tabIndex: -1, role: 'dialog', 'aria-modal': true, 'aria-label': t('edit.title') },
          h(
            'div',
            { className: 'dsd-image-edit-head' },
            icon('edit', 14),
            h('strong', { className: 'dsd-image-edit-title' }, t('edit.title')),
            h('span', { className: 'dsd-image-edit-name', title: activePath }, name),
            h(
              'button',
              { className: 'dsd-btn', type: 'button', onClick: requestCloseImageEditor, disabled: busy },
              h('span', null, t('edit.cancel')),
            ),
            h(
              'button',
              {
                className: 'dsd-btn',
                type: 'button',
                'data-primary': true,
                disabled: !dirty || busy || cropMode || !ready,
                onClick: requestSaveImageEdit,
              },
              h('span', null, busy ? t('edit.saving') : t('edit.save')),
            ),
            h(
              'button',
              {
                className: 'dsd-btn',
                type: 'button',
                'data-quiet': true,
                onClick: requestCloseImageEditor,
                disabled: busy,
                title: t('action.close'),
                'aria-label': t('action.close'),
              },
              icon('close', 14),
            ),
          ),
          ready
            ? h(
                'div',
                { className: 'dsd-image-edit-tools' },
                tool('undo', t('edit.undo'), undoImageEdit, { disabled: !dirty || cropMode }),
                tool('refresh', t('edit.reset'), resetImageEdit, { disabled: !dirty || cropMode }),
                h('span', { className: 'dsd-image-edit-sep' }),
                tool('rotate-left', t('edit.rotateLeft'), () => pushImageEditOp({ type: 'rotate', dir: -1 }), { disabled: cropMode }),
                tool('rotate-right', t('edit.rotateRight'), () => pushImageEditOp({ type: 'rotate', dir: 1 }), { disabled: cropMode }),
                tool('flip-h', t('edit.flipH'), () => pushImageEditOp({ type: 'flip', axis: 'h' }), { disabled: cropMode }),
                tool('flip-v', t('edit.flipV'), () => pushImageEditOp({ type: 'flip', axis: 'v' }), { disabled: cropMode }),
                h('span', { className: 'dsd-image-edit-sep' }),
                tool('crop', cropMode ? t('edit.cropCancel') : t('edit.crop'), toggleImageCrop, {
                  active: cropMode,
                  pressed: cropMode,
                }),
                cropMode ? tool('check', t('edit.cropApply'), applyImageCrop, { primary: true, disabled: !cropValid }) : null,
              )
            : null,
          h(
            'div',
            { className: 'dsd-image-edit-body' },
            imageEdit.phase === 'error'
              ? h(
                  'div',
                  { className: 'dsd-image-edit-status' },
                  icon('image', 30),
                  h('div', null, t('doc.editLoadFailed', { reason: imageEdit.error || 'unknown' })),
                  h('button', { className: 'dsd-btn', type: 'button', onClick: requestCloseImageEditor }, h('span', null, t('edit.cancel'))),
                )
              : h(
                  'div',
                  { className: 'dsd-image-edit-stage', ref: editStageRef },
                  h(
                    'div',
                    {
                      className: 'dsd-image-edit-canvas-wrap',
                      style: { width: `${displayWidth}px`, height: `${displayHeight}px` },
                    },
                    h('canvas', {
                      ref: editCanvasRef,
                      className: 'dsd-image-edit-canvas',
                      role: 'img',
                      'aria-label': name,
                    }),
                    cropMode
                      ? h(
                          'div',
                          {
                            className: 'dsd-image-edit-crop',
                            onPointerDown: onEditCropDown,
                            onPointerMove: onEditCropMove,
                            onPointerUp: onEditCropUp,
                            onPointerCancel: onEditCropCancel,
                          },
                          crop && crop.w > 0 && crop.h > 0
                            ? h(
                                'div',
                                {
                                  className: 'dsd-image-edit-crop-box',
                                  style: {
                                    left: `${crop.x * 100}%`,
                                    top: `${crop.y * 100}%`,
                                    width: `${crop.w * 100}%`,
                                    height: `${crop.h * 100}%`,
                                  },
                                },
                                h(
                                  'span',
                                  { className: 'dsd-image-edit-crop-label' },
                                  t('edit.cropSize', { width: Math.max(0, cropWidth), height: Math.max(0, cropHeight) }),
                                ),
                              )
                            : null,
                        )
                      : null,
                  ),
                ),
          ),
          h(
            'div',
            { className: 'dsd-image-edit-foot' },
            imageEdit.saveError ? h('div', { className: 'dsd-image-edit-error' }, t('edit.savingFailed', { reason: imageEdit.saveError })) : null,
            h(
              'div',
              { className: 'dsd-image-edit-hint' },
              cropMode
                ? crop && cropValid
                  ? `${t('edit.cropHint')} · ${t('edit.cropSize', { width: cropWidth, height: cropHeight })}`
                  : t('edit.cropHint')
                : dirty
                  ? t('edit.unsavedHint')
                  : t('edit.introHint'),
            ),
          ),
          imageEdit.confirm
            ? h(
                'div',
                {
                  className: 'dsd-modal',
                  onPointerDown: (event) => {
                    if (event.target === event.currentTarget) setImageEdit((previous) => ({ ...previous, confirm: null }))
                  },
                },
                h(
                  'div',
                  { className: 'dsd-modal-card' },
                  h(
                    'h3',
                    { className: 'dsd-modal-title' },
                    imageEdit.confirm === 'close' ? t('edit.discardTitle') : t('edit.saveConfirmTitle'),
                  ),
                  h(
                    'p',
                    { className: 'dsd-modal-text' },
                    imageEdit.confirm === 'close' ? t('edit.discardText') : t('edit.saveConfirmText', { name }),
                  ),
                  h(
                    'div',
                    { className: 'dsd-modal-actions' },
                    h(
                      'button',
                      {
                        className: 'dsd-btn',
                        type: 'button',
                        onClick: () => setImageEdit((previous) => ({ ...previous, confirm: null })),
                      },
                      h('span', null, imageEdit.confirm === 'close' ? t('edit.keepEditing') : t('edit.cancel')),
                    ),
                    imageEdit.confirm === 'close'
                      ? h(
                          'button',
                          { className: 'dsd-btn', type: 'button', 'data-danger': true, onClick: discardImageEdit },
                          h('span', null, t('edit.discard')),
                        )
                      : h(
                          'button',
                          { className: 'dsd-btn', type: 'button', 'data-primary': true, onClick: saveImageEdit, disabled: busy },
                          h('span', null, busy ? t('edit.saving') : t('edit.confirmSave')),
                        ),
                  ),
                ),
              )
            : null,
        )
      }

      const renderTextEditor = () => {
        if (!textEdit.open || !activePath) return null
        const name = (docReady && doc.name) || basename(activePath)
        const isMarkdown = (activeKind || fileKind(activePath)) === 'markdown'
        const dirty = textEdit.value !== textEdit.original
        const busy = textEdit.saving
        const lineCount = textEdit.value === '' ? 0 : textEdit.value.split('\n').length
        const charCount = textEdit.value.length
        const encodingLabel = ['UTF-8', textEdit.bom ? 'BOM' : '', textEdit.eol === '\r\n' ? 'CRLF' : 'LF'].filter(Boolean).join(' · ')
        const separatorIndex = Math.max(activePath.lastIndexOf('\\'), activePath.lastIndexOf('/'))
        const docDir = separatorIndex > 0 ? activePath.slice(0, separatorIndex) : ''
        const editorTitle = isMarkdown ? t('textEdit.titleMarkdown') : t('textEdit.titleText')
        return h(
          'div',
          {
            className: 'dsd-text-editor',
            ref: editDialogRef,
            tabIndex: -1,
            role: 'dialog',
            'aria-modal': true,
            'aria-label': editorTitle,
          },
          h(
            'div',
            { className: 'dsd-text-edit-head' },
            icon('edit', 14),
            h('strong', { className: 'dsd-text-edit-title' }, editorTitle),
            h('span', { className: 'dsd-text-edit-name', title: activePath }, name),
            h(
              'button',
              { className: 'dsd-btn', type: 'button', onClick: requestCloseTextEditor, disabled: busy },
              h('span', null, t('edit.cancel')),
            ),
            h(
              'button',
              {
                className: 'dsd-btn',
                type: 'button',
                'data-primary': true,
                disabled: !dirty || busy || Boolean(textEdit.confirm),
                onClick: requestSaveTextEdit,
              },
              h('span', null, busy ? t('edit.saving') : t('edit.save')),
            ),
            h(
              'button',
              {
                className: 'dsd-btn',
                type: 'button',
                'data-quiet': true,
                onClick: requestCloseTextEditor,
                disabled: busy,
                title: t('action.close'),
                'aria-label': t('action.close'),
              },
              icon('close', 14),
            ),
          ),
          h(
            'div',
            { className: 'dsd-text-edit-tools' },
            isMarkdown
              ? h(
                  React.Fragment,
                  null,
                  h(
                    'button',
                    {
                      className: 'dsd-btn',
                      type: 'button',
                      'data-quiet': true,
                      'data-active': !textEdit.preview ? 'true' : 'false',
                      'aria-pressed': !textEdit.preview ? 'true' : 'false',
                      disabled: busy,
                      onClick: () => setTextPreview(false),
                    },
                    icon('edit', 13),
                    h('span', null, t('textEdit.edit')),
                  ),
                  h(
                    'button',
                    {
                      className: 'dsd-btn',
                      type: 'button',
                      'data-quiet': true,
                      'data-active': textEdit.preview ? 'true' : 'false',
                      'aria-pressed': textEdit.preview ? 'true' : 'false',
                      disabled: busy,
                      onClick: () => setTextPreview(true),
                    },
                    icon('eye', 13),
                    h('span', null, t('textEdit.preview')),
                  ),
                  h('span', { className: 'dsd-image-edit-sep' }),
                )
              : null,
            h(
              'button',
              {
                className: 'dsd-btn',
                type: 'button',
                'data-quiet': true,
                onClick: resetTextEdit,
                disabled: !dirty || busy,
                title: t('edit.reset'),
              },
              icon('refresh', 13),
              h('span', null, t('edit.reset')),
            ),
          ),
          h(
            'div',
            { className: 'dsd-text-edit-body' },
            textEdit.preview && isMarkdown
              ? h(
                  'div',
                  { className: 'dsd-text-edit-preview dsd-doc-body' },
                  textEdit.value.trim() === ''
                    ? h('div', { className: 'dsd-doc-empty' }, t('textEdit.previewEmpty'))
                    : renderMarkdown(textEdit.value, 'textEdit', docDir),
                )
              : h('textarea', {
                  className: 'dsd-text-edit-textarea',
                  ref: textEditAreaRef,
                  value: textEdit.value,
                  spellCheck: false,
                  wrap: 'off',
                  readOnly: busy,
                  placeholder: t('textEdit.placeholder'),
                  'aria-label': t('textEdit.textarea'),
                  onChange: onTextEditChange,
                  onKeyDown: onTextEditAreaKeyDown,
                }),
          ),
          h(
            'div',
            { className: 'dsd-text-edit-foot' },
            textEdit.saveError ? h('div', { className: 'dsd-text-edit-error' }, t('edit.savingFailed', { reason: textEdit.saveError })) : null,
            h('div', { className: 'dsd-text-edit-hint' }, dirty ? t('textEdit.unsavedHint') : t('textEdit.hint')),
            h('span', { className: 'dsd-text-edit-stats' }, `${encodingLabel} · ${t('textEdit.stats', { lines: lineCount, chars: charCount })}`),
          ),
          textEdit.confirm
            ? h(
                'div',
                {
                  className: 'dsd-modal',
                  onPointerDown: (event) => {
                    if (event.target === event.currentTarget) setTextEdit((previous) => ({ ...previous, confirm: null }))
                  },
                },
                h(
                  'div',
                  { className: 'dsd-modal-card' },
                  h(
                    'h3',
                    { className: 'dsd-modal-title' },
                    textEdit.confirm === 'close' ? t('edit.discardTitle') : t('edit.saveConfirmTitle'),
                  ),
                  h(
                    'p',
                    { className: 'dsd-modal-text' },
                    textEdit.confirm === 'close' ? t('edit.discardText') : t('edit.saveConfirmText', { name }),
                  ),
                  h(
                    'div',
                    { className: 'dsd-modal-actions' },
                    h(
                      'button',
                      {
                        className: 'dsd-btn',
                        type: 'button',
                        onClick: () => setTextEdit((previous) => ({ ...previous, confirm: null })),
                      },
                      h('span', null, textEdit.confirm === 'close' ? t('edit.keepEditing') : t('edit.cancel')),
                    ),
                    textEdit.confirm === 'close'
                      ? h(
                          'button',
                          { className: 'dsd-btn', type: 'button', 'data-danger': true, onClick: discardTextEdit },
                          h('span', null, t('edit.discard')),
                        )
                      : h(
                          'button',
                          { className: 'dsd-btn', type: 'button', 'data-primary': true, onClick: saveTextEdit, disabled: busy },
                          h('span', null, busy ? t('edit.saving') : t('edit.confirmSave')),
                        ),
                  ),
                ),
              )
            : null,
        )
      }

      const renderDoc = () => {
        if (!activeItem) return null
        const kind = activeKind || 'markdown'
        const canRead = kind === 'markdown' || kind === 'text'
        const pathSeparator = Math.max(activePath.lastIndexOf('\\'), activePath.lastIndexOf('/'))
        const docDir = activePath === GUIDE_PATH || pathSeparator <= 0 ? '' : activePath.slice(0, pathSeparator)
        const mediaUrl = mediaUrlFor(doc, activePath)
        const kindLabel = (KIND_CHIP[kind] || fileExt(activePath).toUpperCase() || 'FILE')
        const meta = `${kindLabel} · ${formatSize(docReady ? doc.size : 0)} · ${formatTime(doc.mtime)}`
        const openExternal = () => {
          try {
            window.open(mediaUrl, '_blank', 'noopener')
          } catch {
            /* popup blocked */
          }
        }
        const download = () => {
          try {
            window.open(fileUrl(activePath, true), '_blank', 'noopener')
          } catch {
            /* popup blocked */
          }
        }
        const pathButton = (name, title, onClick, active, label, pressed, disabled) =>
          h(
            'button',
            {
              className: 'dsd-btn dsd-bar-btn',
              type: 'button',
              'data-quiet': true,
              'data-active': active ? 'true' : 'false',
              'aria-pressed': pressed === undefined ? undefined : pressed ? 'true' : 'false',
              title,
              'aria-label': title,
              disabled: Boolean(disabled),
              onClick,
            },
            icon(name, 14),
            label ? h('span', { className: 'dsd-bar-label' }, label) : null,
          )
        const mediaCard = (iconName, note) =>
          h(
            'div',
            { className: 'dsd-filecard' },
            h('div', { className: 'dsd-media-badge' }, icon(iconName, 38)),
            h('div', { className: 'dsd-media-title' }, doc.name || basename(activePath)),
            h('div', { className: 'dsd-media-note' }, note),
            h(
              'div',
              { className: 'dsd-filecard-actions' },
              h('button', { className: 'dsd-btn', type: 'button', onClick: openExternal }, icon('external', 14), h('span', null, t('doc.openExternal'))),
              !doc.external
                ? h('button', { className: 'dsd-btn', type: 'button', onClick: download }, icon('download', 14), h('span', null, t('doc.download')))
                : null,
            ),
          )
        if (kind === 'image') {
          const imageExternal = docReady && doc.external
          const editExtension = fileExt(activePath)
          const imageEditable = docReady && !imageExternal && EDITABLE_IMAGE_EXTENSIONS.has(editExtension)
          const editTitle = !docReady
            ? t('doc.edit')
            : imageExternal
              ? t('doc.editExternal')
              : !EDITABLE_IMAGE_EXTENSIONS.has(editExtension)
                ? t('doc.editUnsupported')
                : t('doc.edit')
          const sizing = imageSizing(imageFit, imageScale)
          return h(
            'div',
            { className: 'dsd-doc dsd-doc-image' },
            h(
              'div',
              { className: 'dsd-image-head' },
              icon('image', 14),
              h(
                'div',
                { className: 'dsd-image-head-text' },
                h('strong', { className: 'dsd-image-name', title: activePath }, (docReady && doc.name) || basename(activePath)),
                h(
                  'span',
                  { className: 'dsd-image-meta' },
                  [kindLabel, docReady && Number.isFinite(doc.size) ? formatSize(doc.size) : '', imageExternal ? t('doc.externalTag') : ''].filter(Boolean).join(' · '),
                ),
              ),
              h(
                'div',
                { className: 'dsd-image-actions' },
                pathButton('copy', t('action.copyPath'), () => copyText(activePath), false, t('bar.copy')),
                pathButton('refresh', t('action.refreshContent'), reloadDoc, false, t('bar.reload')),
                !imageExternal ? pathButton('download', t('doc.download'), download, false, t('bar.download')) : null,
                pathButton('edit', editTitle, openImageEditor, false, t('bar.edit'), undefined, !imageEditable),
                pathButton(
                  immersive ? 'collapse' : 'expand',
                  immersive ? t('immersive.exit') : t('immersive.enter'),
                  toggleImmersive,
                  immersive,
                  t('bar.immersive'),
                  immersive,
                ),
              ),
            ),
            doc.status === 'loading' || (doc.status === 'ready' && !docReady)
              ? h('div', { className: 'dsd-doc-loading' }, t('doc.loading'))
              : doc.status === 'error' && doc.path === activePath
                ? h(
                    'div',
                    { className: 'dsd-doc-error' },
                    h('span', null, t('doc.failed', { reason: doc.error || 'unknown' })),
                    h(
                      'div',
                      { className: 'dsd-doc-error-actions' },
                      h('button', { className: 'dsd-btn', type: 'button', onClick: reloadDoc }, icon('refresh', 13), h('span', null, t('action.retry'))),
                      h('button', { className: 'dsd-btn', type: 'button', onClick: () => removeItem(activePath) }, icon('trash', 13), h('span', null, t('action.remove'))),
                    ),
                  )
                : docReady
                  ? h(
                      'div',
                      { className: 'dsd-image-stage', ref: imageStageRef, 'data-zoom': sizing.overflowing ? 'true' : 'false' },
                      mediaError
                        ? h(
                            'div',
                            { className: 'dsd-image-stage-error' },
                            icon('image', 30),
                            h('div', { className: 'dsd-media-note' }, t('doc.mediaFailed')),
                            h(
                              'button',
                              { className: 'dsd-btn', type: 'button', onClick: openExternal },
                              icon('external', 14),
                              h('span', null, t('doc.openExternal')),
                            ),
                          )
                        : h('img', {
                            className: 'dsd-image-main',
                            ref: imageElRef,
                            src: mediaUrl,
                            alt: doc.name || basename(activePath),
                            draggable: false,
                            tabIndex: 0,
                            role: 'button',
                            'aria-label': t('doc.imageEnterFull'),
                            style: sizing.style,
                            title: t('doc.imageEnterFull'),
                            onLoad: measureImageFit,
                            onClick: (event) => {
                              if (event.detail > 1) return
                              setImageFull(true)
                            },
                            onKeyDown: (event) => {
                              if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault()
                                setImageFull(true)
                              }
                            },
                            onError: () => setMediaError(true),
                          }),
                      h(
                        'div',
                        { className: 'dsd-image-stage-hint' },
                        imageScale === 1 ? t('doc.imageHint') : `${Math.round(imageScale * 100)}% · ${t('doc.imageHint')}`,
                      ),
                    )
                  : null,
          )
        }
        const renderReady = () => {
          if (kind === 'markdown' || kind === 'text') {
            const empty = doc.content.trim() === ''
            return h(
              'div',
              { className: 'dsd-doc-body', 'data-kind': kind, onContextMenu: kind === 'markdown' ? onDocContextMenu : undefined },
              doc.truncated ? h('div', { className: 'dsd-doc-note' }, t('doc.truncated')) : null,
              empty
                ? h('div', { className: 'dsd-doc-empty' }, t('doc.empty'))
                : kind === 'markdown'
                  ? renderMarkdown(doc.content, 'doc', docDir)
                  : h('pre', { className: 'dsd-doc-text' }, doc.content),
            )
          }
          if (kind === 'html') {
            if (doc.external) {
              return h(
                'div',
                { className: 'dsd-filecard' },
                h('div', { className: 'dsd-media-badge' }, icon('globe', 38)),
                h('div', { className: 'dsd-media-title' }, doc.name || basename(activePath)),
                h('div', { className: 'dsd-media-note' }, t('doc.externalHtml')),
                h(
                  'div',
                  { className: 'dsd-filecard-actions' },
                  h('button', { className: 'dsd-btn', type: 'button', onClick: openExternal }, icon('external', 14), h('span', null, t('doc.openExternal'))),
                ),
              )
            }
            return h(
              'div',
              { className: 'dsd-embed' },
              h('div', { className: 'dsd-embed-note' }, icon('globe', 13), h('span', null, t('doc.htmlHint'))),
              h('iframe', {
                key: `${activePath}-${docReload}`,
                className: 'dsd-doc-frame',
                src: mediaUrl,
                sandbox: 'allow-scripts allow-popups allow-modals allow-downloads',
                referrerPolicy: 'no-referrer',
                title: doc.name || basename(activePath),
              }),
            )
          }
          if (kind === 'pdf') {
            return h(
              'div',
              { className: 'dsd-embed' },
              h('div', { className: 'dsd-embed-note' }, icon('pdf', 13), h('span', null, t('doc.pdfHint'))),
              h('iframe', {
                key: `${activePath}-${docReload}`,
                className: 'dsd-doc-frame dsd-pdf-frame',
                src: mediaUrl,
                title: doc.name || basename(activePath),
              }),
            )
          }
          if (kind === 'audio') {
            if (mediaError) return mediaCard('audio', t('doc.mediaFailed'))
            return h(
              'div',
              { className: 'dsd-media' },
              h('div', { className: 'dsd-media-badge' }, icon('audio', 38)),
              h('div', { className: 'dsd-media-title' }, doc.name || basename(activePath)),
              h('div', { className: 'dsd-media-note' }, t('doc.audioHint')),
              h('audio', { className: 'dsd-audio', src: mediaUrl, controls: true, preload: 'metadata', onError: () => setMediaError(true) }),
            )
          }
          if (kind === 'video') {
            if (mediaError) return mediaCard('video', t('doc.mediaFailed'))
            return h(
              'div',
              { className: 'dsd-media' },
              h('video', { className: 'dsd-video', src: mediaUrl, controls: true, preload: 'metadata', playsInline: true, onError: () => setMediaError(true) }),
              h('div', { className: 'dsd-media-note' }, t('doc.videoHint')),
            )
          }
          return h(
            'div',
            { className: 'dsd-filecard' },
            h('div', { className: 'dsd-media-badge' }, icon(fileKindIcon(activePath), 38)),
            h('div', { className: 'dsd-media-title' }, doc.name || basename(activePath)),
            h('div', { className: 'dsd-media-note' }, t('doc.unsupported')),
            h('div', { className: 'dsd-filecard-meta' }, meta),
            h(
              'div',
              { className: 'dsd-filecard-actions' },
              h('button', { className: 'dsd-btn', type: 'button', onClick: openExternal }, icon('external', 14), h('span', null, t('doc.openExternal'))),
              h('button', { className: 'dsd-btn', type: 'button', onClick: download }, icon('download', 14), h('span', null, t('doc.download'))),
            ),
          )
        }
        const textKind = kind === 'markdown' || kind === 'text'
        const textExternal = docReady && doc.external
        const textEncodingOk =
          !docReady || (typeof doc.content === 'string' && !doc.content.includes('\uFFFD') && !doc.content.includes('\u0000'))
        const textTooLarge = docReady && (Boolean(doc.truncated) || (Number.isFinite(doc.size) && doc.size > MAX_TEXT_EDIT_BYTES))
        const textEditable = docReady && textKind && activePath !== GUIDE_PATH && !textExternal && !textTooLarge && textEncodingOk
        const textEditButtonTitle = !docReady
          ? t('doc.editText')
          : activePath === GUIDE_PATH
            ? t('doc.editText')
            : textExternal
              ? t('doc.editExternal')
              : textTooLarge
                ? t('doc.editTextTooLarge')
                : !textEncodingOk
                  ? t('doc.editTextEncoding')
                  : t('doc.editText')
        return h(
          'div',
          { className: 'dsd-doc' },
          canRead
            ? h(
                'div',
                { className: 'dsd-readbar', 'data-empty': lastPosition ? 'false' : 'true' },
                icon('bookmark', 14),
                lastPosition
                  ? h(React.Fragment, null,
                      h('strong', { className: 'dsd-readbar-title' }, t('bookmarks.lastRead')),
                      h('span', { className: 'dsd-readbar-meta' }, t('bookmarks.lastReadAt', { percent: Math.round(lastPosition.ratio * 100), time: formatTime(lastPosition.updatedAt) })),
                      lastPosition.label ? h('span', { className: 'dsd-readbar-label' }, lastPosition.label) : null,
                    )
                  : h('span', { className: 'dsd-readbar-label' }, t('bookmarks.noLast')),
                h('span', { className: 'dsd-readbar-spacer' }),
                lastPosition
                  ? h(
                      'button',
                      { className: 'dsd-btn', type: 'button', 'data-primary': true, onClick: () => jumpToPosition(lastPosition) },
                      h('span', null, t('bookmarks.resume')),
                    )
                  : null,
                bookmarkable
                  ? h(
                      'button',
                      {
                        className: 'dsd-btn dsd-bookmark-toggle',
                        type: 'button',
                        'data-quiet': true,
                        'data-dsd-bookmark-toggle': 'true',
                        'data-active': bookmarksOpen ? 'true' : 'false',
                        title: t('bookmarks.open'),
                        'aria-label': t('bookmarks.open'),
                        onClick: () => setBookmarksOpen((previous) => !previous),
                      },
                      icon('bookmark', 15),
                      h('span', { className: 'dsd-bookmark-toggle-label' }, t('bookmarks.title')),
                      activeBookmarks.length > 0 ? h('span', { className: 'dsd-bookmark-count' }, activeBookmarks.length > 99 ? '99+' : String(activeBookmarks.length)) : null,
                    )
                  : null,
              )
            : null,
          h(
            'div',
            { className: 'dsd-doc-reader' },
            h(
              'div',
              { className: 'dsd-doc-scroll', ref: docScrollRef, onScroll: handleDocScroll },
              h(
                'div',
                { className: 'dsd-doc-inner', 'data-wide': canRead ? undefined : 'true' },
                h(
                  'div',
                  { className: 'dsd-doc-pathbar' },
                  icon(KIND_ICON[kind] || 'doc', 14),
                  h('span', { className: 'dsd-doc-path', title: activePath }, activePath),
                  pathButton('copy', t('action.copyPath'), () => copyText(activePath), false, t('bar.copy')),
                  pathButton('refresh', t('action.refreshContent'), reloadDoc, false, t('bar.reload')),
                  activePath !== GUIDE_PATH && !canRead ? pathButton('external', t('doc.openExternal'), openExternal, false, t('bar.open')) : null,
                  activePath !== GUIDE_PATH && !doc.external ? pathButton('download', t('doc.download'), download, false, t('bar.download')) : null,
                  activePath !== GUIDE_PATH && textKind
                    ? pathButton('edit', textEditButtonTitle, openTextEditor, false, t('bar.edit'), undefined, !textEditable)
                    : null,
                  pathButton(
                    immersive ? 'collapse' : 'expand',
                    immersive ? t('immersive.exit') : t('immersive.enter'),
                    toggleImmersive,
                    immersive,
                    t('bar.immersive'),
                    immersive,
                  ),
                ),
                doc.external ? h('div', { className: 'dsd-doc-note' }, t('doc.externalNote')) : null,
                doc.status === 'loading' || (doc.status === 'ready' && !docReady) ? h('div', { className: 'dsd-doc-loading' }, t('doc.loading')) : null,
                doc.status === 'error' && doc.path === activePath
                  ? h(
                      'div',
                      { className: 'dsd-doc-error' },
                      h('span', null, t('doc.failed', { reason: doc.error || 'unknown' })),
                      h(
                        'div',
                        { className: 'dsd-doc-error-actions' },
                        h(
                          'button',
                          { className: 'dsd-btn', type: 'button', onClick: reloadDoc },
                          icon('refresh', 13),
                          h('span', null, t('action.retry')),
                        ),
                        h(
                          'button',
                          { className: 'dsd-btn', type: 'button', onClick: () => removeItem(activePath) },
                          icon('trash', 13),
                          h('span', null, t('action.remove')),
                        ),
                      ),
                    )
                  : null,
                docReady ? renderReady() : null,
              ),
            ),
            bookmarkable ? renderBookmarkRail() : null,
          ),
          bookmarkable && bookmarksOpen ? renderBookmarksPanel() : null,
        )
      }

      const renderPickerRow = (file, index) => {
        const inLibrary = Boolean(library.items[file.path])
        const checked = picker.selected.has(file.path)
        return h(
          'div',
          { key: file.path, className: 'dsd-picker-slot', style: { top: `${index * PICKER_ROW_HEIGHT}px` } },
          h(
            'div',
            { className: 'dsd-picker-row', 'data-added': inLibrary ? 'true' : 'false' },
            h(
              'button',
              {
                className: 'dsd-picker-check',
                type: 'button',
                role: 'checkbox',
                'aria-checked': checked ? 'true' : 'false',
                'aria-label': file.name,
                disabled: inLibrary,
                onClick: () => togglePicked(file.path),
              },
              checked ? icon('check', 12) : null,
            ),
            h('span', { className: 'dsd-picker-kind', 'data-kind': file.kind || fileKind(file.path) }, fileKindChip(file.path)),
            h(
              'button',
              { className: 'dsd-picker-text', type: 'button', onClick: () => (inLibrary ? openPreview(file) : togglePicked(file.path)) },
              h('span', { className: 'dsd-picker-name' }, file.name),
              h('span', { className: 'dsd-picker-path', title: file.path }, `${file.rootTitle} / ${file.rel}`),
            ),
            h(
              'button',
              {
                className: 'dsd-picker-preview',
                type: 'button',
                title: t('picker.preview'),
                'aria-label': `${t('picker.preview')} ${file.name}`,
                onClick: () => openPreview(file),
              },
              icon('eye', 13),
            ),
            inLibrary ? h('span', { className: 'dsd-picker-added' }, t('picker.added')) : null,
            h('span', { className: 'dsd-picker-meta' }, `${formatTime(file.mtime)} · ${formatSize(file.size)}`),
          ),
        )
      }

      const renderPreview = () => {
        if (!previewFile) return null
        const kind = previewDoc.status === 'ready' ? previewDoc.kind : fileKind(previewFile.path)
        const inLibrary = Boolean(library.items[previewFile.path])
        const separatorIndex = Math.max(previewFile.path.lastIndexOf('\\'), previewFile.path.lastIndexOf('/'))
        const previewDir = separatorIndex > 0 ? previewFile.path.slice(0, separatorIndex) : ''
        const meta = [
          fileKindChip(previewFile.path),
          previewDoc.status === 'ready' && Number.isFinite(previewDoc.size) ? formatSize(previewDoc.size) : formatSize(previewFile.size),
          formatTime(previewFile.mtime),
        ].filter(Boolean).join(' · ')
        const renderPreviewBody = () => {
          if (previewDoc.status === 'loading' || previewDoc.status === 'idle') {
            return h('div', { className: 'dsd-picker-status' }, t('picker.previewLoading'))
          }
          if (previewDoc.status === 'error') {
            return h('div', { className: 'dsd-picker-status' }, t('picker.previewFailed', { reason: previewDoc.error || 'unknown' }))
          }
          if (previewDoc.status !== 'ready') return null
          if (kind === 'markdown') {
            return h(
              'div',
              { className: 'dsd-preview-scroll' },
              previewDoc.truncated ? h('div', { className: 'dsd-doc-note' }, t('doc.truncated')) : null,
              h('div', { className: 'dsd-doc-body' }, renderMarkdown(previewDoc.content, 'preview', previewDir)),
            )
          }
          if (kind === 'text') {
            return h(
              'div',
              { className: 'dsd-preview-scroll' },
              previewDoc.truncated ? h('div', { className: 'dsd-doc-note' }, t('doc.truncated')) : null,
              h('pre', { className: 'dsd-doc-text dsd-preview-text' }, previewDoc.content),
            )
          }
          if (kind === 'image') {
            return h(
              'div',
              { className: 'dsd-preview-media' },
              h('img', { className: 'dsd-preview-image', src: previewDoc.url, alt: previewFile.name, draggable: false }),
            )
          }
          if (kind === 'html' || kind === 'pdf') {
            return h('iframe', {
              className: 'dsd-preview-frame',
              src: previewDoc.url,
              title: previewFile.name,
              sandbox: kind === 'html' ? 'allow-scripts allow-popups allow-modals allow-downloads' : undefined,
              referrerPolicy: 'no-referrer',
            })
          }
          if (kind === 'audio') {
            return h(
              'div',
              { className: 'dsd-preview-media' },
              h('audio', { className: 'dsd-audio', src: previewDoc.url, controls: true, preload: 'metadata' }),
            )
          }
          if (kind === 'video') {
            return h(
              'div',
              { className: 'dsd-preview-media' },
              h('video', { className: 'dsd-video', src: previewDoc.url, controls: true, preload: 'metadata', playsInline: true }),
            )
          }
          return h('div', { className: 'dsd-picker-status' }, t('doc.unsupported'))
        }
        return h(
          'div',
          { className: 'dsd-preview', onPointerDown: (event) => { if (event.target === event.currentTarget) closePreview() } },
          h(
            'div',
            { className: 'dsd-preview-card', role: 'dialog', 'aria-modal': true, 'aria-label': t('picker.previewTitle') },
            h(
              'div',
              { className: 'dsd-preview-head' },
              h('span', { className: 'dsd-preview-icon' }, icon(fileKindIcon(previewFile.path), 16)),
              h(
                'div',
                { className: 'dsd-preview-heading' },
                h('strong', { className: 'dsd-preview-name', title: previewFile.path }, previewFile.name),
                h('span', { className: 'dsd-preview-meta' }, meta),
              ),
              h(
                'button',
                {
                  className: 'dsd-btn',
                  type: 'button',
                  'data-quiet': true,
                  onClick: closePreview,
                  title: t('action.close'),
                  'aria-label': t('action.close'),
                },
                icon('close', 14),
              ),
            ),
            h('div', { className: 'dsd-preview-body' }, renderPreviewBody()),
            h(
              'div',
              { className: 'dsd-preview-foot' },
              h('span', { className: 'dsd-preview-path', title: previewFile.path }, previewFile.path),
              h('span', { className: 'dsd-preview-only' }, t('picker.previewOnly')),
              h(
                'button',
                { className: 'dsd-btn', type: 'button', 'data-primary': true, disabled: inLibrary, onClick: addPreviewFile },
                icon('plus', 14),
                h('span', null, inLibrary ? t('picker.added') : t('picker.addThis')),
              ),
            ),
          ),
        )
      }

      const renderPicker = () => {
        const selectedCount = picker.selected.size
        const visibleAddable = pickerRows.filter((file) => !library.items[file.path])
        const allVisibleSelected = visibleAddable.length > 0 && visibleAddable.every((file) => picker.selected.has(file.path))
        const pickerViewRange = virtualRange(pickerRows.length, pickerView.top, pickerView.height, PICKER_ROW_HEIGHT, PICKER_OVERSCAN)
        return h(
          'div',
          { className: 'dsd-picker', onPointerDown: (event) => { if (event.target === event.currentTarget) closePicker() } },
          h(
            'div',
            { className: 'dsd-picker-card', role: 'dialog', 'aria-modal': true, 'aria-label': t('picker.title') },
            h(
              'div',
              { className: 'dsd-picker-head' },
              h('div', { className: 'dsd-picker-heading' }, h('h2', { className: 'dsd-picker-title' }, t('picker.title')), h('div', { className: 'dsd-picker-sub' }, t('picker.subtitle'))),
              h(
                'button',
                { className: 'dsd-btn', type: 'button', 'data-quiet': true, onClick: openPicker, title: t('action.refresh'), 'aria-label': t('action.refresh') },
                icon('refresh', 14),
              ),
              h(
                'button',
                { className: 'dsd-btn', type: 'button', 'data-quiet': true, onClick: closePicker, title: t('action.close'), 'aria-label': t('action.close') },
                icon('close', 14),
              ),
            ),
            h(
              'div',
              { className: 'dsd-picker-tools' },
              h(
                'div',
                { className: 'dsd-search', style: { flex: '1 1 200px' } },
                icon('search', 13),
                h('input', {
                  value: picker.query,
                  placeholder: t('picker.search'),
                  'aria-label': t('picker.search'),
                  spellCheck: false,
                  onChange: (event) => {
                    const value = event.currentTarget.value
                    setPicker((previous) => ({ ...previous, query: value }))
                  },
                }),
              ),
              h(
                'button',
                { className: 'dsd-btn', type: 'button', onClick: allVisibleSelected ? () => setPicker((previous) => ({ ...previous, selected: new Set() })) : selectAllVisible },
                h('span', null, allVisibleSelected ? t('action.clearSelection') : t('action.selectAll')),
              ),
            ),
            h(
              'div',
              { className: 'dsd-picker-filters' },
              [
                ['all', t('picker.filter.all')],
                ['doc', t('picker.filter.doc')],
                ['image', t('picker.filter.image')],
                ['html', t('picker.filter.html')],
                ['pdf', t('picker.filter.pdf')],
                ['media', t('picker.filter.media')],
                ['other', t('picker.filter.other')],
              ].map(([id, label]) =>
                h(
                  'button',
                  {
                    key: id,
                    className: 'dsd-filter',
                    type: 'button',
                    'data-active': picker.filter === id ? 'true' : 'false',
                    onClick: () => setPicker((previous) => ({ ...previous, filter: id })),
                  },
                  label,
                ),
              ),
            ),
            picker.staleHost ? h('div', { className: 'dsd-picker-warn' }, icon('refresh', 13), h('span', null, t('picker.staleHost'))) : null,
            h(
              'div',
              { className: 'dsd-picker-list', ref: pickerListRef, onScroll: onPickerScroll },
              picker.status === 'loading' ? h('div', { className: 'dsd-picker-status' }, t('picker.loading')) : null,
              picker.status === 'error'
                ? h(
                    'div',
                    { className: 'dsd-picker-status' },
                    h('div', null, t('picker.failed', { reason: picker.error || 'unknown' })),
                    h('button', { className: 'dsd-btn', type: 'button', onClick: openPicker, style: { marginTop: '10px' } }, h('span', null, t('action.retry'))),
                  )
                : null,
              picker.status === 'ready' && pickerRows.length === 0 ? h('div', { className: 'dsd-picker-status' }, t('picker.empty')) : null,
              picker.status === 'ready' && pickerRows.length > 0
                ? h(
                    'div',
                    { className: 'dsd-picker-virtual', style: { height: `${pickerRows.length * PICKER_ROW_HEIGHT}px` } },
                    pickerRows
                      .slice(pickerViewRange.start, pickerViewRange.end)
                      .map((file, offset) => renderPickerRow(file, pickerViewRange.start + offset)),
                  )
                : null,
            ),
            h(
              'div',
              { className: 'dsd-picker-foot' },
              h(
                'span',
                { className: 'dsd-picker-foot-meta' },
                t('picker.selected', { count: selectedCount }),
                picker.status === 'ready' ? ` · ${t('picker.roots', { count: picker.roots.length })}` : '',
                picker.partial ? ` · ${t('picker.partial')}` : '',
              ),
              h('button', { className: 'dsd-btn', type: 'button', onClick: closePicker }, h('span', null, t('action.cancel'))),
              h(
                'button',
                { className: 'dsd-btn', type: 'button', 'data-primary': true, disabled: selectedCount === 0, onClick: addSelected },
                icon('plus', 14),
                h('span', null, `${t('action.addSelected')}${selectedCount > 0 ? ` (${selectedCount})` : ''}`),
              ),
            ),
          ),
          previewFile ? renderPreview() : null,
        )
      }

      const folderTipFolder = folderTip ? library.folders[folderTip.id] || null : null
      const folderTipCounts = folderTipFolder
        ? {
            folders: Object.values(library.folders).filter((folder) => (folder.parentId ?? null) === folderTipFolder.id).length,
            files: Object.values(library.items).filter((item) => (item.folderId ?? null) === folderTipFolder.id).length,
          }
        : null
      const folderTipLeft = folderTip
        ? Number.isFinite(folderTip.left)
          ? folderTip.left
          : clamp(Number.isFinite(folderTip.entryLeft) ? folderTip.entryLeft : folderTip.x + 12, 8, window.innerWidth - 240)
        : 0
      const folderTipBelow = folderTip ? (Number.isFinite(folderTip.entryBottom) ? folderTip.entryBottom + 8 : folderTip.y + 18) : 0
      const folderTipAbove = folderTip ? (Number.isFinite(folderTip.entryTop) ? folderTip.entryTop - 68 : folderTip.y - 52) : 0
      const folderTipTop = folderTip
        ? Number.isFinite(folderTip.top)
          ? folderTip.top
          : clamp(folderTipBelow > window.innerHeight - 76 ? folderTipAbove : folderTipBelow, 8, window.innerHeight - 76)
        : 0
      const dragHintEntry = drag && dropFolder ? allEntries.find((entry) => entry.kind === 'folder' && entry.id === dropFolder) || null : null
      const dragHintGroup = drag ? dragRef.current?.group || [] : []
      const dragHintText = dragHintGroup.length === 1 && dragHintGroup[0].kind === 'folder' ? t('drag.hintFolder') : t('drag.hintGroup')
      const draggedKeys = drag && drag.items ? new Set(Object.keys(drag.items)) : new Set()
      const slotHasVisibleEntry = (slot) =>
        Boolean(slot) && entries.some((entry) => {
          if (draggedKeys.has(entryKey(entry))) return false
          if (!Number.isFinite(entry.x) || !Number.isFinite(entry.y)) return false
          const entrySlot = positionSlot(entry.x, entry.y, columns, cellW, cellH)
          return Boolean(entrySlot && entrySlot.index === slot.index)
        })
      const showInsertCaret = Boolean(
        drag &&
        dropSlot &&
        dropSlot.col > 0 &&
        slotHasVisibleEntry(slotPosition(dropSlot.index - 1, columns, cellW, cellH)) &&
        slotHasVisibleEntry(slotPosition(dropSlot.index, columns, cellW, cellH)),
      )
      const debugGridOriginX = PAD - (cellW - ICON_W) / 2
      const debugGridOriginY = PAD - (cellH - ICON_H) / 2
      const docMenuHighlighted = Boolean(
        activePath &&
        docMenu &&
        Number.isInteger(docMenu.position.blockIndex) &&
        (lineHighlights[activePath] || []).includes(docMenu.position.blockIndex),
      )

      return h(
        'div',
        { className: 'dsd-panel', ref: panelRef, 'data-immersive': immersive ? 'true' : 'false' },
        h(
          'div',
          { className: 'dsd-tabbar' },
          h('div', { className: 'dsd-tabs' }, [renderTab('home'), ...library.openTabs.map((path) => renderTab(path))]),
          h(
            'div',
            { className: 'dsd-tabbar-actions' },
            h(
              'button',
              { className: 'dsd-btn', type: 'button', 'data-primary': true, onClick: openPicker, title: t('action.add') },
              icon('plus', 14),
              h('span', null, t('action.add')),
            ),
          ),
        ),
        activePath && activeItem ? renderDoc() : renderHome(),
        imageFull && activePath && activeKind === 'image' && docReady ? renderImageFull() : null,
        imageEdit.open ? renderImageEditor() : textEdit.open ? renderTextEditor() : null,
        immersive
          ? h(
              'button',
              {
                className: 'dsd-immersive-exit',
                type: 'button',
                title: t('immersive.exit'),
                'aria-label': t('immersive.exit'),
                onClick: exitImmersive,
              },
              icon('collapse', 14),
              h('span', null, t('immersive.exitLabel')),
            )
          : null,
        picker.open ? renderPicker() : null,
        docMenu && activePath
          ? h(
              'div',
              { className: 'dsd-menu dsd-doc-context-menu', style: { left: `${docMenu.x}px`, top: `${docMenu.y}px` }, role: 'menu' },
              h('div', { className: 'dsd-menu-title' }, docMenu.position.label || t('bookmarks.noLabel')),
              h(
                'button',
                {
                  className: 'dsd-menu-item',
                  type: 'button',
                  role: 'menuitem',
                  onClick: () => {
                    bookmarkStore.addBookmark(activePath, docMenu.position)
                    flashBlock(docMenu.position)
                    showToast(t('bookmarks.added'))
                    setDocMenu(null)
                  },
                },
                icon('bookmark', 14),
                h('span', null, t('doc.addBookmark')),
              ),
              h(
                'button',
                {
                  className: 'dsd-menu-item',
                  type: 'button',
                  role: 'menuitem',
                  onClick: () => {
                    const path = activePath
                    const blockIndex = docMenu.position.blockIndex
                    setLineHighlights((previous) => {
                      const current = previous[path] || []
                      const next = current.includes(blockIndex)
                        ? current.filter((index) => index !== blockIndex)
                        : [...current, blockIndex].sort((left, right) => left - right)
                      const map = { ...previous }
                      if (next.length > 0) map[path] = next
                      else delete map[path]
                      saveLineHighlights(map)
                      return map
                    })
                    setDocMenu(null)
                  },
                },
                icon('highlight', 14),
                h('span', null, docMenuHighlighted ? t('doc.unhighlightLine') : t('doc.highlightLine')),
              ),
            )
          : null,
        menuBulk
          ? h(
              'div',
              { className: 'dsd-menu', style: { left: `${menu.x}px`, top: `${menu.y}px` }, role: 'menu' },
              h('div', { className: 'dsd-menu-title' }, t('selection.count', { count: selectedEntries.length })),
              h('div', { className: 'dsd-menu-heading' }, t('menu.moveSelected', { count: selectedEntries.length })),
              bulkMoveFolders.length === 0
                ? h('div', { className: 'dsd-menu-hint' }, t('menu.moveHint'))
                : bulkMoveFolders.map((folder) =>
                    h(
                      'button',
                      {
                        key: folder.up ? 'up' : folder.id || 'root',
                        className: 'dsd-menu-item',
                        type: 'button',
                        role: 'menuitem',
                        onClick: () => moveSelection(folder.id),
                      },
                      icon(folder.up ? 'back' : 'folder', 14),
                      h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, folder.name),
                    ),
                  ),
              h('div', { className: 'dsd-menu-sep' }),
              h(
                'button',
                { className: 'dsd-menu-item', type: 'button', role: 'menuitem', 'data-danger': true, onClick: () => deleteSelection() },
                icon('trash', 14),
                h('span', null, t('action.removeSelected', { count: selectedEntries.length })),
              ),
              h('div', { className: 'dsd-menu-sep' }),
              h(
                'button',
                {
                  className: 'dsd-menu-item',
                  type: 'button',
                  role: 'menuitem',
                  onClick: () => {
                    setSelected(new Set())
                    setMenu(null)
                  },
                },
                icon('close', 14),
                h('span', null, t('action.deselect')),
              ),
            )
          : menu && contextEntry
          ? h(
              'div',
              { className: 'dsd-menu', style: { left: `${menu.x}px`, top: `${menu.y}px` }, role: 'menu' },
              h('div', { className: 'dsd-menu-title', title: contextEntry.name }, contextEntry.name),
              h(
                'button',
                { className: 'dsd-menu-item', type: 'button', role: 'menuitem', onClick: () => openEntry(contextEntry) },
                icon(contextEntry.kind === 'folder' ? 'folder' : fileKindIcon(contextEntry.path), 14),
                h('span', null, t('action.open')),
              ),
              h(
                'button',
                { className: 'dsd-menu-item', type: 'button', role: 'menuitem', onClick: () => startRename(contextEntry) },
                icon('file-plus', 14),
                h('span', null, t('action.rename')),
              ),
              contextEntry.kind === 'file'
                ? h(
                    'button',
                    { className: 'dsd-menu-item', type: 'button', role: 'menuitem', onClick: () => copyText(contextEntry.path) },
                    icon('copy', 14),
                    h('span', null, t('action.copyPath')),
                  )
                : null,
              h('div', { className: 'dsd-menu-sep' }),
              h('div', { className: 'dsd-menu-heading' }, t('menu.separator')),
              menuFolders.length === 0
                ? h('div', { className: 'dsd-menu-hint' }, t('menu.moveHint'))
                : menuFolders.map((folder) =>
                    h(
                      'button',
                      {
                        key: folder.up ? 'up' : folder.id || 'root',
                        className: 'dsd-menu-item',
                        type: 'button',
                        role: 'menuitem',
                        onClick: () => moveEntry(contextEntry, folder.id),
                      },
                      icon(folder.up ? 'back' : 'folder', 14),
                      h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, folder.name),
                    ),
                  ),
              h('div', { className: 'dsd-menu-sep' }),
              contextEntry.kind === 'file'
                ? h(
                    'button',
                    { className: 'dsd-menu-item', type: 'button', role: 'menuitem', 'data-danger': true, onClick: () => removeItem(contextEntry.path) },
                    icon('trash', 14),
                    h('span', null, t('action.remove')),
                  )
                : h(
                    React.Fragment,
                    null,
                    h(
                      'button',
                      { className: 'dsd-menu-item', type: 'button', role: 'menuitem', 'data-danger': true, onClick: () => requestDissolveFolder(contextEntry) },
                      icon('folder', 14),
                      h('span', null, t('action.dissolveFolder')),
                    ),
                    h(
                      'button',
                      { className: 'dsd-menu-item', type: 'button', role: 'menuitem', 'data-danger': true, onClick: () => requestDeleteFolder(contextEntry) },
                      icon('trash', 14),
                      h('span', null, t('action.deleteFolder')),
                    ),
                  ),
            )
          : null,
        confirmState
          ? h(
              'div',
              { className: 'dsd-modal' },
              h(
                'div',
                { className: 'dsd-modal-card' },
                h('h3', { className: 'dsd-modal-title' }, confirmState.title),
                h('p', { className: 'dsd-modal-text' }, confirmState.message),
                h(
                  'div',
                  { className: 'dsd-modal-actions' },
                  h('button', { className: 'dsd-btn', type: 'button', onClick: () => setConfirmState(null) }, h('span', null, t('confirm.cancel'))),
                  h('button', { className: 'dsd-btn', type: 'button', 'data-danger': true, onClick: () => confirmState.onConfirm() }, h('span', null, confirmState.confirmLabel || t('confirm.delete'))),
                ),
              ),
            )
          : null,
        toast ? h('div', { className: 'dsd-toast' }, toast) : null,
        folderTipFolder && folderTipCounts
          ? h(
              'div',
              {
                className: 'dsd-folder-tip',
                style: {
                  left: `${folderTipLeft}px`,
                  top: `${folderTipTop}px`,
                },
              },
              h('strong', null, folderTipFolder.name),
              h('span', null, t('folder.tip', folderTipCounts)),
            )
          : null,
      )
    }

    /* ---------------------------------------------------------------- apply */

    return {
      inject: ['slots'],
      apply(ctx) {
        const disposers = []
        const locale = (() => {
          try {
            return ctx.get('locale', false)
          } catch {
            return undefined
          }
        })()
        if (locale && typeof locale.register === 'function') {
          ctx.effect(() => {
            try {
              return locale.register(NS, { zh: ZH, en: EN })
            } catch {
              return () => {}
            }
          })
          try {
            const bound = locale.bind ? locale.bind(NS) : undefined
            if (typeof bound === 'function') translate = bound
          } catch {
            translate = undefined
          }
        }

        ctx.effect(() => {
          const style = document.createElement('style')
          style.dataset.plugin = 'dsh-docdesk'
          style.textContent = CSS
          document.head.appendChild(style)
          return () => style.remove()
        })

        let layout
        try {
          layout = ctx.get('layout', false)
        } catch {
          layout = undefined
        }
        const toggleSidebar = () => {
          try {
            ;(layout || ctx.get('layout', false))?.toggleSidebar?.()
          } catch {
            /* layout may not be mounted in this composition */
          }
        }
        const SidebarToggleEntry = () => h(SidebarToggle, { toggleSidebar })
        const PanelPageEntry = () => h(PanelPage, { toggleHostSidebar: toggleSidebar })

        disposers.push(
          ctx.slots.inject('sidebar.panellist', () =>
            ctx.slots.register(
              {
                name: 'sidebar.panellist',
                id: PANEL_ID,
                order: 5,
                label: () => t('panel.title'),
              },
              PanelIcon,
            ),
          ),
        )
        disposers.push(
          ctx.slots.inject('main', () =>
            ctx.slots.register(
              {
                name: 'main',
                key: PANEL_ID,
              },
              PanelPageEntry,
            ),
          ),
        )
        disposers.push(
          ctx.slots.inject('shell.overlay', () =>
            ctx.slots.register(
              {
                name: 'shell.overlay',
                id: 'docdesk-sidebar-toggle',
                order: 50,
              },
              SidebarToggleEntry,
            ),
          ),
        )
        disposers.push(
          ctx.slots.inject('deliverables.file.actions', () =>
            ctx.slots.register(
              {
                name: 'deliverables.file.actions',
                id: 'docdesk-add-to-library',
                order: 20,
              },
              FileAction,
            ),
          ),
        )

        ctx.effect(() => () => {
          for (const dispose of disposers.splice(0)) {
            try {
              dispose()
            } catch {
              /* ignore */
            }
          }
        })
      },
    }
  },
})
