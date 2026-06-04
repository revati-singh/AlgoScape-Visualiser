import React, { useMemo } from 'react';

// Simple token-based C++ syntax highlighter (no external deps)
const KEYWORDS = new Set([
  'auto','bool','break','case','char','class','const','continue',
  'default','delete','do','double','else','enum','explicit','extern',
  'false','float','for','friend','goto','if','inline','int','long',
  'namespace','new','nullptr','operator','private','protected','public',
  'return','short','signed','sizeof','static','struct','switch','template',
  'this','true','typedef','typename','union','unsigned','using','virtual',
  'void','volatile','while','include','define',
]);

const COLORS = {
  keyword:   'hsl(265,70%,72%)',
  type:      'hsl(199,89%,60%)',
  string:    'hsl(43,90%,62%)',
  comment:   'hsl(220,10%,48%)',
  number:    'hsl(160,60%,55%)',
  preproc:   'hsl(0,65%,65%)',
  function:  'hsl(199,70%,72%)',
  punct:     'hsl(220,10%,60%)',
  plain:     'hsl(220,15%,85%)',
};

function tokenize(code) {
  const tokens = [];
  let i = 0;

  while (i < code.length) {
    // Line comment
    if (code[i] === '/' && code[i+1] === '/') {
      let j = i;
      while (j < code.length && code[j] !== '\n') j++;
      tokens.push({ type: 'comment', value: code.slice(i, j) });
      i = j;
      continue;
    }
    // Block comment
    if (code[i] === '/' && code[i+1] === '*') {
      let j = i + 2;
      while (j < code.length - 1 && !(code[j] === '*' && code[j+1] === '/')) j++;
      j += 2;
      tokens.push({ type: 'comment', value: code.slice(i, j) });
      i = j;
      continue;
    }
    // String literal
    if (code[i] === '"') {
      let j = i + 1;
      while (j < code.length && !(code[j] === '"' && code[j-1] !== '\\')) j++;
      j++;
      tokens.push({ type: 'string', value: code.slice(i, j) });
      i = j;
      continue;
    }
    // Preprocessor (#include, #define)
    if (code[i] === '#') {
      let j = i;
      while (j < code.length && code[j] !== '\n') j++;
      tokens.push({ type: 'preproc', value: code.slice(i, j) });
      i = j;
      continue;
    }
    // Number
    if (/[0-9]/.test(code[i])) {
      let j = i;
      while (j < code.length && /[0-9a-fA-FxX._]/.test(code[j])) j++;
      tokens.push({ type: 'number', value: code.slice(i, j) });
      i = j;
      continue;
    }
    // Identifier / keyword
    if (/[a-zA-Z_]/.test(code[i])) {
      let j = i;
      while (j < code.length && /[a-zA-Z0-9_]/.test(code[j])) j++;
      const word = code.slice(i, j);
      // peek: function call?
      let k = j; while (k < code.length && code[k] === ' ') k++;
      const isCall = code[k] === '(';
      if (KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', value: word });
      } else if (isCall) {
        tokens.push({ type: 'function', value: word });
      } else {
        tokens.push({ type: 'plain', value: word });
      }
      i = j;
      continue;
    }
    // Punctuation / operators
    if (/[{}()\[\];,.<>!=+\-*\/&|^~%?:]/.test(code[i])) {
      tokens.push({ type: 'punct', value: code[i] });
      i++;
      continue;
    }
    // Whitespace / newlines — preserve as-is
    tokens.push({ type: 'plain', value: code[i] });
    i++;
  }
  return tokens;
}

export default function CppHighlight({ code }) {
  const tokens = useMemo(() => tokenize(code), [code]);

  return (
    <>
      {tokens.map((tok, idx) => (
        <span key={idx} style={{ color: COLORS[tok.type] ?? COLORS.plain }}>
          {tok.value}
        </span>
      ))}
    </>
  );
}