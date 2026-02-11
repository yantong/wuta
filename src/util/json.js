function repairAndParsePartialJson(str) {
  if (!str || typeof str !== 'string') {
    return null;
  }

  str = str.trim();
  if (!str) {
    return null;
  }

  let result = str;
  const stack = [];
  let inString = false;
  let stringChar = '';
  let escapeNext = false;

  for (let i = 0; i < result.length; i++) {
    const char = result[i];

    if (escapeNext) {
      escapeNext = false;
      continue;
    }

    if (inString) {
      if (char === '\\') {
        escapeNext = true;
      } else if (char === stringChar) {
        inString = false;
      }
    } else {
      if (char === '"' || char === "'") {
        inString = true;
        stringChar = char;
      } else if (char === '{' || char === '[') {
        stack.push(char);
      } else if (char === '}' || char === ']') {
        const expected = char === '}' ? '{' : '[';
        if (stack[stack.length - 1] === expected) {
          stack.pop();
        }
      }
    }
  }

  if (inString) {
    result += stringChar;
  }

  while (stack.length > 0) {
    const last = stack.pop();
    if (last === '{') {
      result += '}';
    } else if (last === '[') {
      result += ']';
    }
  }

  result = result.replace(/,(\s*[}\]])/g, '$1');

  try {
    return JSON.parse(result);
  } catch (e) {
    return null;
  }
}

export { repairAndParsePartialJson };
