const checkedAt = "2026-12-24";
const links = {
  plus: ["OpenAI：Plus 说明", "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus"],
  pro: ["OpenAI：Pro 档位与额度", "https://help.openai.com/en/articles/9793128-what-is-chatgpt-pro"],
  payment: ["OpenAI：银行卡被拒排查", "https://help.openai.com/en/articles/7232916-why-was-my-credit-card-declined"],
  regions: ["OpenAI：ChatGPT 支持地区", "https://help.openai.com/en/articles/7947663-chatgpt-supported-countries"],
  cancel: ["OpenAI：按购买渠道取消订阅", "https://help.openai.com/en/articles/7232927-how-do-i-cancel-my-chatgpt-subscription"],
  billing: ["OpenAI：订阅权限与账号问题", "https://help.openai.com/en/articles/20001056-troubleshooting-chatgpt-subscription-access-and-account-changes"],
  pricing: ["OpenAI：ChatGPT 定价页", "https://openai.com/chatgpt/pricing/"],
  apiPricing: ["OpenAI：API 定价说明", "https://openai.com/api/pricing/"],
  help: ["OpenAI：帮助中心", "https://help.openai.com/"],
  go: ["OpenAI：ChatGPT Go 说明", "https://help.openai.com/en/articles/11989085-what-is-chatgpt-go"],
  change: ["OpenAI：更换平台与重复订阅", "https://help.openai.com/en/articles/20001043-how-do-i-avoid-being-charged-twice-if-i-subscribe-to-chatgpt-on-ios-android-and-the-web"],
  renew: ["OpenAI：续订付款排查", "https://help.openai.com/en/articles/7242622-troubleshooting-chatgpt-plus-or-pro-renewal-payments"],
  apiCredits: ["OpenAI：符合条件的订阅可领取 API 额度", "https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions"],
  invite: ["OpenAI：试用邀请与资格要求", "https://help.openai.com/en/articles/8381046-chatgpt-promotional-subscriptionsfree-trial-invites-faq"],
  promo: ["OpenAI：Plus 优惠与取消规则", "https://help.openai.com/en/articles/10492689-chatgpt-plus-promotions-and-referrals"],
};
const section = (h2, html) => ({ h2, html });
const table = (headers, rows) => `<div class="table-scroll" tabindex="0" role="region" aria-label="对比表，可横向滚动"><table><thead><tr>${headers.map(x => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const source = (...keys) => keys.map(key => ({ title: links[key][0], url: links[key][1] }));
const lead = (text) => `<p class="lead">${text}</p>`;
const callout = (kind, html) => `<div class="callout callout-${kind}">${html}</div>`; // kind: tip | warn | note
const next = (items) => section("接下来可以看", `<ul>${items.map(([slug, label]) => `<li><a href="/${slug}/">${label}</a></li>`).join("")}</ul>`);
const post = (title, description, sections, sources, extra = {}) => ({ title, description, sections, sources, checkedAt, updated: checkedAt, ...extra });
const ext = (key, text) => `<a href="${links[key][1]}" rel="noopener" target="_blank">${text}</a>`;

const regionLine = `截至核验日，中国大陆未列入 OpenAI 的 ChatGPT 支持地区；使用第三方服务或更换付款工具都不会改变这一官方地区条件。操作前请先核对${ext("regions", "官方支持地区")}。`;

export const posts = {
  /* 1 ------------------------------------------------------------------ */
  "chatgpt-plus-pro-tokens": post(
    "ChatGPT Plus 和 Pro 的 Token 额度有什么区别？",
    "ChatGPT Plus 和 Pro 都没有固定的每月 Token 包。结合设置中的 5 小时和每周用量、长文件与编程实例，说明哪些限制要等重置、哪些要缩短上下文，什么情况下才需要看 API 账单。",
    [
      section(
        "Plus 和 Pro 是按月发 Token 吗？",
        `${lead("ChatGPT Plus 和 Pro 都没有按月划拨的固定 Token 额度数字：网页与 App 订阅按单次上下文窗口和动态用量窗口管理，不会按每千字扣费。充了 Plus 或 Pro 后在官方网页和 App 里对话无需另充 Token，开发者 API 的费用则记在对应的 API 组织里。")}<p>很多读者搜“Plus 额度有多少 Token”“Pro 额度有多少 Token”，其实是把四个名字都带 Token 的概念混在了一起：单次对话能装下多少字、一段时间能发多少轮、开发者接口怎么计量，以及登录或接口用的访问凭据。先把这四件事分开，才不会买错产品或误判报错。</p><p>日常对话与工具的滚动刷新机制已在<a href="/chatgpt-plus-usage-limits/">ChatGPT Plus 额度怎么算</a>中单独拆解，这里聚焦 Token 的四层含义、Plus 与 Pro 的边界，以及什么时候才需要另行充值。</p>`
      ),
      section(
        "四类常被混叫成 Token 的概念对照表",
        `${table(
          ["常说的“Token”", "实际含义", "归属产品", "Plus 与 Pro 是否直接扣它"],
          [
            ["单次上下文窗口（Context Window）", "单个对话里系统指令、历史聊天、粘贴文本和文件内容一次能处理的上限", "ChatGPT 网页 / App 及各模型", "决定单次能塞进多少内容，不按条数归零，超出会截断或提示过长"],
            ["订阅用量窗口（Usage Limits）", "Plus 共享用量看 5 小时与每周两个窗口；Pro 共享用量看每周", "ChatGPT 和登录同一账号的 Codex", "决定当前周期还能做多少计入用量的工作"],
            ["API 计费 Token", "接口输入、输出等按模型和服务定价", "OpenAI API 组织与项目", "用量和费用在开发者平台核对，不能直接拿订阅用量抵扣"],
            ["访问凭据（Session / Access Token / API Key）", "证明登录身份或接口调用权限的一串字符", "浏览器会话或开发者密钥", "与字数额度无关，属于敏感凭据，切勿外泄或粘贴给陌生页面"],
          ]
        )}<p>从表里就能看出关键分界：在 chatgpt.com 或官方手机 App 里聊天，通常先看前两项；程序用 API Key 调用接口时才要另外查看 API 计费；至于第四项访问凭据，只是英文里也叫 Token，和额度毫无关系。</p>${callout("warn", `<p>无论是网页登录态里的 Session、Access Token，还是开发者后台生成的 API Key，都属于敏感访问凭据。不要把这类字符发到聊天群、截图公开展示，也不要粘贴进来源不明的“测额度”网页。账号凭据边界见<a href="/chatgpt-plus-account-safety/">ChatGPT 充值账号安全</a>。</p>`)}`
      ),
      section(
        "ChatGPT Plus 额度有多少 Token：为什么没有固定数字",
        `<p>Plus 没有按月固定下发的 Token 总数。先在 ChatGPT 的“设置 → 用量”里看两个读数：</p><ol><li><strong>5 小时窗口</strong>：短时间内密集使用高级推理、生成图片或让 Codex 连续改代码，都可能影响这个读数。</li><li><strong>每周窗口</strong>：同一账号的共享用量还受周上限约束。两边都要有余量，只有 5 小时窗口重置时，周用量不会随之补满。个别功能还可能有单独提示。</li></ol><blockquote><p><strong>例子：为什么还剩 60% 却不能继续？</strong> 假设周额度还剩 60%，5 小时额度却已用完，先看短窗口的恢复时间。反过来，短窗口还有 60%、周额度已用尽，就不能只等 5 小时。用量显示可能随账号的功能开放进度不同，优先看当前限制提示。</p></blockquote><p>如果提示的是文件或对话内容过长，而不是达到使用上限，先抽取需要分析的段落、把旧讨论压缩成摘要。等到明天也不会自动把一份过大的输入变短。</p>`
      ),
      section(
        "ChatGPT Pro 额度有多少 Token：与 Plus 的核心差别",
        `<p>Pro 100、Pro 200 和 Pro 500 的区别之一是每周内含用量逐档增加。<strong>这三档的 ChatGPT 与 Codex 共享周额度没有 Plus 的 5 小时窗口限制。</strong> 100、200、500 是套餐名称中的数字，不是百万 Token 数，更不是保证可用的小时数。</p><p>同一个项目，用简短问题核对函数签名，和要求工具读完整仓库、改多个模块、反复跑测试，耗用的资源不同。即使同样显示剩余 40%，也不能据此比较两个不同套餐还可输入多少字。要比较档位，先查<a href="/chatgpt-pro/">Pro 价格与用量说明</a>以及${ext("pro","官方 Pro 档位表")}。</p>`
      ),
      section(
        "充了 Plus 还要充 Token 吗：按使用场景直接判断",
        `<p>用 Plus 在 ChatGPT 里正常提问，或用同一个 ChatGPT 账号登录 Codex，<strong>不需要另买 Token 才能开始</strong>。达到共享用量上限时，可以等重置，部分账号也可以按需购买额外用量。加购的用量与 API 开发者账单不是一回事。</p><p>如果你的程序用 API Key 调用接口，费用计入对应的 API 组织。Plus 月费不含 API 额度。符合条件的付费 Pro 用户可以${ext("apiCredits","另行领取 API 抵用额度")}，用于关联的 API 组织；不会因此增加订阅内的聊天或 Codex 额度。</p><blockquote><p><strong>例子：笔记插件提示余额不足。</strong> 先看插件连接到哪里。若它用自己的 API Key 直连 OpenAI，就查该密钥所属组织的账单和用量；若插件由服务商代为调用，就查服务商的套餐说明。两者都不应靠重复购买 Plus 排障。</p></blockquote>`
      ),
      section(
        "遇到“超限”或“配额不足”时先查哪几项？",
        `<ol><li><strong>先看提示来自哪里。</strong> 同样在终端里工作，可以是 ChatGPT 登录，也可以是 API Key。先看认证方式，不要仅凭工具名字判断。</li><li><strong>再读提示。</strong> 消息过长时缩短输入；提示使用上限时看重置时间；API 报错时按错误类型核对计费、项目、模型和速率限制，别一看到 quota 就充值。</li><li><strong>核对账号。</strong> 检查当前登录的邮箱和工作空间，确认用的是原来购买会员的账号。团队成员还需确认所在的工作空间。</li><li><strong>最后查收据。</strong> 订阅看原扣款渠道，程序调用看 API 组织。往 API 平台充值不会开通 Plus；购买 Plus 也不能替一个 API 项目结账。</li></ol>${callout("warn", "<p>有人让你复制浏览器里的 Token 来增加字数？登录凭据和文字计量单位没有关系。不要发送密码、验证码、会话内容或 API 密钥。若已泄露，及时退出相关会话或撤销暴露的密钥。</p>")}`
      ),
      next([
        ["openai-api-recharge", "API 充值、余额查询和 429 排查"],
        ["chatgpt-plus-usage-limits", "ChatGPT Plus 日常额度与刷新机制"],
        ["plus-vs-pro", "Plus 和 Pro 怎么选"],
        ["chatgpt-pro", "ChatGPT Pro 订阅前检查"],
        ["chatgpt-plus-account-safety", "账号凭据与 Session 安全边界"],
      ]),
    ],
    source("plus", "pro", "pricing", "apiPricing", "apiCredits"),
    {
      summary: [
        "Plus 和 Pro 都不按固定 Token 总量计费，看上下文与用量窗口",
        "用 Plus 聊天无需另充 Token，API 调用另看账单",
        "单次内容过长、周期冷却、API 扣费与访问凭据是四件不同的事",
      ],
      faq: [
        [
          "ChatGPT Plus 一个月有多少 Token 额度？",
          "没有固定的每月 Token 包。进入设置里的用量页，分别看 5 小时窗口和每周窗口；单次还能放下多少内容则取决于所用模型的上下文窗口。",
        ],
        [
          "ChatGPT Pro 额度有多少 Token，是无限用的吗？",
          "Pro 同样不按固定 Token 总量标示，官方提供高于 Plus 的重度用量配额并保留防滥用等条款约束。具体档位与适用范围会动态更新，以官方定价页和账号内提示为准。",
        ],
        [
          "充了 ChatGPT Plus 以后，还要再充 Token 才能聊天吗？",
          "使用 Plus 内含功能不用额外充值。通过 API Key 发出的请求则按开发者平台规则计费，先查看对应组织的用量、余额和费用。",
        ],
        [
          "网页聊天提示内容太长，是我的额度用完了吗？",
          "通常不是额度用完，而是触发了当前模型的单次上下文窗口上限。新开一个对话窗口、精简历史粘贴内容或把大文件分段上传，多数情况下就能继续提问。",
        ],
        [
          "往 OpenAI API 平台充了钱，网页版 ChatGPT 会自动变 Plus 吗？",
          "不会。API 开发者平台和 ChatGPT 消费者订阅采用两套完全独立的账单系统，即使使用同一个邮箱登录，两边的余额、收据和订阅状态也不会互通。",
        ],
        [
          "有人说买代充需要提供 Access Token，这和字数 Token 是一回事吗？",
          "完全不是一回事。Access Token 或 Session 是代表你账号登录状态的访问凭据，和聊天额度无关；提交给第三方存在账号访问风险，务必先看清<a href=\"/chatgpt-plus-account-safety/\">账号安全说明</a>。",
        ],
      ],
      changelog: [
        ["2026-12-24", "新增文章：区分单次上下文、用量窗口、API 计费与访问凭据四类 Token 概念，回答 Plus/Pro 额度与是否另充问题。"],
      ],
      product: "plus",
      howto: {
        name: "判断自己遇到的是哪一种 Token 限制",
        steps: [
          ["确认使用入口", "区分自己是在官方 ChatGPT 页面对话，还是在用 API Key 调接口"],
          ["对照提示内容", "消息过长看上下文窗口，冷却提示看订阅用量，余额不足看 API 账单"],
          ["核对账号计划", "在官方设置中确认当前邮箱与订阅状态，避免登错号"],
          ["对症处理", "缩短输入、等待重置或排查 API 账单，不重复订阅"],
        ],
      },
    }
  ),

  /* 2 ------------------------------------------------------------------ */
  "chatgpt-go-to-plus": post(
    "ChatGPT Go 怎么升级 Plus？找不到按钮怎么办",
    "ChatGPT Go 怎么升级 Plus？先通过收据确认网页、Apple 或 Google Play 渠道，核查可选套餐、当次应付和下次续费日。看不到升级按钮时，按账号、工作空间、资格与原订阅状态逐项排查。",
    [
      section(
        "核心原则：先认清原订阅平台，不要跨渠道重买",
        `${lead("ChatGPT Go 怎么升级 Plus 取决于你当初在哪订的 Go：网页订阅先在 ChatGPT 设置里查看可选变更，Apple 或 Google Play 内购先回对应应用商店的订阅列表升级。切勿跨渠道再买一份 Plus，否则容易造成两套账单同时扣费。")}<p>很多人已经开了入门档 <a href="/chatgpt-go-plan/">ChatGPT Go</a>，用了一段时间发现高级模型或文件配额不够，想换成 Plus，结果在另一个端口点不开按钮，或者干脆又开了一个新订阅。升级前只要先做对一件事——找回当初买 Go 的收据、确认收款方——就能省掉大半麻烦。</p><p>${regionLine}</p>`
      ),
      section(
        "网页、Apple、Google Play 与第三方渠道升级对照表",
        `${table(
          ["原 Go 订阅渠道", "怎么确认是这个渠道", "升级 Plus 的正确入口", "升级前重点核对"],
          [
            ["ChatGPT 网页端", "邮箱收据发件方为 OpenAI，账单页可查记录", "网页端账号设置 → 订阅 / 升级计划（Manage / Upgrade）", "结算页显示的当次应付金额与下次续订日期"],
            ["Apple App Store", "iPhone 设置 → 姓名 → 订阅 中有 ChatGPT，收据来自 Apple", "iOS 系统订阅页选择查看全部方案，或在官方 iOS App 内按弹窗切换", "Apple 支付弹窗的扣款规则、生效时间与币种"],
            ["Google Play", "Google Play → 付款和订阅 中有 ChatGPT，收据来自 Google", "Google Play 订阅管理或官方安卓 App 内按商店流程切换", "Play 结算弹窗列出的当次扣款与后续续订周期"],
            ["第三方代充", "付款对象是第三方商家，只有商家订单号", "先联系原商家确认当前账号的交付方式与到期规则", "原账号归属、是否会覆盖剩余天数、是否有残留官方自动续费"],
          ]
        )}<p>网页订阅和手机商店订阅的账单彼此隔离，更多归属差异可见<a href="/chatgpt-plus-mobile-app-vs-web/">手机 App 订阅和网页订阅的区别</a>。如果收据来自 Apple，你在电脑浏览器里是改不动商店账单的，反过来也一样。</p>`
      ),
      section(
        "不同原平台把 ChatGPT Go 升级成 Plus 的操作步骤",
        `<p><strong>一、原平台是 ChatGPT 网页端</strong></p><ol><li>用当初购买 Go 的同一账号登录 chatgpt.com，核对设置里的账户邮箱，不要只看头像或昵称。</li><li>进入账号设置中的订阅管理或升级计划入口（界面文案可能随版本变化，以账号内实际显示为准）。</li><li>如果提供 ChatGPT Plus，选择后进入结算确认页；核实当次实付金额、税费与新的续订日期无误后再提交。</li></ol><p><strong>二、原平台是 Apple App Store（iPhone / iPad）</strong></p><ol><li>确认手机当前登录的 Apple ID 就是当初扣款的那一个，且官方 ChatGPT App 登录的是同一个账号。</li><li>打开 iPhone“设置 → 点击顶部姓名 → 订阅 → ChatGPT”，如果有“查看全部方案”，看列表中是否提供 Plus；也可以在官方 iOS App 查看可选方案。没有目标选项就先停下。</li><li>认真阅读 Apple 弹出的确认框说明，核对扣款金额和生效方式后再完成验证。</li></ol><p><strong>三、原平台是 Google Play（Android）</strong></p><ol><li>确认 Google Play 当前账号与扣款收据所属的 Google 账号一致。</li><li>在官方安卓 App 内进入订阅升级，或在 Google Play 的“付款和订阅”里查看是否提供套餐变更选项，按 Play 结算弹窗核对后再确认。</li></ol><p><strong>四、如果想同时更换付费渠道（例如商店 Go 换网页 Plus）</strong></p><p>不要在 Go 还没到期时直接去网页买 Plus。稳妥顺序是先在原商店<a href="/chatgpt-auto-renew-off/">关闭自动续费</a>，等当前已付周期彻底到期、账号回到 Free 后，再去目标渠道开通 Plus，这样能降低两个渠道同时扣款的风险。</p>`
      ),
      section(
        "账号里没有升级 Plus 按钮怎么办：五种常见原因",
        `<p>点进设置却看不到升级 Plus 的入口，或者按钮显示灰色，先按下面五项逐一排除，不要急着换号重开：</p><ol><li><strong>走错了管理端口</strong>：Go 是在 Apple 或 Google Play 买的，网页端通常会提示去原商店管理，不会再给直接结账按钮。</li><li><strong>登录成了另一个账号或工作区</strong>：同一邮箱用密码、Google 和 Apple 隐藏邮箱登录可能对应不同账号；如果左上角切进了 Team 等团队工作区，也不会出现个人升级按钮，排查细节见<a href="/chatgpt-upgrade-button-not-working/">升级按钮灰色、点了没反应怎么办</a>。</li><li><strong>地区或商店上架条件限制</strong>：应用商店能看到哪些套餐，取决于 Apple ID 或 Google 账号所在地区；网页端可见档位也会结合访问地区判断，不满足条件时可能不展示入口，详见<a href="/chatgpt-not-available-in-your-country/">地区不可用说明</a>。</li><li><strong>原订阅处于异常状态</strong>：如果 Go 当前有未完成的续费失败、待处理争议或商店未结清账单，系统往往会锁定套餐变更，需先把原账单处理完。</li><li><strong>浏览器缓存或插件干扰</strong>：网页端可先停用广告拦截、脚本屏蔽插件，或换无痕窗口登录一次，用于排除页面加载问题。</li></ol>${callout("note", `<p>换浏览器和开无痕窗口只能排除前端缓存或弹窗拦截，不能改变订阅的渠道归属，也不能改变服务地区资格。</p>`)}`
      ),
      section(
        "今天该付多少，下次什么时候扣款？",
        `<p>很多用户最关心的问题是“我刚买 Go 没几天就升 Plus，这次是不是只补差价，下个月哪天扣款”。这里不能一概而论：网页端由 OpenAI 的支付系统结算，苹果和谷歌各自执行应用商店的升级计费规则（是否有折抵、何时生效、是否另行调整旧账单，都要看当次页面条款），实际金额以确认页为准。</p><blockquote><p><strong>对账示例：账期中途从 Go 切到 Plus</strong><br>假设某用户的 Go 账单日原本在每月 10 日，他在当月 20 日点击升级 Plus。在按下最终支付按钮前，他应重点盯住确认页上的两行数字：第一行看“当次应付（Due today / 本次实付）”是否扣减了 Go 剩余天数的折算额，以及有没有另加当地税费；第二行看“下次续订日期（Next billing date）”是继续留在下月 10 日，还是顺延成下月 20 日重新按整月计费。确认这两行都看得明白、金额能接受，再点确认付款。</p></blockquote>${callout("warn", `<p>如果确认页显示的是一笔全新的独立订阅、没有任何已有 Go 方案变更提示，先退出不要付款。回到设置和邮箱再查一遍是不是登录错账号或跨了渠道，避免同一时间被扣两笔。</p>`)}<p>关于 Plus 官方标价、当地销售税与汇率折算口径，可以提前对照<a href="/chatgpt-plus-price-cny/">ChatGPT Plus 人民币多少钱</a>估算实际支出。</p>`
      ),
      section(
        "升级完成后的核对清单与无海外卡时的处理",
        `<ul><li><strong>看计划名称</strong>：升级后刷新网页或重启 App，进入设置确认计划已显示为 Plus，不要仅凭某个模型出现就当成成功，步骤见<a href="/chatgpt-plus-after-open-check/">开通后怎么确认成功</a>。</li><li><strong>核对收据与旧订阅状态</strong>：保存本次升级收据，并回到原订阅列表确认只剩一条 Plus 有效订阅，旧的 Go 不会在下个月继续扣费。</li><li><strong>遇到扣款却未变成 Plus</strong>：手机内购先在官方 App 设置里点“恢复购买”，仍无变化时携带脱敏收据联系原收款方，不要再付一次。</li></ul><p>如果你之前是通过非官方渠道体验，或者准备升级 Plus 但手头没有符合条件的海外付款卡，可以先阅读<a href="/without-credit-card/">没有海外信用卡的 4 种路径</a>，分清官方订阅与第三方代充的交付方式和售后边界，再决定如何办理。</p>`
      ),
      next([
        ["chatgpt-go-plan", "ChatGPT Go 是什么？和 Plus 的区别"],
        ["chatgpt-plus-mobile-app-vs-web", "手机 App 订阅和网页订阅的区别"],
        ["chatgpt-upgrade-button-not-working", "升级按钮灰色或点不动怎么办"],
        ["chatgpt-plus-after-open-check", "开通后怎么确认成功"],
      ]),
    ],
    source("go", "plus", "change", "billing", "cancel", "regions"),
    {
      summary: [
        "先回原订阅平台查是否能直接升级，别跨端重复购买",
        "看不到按钮多因走错渠道、登错账号、在团队工作区或地区与账单受限",
        "确认扣款前务必核实页面显示的当次应付金额与后续续订日期",
      ],
      faq: [
        [
          "在苹果手机订的 ChatGPT Go，能在电脑网页直接升级 Plus 吗？",
          "不能直接跨渠道升级。苹果内购由 Apple 管理账单，应回到 iPhone 的订阅列表或官方 iOS App 切换方案；若想改用网页付，需先取消商店 Go 等到期后再在网页开 Plus。",
        ],
        [
          "ChatGPT Go 账期中途升级 Plus，是只补差价吗？",
          "不同平台的折算方式并不统一，不能一概而论。网页端与苹果、谷歌商店各有结算规则，是否按日折算、是否全额另扣并退回旧方案余额，一律以结算确认页实时显示为准。",
        ],
        [
          "升级 Plus 以后，原本的 Go 还会继续自动扣费吗？",
          "在同一个原平台内完成套餐变更时，旧方案通常会被新方案替换；但如果跨渠道新开了 Plus，原平台的 Go 会继续扣费。升级后务必检查收据和原商店订阅列表确认只剩一条。",
        ],
        [
          "为什么我的账号设置里根本没有从 Go 升级 Plus 的按钮？",
          "常见原因有四类：在网页查看手机商店订阅、登录错了账号或切进了团队工作区、当前地区或商店不支持、原订阅有未结清账单。逐项核对详见<a href=\"/chatgpt-upgrade-button-not-working/\">升级按钮排查</a>。",
        ],
        [
          "Go 升 Plus 以后，下次续订日期怎么算？",
          "以升级预览和收据列出的下一次续订日期为准。若没有写清楚日期和本次费用，先向原收款平台确认，别按升级日或原到期日自行推算。",
        ],
      ],
      changelog: [
        ["2026-12-24", "新增文章：说明 ChatGPT Go 升级 Plus 的原平台规则、无按钮排查以及当次应付金额与续订日期核实方法。"],
      ],
      product: "plus",
      howto: {
        name: "从 ChatGPT Go 升级到 Plus 的核对步骤",
        steps: [
          ["确认原平台", "通过邮箱收据或手机订阅列表确认 Go 归属网页、Apple、Google 还是第三方"],
          ["核对账号与工作区", "确认登录邮箱与原订阅一致，且处于个人工作区"],
          ["进入原平台变更", "在原订阅平台选择升级至 Plus，不跨渠道重复下单"],
          ["核实金额与续订日", "在确认页看清当次应付总额、税费与下次续订日期后再支付"],
          ["确认生效与停旧扣", "回设置确认计划显示 Plus，并检查没有残留的旧 Go 自动续费"],
        ],
      },
    }
  ),

  /* 3 ------------------------------------------------------------------ */
  "chatgpt-subscription-unavailable": post(
    "ChatGPT 续费 Plus 提示“您无法购买所选的订阅内容”",
    "ChatGPT 续费 Plus 提示“您无法购买所选的订阅内容”，不要直接换卡重付。先看卡在哪一步、是否有扣款收据，再按网页、Apple 与 Google Play 原渠道核对订阅状态和账号。",
    [
      section(
        "“无法购买”代表卡被拒了吗？",
        `${lead("续费或开通 ChatGPT Plus 时提示“您无法购买所选的订阅内容”，只是界面给出的结果提示，背后没有唯一固定原因。应先按能否选择套餐、有没有收到收据、原订阅平台在哪里三项分流排查，不要在未查清前反复点击或重复下单。")}<p>很多用户一看到这句话，下意识以为是银行卡被拒，于是反复换卡、改账单地址，结果越试越卡。实际上，这条报错经常在还没真正向银行扣款之前就被拦截了，问题往往出在账号状态、原购买渠道冲突、商店账号绑定关系或地区与套餐资格上。</p><p>${regionLine}</p>`
      ),
      section(
        "它和普通“银行卡被拒绝”有什么区别",
        `${table(
          ["对比维度", "提示“您无法购买所选的订阅内容”", "普通银行卡拒付（Your card was declined 等）"],
          [
            ["出现时机", "记录是点选套餐时、商店弹窗时还是提交后出现", "多在填写完卡号、账单地址并提交扣款后出现"],
            ["优先核查的项目", "账号已有未结束订阅、跨渠道冲突、商店账号绑定错配、地区或设备资格校验", "发卡行境外线上交易开关、周期扣款权限、余额、3DS 验证或账单邮编"],
            ["换一张卡有没有用", "如果是渠道或账号资格冲突，换卡不能解决账号问题", "若问题出在旧卡权限或额度，换符合条件的卡可能解决"],
            ["第一步该查什么", "先查能否选套餐、有无收据、原订阅平台和账号邮箱", "先查报错原文、银行账单状态并联系发卡行"],
          ]
        )}<p>如果你是在网页端输入卡号提交之后，看到的是“Your card was declined”“Payment not approved”或邮编错误等明确扣款失败提示，直接按<a href="/chatgpt-payment-declined/">付款失败 3 步排查</a>或<a href="/chatgpt-plus-common-errors/">付款报错对照表</a>处理，不需要按本页绕弯。</p>`
      ),
      section(
        "第 1 步：能不能选套餐？",
        `<ul><li><strong>点套餐就直接报错，根本进不到支付确认</strong>：重点排查四件事——账号其实还有未到期的订阅（包括已关续费但账期未结束、或续费失败仍在宽限期）、当前停留在 Team 等企业工作区、目标套餐在当前地区或应用商店不可购买，或者当前商店账号已经关联了另一个 ChatGPT 账号的订阅。</li><li><strong>能选套餐，点确认续费或验证后才报错</strong>：除了复核上述渠道冲突，还要检查应用商店账户是否存在未结清账单、国家地区与付款方式不匹配，以及是否存在同一张卡或同一设备关联过多付费订阅触发的风控拦截。</li></ul><p>如果连升级按钮本身都变灰、点不动，先结合<a href="/chatgpt-upgrade-button-not-working/">升级按钮灰色排查</a>排除浏览器扩展与工作区问题。</p>`
      ),
      section(
        "第 2 步：有没有收到收据或扣款通知？",
        `<p>看到“无法购买”后，先把交易时间记下来，按下面 3 种情况查账：</p><ol><li><strong>已有收据或款项已入账</strong>：不要再买。对照收款方、金额、时间与服务周期，确认这笔钱对应的是不是本次订阅。若有收据，核对原 ChatGPT 登录方式和个人工作空间；Apple 内购还可以在原账号内尝试“恢复购买”。详见<a href="/chatgpt-plus-after-open-check/">开通后检查清单</a>。</li><li><strong>只收到银行短信，交易仍待处理</strong>：这可能是一笔预授权。向银行核实状态，查询原平台是否有订单，等结果明确再操作。</li><li><strong>没有收据，也查不到扣款</strong>：继续核对原平台的订阅项和登录账号。无短信不代表一定没有订单，必要时请原平台查证。</li></ol>${callout("warn", "<p>原订阅可能处于续费重试阶段。原平台尚未确认结果时在另一处购买，可能产生两份订阅。</p>")}`
      ),
      section(
        "第 3 步：分清网页、Apple、Google 和商家订单",
        `${table(
          ["原订阅平台", "重点核查位置", "常见卡点与对应处理"],
          [
            ["Apple App Store", "iPhone 设置 → 姓名 → 订阅；Apple 购买记录", "1. 原订阅仍在有效期内或待补扣，应更新 Apple 付款方式或在原项点续订；2. 同一个 Apple ID 已绑定另一个 ChatGPT 账号的订阅；3. Apple ID 地区、账单未结清或内购受限"],
            ["Google Play", "Google Play → 付款和订阅；多 Google 账号切换", "1. 手机登了多个 Google 账号导致拉起错误的计费账号；2. 原订阅已暂停或待更新付款方式；3. Play 国家地区与付款资料冲突"],
            ["ChatGPT 网页端", "chatgpt.com 设置 → 订阅与账单管理页", "1. 续费失败但原订阅未彻底结束，应点更新付款方式而非新买（见续费失败排查）；2. 曾用手机内购未到期又来网页买；3. 访问地区、卡片或设备触发平台限制"],
            ["第三方商家", "商家订单和账号内的实际到期日期", "先查原商家交付记录，再查有无网页或商店的自动续费。商家订单不等于官方订阅记录，不要同时在两端下单。"],
          ]
        )}<blockquote><p><strong>引例一：原商店订阅还没到期，就去另一端提前续费</strong><br>一位用户上个月通过 Apple 内购开了 Plus，关掉了自动续费，离到期还剩三天时想趁空闲提前在别处续订，结果系统提示“您无法购买所选的订阅内容”。检查 iPhone 订阅列表后发现原订阅仍显示有效。正确做法是要么在原 Apple 订阅项里直接恢复续订，要么等到到期日过去、账号确认回到 Free 后，再选择新渠道购买。</p></blockquote><blockquote><p><strong>引例二：同一个商店账号给两个 ChatGPT 邮箱买订阅</strong><br>另一位用户在手机上退出旧的 ChatGPT 账号，换登了一个新邮箱，用同一个 Apple ID 点击订阅 Plus 时直接弹出无法购买。原因在于该 Apple ID 名下已有绑在旧邮箱上的 ChatGPT 订阅记录，应用商店订阅无法随意跨号挂载，账号与邮箱归属排查见<a href="/chatgpt-plus-change-account/">换账号后订阅还在吗</a>。</p></blockquote>`
      ),
      section(
        "排查后仍无法购买：留存哪些材料找谁处理",
        `<p>按上面三步查完如果依然卡住，不要继续盲试，把材料整理好一次提交给实际对应的一方：</p><ul><li><strong>找谁</strong>：在网页端报错找${ext("help", "OpenAI 帮助中心")}；在 iOS 内购报错找 Apple 支持；在安卓 Play 内购报错找 Google Play 支持；涉及第三方订单的找原收款商家。</li><li><strong>准备什么材料</strong>：报错界面的完整文字与出现时间（含时区）、当前登录的 ChatGPT 账号邮箱（用 Apple 隐藏邮箱的附中转地址）、原订阅平台与最近一笔脱敏收据编号、已查过的订阅状态截图。</li><li><strong>隐私红线</strong>：截图务必遮住完整银行卡号、安全码和个人地址；不要向任何人发送密码、验证码或完整 Session，官方支持也不需要这些信息。</li></ul><p>如果原订阅是因换卡或余额问题导致的自动续费中断，直接按<a href="/chatgpt-plus-renewal-failed/">续费失败处理指南</a>回原入口更新付款方式。倘若最终核实是自己确实不具备可用的海外卡或海外商店支付条件，等确认旧订阅已彻底停止、无重复扣费风险后，再参考<a href="/without-credit-card/">没有海外卡的购买路径对比</a>决定下一步。</p>`
      ),
      next([
        ["chatgpt-plus-renewal-failed", "续费失败提示银行卡被拒绝怎么办"],
        ["chatgpt-payment-declined", "付款失败 3 步排查"],
        ["chatgpt-plus-mobile-app-vs-web", "手机 App 订阅和网页订阅的区别"],
        ["chatgpt-plus-after-open-check", "扣款后怎么确认订阅是否生效"],
      ]),
    ],
    source("billing", "change", "renew", "cancel", "payment", "regions", "help"),
    {
      summary: [
        "该报错只是结果提示，背后没有唯一原因，不等同于普通银行卡被拒",
        "按能否选套餐、有无收据、原订阅平台三步分流，切勿反复点击重买",
        "先核对商店账号、ChatGPT 登录方式与原付费周期",
      ],
      faq: [
        [
          "提示“您无法购买所选的订阅内容”是账号被封了吗？",
          "不能仅凭这句提示判定账号被封。先查原订阅有没有到期，商店对应哪个 ChatGPT 账号，当前地区和套餐是否符合购买条件。",
        ],
        [
          "报错“您无法购买所选的订阅内容”后换一张银行卡能解决吗？",
          "取决于报错环节。如果连支付确认页都没进到，通常属于渠道、订阅状态或账户资格冲突，单纯换卡没有用；只有在核实原平台无冲突且明确为付款方式问题时才考虑换卡。",
        ],
        [
          "收到银行扣款短信但页面提示无法购买，该怎么办？",
          "先不要重复下单。核对银行账单是待处理还是已入账，再对照邮箱收据、个人工作空间及套餐状态。苹果内购可以在原账号尝试恢复购买。",
        ],
        [
          "同一个 Apple ID 可以同时给两个 ChatGPT 账号续费 Plus 吗？",
          "通常会产生冲突。应用商店内的 ChatGPT 订阅会与原购买时的 ChatGPT 账号绑定，用同一个商店账号给另一个邮箱购买时，容易触发无法购买所选订阅的提示。",
        ],
        [
          "之前通过第三方代充开的 Plus 到期了，自己续费提示无法购买怎么查？",
          "先登录账号进设置确认当前计划是否真的已变回 Free，并检查手机商店和网页账单里是否还残留历史订阅；同时核对地区与付款方式条件，不要在状态不明时两边同时下单。",
        ],
      ],
      changelog: [
        ["2026-12-24", "新增文章：按能否选套餐、是否收到收据、原订阅平台三维度排查“您无法购买所选的订阅内容”报错，并区分普通拒付。"],
      ],
      product: "plus",
      howto: {
        name: "排查“您无法购买所选的订阅内容”报错",
        steps: [
          ["记录报错环节", "区分是在选套餐阶段直接报错，还是在支付确认阶段报错"],
          ["核对收据与账单", "先查邮箱收据和银行账单，确认未实际扣款，避免重复下单"],
          ["定位原订阅平台", "核实原订阅归属网页、Apple、Google Play 还是第三方"],
          ["排查渠道与账号冲突", "检查原周期是否未结束、商店账号是否绑定了其他 ChatGPT 账号"],
          ["备齐材料联系支持", "仍无法解决时携脱敏截图和报错时间联系对应收款渠道支持"],
        ],
      },
    }
  ),

  /* 4 ------------------------------------------------------------------ */
  "chatgpt-plus-free-trial": post(
    "ChatGPT Plus 能免费试用一个月吗？怎么看首月优惠",
    "ChatGPT Plus 免费试用一个月或首月免费不是人人都有，属于官方不定期定向推送的限时活动。本页说明如何辨别真实活动入口、在结算页核验当次应付金额与自动续订日期，以及避免虚假优惠码和试用期满被扣费。",
    [
      section(
        "首月免费和普通免费版有什么区别？",
        `${lead("ChatGPT Plus 免费试用一个月或“首月免费”并不是人人都能领的常驻活动，而是 OpenAI 不定期向特定地区、特定条件账号推送的限时促销或受邀试用。有没有资格不看网传优惠码，要看官方活动条款、确认信息，以及需要结算时实际显示的应付金额。")}<p>每次社交平台有人晒出“首月 0 美元”截图，就会冒出大量所谓“内部优惠码”“通用免费链接”。现实情况是：官方促销通常由系统自动校验账号资格，没有收到入口或结算页未触发减免的账号，官方支持一般也无法手动补开试用。</p><p>${regionLine}</p>`
      ),
      section(
        "为什么别人有首月免费、你的账号看不到",
        `<p>普通 Free 是一个独立套餐，不会因为用满一个月就自动转成付费 Plus；试用则有明确的活动期，可能约定到期续费。OpenAI 偶尔会推出面向部分新订阅用户、受邀好友或特定阶段（如特定地区高校或合作伙伴）的限时试用与优惠，详见${ext("help", "OpenAI 帮助中心")}的当期活动说明。常见导致看不到或领不到的原因有四个：</p><ol><li><strong>账号曾经订阅过付费档位</strong>：多数首月免费或试用活动只针对符合条件的新订阅用户，历史上有过 Plus 或其他付费记录的账号往往不满足资格。</li><li><strong>所在地区不在当期活动范围</strong>：促销活动通常会限定适用国家或地区，中国大陆未列入官方支持地区，海外高校或地区性限时活动也常有本地核验门槛，相关说明可参考<a href="/chatgpt-plus-for-students/">学生优惠现状核对</a>。</li><li><strong>渠道限制</strong>：不少网页端定向活动要求在官网直接结算，当前若绑定了 Apple App Store 或 Google Play 的活跃订阅，通常无法直接叠加网页促销。</li><li><strong>活动已结束或名额用完</strong>：限时邀请与合作活动随时可能下线，旧帖子里的截图不代表今天仍然有效。</li></ol>`
      ),
      section(
        "四类“首月免费 / 试用一个月”入口真假辨别表",
        `${table(
          ["看到的来源", "是不是官方免费试用", "怎么核对与避坑"],
          [
            ["ChatGPT 官网或官方 App 账号内弹窗、横幅", "属于官方入口，但资格以结算页复核为准", "直接从自己登录的官方界面点入，确认结算页明确显示减免"],
            ["OpenAI 官方邮件或受邀好友推荐链接", "可能是官方限时活动", "先核对发件域名与打开的网址域名，最终仍以结算页金额为准"],
            ["搜索结果或贴吧流传的“全员通用优惠码”", "通常不是，多为过期信息或引流话术", "官方没有公开的长期通用免费优惠码，切勿在陌生网站输账号或卡号"],
            ["第三方商家宣传的“首月低价 / 免费体验号”", "不是官方试用，属于商家促销或共享、成品号", "区分商家与官方，问清交付形态、账号归属与售后，切勿盲目交出凭据"],
          ]
        )}${callout("warn", `<p>凡是要求你先在非官方网页登录 ChatGPT 账号、提交密码、验证码或粘贴 Session 来“代领免费试用一个月”的页面，都存在明显的账号泄露风险。官方活动只在官方页面完成资格校验，不需要任何中介代填凭据。</p>`)}`
      ),
      section(
        "结账前怎样确认首月减免真的生效？",
        `<p>就算你在账号界面看到了优惠横幅或收到了邀请邮件，系统仍可能在进入结算页的那一刻才做最终资格判定。部分合作优惠会直接生效，不一定出现结账页，这时要看官方确认信息、已生效的套餐及期限。若跳到结账页，点击最终确认按钮前核对下面 3 项：</p><ol><li><strong>当次应付金额（Due today / 本次扣款）</strong>：确认页面上明确列出试用或首月减免条目，且当次应付金额显示为 0（或页面标明的对应促销价）。如果显示的仍是常规月费（Plus 官方标价每月 20 美元，可能另加当地税费，见<a href="/chatgpt-plus-price-cny/">人民币与税费说明</a>），说明优惠没有生效，不想按正价开通就立即关闭页面，不要抱着“先付了再找客服退”的想法下单。</li><li><strong>免费期限与后续标准费率</strong>：看清页面写的是多少天或一个月，以及试用结束后按什么标准价格恢复扣款。不要凭标题党传言猜测时长。</li><li><strong>续订日期（Next billing date / 首次正式扣款日）</strong>：免费试用通常需要绑定有效付款方式，并且默认在试用期满后转为正常按月自动续费。务必记清页面标注的扣款日期与时区。</li></ol><blockquote><p><strong>实际核验引例：收到试用提示但结算页仍显示正价</strong><br>一位用户点开朋友转发的试用邀请链接，登录后跳转至结算页，发现明细里既没有“Free trial”也没有优惠抵扣行，当次应付一栏直接写着 20 美元加税。这时如果随手填卡提交，系统就会立刻按正常月费扣款。正确做法是先停下来核对登录邮箱是不是受邀账号、之前有没有订阅过付费计划；只要结算页不显示减免，就不要点击付款，也不要连续刷新重试。</p></blockquote>`
      ),
      section(
        "领到免费试用后，如何防止到期被自动扣全价",
        `<ul><li><strong>第一时间记下续订日和购买渠道</strong>：在手机日历里把首次正式扣款日提前 48 小时设好提醒，给自己留出操作时间，同时记清是在网页端还是在 Apple、Google 商店开的试用。</li><li><strong>核实取消规则再决定何时关续费</strong>：常规按月订阅取消后可用到当期结束，具体步骤见<a href="/chatgpt-auto-renew-off/">自动续费怎么关</a>与<a href="/chatgpt-plus-cancel-manage/">按渠道取消订阅</a>；但部分特殊试用活动的取消规则可能注明取消后立即结束或保留至期末，请以你当次结算页与取消确认弹窗上的说明为准。</li><li><strong>卸载 App 不等于取消试用</strong>：如果试用是在手机应用商店里绑定的，必须在 iPhone 系统订阅列表或 Google Play 订阅列表里完成取消，确认状态变为“将于某日到期”并截图保存。</li><li><strong>不要为了反复试用多开小号或频换卡片</strong>：同一张卡或同一设备反复注册领试用，容易触发支付或风控限制，反而影响正常账号使用。</li></ul>`
      ),
      section(
        "没有免费试用资格时，更稳妥的替代做法",
        `<p>如果核验下来账号确实没有首月免费资格，没必要把时间耗在搜寻不存在的“免费优惠码”上，更不建议为了省钱买来路不明的共享号或成品号，风险对比可见<a href="/chatgpt-plus-own-account-vs-shared/">自有账号与共享账号的区别</a>。更稳妥的顺序是：</p><ol><li><strong>先用官方免费版跑一周真实任务</strong>：把你每天实际要做的写作、翻译或代码工作放进免费版试一周，按<a href="/chatgpt-plus-vs-free/">免费版够不够用</a>的标准记录是否频繁撞上限。</li><li><strong>真不够用时按月开一个月</strong>：官方个人 Plus 按月计费，先开一个月评估实际省下的时间，不需要时提前关掉续费即可，风险远低于来路不明的促销链接。</li><li><strong>核对自己的付款路径</strong>：没有符合条件的海外信用卡时，可先看<a href="/without-credit-card/">没有海外卡的 4 种路径</a>，分清官方渠道和第三方代充的各自条件、费用与售后归属再决定。</li></ol>`
      ),
      next([
        ["chatgpt-plus-vs-free", "免费版够不够用？什么时候值得开 Plus"],
        ["chatgpt-plus-for-students", "ChatGPT Plus 有学生优惠吗"],
        ["chatgpt-auto-renew-off", "自动续费怎么关、提前多久取消"],
        ["chatgpt-plus", "ChatGPT Plus 正常开通流程与检查"],
      ]),
    ],
    source("invite", "promo", "plus", "pricing", "cancel", "regions"),
    {
      summary: [
        "Plus 免费试用一个月是官方不定期定向活动，并非人人都有",
        "核对官方确认信息；需结账时确认应付金额再付款",
        "绑定试用前务必核对当次应付为 0、续订日期与原渠道退订规则",
      ],
      faq: [
        [
          "ChatGPT Plus 现在能免费试用一个月吗？",
          "不是所有人都能领。免费试用或首月免费属于 OpenAI 不定期定向推送的限时活动，能否参加以自己账号内是否出现官方入口以及结算页最终核验结果为准。",
        ],
        [
          "网上搜到的 ChatGPT Plus 免费试用优惠码是真的吗？",
          "绝大多数不可靠。官方并未发布面向所有人的长期通用免费码，很多所谓兑换码已过期或是引流页面；切勿在非官方网页输入账号密码、银行卡号或 Session。",
        ],
        [
          "为什么我点进活动提示，结算页却显示还要扣 20 美元？",
          "该订单暂未显示预期的首月减免。先不要付款，核对登录账号、活动期限、适用地区和资格条件，再向活动发放方确认。",
        ],
        [
          "开通 ChatGPT Plus 免费试用一定要绑银行卡吗？",
          "多数官方试用流程要求在结算页绑定有效付款方式，用于验证资格并在试用期满后转为正常按月续费；是否需要绑卡以及具体条款，以你当次看到的结算页说明为准。",
        ],
        [
          "免费试用期快结束时不想续费，怎么避免被扣钱？",
          "按活动条款提前在原渠道取消。OpenAI 的 Plus 优惠说明建议至少提前 24 小时；免费试用可能在取消后立即停止。记得核对取消确认信息。",
        ],
        [
          "第三方商家卖的“首月特价 Plus”算官方首月优惠吗？",
          "不算。第三方商家的低价或体验活动属于商家自有定价，交易对象和售后都在商家侧，买前需核实是本号开通、成品号还是共享号，详见<a href=\"/chatgpt-plus-own-account-vs-shared/\">自有账号与共享账号区别</a>。",
        ],
      ],
      changelog: [
        ["2026-12-24", "新增文章：说明 ChatGPT Plus 免费试用一个月与首月免费的资格条件、真实入口辨别、结算页核验与防续费扣款步骤。"],
      ],
      product: "plus",
      howto: {
        name: "核验 ChatGPT Plus 免费试用资格并防意外续费",
        steps: [
          ["检查官方入口", "只在登录后的 ChatGPT 官方页面或核实过的官方邮件查看活动提示"],
          ["核对结算页实付", "进入结算页确认已显示试用减免且当次应付为 0，否则不提交"],
          ["记录续订日期", "记下免费期结束后的首次正式扣款日期与所在渠道"],
          ["按期决定去留", "不打算转正时提前在原渠道取消续费并截图保存到期状态"],
        ],
      },
    }
  ),
};

export const meta = [
  { slug: "chatgpt-plus-pro-tokens", date: "2026-12-24", category: "套餐选择", tags: ["Token", "ChatGPT Plus", "ChatGPT Pro", "API 计费"], product: "plus" },
  { slug: "chatgpt-go-to-plus", date: "2026-12-24", category: "套餐选择", tags: ["ChatGPT Go", "升级 Plus", "订阅渠道", "续订核验"], product: "plus" },
  { slug: "chatgpt-subscription-unavailable", date: "2026-12-24", category: "支付问题", tags: ["续费报错", "无法购买订阅", "渠道排查", "ChatGPT Plus"], product: "plus" },
  { slug: "chatgpt-plus-free-trial", date: "2026-12-24", category: "ChatGPT 订阅", tags: ["免费试用", "首月免费", "结算核验", "ChatGPT Plus"], product: "plus" },
];
