import { useEffect, useRef, useState } from 'react';
import SystemStatsPanel from './SystemStatsPanel';

interface IdleScanSceneProps {
  active: boolean;
  onContinue: () => void;
}

interface Token {
  text: string;
  color: string;
}

type CodeLine = Token[];

// VS Code Dark+ -ish token colors
const KEYWORD = '#c586c0';
const FUNC = '#dcdcaa';
const STRING = '#ce9178';
const COMMENT = '#6a9955';
const NUMBER = '#b5cea8';
const VAR = '#9cdcfe';
const PLAIN = '#d4d4d4';

const kw = (text: string): Token => ({ text, color: KEYWORD });
const fn = (text: string): Token => ({ text, color: FUNC });
const str = (text: string): Token => ({ text, color: STRING });
const cm = (text: string): Token => ({ text, color: COMMENT });
const num = (text: string): Token => ({ text, color: NUMBER });
const v = (text: string): Token => ({ text, color: VAR });
const p = (text: string): Token => ({ text, color: PLAIN });

// Fake pseudo-code, written in Chinese, styled like a hacking/investigation script
const CODE_LINES: CodeLine[] = [
  [kw('def '), fn('扫描端口'), p('('), v('目标地址'), p('):')],
  [p('    '), v('连接'), p(' = '), fn('尝试连接'), p('('), str('"192.168.1.1"'), p(', '), num('8080'), p(')')],
  [p('    '), kw('if '), v('连接'), p('.'), fn('状态'), p(' == '), str('"成功"'), p(':')],
  [p('        '), fn('破解密码'), p('('), v('用户名'), p('='), str('"admin"'), p(')')],
  [p('    '), cm('# 正在绕过防火墙...')],
  [kw('class '), fn('入侵模块'), p(':')],
  [p('    '), kw('def '), fn('获取权限'), p('(self):')],
  [p('        '), kw('try'), p(':')],
  [p('            '), fn('执行'), p('('), str('"sudo su root"'), p(')')],
  [p('        '), kw('except '), v('异常'), kw(' as '), v('e'), p(':')],
  [p('            '), fn('打印'), p('('), str('"权限获取失败,重试中..."'), p(')')],
  [fn('提取数据'), p('('), str('"case_files.db"'), p(')')],
  [v('数据包'), p(' = '), fn('抓包'), p('('), v('网卡'), p('='), str('"eth0"'), p(')')],
  [cm('# 交叉比对嫌疑人档案...')],
  [fn('上传'), p('('), str('"trace.dll"'), p(', '), v('目标服务器'), p(')')],
  [v('令牌'), p(' = '), fn('伪造身份验证'), p('('), v('用户'), p(')')],
  [kw('return '), v('访问令牌')],
  [cm('# 正在提取加密档案...')],
];

const MAX_VISIBLE_LINES = 14;
const CHAR_INTERVAL_MS = 24;
const LINE_PAUSE_MS = 200;

function lineLength(line: CodeLine): number {
  return line.reduce((sum, t) => sum + t.text.length, 0);
}

function sliceLine(line: CodeLine, chars: number): CodeLine {
  const result: CodeLine = [];
  let remaining = chars;
  for (const token of line) {
    if (remaining <= 0) break;
    if (token.text.length <= remaining) {
      result.push(token);
      remaining -= token.text.length;
    } else {
      result.push({ text: token.text.slice(0, remaining), color: token.color });
      remaining = 0;
    }
  }
  return result;
}

function shuffled<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const IdleScanScene = ({ active, onContinue }: IdleScanSceneProps) => {
  const [lines, setLines] = useState<CodeLine[]>([]);
  const [typedLine, setTypedLine] = useState<CodeLine>([]);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!active) {
      setLines([]);
      setTypedLine([]);
      return;
    }

    let queue = shuffled(CODE_LINES);
    let queueIndex = 0;
    let charIndex = 0;

    const typeNextChar = () => {
      if (queueIndex >= queue.length) {
        queue = shuffled(CODE_LINES);
        queueIndex = 0;
      }
      const line = queue[queueIndex];
      const fullLength = lineLength(line);

      if (charIndex < fullLength) {
        charIndex++;
        setTypedLine(sliceLine(line, charIndex));
        timeoutRef.current = setTimeout(typeNextChar, CHAR_INTERVAL_MS);
      } else {
        setLines(prev => [...prev, line].slice(-MAX_VISIBLE_LINES));
        setTypedLine([]);
        queueIndex++;
        charIndex = 0;
        timeoutRef.current = setTimeout(typeNextChar, LINE_PAUSE_MS);
      }
    };

    timeoutRef.current = setTimeout(typeNextChar, LINE_PAUSE_MS);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-40 overflow-hidden" style={{ background: '#000000' }}>
      <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-20 md:pr-64 font-mono text-sm md:text-base leading-relaxed">
        {lines.map((line, i) => (
          <div key={i} style={{ whiteSpace: 'pre' }}>
            {line.map((token, j) => (
              <span key={j} style={{ color: token.color }}>{token.text}</span>
            ))}
          </div>
        ))}
        <div style={{ whiteSpace: 'pre' }}>
          {typedLine.map((token, j) => (
            <span key={j} style={{ color: token.color }}>{token.text}</span>
          ))}
          <span className="cursor" style={{ background: '#d4d4d4' }} />
        </div>
      </div>

      <SystemStatsPanel />

      <div className="absolute bottom-12 left-0 w-full px-4 text-center">
        <button
          type="button"
          onClick={onContinue}
          className="blink-text font-bold border border-blue-400/40 px-4 py-2"
          style={{ color: '#569cd6' }}
        >
          <span className="hidden md:inline">PRESS ENTER TO SKIP</span>
          <span className="md:hidden">TAP TO CONTINUE</span>
        </button>
      </div>
    </div>
  );
};

export default IdleScanScene;
