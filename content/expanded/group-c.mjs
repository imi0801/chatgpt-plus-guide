const checkedAt = "2026-09-19";
const links = {
  go: ["OpenAI：ChatGPT Go 说明", "https://help.openai.com/en/articles/11989085-what-is-chatgpt-go"],
  plus: ["OpenAI：Plus 说明", "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus"],
  pro: ["OpenAI：Pro 档位与额度", "https://help.openai.com/en/articles/9793128-what-is-chatgpt-pro"],
  payment: ["OpenAI：银行卡被拒排查", "https://help.openai.com/en/articles/7232916-why-was-my-credit-card-declined"],
  regions: ["OpenAI：ChatGPT 支持地区", "https://help.openai.com/en/articles/7947663-chatgpt-supported-countries"],
  cancel: ["OpenAI：按购买渠道取消订阅", "https://help.openai.com/en/articles/7232927-how-do-i-cancel-my-chatgpt-subscription"],
  billing: ["OpenAI：账单与发票管理", "https://help.openai.com/en/articles/8554956-chatgpt-plus-billing-faq"],
  pricing: ["OpenAI：ChatGPT 定价页", "https://openai.com/chatgpt/pricing/"],
  team: ["OpenAI：ChatGPT Team 说明", "https://help.openai.com/en/articles/8265053-what-is-chatgpt-team"],
  merchant: ["OKAI66：充值流程与账号信息要求", "https://okai66.com/guide"],
};
const section = (h2, html) => ({ h2, html });
const table = (headers, rows) => `<div class="table-scroll" tabindex="0" role="region" aria-label="对比表，可横向滚动"><table><thead><tr>${headers.map(x => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const source = (...keys) => keys.map(key => ({ title: links[key][0], url: links[key][1] }));
const lead = (text) => `<p class="lead">${text}</p>`;
const callout = (kind, html) => `<div class="callout callout-${kind}">${html}</div>`; // kind: tip | warn | note
const next = (items) => section("接下来可以看", `<ul>${items.map(([slug, label]) => `<li><a href="/${slug}/">${label}</a></li>`).join("")}</ul>`);
const post = (title, description, sections, sources, extra = {}) => ({ title, description, sections, sources, checkedAt, updated: checkedAt, ...extra });

const ext = (key, text) => `<a href="${links[key][1]}" rel="noopener" target="_blank">${text}</a>`;

export const posts = {
  "chatgpt-go-plan": post("ChatGPT Go 是什么？和 Plus 的区别、国内能不能买", "ChatGPT Go 是什么？它是官方推出的低于 Plus 的入门付费套餐，消息与工具配额高于免费版但低于 Plus，目前覆盖全部 ChatGPT 支持地区，币种看结算页。本页详细对比免费版、入门档与 Plus 的功能差别，并解释国内账号看不到该选项的原因。", [
    section("官方入门付费档：定位与支持范围", `${lead("ChatGPT Go 是什么？它是 OpenAI 推出的入门付费档，月费与配额均低于 Plus、高于免费版。因中国大陆未列入支持地区，国内账号通常看不到也无法直接购买。")}<p>Go 最初只在部分国家推出，之后逐步扩展到更多地区。具体哪些地区可用、每个地区定价多少，OpenAI 会随时调整，以${ext("pricing", "官方定价页")}和账号内“升级计划”页面的实际显示为准。不同地区的 Go 可能以当地货币计价，与美元价格不一定能直接换算。</p><p>可以把 Go 理解成“免费版的加强版”：常用功能的上限提高了，但离 Plus 仍有距离；包含 Pro 在内的全档位对比另见<a href="https://dsom-w.github.io/chatgpt-plus-pro-recharge/go-plus-pro/" target="_blank" rel="noopener">ChatGPT Go Plus Pro 区别</a>。对大多数重度用户来说，它并不能替代 <a href="/chatgpt-plus/">Plus</a>。</p>`),
    section("ChatGPT Go 和 Plus 区别及免费版对比表", `${table(["对比项", "Free 免费版", "Go", "Plus"], [["价格", "免费", "低于 Plus 的入门档，以定价页为准", "每月 20 美元，以结算页为准"], ["可用地区", "官方支持地区", "官方支持地区", "官方支持地区"], ["消息额度", "最低", "高于免费版", "高于 Go"], ["图片生成、文件上传等", "有限", "比免费版宽松", "更宽松"], ["高级模型与新功能", "有限或无", "部分开放，以页面为准", "更完整，新功能通常较早开放"], ["适合谁", "偶尔使用", "每天轻度使用、预算敏感", "工作学习中高频使用"]])}<p>表里没有写具体倍数，是因为各档额度会随模型和负载调整，官方也以帮助文档和页面提示为准。判断时看两个问题：你是否经常在免费版里碰到“已达上限”，以及你是否需要 Plus 独有或优先开放的能力。额度的一般规则见<a href="/chatgpt-plus-usage-limits/">ChatGPT 额度怎么算</a>。</p>${callout("note", `<p>Go 的功能清单变化较快，某项能力是否包含在 Go 里，以升级页面上的套餐对比说明为准，不要依据第三方截图或旧文章判断。</p>`)}`),
    section("为什么国内看不到 Go 选项", `<p>升级页面展示哪些套餐，是按账号和访问所在地区决定的；若升级入口直接变灰可对照<a href="/chatgpt-upgrade-button-not-working/">ChatGPT 升级按钮灰色</a>。国内看不到 Go 选项，最常见的原因有三个：</p><ol><li><strong>地区不在 Go 开放范围内</strong>：Go 已覆盖 ChatGPT 支持地区。中国大陆未列入 ${ext("regions", "ChatGPT 官方支持地区")}，自然不会出现 Go。</li><li><strong>登录方式或渠道不同</strong>：网页端和 App 内展示的套餐可能不同；App 内购买受商店地区影响，Apple 或 Google 账号所在地区决定能看到什么。</li><li><strong>已经是付费用户</strong>：已订阅 Plus 或 Pro 的账号，升级页面的展示会不同，是否能降级到 Go 以页面提示为准。</li></ol><p>购买第三方服务不会改变官方地区限制。用网络工具切换到开放 Go 的地区，也不能保证付款卡、账单地址与账号地区匹配，反而可能引发付款被拒或安全验证，相关风险见<a href="/chatgpt-not-available-in-your-country/">“所在国家不支持”提示怎么办</a>。</p>`),
    section("国内能买 ChatGPT Go 吗与付款门槛", `<p>就算页面上出现了 Go，国内用户还要过付款这一关。Go 在不同地区往往以当地货币计价，并可能要求当地的付款方式或发卡地区。国内常见的双币信用卡是否能完成支付，以结算页的实际结果为准，被拒时按<a href="/chatgpt-payment-declined/">支付被拒排查</a>处理，不要反复重试。</p><p>还有一点容易被忽略：地区定价的套餐通常和账号地区绑定。账号地区、付款卡地区和日常登录地区不一致时，后续续费、取消和退款都可能变得麻烦。</p>${callout("warn", `<p>市面上如果有“代开 Go”，先问清是在你自己的账号上开通，还是交付一个其他地区的成品账号，以及到期后如何续费。成品账号的归属和聊天记录都不在你手里，参考<a href="/chatgpt-plus-own-account-vs-shared/">自有账号与共享账号的区别</a>。</p>`)}`),
    section("哪些轻度场景适合订 Go、哪些不适合", `<p>如果你所在的地区能正常购买 Go，它适合这样的人：</p><ul><li>每天都用，但主要是问答、改写、翻译等轻度任务。</li><li>免费版额度经常不够，但又用不满 Plus。</li><li>预算有限，对最新模型和新功能的优先体验没有强需求。</li></ul><p>不太适合的情况：</p><ul><li>需要长时间写代码、分析大文件、做深度研究，Go 的额度很快会用完。</li><li>工作依赖某项只在 Plus 或更高档开放的能力。</li><li>购买本身需要额外折腾（换地区、找当地卡），省下的差价可能还不够覆盖成本和风险。</li></ul>`),
    section("在支持地区，什么情况下选 Plus", `<p>Plus 也受地区限制，换套餐不能解决服务不可用的问题。符合条件时，可以先看免费版和 Plus 的差距，详见 <a href="/chatgpt-plus-vs-free/">Plus 和免费版的区别</a>。以下几类用户可以直接考虑 Plus：</p><ul><li>工作或学习中每天高频使用，经常触发免费版上限。</li><li>需要经常使用图片生成、文件分析、更强的推理模型等功能。</li><li>工作需要的具体工具在套餐对比页列为 Plus 可用、Go 不可用。</li></ul><p>Plus 官方价格是每月 20 美元，换算成人民币的方法见 <a href="/chatgpt-plus-price-cny/">Plus 人民币多少钱</a>。如果 Plus 的额度也不够，再考虑 <a href="/plus-vs-pro/">Pro</a>。没有海外卡的话，可以比较<a href="/chatgpt-plus-recharge-2026-alipay-wechat/">支付宝、微信购买的条件</a>，重点看交付方式和售后约定。</p>`),
    next([["chatgpt-go-to-plus", "已经订了 Go，怎么升级 Plus？"], ["chatgpt-plus-vs-free", "Plus 和免费版有什么区别"], ["chatgpt-plus", "ChatGPT Plus 怎么开通"], ["chatgpt-not-available-in-your-country", "提示所在国家不支持怎么办"], ["chatgpt-plus-usage-limits", "额度怎么算"]]),
  ], source("go", "pricing", "regions", "plus"), {
    summary: ["Go 是低于 Plus 的入门档，额度介于免费版和 Plus 之间", "可用地区与价格以官方定价页和账号内提示为准", "改选 Plus 不能解除服务地区限制"],
    faq: [
      ["ChatGPT Go 多少钱一个月？", "Go 是价格低于 Plus 的官方入门付费档，不同开放国家往往按当地货币单独定价，具体金额一律以官方定价页和账号内升级页面实时显示为准。"],
      ["国内能买 ChatGPT Go 吗？", "截至核验日不能直接购买。中国大陆未列入官方支持地区，也不在 Go 的开放范围内，国内账号通常看不到该入口，第三方代充也无法改变地区限制。"],
      ["ChatGPT Go 和 Plus 的额度差多少？", "Go 的配额高于免费版但明显低于 Plus，且部分高级推理模型与深度工具仍需 Plus 才能解锁，配额刷新机制见<a href=\"/chatgpt-plus-usage-limits/\">额度怎么算</a>。"],
      ["已经订阅了 Plus 还能降级换成 Go 吗？", "能否降级取决于你的账号所在地区是否开放了 Go，以升级页面和账单管理页提示为准；先看原平台是否支持直接变更套餐。只有打算换计费平台，才应先取消并等原订阅到期。"],
      ["为什么别人的账号能看到 Go，我的看不到？", "升级页展示的套餐与账号地区、访问网络地区及手机应用商店地区绑定；对方处于开放了 Go 的地区或商店环境就会看到，你的账号不一定显示。"],
      ["订阅 ChatGPT Go 能用最新的推理模型吗？", "具体可用模型以升级页套餐对比表为准；官方新发布的旗舰推理模型与高算力功能通常会优先向 Plus 及 Pro 档位开放，依赖核心能力建议直接选 Plus。"],
    ],
    updated: "2026-12-24",
    checkedAt: "2026-12-24",
    changelog: [["2026-12-24", "更新 Go 支持范围与升降档说明。"], ["2026-09-19", "新增文章：说明 Go 的定位、与 Free 和 Plus 的对比、国内看不到 Go 的原因与选择建议。"]],
    product: "plus",
  }),

  "chatgpt-account-banned-subscription": post("ChatGPT 账号被封了怎么办？订阅还会扣费吗、能退款吗", "ChatGPT 账号被封了怎么办？第一步先回原购买渠道检查有效订阅并手动取消自动续费止损，再通过官方帮助中心提交账号申诉。本页逐条对照常见停用英文提示、按实际收款方申请退款流程与日常防封措施。", [
    section("账号被停用后的止损与申诉顺序", `${lead("ChatGPT 账号被封了怎么办？先按购买渠道检查并主动取消自动续费止损，再通过 OpenAI 帮助中心提交申诉。退款必须找实际收款方（官方、苹果、谷歌或商家）申请。")}<p>顺序很重要：申诉可能需要一段时间，而订阅续费不会等你。尤其是 App 内订阅，由商店独立管理，ChatGPT 账号被停用不代表商店那边的订阅自动停止。</p><p>如果你不确定账号是被封了还是只是登录异常、网络问题，先看下一节的提示原文对照，再看<a href="/chatgpt-plus-common-errors/">常见报错汇总</a>；代充与掉订阅的甄别另见<a href="https://imi0801.github.io/chatgpt-plus-recharge-guide/account-ban/" target="_blank" rel="noopener">ChatGPT 代充会封号吗</a>。</p>`),
    section("提示 Your account has been deactivated 等原文对照", `${table(["提示原文（可能因版本不同有差异）", "大致含义", "先做什么"], [["Your account has been deactivated", "账号已被停用", "查看注册邮箱是否收到说明邮件，准备申诉"], ["You do not have an account because it has been deleted or deactivated", "账号已删除或停用", "确认是否本人曾申请删除，否则按停用处理"], ["Access denied / Unable to load", "访问被拒或加载失败，不一定是封号", "换网络、清缓存、换浏览器再试"], ["Unusual activity detected", "检测到异常活动，可能只是临时限制", "停止频繁操作，稍后再试，完成验证"], ["邮件告知违反使用政策", "因政策原因停用", "阅读邮件中的原因与申诉说明"]])}<p>提示文字会随版本调整，以你实际看到的内容为准。判断是否真的被停用，最可靠的依据是注册邮箱里来自 OpenAI 的通知邮件，以及换设备、换网络后是否仍然显示同样的提示；若是地区拦截见<a href="/chatgpt-not-available-in-your-country/">ChatGPT not available</a>。</p>`),
    section("OpenAI 账号申诉官方入口与材料准备", `<p>OpenAI 账号申诉只能通过官方渠道提交。常见入口是 <a href="https://help.openai.com/" rel="noopener" target="_blank">OpenAI 帮助中心</a>右下角的对话支持，或停用通知邮件里给出的申诉方式。具体入口以通知邮件和帮助中心当前说明为准。</p><ol><li>用注册账号的邮箱联系，说明账号邮箱和发现被停用的时间。</li><li>如实说明使用情况，不要编造，也不要复制网上的“申诉模板”。</li><li>如有付费订阅，附上脱敏后的收据编号（收据查找方法见<a href="/chatgpt-invoice-receipt/">ChatGPT 发票怎么开</a>），说明订阅渠道。</li><li>保存所有往来邮件，等待回复，不要反复提交同样内容。</li></ol>${callout("warn", `<p>申诉结果由 OpenAI 决定，是否恢复、需要多久都没有公开承诺。声称能“内部渠道解封”“保证恢复”的第三方服务，本站无法核实，且通常要求你交出账号凭据，风险需要自行判断。</p>`)}`),
    section("被封后订阅还会扣费吗：四渠道停扣方法", `<p>不能假设被封后订阅会自动停止扣费。是否继续扣款取决于订阅在哪里购买，更可靠的做法是按渠道主动检查并取消：</p>${table(["购买渠道", "被封后怎么查", "取消入口"], [["ChatGPT 网页", "看收款邮件和银行卡流水是否仍有扣款", "账号无法登录时，通过帮助中心联系支持处理"], ["Apple App 内订阅", "iPhone 设置 → 姓名 → 订阅", "在系统订阅列表中直接取消"], ["Google Play 订阅", "Google Play → 订阅", "在 Play 订阅列表中直接取消"], ["第三方订单", "看订单约定", "联系商家，多为一次性交付，无自动扣费"]])}<p>App 内订阅由商店管理，即使 ChatGPT 账号无法登录，也可以在商店里取消，这一步最好第一时间完成。网页订阅在无法登录时没法自己点取消，需要联系官方支持说明情况；同时留意银行卡流水，必要时可以咨询发卡行如何处理后续扣款。各渠道的完整取消路径见<a href="/chatgpt-plus-cancel-manage/">取消订阅操作入口</a>。</p>`),
    section("被封后怎么按实际收款方申请退款", `<p>退款没有统一规则，由实际收款方按自己的政策处理：</p><ul><li><strong>网页订阅</strong>：通过帮助中心联系 OpenAI 支持，说明账号被停用和扣款情况。是否退款、退多少，以支持回复为准。</li><li><strong>Apple</strong>：在 Apple 的“报告问题”页面按订单申请，由 Apple 审核。</li><li><strong>Google Play</strong>：在 Play 的订单记录中申请退款，按 Google 的政策处理。</li><li><strong>第三方</strong>：按下单时的售后约定处理。成品号、共享号被封是否算商家责任，要看事先是否有书面约定。</li></ul><p>申请时准备好收据、扣款时间和账号邮箱。详细流程和被拒后的处理见<a href="/chatgpt-refund/">ChatGPT 退款怎么申请</a>。</p>`),
    section("成品号共享号被封为什么更难申诉", `<p>这类账号的风险来自使用方式，而不是某个具体商家：</p><ul><li><strong>多地多设备同时登录</strong>：共享号往往有多人在不同城市、不同网络下使用，登录环境频繁变化，容易触发安全验证或风控。</li><li><strong>来源不可控</strong>：成品号的注册信息、付款方式和历史使用记录你都不知道，前任使用者的行为也可能影响账号。</li><li><strong>无法自证归属</strong>：申诉时需要证明是账号所有人，而成品号的注册邮箱、付款记录往往不在你手里，申诉很难进行。</li><li><strong>内容不受控</strong>：共享账号里任何一个人提交违规内容，影响的是整个账号。</li></ul><p>两种交付方式的完整对比见<a href="/chatgpt-plus-own-account-vs-shared/">自有账号与共享账号的区别</a>。</p>`),
    section("日常使用怎么降低账号被停用的风险", `<ul><li><strong>不要频繁切换地区</strong>：截至核验日，中国大陆未列入 ${ext("regions", "ChatGPT 官方支持地区")}。频繁用 VPN 在不同国家之间切换，登录环境与账单地区反复变化，容易触发异常检测。</li><li><strong>不要共享账号</strong>：一个账号一个人用，不要把密码、验证码或 Session 交给他人。</li><li><strong>遵守使用政策</strong>：不要尝试生成违规内容，不要用脚本批量调用网页版。</li><li><strong>保护登录安全</strong>：开启多因素验证，注册邮箱保持可用，便于接收通知和申诉。</li><li><strong>保留付款凭据</strong>：收据和订单截图集中保存，出问题时能快速证明归属和申请退款。</li></ul><p>更多日常安全习惯见<a href="/chatgpt-plus-account-safety/">账号安全指南</a>。如果需要重新开通，建议注册自己长期使用的账号，而不是再买一个成品号。</p>`),
    next([["chatgpt-refund", "ChatGPT 退款怎么申请"], ["chatgpt-plus-cancel-manage", "按渠道取消订阅"], ["chatgpt-plus-account-safety", "账号安全指南"], ["chatgpt-plus-change-account", "怎么把订阅换到另一个账号"]]),
  ], source("cancel", "billing", "regions"), {
    summary: ["被封后订阅不一定自动停，要按购买渠道主动取消", "申诉走官方帮助中心，结果由 OpenAI 决定", "退款找实际收款方，共享号与成品号更难申诉"],
    faq: [
      ["ChatGPT 账号被封后订阅会自动取消扣费吗？", "不能假设会自动停扣。苹果或谷歌应用内订阅归商店独立管理，账号停用后仍可能按月续扣，必须去商店订阅列表手动取消；网页订阅需联系官方支持处理。"],
      ["账号被停用后当月还没用完的会员能退款吗？", "可以提交申请，但不保证获批。网页订阅联系 OpenAI 支持，应用内购向 Apple 或 Google 提交，代充按商家约定处理，材料见<a href=\"/chatgpt-refund/\">退款说明</a>。"],
      ["向 OpenAI 提交账号申诉一般多久出结果？", "官方没有公开承诺固定的申诉审核时长，也不承诺一定恢复。用注册邮箱如实提交一次后保留往来邮件等待即可，不要重复刷单拖慢进度。"],
      ["页面提示 Access denied 是不是被封号了？", "不一定。访问被拒或无法加载多与网络线路波动、浏览器缓存有关；只有换网络和设备仍提示账号已停用、且邮箱收到停用通知才算封号。"],
      ["买的合租共享号或成品号被封了该找谁处理？", "这类账号的注册邮箱和初始付款记录通常不在你手里，无法向官方自证归属申诉，只能按下单前与卖家的书面售后约定协商处理。"],
      ["账号被封后还能用原来的邮箱重新注册吗？", "账号停用期间通常无法直接用同一个邮箱重新注册新号。应先按停用邮件指引走正规申诉流程，不要尝试绕过限制批量注册。"],
    ],
    changelog: [["2026-09-19", "新增文章：覆盖被封提示原文、申诉入口、订阅扣费与取消、退款渠道和预防建议。"]],
    product: "plus",
    showCta: false,
  }),

  "chatgpt-plus-price-cny": post("ChatGPT Plus 人民币多少钱？税费、汇率与报价怎么算", "ChatGPT Plus 人民币多少钱？官方标价每月 20 美元，按结算汇率折算约 140–150 元人民币浮动，实际信用卡入账金额还取决于账单地区销售税、发卡行货币转换费或第三方代充渠道定价。本页提供换算公式与商家报价核对清单。", [
    section("官方标价折算与三层费用构成", `${lead("ChatGPT Plus 人民币多少钱？官方月费 20 美元，按汇率折算约 140–150 元人民币并随牌价浮动；外币卡实付还可能含当地销售税与货币转换费，以结算页和账单为准。")}<p>所以算清实际支出要分三层看：官方标价（20 美元）、结算金额（标价加税费，按账单地区计算）、你实际被扣的人民币（结算金额按发卡行汇率换算，可能再加手续费）；国内各开通渠道的实付价对比也可参考<a href="https://imi0801.github.io/chatgpt-plus-recharge-guide/price/" target="_blank" rel="noopener">ChatGPT Plus 多少钱</a>。</p><p>购买渠道也会影响价格：网页结算、App Store、Google Play、第三方各有各的定价方式。开通流程本身见 <a href="/chatgpt-plus/">Plus 开通指南</a>。</p>`),
    section("人民币价格换算公式：自己算清刷卡实付", `<p>用外币卡在网页端订阅，可以按下面的人民币价格换算公式估算每月实际支出：</p><blockquote>人民币支出 ≈（20 美元 + 当地税费）× 发卡行结算汇率 ×（1 + 货币转换费率）</blockquote><ol><li><strong>标价</strong>：20 美元，以结算页为准。</li><li><strong>税费</strong>：结算页会按账单地址所在地区计算，部分地区为 0，部分地区会另加。</li><li><strong>汇率</strong>：用发卡行或卡组织在入账当天的结算汇率，不是你下单那一刻在网上查到的中间价。</li><li><strong>转换费</strong>：部分发卡行对外币交易收取一定比例的货币转换费，费率和是否免收以发卡行公告为准。</li></ol><p>举个只演示算法的例子：假设无税费、结算汇率为 R、转换费率为 f，那么每月支出就是 20 × R ×（1 + f）。把你卡片的实际数字代进去即可，不必依赖任何网站给出的固定人民币价格。</p>`),
    section("为什么扣的钱比 20 美元多：账单地区税费", `<p>官方标价通常不含税，结算页会根据你填写的账单地址所在地区加上销售税或增值税。所以同样是 Plus，不同地区的账单地址看到的总价可能不同。</p><ul><li>税费以结算页显示为准，付款前看清“总计”一栏。</li><li>账单地址必须与发卡行登记的一致，不要为了少交税随便改地址，否则容易付款被拒，见<a href="/chatgpt-plus-billing-address/">账单地址怎么填</a>。</li><li>收据上会列出税额，需要报销时可以在账单页下载，见<a href="/chatgpt-invoice-receipt/">发票与收据怎么开</a>。</li></ul>${callout("note", `<p>网页结算的币种、税费和计费周期都以结算页为准。如果页面显示了年付或其他周期选项，金额和折扣同样以结算页为准，不要按第三方文章里的数字预算。</p>`)}`),
    section("App Store 买 Plus 差价与 Google Play 定价区别", `${table(["渠道", "标价方式", "税费", "人民币支出怎么定"], [["ChatGPT 网页", "20 美元，以结算页为准", "按账单地址计算，可能另加", "外币卡按发卡行汇率换算，可能有转换费"], ["Apple App Store", "按商店地区定价，以购买页为准", "通常已含在商店价格里", "取决于 Apple ID 地区与付款方式"], ["Google Play", "按商店地区定价，以购买页为准", "按商店规则", "取决于 Google 账号地区与付款方式"], ["第三方人民币", "商家自定", "不单列", "商家报价，含服务费"]])}<p>应用商店的价格由 Apple 和 Google 按各地区单独设定，可能和网页折算价不同；苹果礼品卡含税余额不足的常见情况见<a href="https://dsom-w.github.io/chatgpt-plus-pro-recharge/gift-card-failed/" target="_blank" rel="noopener">苹果礼品卡充 ChatGPT 失败</a>。App 内购买的续费、取消和退款都要回到对应商店处理，注意不要在两个渠道重复订阅，见<a href="/chatgpt-plus-mobile-app-vs-web/">App 与网页订阅的区别</a>。</p>`),
    section("第三方人民币报价由哪些成本构成", `<p>截至核验日，中国大陆未列入 ${ext("regions", "ChatGPT 官方支持地区")}，购买第三方服务不会改变官方地区限制。第三方人民币报价不是官方汇率换算，而是商家自己的定价，通常包括：</p><ul><li><strong>订阅成本</strong>：商家实际支付给官方或商店的费用，含税费、汇率和手续费。</li><li><strong>服务费</strong>：商家的人工、渠道和售后成本。</li><li><strong>交付形态差异</strong>：在你自己的账号上开通、交付一个成品账号、多人共享一个账号，成本和风险完全不同，价格自然不同。</li></ul><p>所以不同商家的报价差异很大，单看价格没法比较，必须把交付形态放在一起看。三种形态的风险对比见<a href="/chatgpt-plus-own-account-vs-shared/">自有账号与共享账号的区别</a>。</p>`),
    section("五步判断第三方代充报价是否合理", `<ol><li><strong>先算官方成本</strong>：用上面的公式算出自己付款时的大致人民币成本，作为参照。</li><li><strong>问清交付形态</strong>：是在自己的账号上开通，还是成品号、共享号。价格明显低于官方成本的，多半不是在你自己的账号上开通完整的一个月。</li><li><strong>问清要交出什么</strong>：是否需要密码、验证码或 Session，安全边界见<a href="/chatgpt-plus-account-safety/">ChatGPT 充值账号安全</a>。</li><li><strong>问清期限和续费</strong>：到期后是否自动续、怎么续，续费价格是否一样。</li><li><strong>问清售后</strong>：开通失败、中途失效如何退款，是否有书面约定。</li></ol>${callout("tip", `<p>价格远低于官方成本，要多问一句“差价从哪里来”。价格远高于官方成本，要确认多付的部分换来了什么售后。两种情况都要看交付形态和售后条款，而不是只看数字。</p>`)}<p>下单前的完整核对项见<a href="/chatgpt-plus-payment-checklist/">付款前检查清单</a>。没有海外卡的用户，可以对照<a href="/chatgpt-plus-recharge-2026-alipay-wechat/">支付宝、微信购买条件</a>比较不同路径。</p>`),
    section("减少汇率手续费与避免重复花钱的建议", `<ul><li>用免收或低收货币转换费的外币卡付款，具体以发卡行规则为准。</li><li>不要在网页和 App 同时订阅，重复订阅是最常见的多花钱原因。</li><li>不打算续费时，在账期结束前取消，见<a href="/chatgpt-auto-renew-off/">关闭自动续费</a>。</li><li>付款被拒时不要连续重试，多次预授权可能暂时占用额度，按<a href="/chatgpt-payment-declined/">支付被拒排查</a>处理。</li><li>先确认自己真的需要 Plus，轻度用户可以先看<a href="/chatgpt-plus-vs-free/">Plus 和免费版的区别</a>。</li></ul>`),
    next([["chatgpt-plus", "ChatGPT Plus 怎么开通"], ["plus-vs-pro", "Plus 和 Pro 的费用与选择"], ["chatgpt-go-plan", "ChatGPT Go 和 Plus 的区别"], ["chatgpt-plus-card-declined-reasons", "银行卡被拒的常见原因"]]),
  ], source("plus", "pricing", "billing", "regions"), {
    summary: ["Plus 官方价每月 20 美元，折合约 140–150 元随汇率浮动", "实际扣款还可能含税费和银行货币转换费", "第三方报价是商家定价，要结合交付形态判断"],
    faq: [
      ["ChatGPT Plus 一个月折合多少人民币？", "官方标价每月 20 美元，按汇率折算大约在 140–150 元人民币区间浮动；加上可能的账单地区税费与银行转换费，实际支出以银行入账账单为准。"],
      ["为什么信用卡被扣的金额比 20 美元高？", "主要来自三项：结算页按账单地址叠加了当地销售税、发卡行按入账日结算汇率折算，以及部分卡片额外收取外币货币转换手续费。"],
      ["在苹果 App Store 内购买 Plus 更贵还是更便宜？", "应用商店按账号所在国家或地区独立定价，金额可能与网页端略有差异，以购买弹窗为准；注意苹果部分州同样会另计数字订阅销售税。"],
      ["ChatGPT Plus 官方支持按年打折付费吗？", "官方个人订阅目前按月计费，是否开放其他周期以结算页实际显示为准；第三方商家的年卡或多月套餐并非官方年付计划，例如 OKAI66 的 Plus 年卡 ¥1,800 / 年，由客服开通，买前需确认规则。"],
      ["第三方代充报价比官方汇率折算还便宜正常吗？", "要结合交付形态核对。把完整一个月的 Plus 开在你自己账号上，成本不会低于官方标价；远低于成本的多为多人合租或成品号，风险见<a href=\"/chatgpt-plus-own-account-vs-shared/\">自有账号与共享账号的区别</a>。"],
      ["ChatGPT Plus 和 Pro 的月费差多少？", "Plus 官方月费为 20 美元，Pro 分 100、200、500 美元三个档位，内含的工作会话与编程配额逐档提高；何时值得升级见<a href=\"/plus-vs-pro/\">Plus 和 Pro 的对比</a>，实付金额以结算页为准。"],
    ],
    changelog: [["2026-09-19", "新增文章：给出 Plus 人民币换算公式，说明税费、渠道差价、银行手续费与第三方报价的核对方法。"], ["2026-12-16", "补充第三方年卡说明（OKAI66 Plus 年卡 ¥1,800 / 年）。"]],
    updated: "2026-12-16",
    product: "plus",
  }),
};

export const meta = [
  { slug: "chatgpt-go-plan", date: "2026-09-19", category: "套餐选择", tags: ["ChatGPT Go", "入门档", "套餐对比", "支持地区"], product: "plus" },
  { slug: "chatgpt-account-banned-subscription", date: "2026-09-19", category: "账号安全", tags: ["账号被封", "申诉", "退款", "取消订阅"], product: "plus" },
  { slug: "chatgpt-plus-price-cny", date: "2026-09-19", category: "套餐选择", tags: ["Plus 价格", "人民币", "汇率", "税费"], product: "plus" },
];
