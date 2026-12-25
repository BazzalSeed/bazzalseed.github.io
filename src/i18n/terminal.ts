import type { Locale } from './config';

// Output strings for the drop-down terminal. Commands themselves stay English.
const en = {
  label: 'Terminal', close: 'close', input: 'Terminal command', placeholder: 'type help',
  open: 'Open terminal', nudge: '>_ open',
  hi: 'Hi, I’m Seed. Thanks for stopping by.\nTap a command below, or type help to look around.',
  help: [
    ['whoami', 'the short version'], ['neofetch', 'the portrait version'], ['ls <section>', 'list what is in it'],
    ['cat <company>', 'what I did there'], ['tail -f career.log', 'replay it from the start'],
    ['open <section>', 'jump down the page'], ['cd ~', 'back to the homepage'], ['theme', 'flip the lights'],
  ],
  helpTail: 'On a keyboard: ` opens this anywhere, Tab completes, ↑ recalls.\nSome commands aren’t listed.',
  facts: { role: 'role', host: 'host', uptime: 'uptime', kernel: 'kernel', shell: 'shell', theme: 'theme' },
  since: 'since', kernel: 'first principles', shell: 'physics → infra',
  noCompany: 'no such company. Try:', noSection: 'no such section. Try:',
  waiting: 'waiting for new events…', opening: 'opening', done: 'done',
  podcast: 'Venture Vibes, co-hosted with Hansen Liang (on a break)',
  hire: 'Permission denied: Seed just started at Moment.\nFor anything else, try: open contact',
  sudo: 'You are not in the sudoers file. This incident will be reported to Seed.',
  rm: 'Nice try. Everything here is replicated three times.',
  editor: 'Let’s not start that here.',
  notFound: 'command not found:', notFoundTail: 'Type help to see what works.',
};
export type TermStrings = typeof en;
const zh: TermStrings = {
  label: '终端', close: '关闭', input: '终端命令', placeholder: '输入 help',
  open: '打开终端', nudge: '>_ 打开',
  hi: '你好，我是 Seed，欢迎来逛逛。\n点下面的命令，或输入 help 看看能做什么。',
  help: [
    ['whoami', '一句话介绍'], ['neofetch', '带头像的介绍'], ['ls <section>', '列出该部分内容'],
    ['cat <company>', '我在那里做了什么'], ['tail -f career.log', '从头回放职业经历'],
    ['open <section>', '跳转到对应部分'], ['cd ~', '回到首页'], ['theme', '切换明暗主题'],
  ],
  helpTail: '使用键盘时：按 ` 随时打开，Tab 补全，↑ 查看历史。\n还有一些命令没写在这里。',
  facts: { role: '职位', host: '公司', uptime: '运行', kernel: '内核', shell: '外壳', theme: '主题' },
  since: '始于', kernel: '第一性原理', shell: '物理 → 基础设施',
  noCompany: '没有这家公司。试试：', noSection: '没有这个部分。试试：',
  waiting: '等待新事件…', opening: '正在打开', done: '完成',
  podcast: 'Venture Vibes，联合主持：Hansen Liang（暂停更新）',
  hire: '权限不足：Seed 刚刚加入 Moment。\n其他事情，试试：open contact',
  sudo: '你不在 sudoers 名单中。此事将上报给 Seed。',
  rm: '想得美。这里的数据都有三副本。',
  editor: '这个话题还是别在这里开始了。',
  notFound: '找不到命令：', notFoundTail: '输入 help 查看可用命令。',
};
export const TERM: Record<Locale, TermStrings> = { en, zh };
