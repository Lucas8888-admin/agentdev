# AGPL-3.0 逐段注解

> 本文与 [agpl-guide.md](agpl-guide.md) 的区别：guide 按**条**讲实务含义，本文按**段**逐句拆解原文，适合需要精确理解措辞的读者（法务、架构评审、争议应对）。
>
> **唯一权威文本是 [LICENSE](agpl-text.md) 英文原文。** 本文摘录仅为定位与讨论之用，不构成完整引用，也不构成法律意见。

## 阅读方式

每一段的结构：

```
【原文】摘录关键句（英文）
【直译】逐句直译，尽量保留原文语序
【解读】这句话在实务上意味着什么
【误读】常见的错误理解
```

---

# 前言（Preamble）

## P1 · 设计目的

**【原文】**
> The GNU Affero General Public License is a free, copyleft license for software and other kinds of works, specifically designed to ensure cooperation with the community in the case of network server software.

**【直译】**
GNU Affero 通用公共许可证是一份面向软件及其他类型作品的自由、著佐权许可证，其设计**专门**是为了在网络服务器软件的场景下确保与社区的合作。

**【解读】**
- "free" 指自由，不指价格 —— 这是全篇的价值前提；
- "copyleft" 是机制，不是比喻；
- **"specifically designed ... in the case of network server software"** 是全篇的存在理由。前言不是装饰，它明确了立法目的：**网络服务器场景**。将来如果出现条款争议，这句话会被用来论证「网络场景应当被覆盖」。

**【误读】**
把 "free" 理解成「免费」，进而认为「AGPL 不允许收费」。第 4 条明确允许收费。

## P2 · 与常规许可证的对立

**【原文】**
> The licenses for most software and other practical works are designed to take away your freedom to share and change the works. By contrast, our General Public Licenses are intended to guarantee your freedom to share and change all versions of a program.

**【直译】**
大多数软件及其他实用作品的许可证，其设计目的是**剥夺**你分享和修改作品的自由。与此相反，我们的通用公共许可证旨在**保障**你分享和修改程序所有版本的自由。

**【解读】**
这句话定义了 GPL 系的立场：专有许可证不是「另一种商业模式」，而是「对自由的剥夺」。理解这个立场，才能理解为什么 GPL 系条款写得如此强硬 —— 它不是商业谈判文本，是权利宣言加执行机制。

**【实务影响】**
这解释了为什么在 GPL 项目上附加「商业使用需购买」会被认定无效（罗盒诉玩友案）：附加限制与「保障自由」的根本目的冲突。

## P3 · 四项自由

**【原文】**
> Our General Public Licenses are designed to make sure that you have the freedom to distribute copies of free software (and charge for them if you wish), that you receive source code or can get it if you want it, that you can change the software or use pieces of it in new free programs, and that you know you can do these things.

**【直译】**
我们的通用公共许可证旨在确保你拥有以下自由：分发自由软件副本的自由（**如果你愿意，也可以为此收费**）；获得源代码、或在需要时能够取得源代码的自由；修改软件、或将其中部分用于新的自由程序的自由；以及**知道**你可以做这些事情的自由。

**【解读】**
四项自由：

| # | 自由 | 对应条款 |
|---|---|---|
| 1 | 分发副本（可收费） | 第 4 条 |
| 2 | 获得源码 | 第 1、6 条 |
| 3 | 修改并用于新程序 | 第 2、5 条 |
| 4 | **知道**你可以这么做 | 第 0 条的「适当法律声明」、第 7 条 b 项 |

第 4 项最容易被忽略：**许可证必须让用户知道自己的权利**。这就是为什么第 0 条要求交互界面展示「适当法律声明」—— 不是为了保护作者，是为了让用户知道自己有权利。

**【误读】**
「可收费」这句在第 3 段就写了。任何「AGPL 不能收费」的说法，与前言直接冲突。

## P4 · 两步保护机制

**【原文】**
> Developers that use our General Public Licenses protect your rights with two steps: (1) assert copyright on the software, and (2) offer you this License which gives you legal permission to copy, distribute and/or modify the software.

**【直译】**
使用我们通用公共许可证的开发者，通过两个步骤保护你的权利：(1) 主张软件的著作权；(2) 向你提供本许可证，授予你复制、分发和/或修改软件的合法许可。

**【解读】**
这两步是 GPL 系的法律基石：

```
第一步：主张著作权  →  没有著作权，就没有许可可授予
第二步：发放许可    →  有条件地放弃部分权利，换取开放
```

**这解释了为什么「开源 = 放弃著作权」是错的。** 恰恰相反，开源的前提是**主张**著作权，然后有条件地许可。

**【实务影响】**
- 权利人起诉时，第一步（著作权）是请求权基础；
- 被告不能主张「你开源了所以没著作权」；
- `(2021)最高法知民终51号` 确认：即使开发者自己违约，其著作权仍受保护。

## P5 · 网络场景的失效

**【原文】**
> However, in the case of software used on network servers, this result may fail to come about. The GNU General Public License permits making a modified version and letting the public access it on a server without ever releasing its source code to the public.

**【直译】**
然而，对于在网络服务器上使用的软件，这一结果可能不会出现。GNU 通用公共许可证允许制作修改版并让公众在服务器上访问它，而**无需**向公众发布其源代码。

**【解读】**
**这是整份 AGPL 的「问题陈述」。** FSF 在这里直白地承认了 GPL 的漏洞。

注意措辞："permits ... without ever releasing" —— 不是「可能」漏掉，是 GPL **明确允许**。也就是说，GPL 下的闭源 SaaS 不是钻空子，是合法行为。

**【实务影响】**
- 如果你想禁止闭源 SaaS，GPL 从设计上就不够；
- 这不是「GPL 有 bug」，是「GPL 的设计范围不含此场景」；
- AGPL 是补丁，不是升级版。

## P6 · 解决方案

**【原文】**
> The GNU Affero General Public License is designed specifically to ensure that, in such cases, the modified source code becomes available to the community. It requires the operator of a network server to provide the source code of the modified version running there to the users of that server.

**【直译】**
GNU Affero 通用公共许可证专门设计为确保在此类情形下，修改后的源代码能够为社区所获得。它要求网络服务器的**运营者**向该服务器的**使用者**提供其服务器上运行的修改版的源代码。

**【解读】**
这句话给出了第 13 条的三要素：

| 要素 | 原文措辞 |
|---|---|
| 谁 | "the operator of a network server"（运营者） |
| 给谁 | "the users of that server"（该服务器的使用者） |
| 给什么 | "the source code of the modified version running there"（**在那里运行的**修改版源码） |

**「在那里运行的」**这四个字很关键：给的不是「你的最新版本」，不是「你的主分支」，而是**服务器上实际运行的那一份**。

**【误读】**
「我把最新代码开源了，服务器跑的是旧版但源码在 GitHub 上」—— 如果服务器跑的是旧版，提供的必须是**那个旧版**的对应源码。

## P7 · 与旧 Affero GPL 的关系

**【原文】**
> An older license, called the Affero General Public License and published by Affero, was designed to accomplish similar goals. This is a different license, not a version of the Affero GPL, but Affero has released a new version of the Affero GPL which permits relicensing under this license.

**【直译】**
另有一份更早的许可证，名为 Affero 通用公共许可证，由 Affero 发布，其设计目的与此类似。本许可证是一份**不同的**许可证，不是 Affero GPL 的某个版本；但 Affero 已发布了 Affero GPL 的新版本，该新版本允许依本许可证重新授权。

**【解读】**
历史背景：Affero Inc. 在 2002 年推出过一份带网络条款的 GPLv2 变体（AGPLv1）。FSF 在 2007 年随 GPLv3 推出自己的版本（AGPLv3），两者不是版本关系。

**实务意义**：如果你看到「AGPLv1」或「Affero GPL」，那不是本许可证。AGPLv3 是目前唯一被广泛使用的版本。

---

# 第 0 条 · 定义

## 0.1 · 本许可证

**【原文】**
> "This License" refers to version 3 of the GNU Affero General Public License.

**【解读】**
锁定版本 3。第 14 条另行处理「或更新版本」的问题。

## 0.2 · 著作权的外延

**【原文】**
> "Copyright" also means copyright-like laws that apply to other kinds of works, such as semiconductor masks.

**【解读】**
把「著作权」扩展到类著作权的权利。半导体掩膜是典型例子（美国有专门的 Mask Work 保护）。

**实务意义**：如果你的作品包含非典型著作权客体（数据库、集成电路布图、外观设计），本条把它们纳入同一套规则。

## 0.3 · 本程序与「你」

**【原文】**
> "The Program" refers to any copyrightable work licensed under this License. Each licensee is addressed as "you". "Licensees" and "recipients" may be individuals or organizations.

**【解读】**
- "The Program" 是**授权对象**，不是「这个软件的名字」；
- "you" 可以是个人，也可以是**组织**。

**实务意义**：公司作为 "you" 承担责任。「是员工个人行为」不成立 —— 第 0 条明确组织可以是被许可人。

## 0.4 · 修改

**【原文】**
> To "modify" a work means to copy from or adapt all or part of the work in a fashion requiring copyright permission, other than the making of an exact copy.

**【直译】**
「修改」某作品，指以需要著作权许可的方式复制或改编该作品的**全部或部分**，但制作**精确副本**除外。

**【解读】**
三个要点：

1. **"all or part"** —— 改一部分也算修改；
2. **"requiring copyright permission"** —— 判断标准是著作权法，不是主观感受；
3. **"other than the making of an exact copy"** —— 精确复制不算「修改」，算「复制」。

**实务意义**：
- 改配置如果影响程序行为，可能构成修改；
- 改 UI 文案通常构成修改；
- 换皮肤如果是外部资源替换，可能不构成。

**【误读】**
「我只改了几行，不算修改」—— "all or part" 明确否定了这个理解。

## 0.5 · 受保护作品

**【原文】**
> A "covered work" means either the unmodified Program or a work based on the Program.

**【解读】**
两种形态：未修改的本程序，或基于本程序的作品。

**实务意义**：义务覆盖**两种**，不只是修改版。第 6 条的分发义务对未修改版本同样适用。

## 0.6 · 传播（propagate）★

**【原文】**
> To "propagate" a work means to do anything with it that, without permission, would make you directly or secondarily liable for infringement under applicable copyright law, except executing it on a computer or modifying a private copy. Propagation includes copying, distribution (with or without modification), making available to the public, and in some countries other activities as well.

**【直译】**
「传播」某作品，指对该作品从事任何在未经许可的情况下会使你**直接或间接**承担侵权责任的行为，**但在一台计算机上执行该作品、或修改一份私人副本除外**。传播包括复制、分发（无论是否修改）、向公众提供，以及在部分国家还包括其他行为。

**【解读】**
这是全篇最关键的定义之一。三个层次：

```
一切需要许可的行为
└── propagate
    ├── 复制
    ├── 分发（含修改）
    ├── 向公众提供
    ├── 其他国家的其他行为
    └── 【排除】在计算机上执行
    └── 【排除】修改私人副本
```

**两个排除项是「内部使用无义务」的全部法律依据。**

注意 "directly or secondarily liable"（直接或间接责任）：还包括**帮助侵权**、**替代责任**这类间接责任。这比单纯「自己复制」宽得多。

**【误读】**
- 「运行程序算传播」—— 错，明确排除；
- 「内部修改算传播」—— 错，明确排除「修改私人副本」；
- 「propagate 就是 convey」—— 错，convey 是它的子集。

**【实务影响】**
如果你的员工在工位上运行、修改程序，不构成 propagate 中的可归责部分，因此无义务。但如果修改版被对外提供，就进入 convey 范畴。

## 0.7 · 传递（convey）★

**【原文】**
> To "convey" a work means any kind of propagation that enables other parties to make or receive copies. Mere interaction with a user through a computer network, with no transfer of a copy, is not conveying.

**【直译】**
「传递」某作品，指任何使其他方能够**制作或接收副本**的传播。仅通过计算机网络与使用者交互而**不转移副本**的，不构成传递。

**【解读】**
第二句是全篇最微妙的句子之一：

> "Mere interaction with a user through a computer network, with no transfer of a copy, is not conveying."

**字面含义**：只通过网络交互、不传副本，不算 convey。

**为什么这句话重要**：因为它看似把 SaaS 排除了 —— 而这正是第 13 条要解决的问题。

**正确的理解**：第 0 条定义的是 **convey**，第 13 条**独立于 convey** 设置了一项**新的义务**。也就是说：

```
第 6 条义务  ← 由 convey 触发
第 13 条义务 ← 由「网络交互 + 修改」触发，不要求 convey
```

第 13 条开头写着 "Notwithstanding any other provision of this License"（尽管本许可证有任何其他规定），正是为了说明它**不受 convey 定义的限制**。

**【误读】**（这是最常见、后果最严重的误读）
「第 0 条说网络交互不算传递，所以 SaaS 不用开源」—— **完全错误**。第 0 条只定义 convey，第 13 条另行设定义务。这个误读会让整个合规判断反转。

## 0.8 · 适当的法律声明

**【原文】**
> An interactive user interface displays "Appropriate Legal Notices" to the extent that it includes a convenient and prominently visible feature that (1) displays an appropriate copyright notice, and (2) tells the user that there is no warranty for the work ..., that licensees may convey the work under this License, and how to view a copy of this License. If the interface presents a list of user commands or options, such as a menu, a prominent item in the list meets this criterion.

**【直译】**
「适当的法律声明」由交互式用户界面展示，其程度以该界面包含一项**便利且显著可见**的功能为准，该功能应 (1) 展示适当的著作权声明，并且 (2) 告知使用者该作品**不提供任何担保**、被许可人**可以依本许可证传递**该作品、以及**如何查看**本许可证的副本。如果该界面呈现用户命令或选项的列表（例如菜单），则该列表中一个**显著的项目**即符合本项标准。

**【解读】**
三个必备内容 + 一个便利条件：

| 必备内容 | 说明 |
|---|---|
| 著作权声明 | 谁的作品 |
| 无担保声明 | 不提供担保 |
| 传递许可 + 许可证位置 | 用户可以再分发，许可证在哪看 |

**「菜单里一个显著项目即符合标准」** —— 这条给了极低成本的合规路径：在「关于」菜单里放一项就够了。

**【实务影响】**
- 第 5 条 d 项要求修改版的交互界面展示此声明；
- 实践中：在「关于」「法律信息」页放版权 + 无担保 + 许可证链接，即满足；
- 不需要弹窗、不需要每次启动提示。

---

# 第 1 条 · 源代码

## 1.1 · 源代码与目标代码

**【原文】**
> The "source code" for a work means the preferred form of the work for making modifications to it. "Object code" means any non-source form of a work.

**【解读】**
- 源代码 = **修改它更可取的形式**，不是「文本文件」；
- 目标代码 = 任何非源代码形式。

**实务意义**：
- 代码生成器的**输入**可能是源代码；
- 压缩前的资源文件是源代码；
- 混淆后的代码不是源代码（因为不是「更可取的形式」）；
- WASM、字节码是目标代码。

## 1.2 · 标准接口

**【原文】**
> A "Standard Interface" means an interface that either is an official standard defined by a recognized standards body, or, in the case of interfaces specified for a particular programming language, one that is widely used among developers working in that language.

**【解读】**
两个条件满足其一：
- 公认标准组织定义的官方标准；
- 特定编程语言中广泛使用的接口。

**实务意义**：实现标准接口的代码可以享受第 1 条的「系统库」豁免（见下）。这是为什么「实现 POSIX 接口的库」可能不算系统库但「libc 本身」算。

## 1.3 · 系统库

**【原文】**
> The "System Libraries" of an executable work include anything, other than the work as a whole, that (a) is included in the normal form of packaging a Major Component, but which is not part of that Major Component, and (b) serves only to enable use of the work with that Major Component, or to implement a Standard Interface ...

**【解读】**
两个条件必须**同时**满足：
- (a) 通常随主要组件一起打包，但不是主要组件的一部分；
- (b) 仅用于使作品能与主要组件配合使用，或实现标准接口。

**「主要组件」**= 操作系统内核、窗口系统、编译器、目标代码解释器。

**实务意义**：libc、libm、glibc 的 NSS 等通常算系统库，不必随源码提供。但如果你自己写了一个「看起来像系统库」的私有库，且它承载了本程序的核心逻辑，那就不算。

## 1.4 · 对应源码 ★

**【原文】**
> The "Corresponding Source" for a work in object code form means all the source code needed to generate, install, and (for an executable work) run the object code and to modify the work, including scripts to control those activities. However, it does not include the work's System Libraries, or general-purpose tools or generally available free programs which are used unmodified in performing those activities but which are not part of the work. For example, Corresponding Source includes interface definition files associated with source files for the work, and the source code for shared libraries and dynamically linked subprograms that the work is specifically designed to require, such as by intimate data communication or control flow between those subprograms and other parts of the work.

**【直译】**
以目标代码形式呈现的作品的「对应源码」，指**生成、安装、（对可执行作品）运行**该目标代码以及**修改**该作品所需的全部源代码，**包括控制这些活动的脚本**。但不包括该作品的系统库，也不包括通用工具或通常可获得的自由程序 —— 这些在履行上述活动时被**未修改地**使用，但不是该作品的一部分。例如，对应源码包括与该作品源文件相关联的**接口定义文件**，以及该作品**专门设计为需要**的共享库和动态链接子程序的源代码 —— 例如通过这些子程序与该作品其他部分之间的**亲密数据通信或控制流**。

**【解读】**
这是全篇最长的定义，也是最容易被低估的。拆成四块：

### ① 三个动词：生成、安装、运行

不只是「能编译」。还要能**安装**和**运行**。这意味着：
- 安装脚本要提供；
- 运行时配置要提供；
- 如果运行需要特定数据文件，那些也要提供。

### ② "including scripts to control those activities"

**构建脚本必须提供。** 这一句直接否定了「给个 src 目录就完事」的做法。

具体包括：
- Makefile / CMakeLists.txt / package.json / build.gradle
- CI 配置（如果构建依赖它）
- 代码生成器的输入
- 链接脚本、打包脚本

### ③ 排除项：系统库、通用工具、未修改使用的自由程序

- 系统库：见 1.3；
- 通用工具：编译器、make、docker 等；
- 未修改使用的自由程序：比如你用 `webpack` 打包，不必提供 webpack 源码（只要你没改它）。

### ④ "intimate data communication or control flow"

**这是判断「动态链接的库是否要提供源码」的关键措辞。**

如果本程序**专门设计为需要**某个共享库，且两者之间有**亲密的数据通信或控制流**，那个库的源码也要提供。

**实务意义**：
- 如果本程序动态链接了你自己写的私有库，且两者共享内部数据结构 → 该库的源码属于对应源码 → 必须提供；
- 如果只是通过标准接口调用 libc → 不算。

**【误读】**
「我用动态链接，所以不用提供那个库的源码」—— 只在那个库是**系统库**或**通用工具**时才成立。自己写的核心库不行。

## 1.5 · 可自动重新生成的内容

**【原文】**
> The Corresponding Source need not include anything that users can regenerate automatically from other parts of the Corresponding Source.

**【解读】**
如果你提供了生成器的源码和输入，生成出来的文件可以不提供。

**实务意义**：protobuf 生成的 `.pb.go` 可以不提供，只要提供了 `.proto` 和 protoc 的版本信息。

## 1.6 · 源码形式的对应源码

**【原文】**
> The Corresponding Source for a work in source code form is that same work.

**【解读】**
如果你分发的是源码本身，对应源码就是它自己。不需要额外的「打包」。

---

# 第 2 条 · 基本许可

## 2.1 · 期限与不可撤销性

**【原文】**
> All rights granted under this License are granted for the term of copyright on the Program, and are irrevocable provided the stated conditions are met.

**【解读】**
- 期限 = 著作权期限（通常作者终生加 50/70 年）；
- **不可撤销** —— 但有前提："provided the stated conditions are met"。

**实务意义**：「不可撤销」与第 8 条的「自动终止」不矛盾：条件满足时不可撤销，条件不满足时终止。

## 2.2 · 运行无限制 ★

**【原文】**
> This License explicitly affirms your unlimited permission to run the unmodified Program.

**【直译】**
本许可证明确确认你拥有**无限制地运行未修改的本程序**的许可。

**【解读】**
"explicitly affirms" + "unlimited" —— 两个强化词。这是为了消除「运行是否需要授权」的疑问。

**实务意义**：
- 部署、执行、用于生产，都不需要额外许可；
- 无论用途（商业、军事、医疗）都不受限；
- 这是「内部使用零义务」的直接依据之一。

## 2.3 · 输出的归属 ★

**【原文】**
> The output from running a covered work is covered by this License only if the output, given its content, constitutes a covered work.

**【直译】**
运行受保护作品所产生的输出，**仅在该输出依其内容本身构成受保护作品时**，才受本许可证约束。

**【解读】**
这是全篇最被低估的一句。它划了一条清晰的线：

```
运行程序 → 产出文件/报告/数据
              ↓
        这个产出是「受保护作品」吗？
              ↓
    ├─ 是（例如程序本身复制了自己）→ 受约束
    └─ 否（例如生成的报表、图片、代码）→ 不受约束
```

**实务意义**：
- 用 AGPL 的代码生成器生成代码 → 生成的代码归你，可闭源；
- 用 AGPL 的文档转换工具转换文档 → 输出归你；
- 用 AGPL 的编译器编译你的代码 → 你的代码归你（这也是为什么 GCC 的 AGPL 不影响用它编译的程序）。

**唯一的例外**：如果程序的输出**实质上就是程序本身**（例如自解压包、程序把自己的源码吐出来），那输出受约束。

**【误读】**
「用了 AGPL 工具，产出也要开源」—— 绝大多数情况下不成立。这是企业最常见的过度担忧。

## 2.4 · 合理使用

**【原文】**
> This License acknowledges your rights of fair use or other equivalent, as provided by copyright law.

**【解读】**
许可证不削减著作权法赋予的合理使用权利。

**实务意义**：即使许可证禁止某些行为，符合合理使用的使用仍然合法。但注意：**合理使用是抗辩，不是许可**，举证责任在使用者。

## 2.5 · 不传递时的自由 ★

**【原文】**
> You may make, run and propagate covered works that you do not convey, without conditions so long as your license otherwise remains in force.

**【直译】**
你可以制作、运行和传播你**不传递**的受保护作品，**无需任何条件**，只要你的许可仍然有效。

**【解读】**
这句话是「内部使用零义务」的**核心条款**。注意它说的是 "propagate ... that you do not convey" —— 即：

```
propagate 但不 convey  →  无任何条件
```

这覆盖了：
- 运行（propagate 的排除项）
- 私下修改（propagate 的排除项）
- 公司内部传递（不构成 convey）

**【实务意义】**
这句话比「内部使用豁免」更准确。它不是「内部使用有豁免」，而是「不传递的行为根本不产生条件」。

## 2.6 · 代他人制作

**【原文】**
> You may convey covered works to others for the sole purpose of having them make modifications exclusively for you, or provide you with facilities for running those works, provided that you comply with the terms of this License in conveying all material for which you do not control copyright. Those thus making or running the covered works for you must do so exclusively on your behalf, under your direction and control, on terms that prohibit them from making any copies of your copyrighted material outside their relationship with you.

**【解读】**
允许把作品交给外包做定制开发，但要求：

1. **唯一目的**是「为你修改」或「为你运行」；
2. 你必须对**你不控制著作权的部分**遵守本许可证（即提供源码等）；
3. 外包方必须**完全代表你**、在你的**指导和控制**下行事；
4. 合同必须**禁止**外包方在与你关系之外复制你的著作权材料。

**实务意义**：
- 这是「外包开发不触发对外义务」的法律基础；
- 但条件严格：必须有合同约束、必须在你控制下；
- 如果外包方独立使用（例如他们自己也拿去做产品），就变成 convey。

**【误读】**
「外包进来开发就自动是内部」—— 不自动。必须有第 2.6 条要求的合同安排。

## 2.7 · 禁止再许可

**【原文】**
> Conveying under any other circumstances is permitted solely under the conditions stated below. Sublicensing is not allowed; section 10 makes it unnecessary.

**【解读】**
你不能「再许可」（sublicense）。第 10 条让接收者直接从原始许可人处获得许可，所以不需要你再许可。

**实务意义**：你不能在分发时附加自己的许可条款，也不能声称「我授权你……」—— 授权来自原作者，不是你。

---

# 第 3 条 · 反规避

## 3.1 · 不得作为技术措施

**【原文】**
> No covered work shall be deemed part of an effective technological measure under any applicable law fulfilling obligations under article 11 of the WIPO copyright treaty adopted on 20 December 1996, or similar laws prohibiting or restricting circumvention of such measures.

**【解读】**
受保护作品不得被视为「有效技术措施」的一部分。这针对的是反规避立法（如 DMCA §1201、中国《著作权法》第 49 条的技术措施保护）。

**实务意义**：你不能主张「用户绕过我的 DRM 违反了反规避法」，如果被绕过的正是 AGPL 程序本身。

## 3.2 · 放弃禁止规避的权力

**【原文】**
> When you convey a covered work, you waive any legal power to forbid circumvention of technological measures to the extent such circumvention is effected by exercising rights under this License with respect to the covered work ...

**【解读】**
你**放弃**禁止规避的法律权力 —— 但范围有限：只有当规避行为是**行使本许可证授予的权利**时。

**实务意义**：这条与第 6 条的「安装信息」配套。你不能一边按 AGPL 分发，一边用技术手段阻止用户行使修改权。

---

# 第 4 条 · 传递原样副本

## 4.1 · 四项要求

**【原文】**
> You may convey verbatim copies of the Program's source code as you receive it, in any medium, provided that you conspicuously and appropriately publish on each copy an appropriate copyright notice; keep intact all notices stating that this License and any non-permissive terms added in accord with section 7 apply to the code; keep intact all notices of the absence of any warranty; and give all recipients a copy of this License along with the Program.

**【解读】**
四项要求：

| # | 要求 | 关键词 |
|---|---|---|
| 1 | 显著的著作权声明 | "conspicuously and appropriately" |
| 2 | 保留许可证与第 7 条附加条款的通知 | "keep intact" |
| 3 | 保留无担保通知 | "keep intact" |
| 4 | 提供许可证副本 | "a copy of this License" |

**注意**：第 4 条只适用于**源代码**形式的原样分发。二进制分发走第 6 条。

## 4.2 · 可以收费

**【原文】**
> You may charge any price or no price for each copy that you convey, and you may offer support or warranty protection for a fee.

**【直译】**
你可以对你传递的每份副本收取**任何价格或不收费**，也可以**有偿**提供支持或担保保护。

**【解读】**
"any price or no price" —— 措辞极明确。这是对「AGPL 不能商用」最直接的否定。

**实务意义**：
- 卖 AGPL 软件完全合法；
- 卖支持、担保也合法；
- 唯一限制：不能阻止买家再分发。

---

# 第 5 条 · 传递修改后的源代码版本

## 5.a · 标明修改

**【原文】**
> The work must carry prominent notices stating that you modified it, and giving a relevant date.

**【解读】**
两个要素：**显著通知** + **相关日期**。

**实务意义**：
- 在文件头写「Modified by X on 2026-12-09」即可；
- 更好的做法是维护 `CHANGES.md`；
- 「相关日期」不必精确到秒，但必须能定位修改时间。

## 5.b · 标明许可证

**【原文】**
> The work must carry prominent notices stating that it is released under this License and any conditions added under section 7. This requirement modifies the requirement in section 4 to "keep intact all notices".

**【解读】**
不只是「保留原通知」，还要**新增**一个通知说明「本作品依 AGPL 发布」。

**实务意义**：你修改后的文件，头部要同时有：
- 原作者的版权声明（保留）
- 你的版权声明（新增）
- 依 AGPL-3.0 发布的通知

## 5.c · 整作品授权 ★

**【原文】**
> You must license the entire work, as a whole, under this License to anyone who comes into possession of a copy. This License will therefore apply, along with any applicable section 7 additional terms, to the whole of the work, and all its parts, regardless of how they are packaged. This License gives no permission to license the work in any other way, but it does not invalidate such permission if you have separately received it.

**【直译】**
你必须就**整份作品整体**，向任何取得副本的人依本许可证授权。因此，本许可证连同任何适用的第 7 条附加条款，将适用于整份作品及其**所有部分**，**无论它们如何被打包**。本许可证不许可你以任何其他方式对该作品授权，但如果你**另行获得**了此类许可，本许可证并不使其无效。

**【解读】**
这是著佐权的核心条款。三个要点：

1. **"entire work, as a whole"** —— 不是「你改的部分」，是整份作品；
2. **"regardless of how they are packaged"** —— 打包方式不影响，静态链接、动态链接、容器，都算；
3. **"does not invalidate such permission if you have separately received it"** —— 如果你从原作者那里另外拿到了商业授权，那可以闭源。

**第 3 点是双许可模式的法律基础。** 它明确承认：AGPL 不允许闭源，但如果作者另外授权，闭源是合法的。

**【实务影响】**
- 这就是为什么「买商业授权」是合法路径，而不是「钻空子」；
- 也是为什么 CLA 必须包含「再许可权」—— 否则作者无法「另外授权」。

**【误读】**
「我只开源我改的那部分就行」—— 错。"entire work, as a whole" 明确否定。

## 5.d · 交互界面的法律声明

**【原文】**
> If the work has interactive user interfaces, each must display Appropriate Legal Notices; however, if the Program has interactive interfaces that do not display Appropriate Legal Notices, your work need not make them do so.

**【解读】**
- 如果原程序有交互界面且展示了法律声明 → 你的修改版必须展示；
- 如果原程序本来就不展示 → 你不必新增。

**实务意义**：这是「继承性」要求，不是「新增」要求。但如果原程序是命令行工具，就没有这条义务。

## 5.附 · 聚合体

**【原文】**
> A compilation of a covered work with other separate and independent works, which are not by their nature extensions of the covered work, and which are not combined with it such as to form a larger program, in or on a volume of a storage or distribution medium, is called an "aggregate" if the compilation and its resulting copyright are not used to limit the access or legal rights of the compilation's users beyond what the individual works permit. Inclusion of a covered work in an aggregate does not cause this License to apply to the other parts of the aggregate.

**【解读】**
「聚合体」的定义，三个条件：

1. 其他作品是**独立且分离**的；
2. 依其性质**不是**受保护作品的延伸；
3. **未与之结合**成更大的程序。

加上一个限制：聚合及其产生的著作权**不得**用于限制用户的权利。

**实务意义**：
- Linux 发行版光盘里同时有 GPL 和专有软件 → 聚合体，互不传染；
- 但如果你把 GPL 库和专有代码**编译进同一个程序** → 不是聚合体，是衍生作品。

**【误读】**
「我们和 GPL 软件装在同一台服务器上，所以是聚合体」—— 不成立。「同一介质」不等于「聚合体」，聚合体要求的是**分发介质**上的并列，不是运行环境中的共存。

---

# 第 6 条 · 传递非源代码形式

## 6.总 · 三种方式

**【原文】**
> You may convey a covered work in object code form under the terms of sections 4 and 5, provided that you also convey the machine-readable Corresponding Source under the terms of this License, in one of these ways ...

**【解读】**
分发二进制时，必须同时提供**机器可读**的对应源码，方式三选一（a/b/d，c 是受限变体）。

## 6.a · 随附源码

**【原文】**
> Convey the object code in, or embodied in, a physical product (including a physical distribution medium), accompanied by the Corresponding Source fixed on a durable physical medium customarily used for software interchange.

**【解读】**
物理介质分发时，源码放在**耐用的、通常用于软件交换的**物理介质上。

**实务意义**：CD/DVD/U 盘可以；「我给你个网址你自己下」不行（那是 6.d）。

## 6.b · 书面要约

**【原文】**
> Convey the object code in, or embodied in, a physical product ..., accompanied by a written offer, valid for at least three years and valid for as long as you offer spare parts or customer support for that product model, to give anyone who possesses the object code either (1) a copy of the Corresponding Source ... for a price no more than your reasonable cost of physically performing this conveying of source, or (2) access to copy the Corresponding Source from a network server at no charge.

**【解读】**
书面要约的两个期限条件：

```
至少三年
   AND
不短于你为该产品型号提供备件或客户支持的期间
```

**取较长者。** 如果你的产品支持期是 10 年，要约就要有效 10 年。

价格限制："no more than your reasonable cost of physically performing this conveying of source" —— 只能收介质与邮寄的**实际成本**。

模板见 [templates/written-offer.md](templates/written-offer.md)。

## 6.c · 随附要约副本

**【原文】**
> Convey individual copies of the object code with a copy of the written offer to provide the Corresponding Source. This alternative is allowed only occasionally and noncommercially, and only if you received the object code with such an offer, in accord with subsection 6b.

**【解读】**
三个严格限制：
- **偶发**（occasionally）；
- **非商业**（noncommercially）；
- 你自己是**依 6b 收到**这份目标代码的。

**实务意义**：这条基本只适用于个人之间的零星传递，商业分发不能用。

## 6.d · 网络等价访问 ★

**【原文】**
> Convey the object code by offering access from a designated place (gratis or for a charge), and offer equivalent access to the Corresponding Source in the same way through the same place at no further charge. ... If the place to copy the object code is a network server, the Corresponding Source may be on a different server (operated by you or a third party) that supports equivalent copying facilities, provided you maintain clear directions next to the object code saying where to find the Corresponding Source. Regardless of what server hosts the Corresponding Source, you remain obligated to ensure that it is available for as long as needed to satisfy these requirements.

**【解读】**
这是网络分发最常用的方式。四个要点：

| 要点 | 措辞 |
|---|---|
| 同一地点 | "through the same place" |
| 等价访问 | "equivalent access" |
| 不额外收费 | "at no further charge" |
| 清晰指引 | "clear directions next to the object code" |

**允许跨服务器**：对应源码可以在另一台服务器上，但必须在目标代码旁边给出清晰指引。

**持续义务**："you remain obligated to ensure that it is available for as long as needed" —— 不是发布时给一次就完事，要**持续可用**。

**【实务影响】**
- 这是「源码链接半年后 404」构成违约的法律依据；
- 必须监控链接可用性。

## 6.e · P2P

**【原文】**
> Convey the object code using peer-to-peer transmission, provided you inform other peers where the object code and Corresponding Source of the work are being offered to the general public at no charge under subsection 6d.

**【解读】**
P2P 分发时，必须告知其他对等方 6d 的提供位置。

## 6.附 · 系统库的排除

**【原文】**
> A separable portion of the object code, whose source code is excluded from the Corresponding Source as a System Library, need not be included in conveying the object code work.

**【解读】**
如果某部分作为系统库被排除在对应源码之外，也不必随目标代码提供。

## 6.附 · 用户产品 ★

**【原文】**
> A "User Product" is either (1) a "consumer product", which means any tangible personal property which is normally used for personal, family, or household purposes, or (2) anything designed or sold for incorporation into a dwelling. In determining whether a product is a consumer product, doubtful cases shall be resolved in favor of coverage. ... A product is a consumer product regardless of whether the product has substantial commercial, industrial or non-consumer uses, unless such uses represent the only significant mode of use of the product.

**【解读】**
两个类别：
1. **消费品**：通常用于个人、家庭或家居目的的有形动产；
2. 为**并入住宅**而设计或销售的东西。

三条解释规则：

| 规则 | 措辞 | 含义 |
|---|---|---|
| 存疑从宽 | "doubtful cases shall be resolved in favor of coverage" | 拿不准就当作是 |
| 用途不影响定性 | "regardless of whether the product has substantial commercial, industrial or non-consumer uses" | 有商业用途也是消费品 |
| 唯一例外 | "unless such uses represent the only significant mode of use" | 只有当商业用途是**唯一**显著用途时才排除 |

**实务意义**：
- 智能音箱、路由器、手机、家用电器 → 消费品；
- 工业控制器 → 通常不是（如果它只用于工业）；
- 车载系统 → 有争议，按存疑从宽处理；
- 「我们这设备也卖给企业」不构成抗辩，除非企业是**唯一**显著用途。

## 6.附 · 安装信息 ★

**【原文】**
> "Installation Information" for a User Product means any methods, procedures, authorization keys, or other information required to install and execute modified versions of a covered work in that User Product from a modified version of its Corresponding Source. The information must suffice to ensure that the continued functioning of the modified object code is in no case prevented or interfered with solely because modification has been made.

**【解读】**
三个要素：

1. **方法、流程、授权密钥**或其他信息；
2. 足以从修改后的对应源码，在该用户产品中**安装并执行**修改版；
3. 必须确保修改后的目标代码**不因修改本身而被阻止或干扰运行**。

**第 3 点是反 Tivoization 的核心**：不能设计成「一旦检测到修改就拒绝启动」。

**实务意义**：
- 必须提供刷机方法；
- 必须提供签名密钥或解锁途径；
- 不能有「检测到非官方固件就变砖」的机制。

## 6.附 · 安装信息的适用条件

**【原文】**
> If you convey an object code work under this section in, or with, or specifically for use in, a User Product, and the conveying occurs as part of a transaction in which the right of possession and use of the User Product is transferred to the recipient in perpetuity or for a fixed term (regardless of how the transaction is characterized), the Corresponding Source conveyed under this section must be accompanied by the Installation Information. But this requirement does not apply if neither you nor any third party retains the ability to install modified object code on the User Product (for example, the work has been installed in ROM).

**【解读】**
触发条件：
- 在用户产品中/随用户产品/专为用户产品使用而分发；
- 且占有权与使用权被**永久或定期**转移。

**唯一豁免**：你及任何第三方**都不再有**安装修改版的能力（例如烧在 ROM 里）。

**实务意义**：
- "regardless of how the transaction is characterized" —— 不管你说这是「卖」还是「租」还是「服务」，实质转移了就算；
- ROM 豁免很窄：只要你或第三方还能刷机，就要提供安装信息。

## 6.附 · 安装信息不包含什么

**【原文】**
> The requirement to provide Installation Information does not include a requirement to continue to provide support service, warranty, or updates for a work that has been modified or installed by the recipient ... Access to a network may be denied when the modification itself materially and adversely affects the operation of the network or violates the rules and protocols for communication across the network.

**【解读】**
两个限制：
1. 不要求为用户修改后的版本继续提供支持、担保或更新；
2. 如果修改实质性损害网络运行或违反通信规则，可以拒绝网络访问。

**实务意义**：这是对厂商的保护 —— 不必为「用户刷了自制固件」负责，也可以拒绝让被篡改的设备连网（但不能仅仅因为「修改过」就拒绝）。

## 6.附 · 格式要求

**【原文】**
> Corresponding Source conveyed, and Installation Information provided, in accord with this section must be in a format that is publicly documented (and with an implementation available to the public in source code form), and must require no special password or key for unpacking, reading or copying.

**【解读】**
两个格式要求：
1. **已公开文档化**，且有公开源代码形式的实现；
2. **不得要求特殊密码或密钥**才能解包、阅读或复制。

**实务意义**：
- 不能把源码加密压缩包，密码「另外申请」；
- 不能只用私有格式打包；
- 不能用需要登录才能访问的私有仓库。

---

# 第 7 条 · 附加条款

## 7.1 · 附加许可

**【原文】**
> "Additional permissions" are terms that supplement the terms of this License by making exceptions from one or more of its conditions. ... If additional permissions apply only to part of the Program, that part may be used separately under those permissions, but the entire Program remains governed by this License without regard to the additional permissions.

**【解读】**
- 附加**许可**（放宽）会被视为许可证的一部分；
- 如果只适用于部分，该部分可单独使用，但**整个程序仍受本许可证约束**。

## 7.2 · 移除附加许可

**【原文】**
> When you convey a copy of a covered work, you may at your option remove any additional permissions from that copy, or from any part of it.

**【解读】**
你可以移除附加许可。这是「收紧」的权利。

**实务意义**：如果有人给项目加了「允许闭源」的附加许可，你分发时可以选择移除它（即要求下游开源）。

## 7.3 · 六类可附加条款 ★

**【原文】**
> Notwithstanding any other provision of this License, for material you add to a covered work, you may (if authorized by the copyright holders of that material) supplement the terms of this License with terms: a) ... b) ... c) ... d) ... e) ... f) ...

**【解读】**
六类允许的附加条款：

| 项 | 内容 | 实务用途 |
|---|---|---|
| a | 不同于第 15、16 条的免责或责任限制 | 加强免责 |
| b | 保留特定的合理法律声明或作者署名 | 要求署名 |
| c | 禁止虚假陈述来源；要求标注修改版 | 防止冒充 |
| d | 限制为宣传目的使用许可人或作者姓名 | 防止蹭名气 |
| e | **拒绝依商标法授予使用商号、商标、服务标记的权利** | **商标政策的法律基础** |
| f | 要求传递者赔偿许可人与作者 | 防止连带责任 |

**e 项是本项目 [TRADEMARK.md](../TRADEMARK.md) 的法律依据。**

**【重要限制】**
- 只能对你**自己添加的**材料附加；
- 需要**该材料著作权人的授权**（这也是 CLA 的作用之一）；
- 只能加义务，不能减权利。

## 7.4 · 进一步限制

**【原文】**
> All other non-permissive additional terms are considered "further restrictions" within the meaning of section 10. If the Program as you received it, or any part of it, contains a notice stating that it is governed by this License along with a term that is a further restriction, you may remove that term.

**【解读】**
- 除六类之外的限制性条款，都是「进一步限制」；
- 如果你收到的程序带有进一步限制，你**可以移除它**。

**实务意义**：这是「许可证清洗」条款。如果你拿到一个 GPL 项目，里面被人加了「禁止商用」，你可以把那句删掉 —— 因为它本来就不该存在。

## 7.5 · 条款的位置

**【原文】**
> If you add terms to a covered work in accord with this section, you must place, in the relevant source files, a statement of the additional terms that apply to those files, or a notice indicating where to find the applicable terms.

**【解读】**
必须在**相关源文件**中声明附加条款，或给出查找位置。

---

# 第 8 条 · 终止

## 8.1 · 违约即终止

**【原文】**
> You may not propagate or modify a covered work except as expressly provided under this License. Any attempt otherwise to propagate or modify it is void, and will automatically terminate your rights under this License (including any patent licenses granted under the third paragraph of section 11).

**【解读】**
三个关键词：
- **void**（无效）—— 尝试本身无效；
- **automatically terminate**（自动终止）—— 不需要通知，不需要诉讼；
- **including patent licenses** —— 专利许可也一并终止。

**实务意义**：这是「附解除条件」的文本依据。中国法院据此认定违约即侵权。

## 8.2 · 两条恢复路径 ★

**【原文】**
> However, if you cease all violation of this License, then your license from a particular copyright holder is reinstated (a) provisionally, unless and until the copyright holder explicitly and finally terminates your license, and (b) permanently, if the copyright holder fails to notify you of the violation by some reasonable means prior to 60 days after the cessation.

**【解读】**
第一条路径（主动停止）：

```
停止全部违规
    ↓
临时恢复（provisionally）
    ↓
60 天内权利人未通知
    ↓
永久恢复（permanently）
```

注意「**全部**违规」（all violation）—— 停一部分不算。

**【原文】**
> Moreover, your license from a particular copyright holder is reinstated permanently if the copyright holder notifies you of the violation by some reasonable means, this is the first time you have received notice of violation of this License (for any work) from that copyright holder, and you cure the violation prior to 30 days after your receipt of the notice.

**【解读】**
第二条路径（收到通知后改正）：

```
收到通知
    ↓
是该权利人对你的首次通知？（任何作品）
    ↓
30 天内改正
    ↓
永久恢复
```

三个条件：
1. 权利人**以合理方式**通知；
2. 这是**首次**通知（对该权利人的任何作品而言）；
3. 收到后 **30 天内**改正。

**【实务影响】**
- 「首次」是对**该权利人**而言，不是对「该作品」而言。如果你违反了他的另一个项目，已经收到过通知，这次就不适用；
- 30 天是硬期限；
- 改正要**在期限内完成**，不是「开始改」。

## 8.3 · 下游不受影响

**【原文】**
> Termination of your rights under this section does not terminate the licenses of parties who have received copies or rights from you under this License.

**【解读】**
你已经分发出去的副本，接收者的许可不受影响。

**实务意义**：你的违约不会让下游用户变成侵权者。这保护了生态，也意味着「收回已分发的副本」是不可能的。

## 8.4 · 不得获得新许可

**【原文】**
> If your rights have been terminated and not permanently reinstated, you do not qualify to receive new licenses for the same material under section 10.

**【解读】**
如果许可被终止且未永久恢复，你不能再依第 10 条就同一材料获得新许可。

**实务意义**：你被终止后，不能再通过「从别人那里拿一份」来重新获得许可。这堵死了规避路径。

---

# 第 9 条 · 获得副本无需接受

## 9.1 · 接收与运行不构成接受

**【原文】**
> You are not required to accept this License in order to receive or run a copy of the Program. Ancillary propagation of a covered work occurring solely as a consequence of using peer-to-peer transmission to receive a copy likewise does not require acceptance.

**【解读】**
- 接收副本不需要接受许可；
- 运行副本不需要接受许可；
- P2P 接收时的附带传播也不需要。

**实务意义**：这再次确认「只用不传」不产生任何合同义务。

## 9.2 · 但修改与传递需要接受

**【原文】**
> However, nothing other than this License grants you permission to propagate or modify any covered work. These actions infringe copyright if you do not accept this License. Therefore, by modifying or propagating a covered work, you indicate your acceptance of this License to do so.

**【解读】**
- 除了本许可证，没有任何东西授权你传播或修改；
- 不接受就做这些行为 = 侵权；
- 因此，修改或传播的行为**即表示接受**。

**实务意义**：这是「以行为承诺」的文本依据。不需要点击同意，行为本身就是接受。

---

# 第 10 条 · 下游接收者的自动许可

## 10.1 · 自动授权

**【原文】**
> Each time you convey a covered work, the recipient automatically receives a license from the original licensors, to run, modify and propagate that work, subject to this License. You are not responsible for enforcing compliance by third parties with this License.

**【解读】**
- 接收者直接从**原始许可人**处获得许可，不经过你；
- 你不负责强制第三方合规。

**实务意义**：
- 你不需要（也不能）给下游「发放」许可；
- 下游违反许可证，责任在他们，不在你；
- 但如果你**明知**下游会违反仍分发，可能有间接责任风险。

## 10.2 · 实体交易

**【原文】**
> An "entity transaction" is a transaction transferring control of an organization, or substantially all assets of one, or subdividing an organization, or merging organizations. If propagation of a covered work results from an entity transaction, each party to that transaction who receives a copy of the work also receives whatever licenses to the work the party's predecessor in interest had or could give under the previous paragraph, plus a right to possession of the Corresponding Source of the work from the predecessor in interest, if the predecessor has it or can get it with reasonable efforts.

**【解读】**
并购、分立、资产转让时：
- 接收方获得前手的全部许可；
- 并有权从前手处获得对应源码。

**实务意义**：这是并购尽调中「源码归档」重要的原因 —— 交割后买方有权索取。

## 10.3 · 禁止进一步限制 ★

**【原文】**
> You may not impose any further restrictions on the exercise of the rights granted or affirmed under this License. For example, you may not impose a license fee, royalty, or other charge for exercise of rights granted under this License, and you may not initiate litigation (including a cross-claim or counterclaim in a lawsuit) alleging that any patent claim is infringed by making, using, selling, offering for sale, or importing the Program or any portion of it.

**【解读】**
两个明确禁止：
1. **不得收费**（许可费、版税或其他费用）；
2. **不得提起专利诉讼**（包括反诉、交叉请求）。

**实务意义**：
- 「分发时收许可费」违反本条；
- 「用 AGPL 代码的同时告对方专利侵权」也违反本条；
- 这一条是「附加商用限制无效」的另一个依据 —— 收费限制与第 10.3 条冲突。

---

# 第 11 条 · 专利

## 11.1 · 贡献者与必要专利权利要求

**【原文】**
> A "contributor" is a copyright holder who authorizes use under this License of the Program or a work on which the Program is based. ... A contributor's "essential patent claims" are all patent claims owned or controlled by the contributor, whether already acquired or hereafter acquired, that would be infringed by some manner, permitted by this License, of making, using, or selling its contributor version, but do not include claims that would be infringed only as a consequence of further modification of the contributor version.

**【解读】**
- 贡献者 = 授权使用本程序的著作权人；
- 必要专利权利要求 = 其贡献者版本**必然**侵犯的权利要求；
- **不包括**「只有进一步修改才会侵犯」的权利要求。

**实务意义**：贡献者的专利许可范围限于「原样使用其贡献」，不包括「你改完之后可能侵犯的专利」。

## 11.2 · 专利授权

**【原文】**
> Each contributor grants you a non-exclusive, worldwide, royalty-free patent license under the contributor's essential patent claims, to make, use, sell, offer for sale, import and otherwise run, modify and propagate the contents of its contributor version.

**【解读】**
非独占、全球、免版税的专利许可，覆盖制造、使用、销售、许诺销售、进口、运行、修改、传播。

## 11.3 · 防御性终止

**【原文】**
> ... you may not institute litigation ... alleging that any patent claim is infringed by making, using, selling, offering for sale, importing, running, modifying or propagating any contributor version ...

**【解读】**
三种情形下不得提起专利诉讼：
- a) 为传递你依本许可证收到的作品（不含主张作品本身侵权）；
- b) 为传递你修改后的版本（修改是为遵守许可证）；
- c) 针对任何依第 11 条第三段授予你专利许可的一方。

**实务意义**：你可以告别人侵犯**你的**专利，但不能用**本项目的**专利许可去告本项目。

---

# 第 12 条 · 不得放弃他人的自由

## 12.1 · 冲突时不能免责

**【原文】**
> If conditions are imposed on you (whether by court order, agreement or otherwise) that contradict the conditions of this License, they do not excuse you from the conditions of this License. If you cannot convey a covered work so as to satisfy simultaneously your obligations under this License and any other pertinent obligations, then as a consequence you may not convey it at all.

**【解读】**
- 外部条件（法院命令、协议）**不能**免除本许可证义务；
- 如果无法同时满足，**你根本不能分发**。

**实务意义**：
- 「客户合同要求闭源」不是抗辩；
- 「法院禁令禁止我开源」也不是抗辩 —— 你只能不分发；
- 签约前必须检查冲突。

## 12.2 · 版税的例子

**【原文】**
> For example, if you agree to terms that obligate you to collect a royalty for further conveying from those to whom you convey the Program, the only way you could satisfy both those terms and this License would be to refrain entirely from conveying the Program.

**【解读】**
如果你签了「必须收版税」的协议，与本许可证冲突，唯一出路是**不分发**。

---

# 第 13 条 · 远程网络交互 ★

## 13.1 · 义务

**【原文】**
> Notwithstanding any other provision of this License, if you modify the Program, your modified version must prominently offer all users interacting with it remotely through a computer network (if your version supports such interaction) an opportunity to receive the Corresponding Source of your version by providing access to the Corresponding Source from a network server at no charge, through some standard or customary means of facilitating copying of software.

**【直译】**
**尽管本许可证有任何其他规定**，如果你修改了本程序，你的修改版必须向**所有通过网络远程与它交互的用户**（如果你的版本支持此类交互）**显著地**提供机会，使其能够通过在网络服务器上提供对应源码的方式、**免费**地、通过某种**标准的或惯常的**便于复制软件的方式，获得**你的版本**的对应源码。

**【逐句拆解】**

| 片段 | 含义 |
|---|---|
| "Notwithstanding any other provision" | **不受第 0 条 convey 定义限制** |
| "if you modify the Program" | 前提：你修改了 |
| "all users interacting with it remotely through a computer network" | 对象：所有远程网络用户 |
| "if your version supports such interaction" | 条件：你的版本支持网络交互 |
| "prominently offer" | 方式：显著地提供 |
| "the Corresponding Source of your version" | 内容：**你的版本**的对应源码 |
| "from a network server at no charge" | 免费 |
| "through some standard or customary means" | 手段：标准或惯常方式 |

**【关键点：为什么需要 "Notwithstanding"】**

因为第 0 条明确说「仅网络交互不构成 convey」。如果没有这句话，有人会主张「第 13 条只适用于 convey 的情形」，从而把 SaaS 排除。这句话堵死了这个解释。

**【"your version"】**

不是「上游版本」，不是「最新版本」，是**你的版本**。如果你线上跑的是 v1.2 修改版，提供 v1.3 的源码不算履行。

**【"prominently"】**

显著。实务标准：
- 页脚、「关于」页、「法律信息」页 → 通常够；
- 需要登录才能看到 → 不够；
- 需要三层点击 → 不够；
- 只在文档里提一句 → 不够。

**【"standard or customary means"】**

标准或惯常的复制方式：HTTP 下载、Git 仓库、FTP 都可以。自定义的私有协议不行。

## 13.2 · 不适用于既有版本

**【原文】**
> This requirement applies to the modified version, not to the Program as a whole, and does not apply to any version of the Program that you received and modified prior to the date you received this License.

**【解读】**
- 义务针对**你的修改版**，不是整个程序；
- 如果你在收到本许可证**之前**就已经修改了某版本，本要求不适用。

**实务意义**：这条主要是历史遗留问题的处理，对当前使用者影响不大。

## 13.3 · 与第 6 条的关系

第 13 条**替代**第 6 条在网络场景下的适用，而不是叠加：

| 场景 | 适用条款 | 义务 |
|---|---|---|
| 分发二进制 | 第 6 条 | 提供对应源码给接收者 |
| 提供网络服务 | **第 13 条** | 提供对应源码给用户 |
| 两者都有 | 两条都适用 | 分别履行 |

---

# 第 14 条 · 修订版本

## 14.1 · 新版本的发布

**【原文】**
> The Free Software Foundation may publish revised and/or new versions of the GNU Affero General Public License from time to time. Such new versions will be similar in spirit to the present version, but may differ in detail to address new problems or concerns.

**【解读】**
FSF 可发布新版本，要求「精神相似，细节可不同」。

## 14.2 · 或更新版本

**【原文】**
> Each version is given a distinguishing version number. If the Program specifies that a certain numbered version of the GNU Affero General Public License "or any later version" applies to it, you have the option of following the terms and conditions either of that numbered version or of any later version published by the Free Software Foundation.

**【解读】**
「第 3 版或任何更新版本」= 你可以选择任一后续版本。

**实务意义**：这就是 `-or-later` 的含义。好处是自动兼容未来版本，风险是未来版本可能更严（虽然第 14.4 条限制了对作者的额外义务）。

## 14.3 · 未指定版本

**【原文】**
> If the Program does not specify a version number of the GNU Affero General Public License, you may choose any version ever published by the Free Software Foundation.

**【解读】**
如果没写版本号，你可以选任意版本。

**实务意义**：这是不建议的做法 —— 不确定性太大。项目应当明确写 `-only` 或 `-or-later`。

## 14.4 · 代理人

**【原文】**
> If the Program specifies that a proxy can decide which future versions of the GNU Affero General Public License can be used, that proxy's public statement of acceptance of a version permanently authorizes you to choose that version for the Program.

**【解读】**
指定代理人可决定适用哪些未来版本。

## 14.5 · 不得增加作者义务

**【原文】**
> Later license versions may give you additional or different permissions. However, no additional obligations are imposed on any author or copyright holder as a result of your choosing to follow a later version.

**【解读】**
后续版本可以给你更多许可，但**不会**给作者增加义务。

**实务意义**：这是 `-or-later` 的安全阀 —— 你不用担心未来版本让你承担更多责任。

---

# 第 15–17 条 · 免责与责任限制

## 15 · 免责声明

**【原文】**
> THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY APPLICABLE LAW. EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE. THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM IS WITH YOU.

**【解读】**
- 无任何担保（明示或默示）；
- 包括适销性、特定用途适用性；
- 质量与性能的**全部风险**由使用者承担。

**实务意义**：
- 买商业授权买的**不是**担保；
- 如果你需要担保，必须单独约定；
- 全大写是为了在美国法下满足「显著」要求。

## 16 · 责任限制

**【原文】**
> IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE USE OR INABILITY TO USE THE PROGRAM ...

**【解读】**
- 不承担任何损害赔偿；
- 包括一般、特殊、偶然、后果性损害；
- 即使已被告知可能发生。

## 17 · 第 15、16 条的解释

**【原文】**
> If the disclaimer of warranty and limitation of liability provided above cannot be given local legal effect according to their terms, reviewing courts shall apply local law that most closely approximates an absolute waiver of all civil liability in connection with the Program, unless a warranty or assumption of liability accompanies a copy of the Program in return for a fee.

**【解读】**
如果免责在当地法下无效，法院应适用**最接近于完全放弃民事责任**的当地法。

**实务意义**：这是「兜底条款」，防止某些法域（如消费者保护法较强的国家）让免责失效。

---

# 附：条款关系图

```
┌─────────────────────────────────────────────────────────┐
│ 第 2 条：基本许可                                        │
│   ├─ 运行无限制（2.2）                                  │
│   ├─ 输出不受约束（2.3）                                │
│   └─ 不传递无义务（2.5）★                              │
└─────────────────────────────────────────────────────────┘
                        │
        ┌───────────────┴───────────────┐
        ↓                               ↓
┌───────────────────┐         ┌───────────────────┐
│ 第 4-6 条：分发    │         │ 第 13 条：网络     │
│   ├─ 4：原样源码   │         │   修改 + 网络交互  │
│   ├─ 5：修改源码   │         │   → 提供源码       │
│   └─ 6：二进制     │         │   （不要求 convey）│
│       └─ 对应源码  │         └───────────────────┘
└───────────────────┘
        │                               │
        └───────────────┬───────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│ 第 1 条：对应源码的定义（什么算「给源码」）              │
│ 第 7 条：可附加的条款（只能加义务）                     │
│ 第 10 条：下游自动授权（不能再许可、不能加限制）        │
│ 第 11 条：专利（防御性）                                │
│ 第 12 条：外部冲突不免责                                │
│ 第 8 条：违约即终止（+ 两条恢复路径）★                  │
│ 第 15-17 条：免责与责任限制                             │
└─────────────────────────────────────────────────────────┘
```

---

# 附：最高频的五个误读

| # | 误读 | 正确理解 | 依据 |
|---|---|---|---|
| 1 | 「第 0 条说网络交互不算传递，所以 SaaS 不用开源」 | 第 0 条只定义 convey；第 13 条**独立**设定义务，开头有 "Notwithstanding" | 0.7 + 13.1 |
| 2 | 「用了 AGPL 工具，产出也要开源」 | 输出仅在**自身构成受保护作品**时才受约束 | 2.3 |
| 3 | 「我只开源我改的部分」 | 必须就**整份作品整体**授权 | 5.c |
| 4 | 「动态链接 AGPL 库没事，LGPL 就可以」 | LGPL 才有动态链接豁免，AGPL 没有；且「亲密数据通信」的库属于对应源码 | 1.4 |
| 5 | 「AGPL 不能收费」 | "any price or no price"，明确允许 | 4.2 |

---

> 本文为工程与法务讨论用途，不构成法律意见。所有引用均为摘录，完整条款以 [LICENSE](agpl-text.md) 为准。
