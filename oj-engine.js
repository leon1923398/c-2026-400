/**
 * =========================================================================
 * 类洛谷 (Luogu-Style) C语言在线编译与评测引擎
 * 默认驱动：Wandbox 真实 GCC C 编译器（支持标准 C11 / C99 与 -lm 数学库，原生 CORS）
 * 支持：自定义输入自测、多测试点实时评测、AC/WA/CE/RE/TLE/UKE 判定与得分统计
 * =========================================================================
 */
(function (global) {
  const OJ_SETTINGS_KEY = 'c_quiz_2026_oj_settings_v1';

  const DEFAULT_SETTINGS = {
    apiUrl: 'https://wandbox.org/api/compile.json',
    compiler: 'gcc-head-c',
    stdFlag: '-std=c11',
    timeoutMs: 12000
  };

  function getSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(OJ_SETTINGS_KEY) || '{}');
      return Object.assign({}, DEFAULT_SETTINGS, saved);
    } catch (e) {
      return Object.assign({}, DEFAULT_SETTINGS);
    }
  }

  function saveSettings(partial) {
    const merged = Object.assign(getSettings(), partial);
    try {
      localStorage.setItem(OJ_SETTINGS_KEY, JSON.stringify(merged));
    } catch (e) {}
    return merged;
  }

  /**
   * 洛谷标准输出归一化：
   * 忽略 \r、忽略每行行末多余空格、忽略文末多余空行
   */
  function normalizeOutput(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .split('\n')
      .map(line => line.replace(/[ \t]+$/g, ''))
      .join('\n')
      .replace(/\n+$/g, '');
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * 调用 Wandbox GCC 编译器运行单次输入（内置 HTTP 429 限流自动退避重试）
   */
  async function compileAndRun(code, stdinText, retryCount = 0) {
    const cfg = getSettings();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), cfg.timeoutMs);
    const t0 = performance.now();

    try {
      const payload = {
        code: code,
        compiler: cfg.compiler || 'gcc-head-c',
        stdin: stdinText || '',
        'compiler-option-raw': `${cfg.stdFlag || '-std=c11'}\n-O2\n-lm`
      };

      const resp = await fetch(cfg.apiUrl || DEFAULT_SETTINGS.apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      const elapsedMs = Math.max(1, Math.round(performance.now() - t0));

      if (resp.status === 429 && retryCount < 3) {
        clearTimeout(timer);
        await sleep(1800 * (retryCount + 1));
        return compileAndRun(code, stdinText, retryCount + 1);
      }

      if (!resp.ok) {
        return {
          status: 'UKE',
          elapsedMs,
          compilerError: '',
          stdout: '',
          stderr: `编译服务返回 HTTP ${resp.status}，请稍后重试或检查网络。`
        };
      }

      const data = await resp.json();
      const exitStatus = String(data.status ?? '');
      const signal = String(data.signal || '');
      const compilerError = String(data.compiler_error || data.compiler_message || '');
      const stdout = String(data.program_output || '');
      const stderr = String(data.program_error || '');

      // 判断编译错误 (CE)：有编译器错误输出且没有程序运行输出且退出码非 0
      const hasHardCompileError =
        compilerError &&
        exitStatus !== '0' &&
        !signal &&
        stdout === '' &&
        stderr === '' &&
        (/error:/i.test(compilerError) || /undefined reference/i.test(compilerError) || /ld returned/i.test(compilerError));

      if (hasHardCompileError) {
        return {
          status: 'CE',
          elapsedMs,
          compilerError,
          stdout: '',
          stderr: ''
        };
      }

      // 判断超时 (TLE)
      if (/kill|xcpu|alrm/i.test(signal)) {
        return {
          status: 'TLE',
          elapsedMs,
          compilerError,
          stdout,
          stderr: stderr || `程序运行超时（Signal: ${signal}）`
        };
      }

      // 判断运行时错误 (RE)
      if (signal || (exitStatus !== '' && exitStatus !== '0')) {
        return {
          status: 'RE',
          elapsedMs,
          compilerError,
          stdout,
          stderr: stderr || `程序异常退出（Exit Code: ${exitStatus}${signal ? ', Signal: ' + signal : ''}）`
        };
      }

      return {
        status: 'OK',
        elapsedMs,
        compilerError,
        stdout,
        stderr
      };
    } catch (err) {
      const elapsedMs = Math.max(1, Math.round(performance.now() - t0));
      if (err && err.name === 'AbortError') {
        return {
          status: 'TLE',
          elapsedMs,
          compilerError: '',
          stdout: '',
          stderr: '请求或程序执行超过时间限制（可能存在死循环或网络超时）。'
        };
      }
      return {
        status: 'UKE',
        elapsedMs,
        compilerError: '',
        stdout: '',
        stderr: `无法连接在线 GCC 编译服务（${err ? err.message : '网络异常'}）。请确认已联网，或在设置中配置可用的编译 API。`
      };
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * 类洛谷多测试点评测
   * onUpdate(caseIndex, caseResult, allResults)
   */
  async function judgeProblem(problem, code, onUpdate) {
    const cases = problem.testCases || [];
    const results = cases.map((tc, idx) => ({
      index: idx + 1,
      status: 'PENDING',
      elapsedMs: 0,
      input: tc.input,
      expected: tc.output,
      actual: '',
      stderr: '',
      compilerError: ''
    }));

    let compileErrorMsg = '';
    let acCount = 0;

    for (let i = 0; i < cases.length; i++) {
      if (i > 0) await sleep(250);
      results[i].status = 'JUDGING';
      if (onUpdate) onUpdate(i, results[i], results);

      const res = await compileAndRun(code, cases[i].input);
      results[i].elapsedMs = res.elapsedMs;
      results[i].actual = res.stdout;
      results[i].stderr = res.stderr;
      results[i].compilerError = res.compilerError;

      if (res.status === 'CE') {
        compileErrorMsg = res.compilerError;
        for (let k = i; k < cases.length; k++) {
          results[k].status = 'CE';
          results[k].compilerError = compileErrorMsg;
        }
        if (onUpdate) onUpdate(i, results[i], results);
        break;
      }

      if (res.status === 'TLE' || res.status === 'RE' || res.status === 'UKE') {
        results[i].status = res.status;
        if (onUpdate) onUpdate(i, results[i], results);
        if (res.status === 'UKE') {
          for (let k = i + 1; k < cases.length; k++) {
            results[k].status = 'UKE';
            results[k].stderr = res.stderr;
          }
          if (onUpdate) onUpdate(i, results[i], results);
          break;
        }
        continue;
      }

      // 比较输出
      const normActual = normalizeOutput(res.stdout);
      const normExpected = normalizeOutput(cases[i].output);
      if (normActual === normExpected) {
        results[i].status = 'AC';
        acCount++;
      } else {
        results[i].status = 'WA';
      }
      if (onUpdate) onUpdate(i, results[i], results);
    }

    const total = cases.length || 1;
    const score = compileErrorMsg ? 0 : Math.round((acCount / total) * 100);
    let overall = 'Unaccepted';
    if (compileErrorMsg) {
      overall = 'Compile Error';
    } else if (acCount === total) {
      overall = 'Accepted';
    } else if (results.every(r => r.status === 'UKE')) {
      overall = 'Unknown Error';
    }

    return {
      overall,
      score,
      acCount,
      total,
      compileErrorMsg,
      results
    };
  }

  // 洛谷标准状态色系配置
  const VERDICT_META = {
    AC:      { label: 'AC',  full: 'Accepted',            bg: 'bg-[#52c41a]', text: 'text-white', border: 'border-[#52c41a]' },
    WA:      { label: 'WA',  full: 'Wrong Answer',        bg: 'bg-[#e74c3c]', text: 'text-white', border: 'border-[#e74c3c]' },
    CE:      { label: 'CE',  full: 'Compile Error',       bg: 'bg-[#fadb14]', text: 'text-slate-900', border: 'border-[#eab308]' },
    RE:      { label: 'RE',  full: 'Runtime Error',       bg: 'bg-[#9d3dcf]', text: 'text-white', border: 'border-[#9d3dcf]' },
    TLE:     { label: 'TLE', full: 'Time Limit Exceeded', bg: 'bg-[#052242]', text: 'text-white', border: 'border-[#052242]' },
    UKE:     { label: 'UKE', full: 'Unknown Error',       bg: 'bg-[#0e1d69]', text: 'text-white', border: 'border-[#0e1d69]' },
    JUDGING: { label: '...', full: 'Judging',             bg: 'bg-sky-500 animate-pulse', text: 'text-white', border: 'border-sky-500' },
    PENDING: { label: 'WAIT', full: 'Waiting',            bg: 'bg-slate-200 dark:bg-slate-700', text: 'text-slate-500 dark:text-slate-300', border: 'border-slate-300 dark:border-slate-600' }
  };

  global.LuoguOJ = {
    getSettings,
    saveSettings,
    normalizeOutput,
    compileAndRun,
    judgeProblem,
    VERDICT_META
  };
})(window);
