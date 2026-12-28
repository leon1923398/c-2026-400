/**
 * =========================================================================
 * 《C语言程序设计》（苏小红、赵玲玲、孙志岗、王宇颖等编著，高等教育出版社）
 * 期末重点复习：程序分析题题库（共 18 题）
 * 覆盖：例5.4/5.5/5.7/5.8/10.8、习题6.4/6.11/6.12/6.13/7.1/7.12任务3
 * 以及 数组最值均值、排序、查找、素数、完数、水仙花数、回文数、最大公约数与最小公倍数
 * =========================================================================
 */
window.RAW_ANALYSIS_QUESTIONS = [
  {
    id: 1,
    tag: "教材例5.4 · 选择分支",
    title: "一元二次方程判别式分支分析",
    stem: "阅读以下程序，当从键盘输入 1 -3 2 时，程序的输出结果是什么？",
    code: `#include <stdio.h>
#include <math.h>
int main() {
    double a, b, c, disc, p, q;
    scanf("%lf %lf %lf", &a, &b, &c);
    disc = b * b - 4 * a * c;
    if (disc < 0) {
        printf("No real root\\n");
    } else {
        p = -b / (2 * a);
        q = sqrt(disc) / (2 * a);
        if (fabs(disc) < 1e-6)
            printf("x1=x2=%.2f\\n", p);
        else
            printf("x1=%.2f,x2=%.2f\\n", p + q, p - q);
    }
    return 0;
}`,
    inputHint: "1 -3 2",
    answer: "x1=2.00,x2=1.00",
    acceptAnswers: ["x1=2.00,x2=1.00", "x1=2.00, x2=1.00"],
    explanation: "【逐行追踪】a=1, b=-3, c=2，判别式 disc = (-3)² - 4×1×2 = 9 - 8 = 1 > 0。进入 else 分支：p = 3/2 = 1.5，q = sqrt(1)/2 = 0.5。因为 fabs(1) 不小于 1e-6，输出 p+q=2.00 和 p-q=1.00，保留两位小数得 x1=2.00,x2=1.00。"
  },
  {
    id: 2,
    tag: "教材例5.5 · switch分支",
    title: "switch 简易计算器与 break 穿透陷阱",
    stem: "阅读以下程序，注意观察 case 分支中的 break 语句。当输入 6+2 时，输出结果是什么？",
    code: `#include <stdio.h>
int main() {
    int a, b;
    char op;
    scanf("%d%c%d", &a, &op, &b);
    switch (op) {
        case '+': printf("%d ", a + b);
        case '-': printf("%d ", a - b); break;
        case '*': printf("%d ", a * b); break;
        default:  printf("Err");
    }
    return 0;
}`,
    inputHint: "6+2",
    answer: "8 4",
    acceptAnswers: ["8 4", "8 4 "],
    explanation: "【考点解析】a=6, op='+', b=2。匹配 case '+' 输出 8 和空格后，由于该分支缺少 break 语句，程序继续“穿透”执行 case '-'，输出 6-2=4 后遇到 break 才跳出 switch。最终输出 8 4。"
  },
  {
    id: 3,
    tag: "教材例5.7 · 逻辑运算",
    title: "闰年判断与逻辑运算符优先级",
    stem: "阅读以下程序，写出最终的输出结果（每个数之间用空格隔开）：",
    code: `#include <stdio.h>
int isLeap(int y) {
    return (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0);
}
int main() {
    int years[3] = {1900, 2000, 2024};
    int i;
    for (i = 0; i < 3; i++) {
        printf("%d ", isLeap(years[i]));
    }
    return 0;
}`,
    inputHint: "无输入",
    answer: "0 1 1",
    acceptAnswers: ["0 1 1", "0 1 1 "],
    explanation: "【逐行追踪】1900 能被 100 整除但不能被 400 整除，不是闰年（返回 0）；2000 能被 400 整除，是闰年（返回 1）；2024 能被 4 整除且不能被 100 整除，是闰年（返回 1）。故输出 0 1 1。"
  },
  {
    id: 4,
    tag: "教材例5.8 · 字符分类",
    title: "字符分类与 ASCII 码区间判断",
    stem: "阅读以下程序，运行后的输出结果是什么？",
    code: `#include <stdio.h>
int main() {
    char s[] = "Ab3!";
    int i, upper = 0, lower = 0, digit = 0, other = 0;
    for (i = 0; s[i] != '\\0'; i++) {
        if (s[i] >= 'A' && s[i] <= 'Z') upper++;
        else if (s[i] >= 'a' && s[i] <= 'z') lower++;
        else if (s[i] >= '0' && s[i] <= '9') digit++;
        else other++;
    }
    printf("%d %d %d %d", upper, lower, digit, other);
    return 0;
}`,
    inputHint: "无输入",
    answer: "1 1 1 1",
    acceptAnswers: ["1 1 1 1"],
    explanation: "【逐行追踪】字符串 \"Ab3!\" 共有 4 个字符：'A' 为大写字母（upper=1），'b' 为小写字母（lower=1），'3' 为数字字符（digit=1），'!' 为其他字符（other=1）。最终输出 1 1 1 1。"
  },
  {
    id: 5,
    tag: "教材习题6.4 · for循环",
    title: "平方与立方累加循环分析",
    stem: "阅读以下程序，当输入 n 为 3 时，程序的输出结果是什么？",
    code: `#include <stdio.h>
int main() {
    int n, i, sqSum = 0, cbSum = 0;
    scanf("%d", &n);
    for (i = 1; i <= n; i++) {
        sqSum += i * i;
        cbSum += i * i * i;
    }
    printf("%d %d", sqSum, cbSum);
    return 0;
}`,
    inputHint: "3",
    answer: "14 36",
    acceptAnswers: ["14 36"],
    explanation: "【逐行追踪】i=1: sqSum=1, cbSum=1；i=2: sqSum=1+4=5, cbSum=1+8=9；i=3: sqSum=5+9=14, cbSum=9+27=36。循环结束输出 14 36。"
  },
  {
    id: 6,
    tag: "教材习题6.11 · 阶乘求和",
    title: "满足 1!+2!+...+m! < n 的最大整数 m",
    stem: "阅读以下程序，当输入 100 时，程序的输出结果是什么？",
    code: `#include <stdio.h>
int main() {
    int n, m = 0;
    long long term = 1, sum = 0;
    scanf("%d", &n);
    while (sum < n) {
        m++;
        term *= m;
        sum += term;
    }
    printf("%d", m - 1);
    return 0;
}`,
    inputHint: "100",
    answer: "4",
    acceptAnswers: ["4"],
    explanation: "【逐行追踪】1!=1(sum=1), 2!=2(sum=3), 3!=6(sum=9), 4!=24(sum=33 < 100), 5!=120(sum=153 >= 100，退出循环)。此时 m=5 已经使 sum 超过 100，因此满足 sum < 100 的最大整数是 m-1 = 4。"
  },
  {
    id: 7,
    tag: "教材习题6.12 · break终止",
    title: "遇负数或 0 立即终止累加（break）",
    stem: "阅读以下程序，当输入 10 20 -5 30 0 时，程序的输出结果是什么？",
    code: `#include <stdio.h>
int main() {
    int x, sum = 0;
    while (scanf("%d", &x) == 1) {
        if (x <= 0) break;
        sum += x;
    }
    printf("%d", sum);
    return 0;
}`,
    inputHint: "10 20 -5 30 0",
    answer: "30",
    acceptAnswers: ["30"],
    explanation: "【考点解析】读入 10 -> sum=10；读入 20 -> sum=30；读入 -5 时满足 x <= 0，执行 break 立即退出整个 while 循环，后面的 30 和 0 不会被读入累加。故输出 30。"
  },
  {
    id: 8,
    tag: "教材习题6.13 · continue跳过",
    title: "忽略负数累加正数（continue vs break）",
    stem: "对比上一题！阅读以下程序，当输入 10 -5 20 -3 8 0 时，程序的输出结果是什么？",
    code: `#include <stdio.h>
int main() {
    int x, sum = 0;
    while (scanf("%d", &x) == 1 && x != 0) {
        if (x < 0) continue;
        sum += x;
    }
    printf("%d", sum);
    return 0;
}`,
    inputHint: "10 -5 20 -3 8 0",
    answer: "38",
    acceptAnswers: ["38"],
    explanation: "【考点解析】遇负数 -5、-3 时执行 continue，仅跳过本次循环的 sum += x，继续读取后续输入；直到读入 0 时循环条件 x != 0 为假退出。累计正数 10 + 20 + 8 = 38。"
  },
  {
    id: 9,
    tag: "教材习题7.1 · 函数与作用域",
    title: "值传递与 static 静态局部变量分析",
    stem: "阅读以下程序，写出最终的输出结果（三个数以空格分隔）：",
    code: `#include <stdio.h>
void fakeSwap(int a, int b) {
    int t = a; a = b; b = t;
}
int counter() {
    static int c = 1;
    c += 2;
    return c;
}
int main() {
    int x = 5, y = 9;
    fakeSwap(x, y);
    printf("%d %d %d", x, counter(), counter());
    return 0;
}`,
    inputHint: "无输入",
    answer: "5 3 5",
    acceptAnswers: ["5 3 5", "5 5 3"],
    explanation: "【考点解析】1) fakeSwap 采用单向值传递，交换形参不影响实参 x，所以 x 仍为 5。2) static 局部变量 c 仅初始化一次且保留上次结果：首次调用 counter() 返回 3，第二次返回 5。（注：C 语言函数实参求值顺序未规定，在 GCC 下常见从左到右输出 5 3 5 或从右到左 5 5 3，本题两种顺序均判正确，实际编程应避免在同一 printf 中多次调用带副作用的函数。）"
  },
  {
    id: 10,
    tag: "教材习题7.12 任务3 · 模块化",
    title: "函数嵌套调用：素数判定与哥德巴赫分解",
    stem: "阅读以下程序，当输入偶数 10 时，程序的输出结果是什么？",
    code: `#include <stdio.h>
int isPrime(int n) {
    int i;
    if (n < 2) return 0;
    for (i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}
int main() {
    int n, i;
    scanf("%d", &n);
    for (i = 2; i <= n / 2; i++) {
        if (isPrime(i) && isPrime(n - i)) {
            printf("%d=%d+%d", n, i, n - i);
            break;
        }
    }
    return 0;
}`,
    inputHint: "10",
    answer: "10=3+7",
    acceptAnswers: ["10=3+7"],
    explanation: "【逐行追踪】n=10，循环 i 从 2 到 5：i=2 时 n-i=8 不是素数；i=3 时 isPrime(3)=1 且 isPrime(7)=1，输出 10=3+7 后立即 break 退出循环。"
  },
  {
    id: 11,
    tag: "教材例10.8 · 字符串与指针",
    title: "双指针原地逆序字符串分析",
    stem: "阅读以下程序，运行后的输出结果是什么？",
    code: `#include <stdio.h>
#include <string.h>
void rev(char *s) {
    char *p = s, *q = s + strlen(s) - 1, t;
    while (p < q) {
        t = *p; *p = *q; *q = t;
        p++; q--;
    }
}
int main() {
    char str[] = "C2026";
    rev(str);
    printf("%s", str);
    return 0;
}`,
    inputHint: "无输入",
    answer: "6202C",
    acceptAnswers: ["6202C"],
    explanation: "【逐行追踪】p 指向 'C'，q 指向 '6'。第1次交换后得 \"6202C\"？过程：'C'↔'6' 得 \"6202C\"；p 指向 '2'，q 指向 '2'，交换不变；p==q 指向 '0' 退出循环。最终输出 6202C。"
  },
  {
    id: 12,
    tag: "算法思想 · 数组最值均值",
    title: "打擂台法求数组最值与整数除法陷阱",
    stem: "阅读以下程序，写出最终的输出结果（注意 avg 的计算方式）：",
    code: `#include <stdio.h>
int main() {
    int a[4] = {10, 25, 15, 21};
    int i, max = a[0], min = a[0], sum = 0;
    for (i = 0; i < 4; i++) {
        if (a[i] > max) max = a[i];
        if (a[i] < min) min = a[i];
        sum += a[i];
    }
    double avg = (double)sum / 4;
    printf("%d %d %.2f", max, min, avg);
    return 0;
}`,
    inputHint: "无输入",
    answer: "25 10 17.75",
    acceptAnswers: ["25 10 17.75"],
    explanation: "【逐行追踪】max=25，min=10，sum=10+25+15+21=71。因为做了强制类型转换 (double)sum / 4，得到精确浮点商 17.75（若写成 sum/4 则会截断为 17.00）。"
  },
  {
    id: 13,
    tag: "算法思想 · 排序（顺序/逆序）",
    title: "选择排序（降序）执行结果追踪",
    stem: "阅读以下程序，观察内层循环的比较方向，写出程序运行后的输出结果：",
    code: `#include <stdio.h>
int main() {
    int a[5] = {3, 9, 1, 7, 5};
    int i, j, k, t;
    for (i = 0; i < 4; i++) {
        k = i;
        for (j = i + 1; j < 5; j++) {
            if (a[j] > a[k]) k = j;
        }
        if (k != i) { t = a[i]; a[i] = a[k]; a[k] = t; }
    }
    for (i = 0; i < 5; i++) printf("%d ", a[i]);
    return 0;
}`,
    inputHint: "无输入",
    answer: "9 7 5 3 1",
    acceptAnswers: ["9 7 5 3 1", "9 7 5 3 1 "],
    explanation: "【算法分析】内层循环条件为 a[j] > a[k]，每趟选出未排序部分的最大元素放到位置 i，因此是从大到小（逆序/降序）的选择排序，最终输出 9 7 5 3 1。"
  },
  {
    id: 14,
    tag: "算法思想 · 二分查找",
    title: "有序数组二分查找返回值分析",
    stem: "阅读以下程序，写出程序的输出结果（下标和比较次数，用空格分隔）：",
    code: `#include <stdio.h>
int main() {
    int a[7] = {2, 5, 8, 12, 16, 23, 38};
    int low = 0, high = 6, mid, cnt = 0, pos = -1, key = 23;
    while (low <= high) {
        cnt++;
        mid = (low + high) / 2;
        if (a[mid] == key) { pos = mid; break; }
        else if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    printf("%d %d", pos, cnt);
    return 0;
}`,
    inputHint: "无输入",
    answer: "5 2",
    acceptAnswers: ["5 2"],
    explanation: "【逐行追踪】第1次：low=0, high=6, mid=3, a[3]=12 < 23 -> low=4；第2次：low=4, high=6, mid=5, a[5]=23 == 23 -> pos=5 并 break。共比较 2 次，输出 5 2。"
  },
  {
    id: 15,
    tag: "算法思想 · 素数",
    title: "区间素数统计程序分析",
    stem: "阅读以下程序，写出输出的两个整数（素数个数与素数之和）：",
    code: `#include <stdio.h>
int main() {
    int n, i, flag, cnt = 0, sum = 0;
    for (n = 10; n <= 20; n++) {
        flag = 1;
        for (i = 2; i * i <= n; i++) {
            if (n % i == 0) { flag = 0; break; }
        }
        if (flag) { cnt++; sum += n; }
    }
    printf("%d %d", cnt, sum);
    return 0;
}`,
    inputHint: "无输入",
    answer: "4 60",
    acceptAnswers: ["4 60"],
    explanation: "【逐行追踪】10~20 之间的素数有 11、13、17、19 共 4 个，它们的和为 11 + 13 + 17 + 19 = 60。故输出 4 60。"
  },
  {
    id: 16,
    tag: "算法思想 · 完数与水仙花数",
    title: "完数判定（真因子之和等于自身）分析",
    stem: "阅读以下程序，写出程序输出的所有完数（用空格隔开）：",
    code: `#include <stdio.h>
int main() {
    int n, i, sum;
    for (n = 2; n <= 30; n++) {
        sum = 0;
        for (i = 1; i <= n / 2; i++) {
            if (n % i == 0) sum += i;
        }
        if (sum == n) printf("%d ", n);
    }
    return 0;
}`,
    inputHint: "无输入",
    answer: "6 28",
    acceptAnswers: ["6 28", "6 28 "],
    explanation: "【考点解析】完数是等于其所有真因子（不含自身）之和的正整数。30 以内的完数有：6 = 1+2+3，28 = 1+2+4+7+14。故输出 6 28。"
  },
  {
    id: 17,
    tag: "算法思想 · 回文数",
    title: "整数逆序重构与回文数判断",
    stem: "阅读以下程序，当输入 12321 时，程序的输出结果是什么？",
    code: `#include <stdio.h>
int main() {
    int n, t, rev = 0;
    scanf("%d", &n);
    t = n;
    while (t > 0) {
        rev = rev * 10 + t % 10;
        t /= 10;
    }
    printf("%d %s", rev, (rev == n) ? "Yes" : "No");
    return 0;
}`,
    inputHint: "12321",
    answer: "12321 Yes",
    acceptAnswers: ["12321 Yes"],
    explanation: "【逐行追踪】循环依次取末位重构逆序数 rev：1 -> 12 -> 123 -> 1232 -> 12321。因 rev == n 成立，条件表达式返回 \"Yes\"，最终输出 12321 Yes。"
  },
  {
    id: 18,
    tag: "算法思想 · 最大公约数与最小公倍数",
    title: "辗转相除法求 GCD 与 LCM 分析",
    stem: "阅读以下程序，当输入 48 18 时，程序的输出结果是什么？",
    code: `#include <stdio.h>
int main() {
    int a, b, x, y, r;
    scanf("%d %d", &a, &b);
    x = a; y = b;
    while (y != 0) {
        r = x % y;
        x = y;
        y = r;
    }
    printf("%d %d", x, a / x * b);
    return 0;
}`,
    inputHint: "48 18",
    answer: "6 144",
    acceptAnswers: ["6 144"],
    explanation: "【逐行追踪】x=48, y=18 -> r=12, x=18, y=12 -> r=6, x=12, y=6 -> r=0, x=6, y=0 退出循环。最大公约数 gcd=6；最小公倍数 a/x*b = 48/6*18 = 144（先除后乘可防止整型溢出）。"
  }
];
