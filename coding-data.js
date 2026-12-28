/**
 * =========================================================================
 * 《C语言程序设计》（苏小红、赵玲玲、孙志岗、王宇颖等编著，高等教育出版社）
 * 期末重点复习：C语言编程题库（类洛谷 OJ 风格，共 19 题 P1001 ~ P1019）
 * 全覆盖截图中的所有例题、习题与核心算法思想
 * =========================================================================
 */
window.RAW_CODING_PROBLEMS = [
  {
    pid: "P1001",
    title: "一元二次方程求根",
    source: "教材例5.4",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "从键盘输入一元二次方程 ax² + bx + c = 0 的三个系数 a, b, c（保证 a ≠ 0，浮点数），计算并输出方程的实根。\n- 若判别式 Δ = b² - 4ac > 0，按从大到小顺序输出两个实根（保留 2 位小数，中间用一个空格隔开）；\n- 若 |Δ| < 1e-6，输出一个实根（保留 2 位小数）；\n- 若 Δ < 0，输出 No real root。",
    inputFormat: "一行三个浮点数 a, b, c，以空格分隔。",
    outputFormat: "按题目要求输出实根（保留 2 位小数）或 No real root。",
    sampleInput: "1 -3 2",
    sampleOutput: "2.00 1.00",
    hint: "使用 math.h 中的 sqrt() 和 fabs() 函数。注意当 a < 0 时，(-b + sqrt(d)) / (2*a) 与 (-b - sqrt(d)) / (2*a) 需确保大的在前输出。",
    starterCode: `#include <stdio.h>
#include <math.h>

int main() {
    double a, b, c;
    scanf("%lf %lf %lf", &a, &b, &c);
    // 请在此编写你的代码
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>
#include <math.h>

int main() {
    double a, b, c, d, x1, x2;
    scanf("%lf %lf %lf", &a, &b, &c);
    d = b * b - 4 * a * c;
    if (fabs(d) < 1e-6) {
        double r = -b / (2 * a);
        if (fabs(r) < 1e-9) r = 0.0;
        printf("%.2f\\n", r);
    } else if (d > 0) {
        x1 = (-b + sqrt(d)) / (2 * a);
        x2 = (-b - sqrt(d)) / (2 * a);
        if (x1 < x2) { double t = x1; x1 = x2; x2 = t; }
        printf("%.2f %.2f\\n", x1, x2);
    } else {
        printf("No real root\\n");
    }
    return 0;
}`,
    testCases: [
      { input: "1 -3 2\n", output: "2.00 1.00" },
      { input: "1 2 1\n", output: "-1.00" },
      { input: "1 1 5\n", output: "No real root" },
      { input: "2 -5 2\n", output: "2.00 0.50" },
      { input: "-1 3 -2\n", output: "2.00 1.00" }
    ]
  },
  {
    pid: "P1002",
    title: "简易四则运算计算器",
    source: "教材例5.5",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "编写一个简易四则运算计算器：输入两个浮点数 a, b 和一个运算符 op（'+'、'-'、'*'、'/' 之一），根据运算符计算结果并保留 2 位小数输出。\n特别地，当进行除法运算且除数 b 的绝对值小于 1e-7 时，输出 Divided by zero!；若运算符非法，输出 Invalid operator!。",
    inputFormat: "一行，格式为：a op b（中间用空格分隔，例如 12.5 * 4）。",
    outputFormat: "运算结果（保留 2 位小数），或对应的错误提示。",
    sampleInput: "12.5 * 4",
    sampleOutput: "50.00",
    hint: "使用 scanf(\"%lf %c %lf\", &a, &op, &b) 读入，注意 %c 前加空格可跳过空白字符。使用 switch(op) 处理各分支并记得写 break。",
    starterCode: `#include <stdio.h>
#include <math.h>

int main() {
    double a, b;
    char op;
    scanf("%lf %c %lf", &a, &op, &b);
    // 使用 switch 语句完成四则运算
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>
#include <math.h>

int main() {
    double a, b;
    char op;
    scanf("%lf %c %lf", &a, &op, &b);
    switch (op) {
        case '+': printf("%.2f\\n", a + b); break;
        case '-': printf("%.2f\\n", a - b); break;
        case '*': printf("%.2f\\n", a * b); break;
        case '/':
            if (fabs(b) < 1e-7) printf("Divided by zero!\\n");
            else printf("%.2f\\n", a / b);
            break;
        default:
            printf("Invalid operator!\\n");
    }
    return 0;
}`,
    testCases: [
      { input: "12.5 * 4\n", output: "50.00" },
      { input: "10 / 4\n", output: "2.50" },
      { input: "8 / 0\n", output: "Divided by zero!" },
      { input: "7.5 - 10\n", output: "-2.50" },
      { input: "5 % 2\n", output: "Invalid operator!" }
    ]
  },
  {
    pid: "P1003",
    title: "闰年判断",
    source: "教材例5.7",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "输入一个正整数表示年份 year，判断它是否为闰年。若是闰年输出 Yes，否则输出 No。\n闰年条件：能被 4 整除但不能被 100 整除，或者能被 400 整除。",
    inputFormat: "一行一个正整数 year（1 ≤ year ≤ 9999）。",
    outputFormat: "Yes 或 No。",
    sampleInput: "2024",
    sampleOutput: "Yes",
    hint: "逻辑表达式：(year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)。注意 1900 不是闰年而 2000 是闰年。",
    starterCode: `#include <stdio.h>

int main() {
    int year;
    scanf("%d", &year);
    // 请在此编写代码
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int year;
    scanf("%d", &year);
    if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
        printf("Yes\\n");
    else
        printf("No\\n");
    return 0;
}`,
    testCases: [
      { input: "2024\n", output: "Yes" },
      { input: "1900\n", output: "No" },
      { input: "2000\n", output: "Yes" },
      { input: "2026\n", output: "No" },
      { input: "2400\n", output: "Yes" }
    ]
  },
  {
    pid: "P1004",
    title: "字符分类判断",
    source: "教材例5.8",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "从键盘输入一行字符串（可能包含空格，长度不超过 200），分别统计其中英文字母、数字字符、空格以及其他字符的个数。",
    inputFormat: "一行字符串（不包含换行符本身）。",
    outputFormat: "一行四个整数，依次为：英文字母数 数字数 空格数 其他字符数，以空格分隔。",
    sampleInput: "Hello C 2026!",
    sampleOutput: "6 4 2 1",
    hint: "可用 fgets(s, sizeof(s), stdin) 读入整行（记得过滤末尾的 '\\n' 和 '\\r'），再用 if-else if 按 ASCII 码范围分类统计。",
    starterCode: `#include <stdio.h>

int main() {
    char s[256];
    fgets(s, sizeof(s), stdin);
    // 请统计字母、数字、空格及其他字符个数
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    char s[256];
    int letter = 0, digit = 0, space = 0, other = 0;
    if (!fgets(s, sizeof(s), stdin)) return 0;
    for (int i = 0; s[i] != '\\0'; i++) {
        if (s[i] == '\\n' || s[i] == '\\r') continue;
        if ((s[i] >= 'a' && s[i] <= 'z') || (s[i] >= 'A' && s[i] <= 'Z')) letter++;
        else if (s[i] >= '0' && s[i] <= '9') digit++;
        else if (s[i] == ' ') space++;
        else other++;
    }
    printf("%d %d %d %d\\n", letter, digit, space, other);
    return 0;
}`,
    testCases: [
      { input: "Hello C 2026!\n", output: "6 4 2 1" },
      { input: "123456\n", output: "0 6 0 0" },
      { input: "   aZ\n", output: "2 0 3 0" },
      { input: "@#$%^\n", output: "0 0 0 5" },
      { input: "C language 100%\n", output: "9 3 2 1" }
    ]
  },
  {
    pid: "P1005",
    title: "1到n的平方和立方",
    source: "教材习题6.4",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "编程计算并输出 1 到 n 之间所有整数的平方和立方。每行输出一个数的：原数、平方、立方，中间用单个空格隔开。",
    inputFormat: "一个正整数 n（1 ≤ n ≤ 100）。",
    outputFormat: "共 n 行，第 i 行输出 i、i²、i³，用空格分隔。",
    sampleInput: "3",
    sampleOutput: "1 1 1\n2 4 8\n3 9 27",
    hint: "使用 for 循环从 1 到 n，每行输出 printf(\"%d %d %d\\n\", i, i*i, i*i*i);。",
    starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    // 请在此编写循环代码
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        printf("%d %d %d\\n", i, i * i, i * i * i);
    }
    return 0;
}`,
    testCases: [
      { input: "3\n", output: "1 1 1\n2 4 8\n3 9 27" },
      { input: "1\n", output: "1 1 1" },
      { input: "5\n", output: "1 1 1\n2 4 8\n3 9 27\n4 16 64\n5 25 125" },
      { input: "2\n", output: "1 1 1\n2 4 8" },
      { input: "4\n", output: "1 1 1\n2 4 8\n3 9 27\n4 16 64" }
    ]
  },
  {
    pid: "P1006",
    title: "阶乘累加和上限问题",
    source: "教材习题6.11",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "编程计算满足 1! + 2! + 3! + ... + m! < n 的最大正整数 m（其中 n > 1）。",
    inputFormat: "一个正整数 n（2 ≤ n ≤ 1000000000）。",
    outputFormat: "一个整数，表示满足条件的最大 m。",
    sampleInput: "100",
    sampleOutput: "4",
    hint: "用 long long 保存阶乘 term 和累加和 sum，每次迭代 term *= m; sum += term;，当 sum >= n 时退出，答案即为 m - 1。",
    starterCode: `#include <stdio.h>

int main() {
    long long n;
    scanf("%lld", &n);
    // 请计算满足 1!+2!+...+m! < n 的最大 m
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    long long n, term = 1, sum = 0;
    int m = 0;
    scanf("%lld", &n);
    while (1) {
        m++;
        term *= m;
        if (sum + term >= n) {
            printf("%d\\n", m - 1);
            break;
        }
        sum += term;
    }
    return 0;
}`,
    testCases: [
      { input: "100\n", output: "4" },
      { input: "2\n", output: "1" },
      { input: "10\n", output: "3" },
      { input: "1000\n", output: "6" },
      { input: "100000\n", output: "8" }
    ]
  },
  {
    pid: "P1007",
    title: "遇负数或0停止累加",
    source: "教材习题6.12",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "从键盘连续输入若干整数，将其中的正数累加求和；一旦遇到负数或 0，立即停止输入与累加（使用 break），并输出已累加的正数之和。",
    inputFormat: "一行若干个整数，以空格分隔，保证存在负数或 0 作为结束标志。",
    outputFormat: "一个整数，表示遇负数或 0 之前的所有正数之和。",
    sampleInput: "10 20 -5 30 40 0",
    sampleOutput: "30",
    hint: "使用 while (scanf(\"%d\", &x) == 1) 循环读入，若 x <= 0 则 break。",
    starterCode: `#include <stdio.h>

int main() {
    int x, sum = 0;
    // 请使用循环与 break 完成
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int x, sum = 0;
    while (scanf("%d", &x) == 1) {
        if (x <= 0) break;
        sum += x;
    }
    printf("%d\\n", sum);
    return 0;
}`,
    testCases: [
      { input: "10 20 -5 30 40 0\n", output: "30" },
      { input: "0 100 200\n", output: "0" },
      { input: "-1 5 6\n", output: "0" },
      { input: "1 2 3 4 5 0\n", output: "15" },
      { input: "100 200 300 -99 500\n", output: "600" }
    ]
  },
  {
    pid: "P1008",
    title: "忽略负数累加正数",
    source: "教材习题6.13",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "从键盘连续输入若干整数，以 0 作为输入结束标志。请忽略其中的负数（使用 continue 跳过），只累加所有正数并输出它们的和。",
    inputFormat: "一行若干个整数，以空格分隔，以 0 结束。",
    outputFormat: "一个整数，表示所有正数之和。",
    sampleInput: "10 -5 20 -3 8 0",
    sampleOutput: "38",
    hint: "读到 0 时退出循环；读到负数时用 continue 跳过本次累加。",
    starterCode: `#include <stdio.h>

int main() {
    int x, sum = 0;
    // 请使用 continue 跳过负数，遇 0 结束
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int x, sum = 0;
    while (scanf("%d", &x) == 1 && x != 0) {
        if (x < 0) continue;
        sum += x;
    }
    printf("%d\\n", sum);
    return 0;
}`,
    testCases: [
      { input: "10 -5 20 -3 8 0\n", output: "38" },
      { input: "-1 -2 -3 0\n", output: "0" },
      { input: "0\n", output: "0" },
      { input: "5 -10 15 -20 25 0\n", output: "45" },
      { input: "-100 99 -1 1 0\n", output: "100" }
    ]
  },
  {
    pid: "P1009",
    title: "函数封装：组合数计算",
    source: "教材习题7.1",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "请编写一个求阶乘的自定义函数 long long fact(int n)，并在 main 函数中调用它计算组合数 C(n, k) = n! / (k! * (n - k)!)。\n保证 0 ≤ k ≤ n ≤ 20。",
    inputFormat: "一行两个整数 n 和 k（0 ≤ k ≤ n ≤ 20）。",
    outputFormat: "一个整数，表示组合数 C(n, k) 的值。",
    sampleInput: "5 2",
    sampleOutput: "10",
    hint: "20! = 2432902008176640000，在 long long 范围内（最大约 9.22×10¹⁸）。记得 0! = 1。",
    starterCode: `#include <stdio.h>

long long fact(int n) {
    // 请实现阶乘函数
    
}

int main() {
    int n, k;
    scanf("%d %d", &n, &k);
    printf("%lld\\n", fact(n) / (fact(k) * fact(n - k)));
    return 0;
}`,
    solutionCode: `#include <stdio.h>

long long fact(int n) {
    long long res = 1;
    for (int i = 2; i <= n; i++) res *= i;
    return res;
}

int main() {
    int n, k;
    scanf("%d %d", &n, &k);
    printf("%lld\\n", fact(n) / (fact(k) * fact(n - k)));
    return 0;
}`,
    testCases: [
      { input: "5 2\n", output: "10" },
      { input: "6 0\n", output: "1" },
      { input: "6 6\n", output: "1" },
      { input: "10 3\n", output: "120" },
      { input: "20 10\n", output: "184756" }
    ]
  },
  {
    pid: "P1010",
    title: "素数探求任务：偶数分解为两素数之和",
    source: "教材习题7.12 任务3",
    difficulty: "普及-",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "哥德巴赫猜想指出：任一大于 2 的偶数都可写成两个素数之和。\n请编写自定义函数 int isPrime(int x) 判断 x 是否为素数，输入一个大于 2 的偶数 n（4 ≤ n ≤ 100000），找到第一个（即较小的素数 p 最小的）分解方案 n = p + q（p ≤ q），按格式 n=p+q 输出。",
    inputFormat: "一个大于 2 的偶数 n（4 ≤ n ≤ 100000）。",
    outputFormat: "按格式 n=p+q 输出（无多余空格）。",
    sampleInput: "10",
    sampleOutput: "10=3+7",
    hint: "从 i = 2 遍历到 n / 2，首次遇到 isPrime(i) && isPrime(n - i) 时输出并 break 即可。",
    starterCode: `#include <stdio.h>

int isPrime(int x) {
    // 请实现素数判断函数
    
}

int main() {
    int n;
    scanf("%d", &n);
    // 请寻找最小的 p 使得 n = p + q
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int isPrime(int x) {
    if (x < 2) return 0;
    for (int i = 2; i * i <= x; i++) {
        if (x % i == 0) return 0;
    }
    return 1;
}

int main() {
    int n;
    scanf("%d", &n);
    for (int p = 2; p <= n / 2; p++) {
        if (isPrime(p) && isPrime(n - p)) {
            printf("%d=%d+%d\\n", n, p, n - p);
            break;
        }
    }
    return 0;
}`,
    testCases: [
      { input: "10\n", output: "10=3+7" },
      { input: "4\n", output: "4=2+2" },
      { input: "20\n", output: "20=3+17" },
      { input: "100\n", output: "100=3+97" },
      { input: "1000\n", output: "1000=3+997" }
    ]
  },
  {
    pid: "P1011",
    title: "字符串回文判断",
    source: "教材例10.8",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "输入一个不含空格的字符串（长度不超过 100），使用字符数组或指针判断它是否为回文字符串（正读与反读完全相同，区分大小写）。若是输出 Yes，否则输出 No。",
    inputFormat: "一行一个不含空格的字符串。",
    outputFormat: "Yes 或 No。",
    sampleInput: "abcdcba",
    sampleOutput: "Yes",
    hint: "可用双指针 p = s 和 q = s + strlen(s) - 1 向中间靠拢逐字符比较。",
    starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char s[105];
    scanf("%s", s);
    // 请使用下标或指针判断回文
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>
#include <string.h>

int main() {
    char s[105];
    scanf("%s", s);
    int l = 0, r = (int)strlen(s) - 1, ok = 1;
    while (l < r) {
        if (s[l] != s[r]) { ok = 0; break; }
        l++; r--;
    }
    printf("%s\\n", ok ? "Yes" : "No");
    return 0;
}`,
    testCases: [
      { input: "abcdcba\n", output: "Yes" },
      { input: "hello\n", output: "No" },
      { input: "a\n", output: "Yes" },
      { input: "Abba\n", output: "No" },
      { input: "123321\n", output: "Yes" }
    ]
  },
  {
    pid: "P1012",
    title: "数组的最大值、最小值与平均值",
    source: "算法思想·数组",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "输入一个正整数 n（1 ≤ n ≤ 1000）以及 n 个整数存入数组，编程求出这 n 个整数的最大值、最小值以及平均值（平均值保留 2 位小数）。",
    inputFormat: "第一行一个正整数 n；第二行 n 个整数，以空格分隔。",
    outputFormat: "一行三个数：最大值 最小值 平均值（保留 2 位小数），以空格分隔。",
    sampleInput: "5\n12 7 25 9 18",
    sampleOutput: "25 7 14.20",
    hint: "先读入第一个元素初始化 max = min = a[0]，不要把 max 初始化为 0（否则全是负数时会出错！）。计算平均值时注意转为 double。",
    starterCode: `#include <stdio.h>

int main() {
    int n, a[1005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    // 请计算最大值、最小值与平均值
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int n, a[1005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int mx = a[0], mn = a[0];
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > mx) mx = a[i];
        if (a[i] < mn) mn = a[i];
        sum += a[i];
    }
    printf("%d %d %.2f\\n", mx, mn, (double)sum / n);
    return 0;
}`,
    testCases: [
      { input: "5\n12 7 25 9 18\n", output: "25 7 14.20" },
      { input: "3\n-10 -5 -20\n", output: "-5 -20 -11.67" },
      { input: "1\n42\n", output: "42 42 42.00" },
      { input: "4\n10 25 15 21\n", output: "25 10 17.75" },
      { input: "6\n0 0 0 0 0 0\n", output: "0 0 0.00" }
    ]
  },
  {
    pid: "P1013",
    title: "数组排序（顺序与逆序）",
    source: "算法思想·排序",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "输入 n（1 ≤ n ≤ 1000）、排序方向标志 order（0 表示升序/顺序，1 表示降序/逆序），以及 n 个整数。使用冒泡排序或选择排序将数组排好序后输出。",
    inputFormat: "第一行两个整数 n 和 order（0 为升序，1 为降序）；第二行 n 个整数。",
    outputFormat: "一行 n 个排好序的整数，相邻两数用一个空格隔开。",
    sampleInput: "5 1\n3 9 1 7 5",
    sampleOutput: "9 7 5 3 1",
    hint: "冒泡排序或选择排序均可，仅需根据 order 切换比较符号（order == 0 时 a[j] > a[j+1] 交换；order == 1 时 a[j] < a[j+1] 交换）。",
    starterCode: `#include <stdio.h>

int main() {
    int n, order, a[1005];
    scanf("%d %d", &n, &order);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    // 请实现排序（支持升序与降序）
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int n, order, a[1005];
    scanf("%d %d", &n, &order);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            int needSwap = (order == 0) ? (a[j] > a[j + 1]) : (a[j] < a[j + 1]);
            if (needSwap) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            }
        }
    }
    for (int i = 0; i < n; i++) {
        if (i) printf(" ");
        printf("%d", a[i]);
    }
    printf("\\n");
    return 0;
}`,
    testCases: [
      { input: "5 1\n3 9 1 7 5\n", output: "9 7 5 3 1" },
      { input: "5 0\n3 9 1 7 5\n", output: "1 3 5 7 9" },
      { input: "1 0\n88\n", output: "88" },
      { input: "6 0\n-3 5 -3 0 2 5\n", output: "-3 -3 0 2 5 5" },
      { input: "4 1\n10 20 30 40\n", output: "40 30 20 10" }
    ]
  },
  {
    pid: "P1014",
    title: "数组元素查找",
    source: "算法思想·查找",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "给定一个包含 n（1 ≤ n ≤ 1000）个整数的数组和一个目标值 key，查找 key 在数组中首次出现的下标（下标从 0 开始）。若数组中不存在 key，输出 -1。",
    inputFormat: "第一行两个整数 n 和 key；第二行 n 个整数。",
    outputFormat: "一个整数，表示 key 首次出现的下标，未找到输出 -1。",
    sampleInput: "6 15\n4 9 15 22 15 30",
    sampleOutput: "2",
    hint: "顺序查找：遍历数组，首次遇到 a[i] == key 时记录下标并立即 break。若数组有序也可思考二分查找。",
    starterCode: `#include <stdio.h>

int main() {
    int n, key, a[1005];
    scanf("%d %d", &n, &key);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    // 请实现查找算法
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int n, key, a[1005];
    scanf("%d %d", &n, &key);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int pos = -1;
    for (int i = 0; i < n; i++) {
        if (a[i] == key) { pos = i; break; }
    }
    printf("%d\\n", pos);
    return 0;
}`,
    testCases: [
      { input: "6 15\n4 9 15 22 15 30\n", output: "2" },
      { input: "5 99\n1 2 3 4 5\n", output: "-1" },
      { input: "4 4\n4 4 4 4\n", output: "0" },
      { input: "5 -7\n3 0 -2 8 -7\n", output: "4" },
      { input: "1 10\n10\n", output: "0" }
    ]
  },
  {
    pid: "P1015",
    title: "区间素数统计与输出",
    source: "算法思想·素数",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "输入两个正整数 a 和 b（1 ≤ a ≤ b ≤ 10000），找出闭区间 [a, b] 内的所有素数，第一行输出所有素数（以空格分隔，若无素数则输出 None），第二行输出素数的个数。",
    inputFormat: "一行两个正整数 a 和 b。",
    outputFormat: "第一行输出区间内所有素数（空格分隔，无则输出 None）；第二行输出素数个数。",
    sampleInput: "10 20",
    sampleOutput: "11 13 17 19\n4",
    hint: "特别注意 1 不是素数，2 是最小的素数！试除法只需枚举到 i * i <= x。",
    starterCode: `#include <stdio.h>

int isPrime(int x) {
    if (x < 2) return 0;
    for (int i = 2; i * i <= x; i++)
        if (x % i == 0) return 0;
    return 1;
}

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    // 请输出区间 [a, b] 内的所有素数及个数
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int isPrime(int x) {
    if (x < 2) return 0;
    for (int i = 2; i * i <= x; i++)
        if (x % i == 0) return 0;
    return 1;
}

int main() {
    int a, b, cnt = 0;
    scanf("%d %d", &a, &b);
    for (int x = a; x <= b; x++) {
        if (isPrime(x)) {
            if (cnt) printf(" ");
            printf("%d", x);
            cnt++;
        }
    }
    if (cnt == 0) printf("None");
    printf("\\n%d\\n", cnt);
    return 0;
}`,
    testCases: [
      { input: "10 20\n", output: "11 13 17 19\n4" },
      { input: "1 10\n", output: "2 3 5 7\n4" },
      { input: "24 28\n", output: "None\n0" },
      { input: "2 2\n", output: "2\n1" },
      { input: "1 1\n", output: "None\n0" }
    ]
  },
  {
    pid: "P1016",
    title: "寻找完数",
    source: "算法思想·完数",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "一个正整数如果恰好等于它的所有真因子（即除它本身以外的所有正因数）之和，则称该数为“完数”。例如 6 = 1 + 2 + 3，28 = 1 + 2 + 4 + 7 + 14。\n输入正整数 n（1 ≤ n ≤ 10000），从小到大输出 [1, n] 内的所有完数，每行一个；若范围内无完数，输出 None。",
    inputFormat: "一个正整数 n（1 ≤ n ≤ 10000）。",
    outputFormat: "每行输出一个完数；若无完数输出 None。",
    sampleInput: "100",
    sampleOutput: "6\n28",
    hint: "对每个数 x，累加所有满足 x % i == 0 的 i（1 ≤ i ≤ x / 2），判断是否等于 x。",
    starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    // 请输出 [1, n] 内的所有完数
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int n, found = 0;
    scanf("%d", &n);
    for (int x = 2; x <= n; x++) {
        int sum = 1;
        for (int i = 2; i * i <= x; i++) {
            if (x % i == 0) {
                sum += i;
                if (i != x / i) sum += x / i;
            }
        }
        if (sum == x) {
            printf("%d\\n", x);
            found = 1;
        }
    }
    if (!found) printf("None\\n");
    return 0;
}`,
    testCases: [
      { input: "100\n", output: "6\n28" },
      { input: "5\n", output: "None" },
      { input: "500\n", output: "6\n28\n496" },
      { input: "10000\n", output: "6\n28\n496\n8128" },
      { input: "6\n", output: "6" }
    ]
  },
  {
    pid: "P1017",
    title: "水仙花数",
    source: "算法思想·水仙花数",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "“水仙花数”是指一个 3 位数，其各位数字的立方和等于该数本身。例如 153 = 1³ + 5³ + 3³。\n输入两个三位正整数 m 和 n（100 ≤ m ≤ n ≤ 999），从小到大输出 [m, n] 范围内的所有水仙花数，以空格分隔；若没有则输出 None。",
    inputFormat: "一行两个整数 m 和 n（100 ≤ m ≤ n ≤ 999）。",
    outputFormat: "一行输出区间内所有水仙花数（以空格分隔），若无则输出 None。",
    sampleInput: "100 400",
    sampleOutput: "153 370 371",
    hint: "百位 a = x / 100，十位 b = x / 10 % 10，个位 c = x % 10，判断 a*a*a + b*b*b + c*c*c == x。",
    starterCode: `#include <stdio.h>

int main() {
    int m, n;
    scanf("%d %d", &m, &n);
    // 请输出区间 [m, n] 内的所有水仙花数
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int m, n, cnt = 0;
    scanf("%d %d", &m, &n);
    for (int x = m; x <= n; x++) {
        int a = x / 100, b = x / 10 % 10, c = x % 10;
        if (a * a * a + b * b * b + c * c * c == x) {
            if (cnt) printf(" ");
            printf("%d", x);
            cnt++;
        }
    }
    if (!cnt) printf("None");
    printf("\\n");
    return 0;
}`,
    testCases: [
      { input: "100 400\n", output: "153 370 371" },
      { input: "100 999\n", output: "153 370 371 407" },
      { input: "200 300\n", output: "None" },
      { input: "400 500\n", output: "407" },
      { input: "153 153\n", output: "153" }
    ]
  },
  {
    pid: "P1018",
    title: "回文数判断",
    source: "算法思想·回文数",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "输入一个非负整数 n（0 ≤ n ≤ 2000000000），判断它是否为回文数（从左向右读和从右向左读完全相同）。若是输出 Yes，否则输出 No。",
    inputFormat: "一个非负整数 n。",
    outputFormat: "Yes 或 No。",
    sampleInput: "12321",
    sampleOutput: "Yes",
    hint: "用 long long rev = 0; while (t > 0) { rev = rev * 10 + t % 10; t /= 10; } 重构逆序数并与原数 n 比较（使用 long long 防止逆序溢出 int）。",
    starterCode: `#include <stdio.h>

int main() {
    long long n;
    scanf("%lld", &n);
    // 请判断 n 是否为回文数
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    long long n, t, rev = 0;
    scanf("%lld", &n);
    t = n;
    while (t > 0) {
        rev = rev * 10 + t % 10;
        t /= 10;
    }
    printf("%s\\n", rev == n ? "Yes" : "No");
    return 0;
}`,
    testCases: [
      { input: "12321\n", output: "Yes" },
      { input: "12345\n", output: "No" },
      { input: "0\n", output: "Yes" },
      { input: "1221\n", output: "Yes" },
      { input: "1230\n", output: "No" }
    ]
  },
  {
    pid: "P1019",
    title: "最大公约数与最小公倍数",
    source: "算法思想·GCD与LCM",
    difficulty: "入门",
    timeLimit: "1000ms",
    memoryLimit: "128MB",
    description: "输入两个正整数 a 和 b（1 ≤ a, b ≤ 100000），求它们的最大公约数（GCD）和最小公倍数（LCM）。\n提示：既可以使用穷举法（从 min(a,b) 向下找最大公约数，从 max(a,b) 向上找最小公倍数），也可以使用更高效的辗转相除法。",
    inputFormat: "一行两个正整数 a 和 b，以空格分隔。",
    outputFormat: "一行两个整数，依次为最大公约数和最小公倍数，以空格分隔。",
    sampleInput: "48 18",
    sampleOutput: "6 144",
    hint: "注意最小公倍数可能超过 int 范围，建议用 long long，并先除后乘：lcm = (long long)a / gcd * b。",
    starterCode: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    // 可用穷举法或辗转相除法求 GCD 和 LCM
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    int x = a, y = b;
    while (y != 0) {
        int r = x % y;
        x = y;
        y = r;
    }
    long long lcm = (long long)a / x * b;
    printf("%d %lld\\n", x, lcm);
    return 0;
}`,
    testCases: [
      { input: "48 18\n", output: "6 144" },
      { input: "7 13\n", output: "1 91" },
      { input: "12 12\n", output: "12 12" },
      { input: "100 25\n", output: "25 100" },
      { input: "99991 99989\n", output: "1 9998000099" }
    ]
  }
];
