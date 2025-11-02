// ============================================
// MULTI-LANGUAGE SUPPORT
// ============================================

const translations = {
    en: {
        // Navigation
        'nav.features': 'Features',
        'nav.rewards': 'Rewards',
        'nav.reviews': 'Reviews',
        'nav.faq': 'FAQ',
        'nav.getStarted': 'Get Started',

        // Hero Section
        'hero.title1': '🚀 The First AI-Powered Browser',
        'hero.title2': 'That Thinks For You',
        'hero.subtitle': 'Get <strong>FREE Perplexity Pro</strong> + AI Browser',
        'hero.cta': '🎁 CLAIM YOUR FREE MONTH + Download Comet',
        'hero.bonus': '💰 <strong>Bonus:</strong> Referrers Earn <span class="text-reward-gold font-bold">$2-$20</span> Per Sign-up',
        'hero.badge1.title': '4.8/5.0',
        'hero.badge1.subtitle': '2,450 Reviews',
        'hero.badge2.title': 'Privacy',
        'hero.badge2.subtitle': 'First',
        'hero.badge3.title': '100% Free',
        'hero.badge3.subtitle': 'Forever',

        // Features Section
        'features.title': 'Why Comet is Replacing Chrome for <span class="text-comet-blue">1M+ Users</span>',
        'features.1.title': 'AI Search Engine',
        'features.1.desc': 'Ask questions in natural language. Get instant AI summaries instead of 10 blue links. Built-in Perplexity AI.',
        'features.2.title': 'Background Assistant',
        'features.2.desc': 'Autonomous tasks running while you browse. Like having a team of assistants working for you.',
        'features.3.title': 'Lightning Fast',
        'features.3.desc': 'Browse at the speed of thought. Optimized for performance and efficiency.',
        'features.4.title': 'Knowledge Graph',
        'features.4.desc': 'Connects information across tabs and searches. Build context automatically.',
        'features.5.title': 'Privacy Focused',
        'features.5.desc': 'No tracking. No ads. Your data stays yours. Built with privacy at the core.',
        'features.6.title': 'Cross-Platform',
        'features.6.desc': 'Sync across Mac, Windows, and Linux. Your browsing experience everywhere.',

        // Rewards Section
        'rewards.title': '💎 Limited Time <span class="text-warning-orange">Invite & Earn</span> Program',
        'rewards.inviter.title': 'FOR YOU (INVITER)',
        'rewards.inviter.subtitle': 'Earn Real Cash via PayPal:',
        'rewards.inviter.withdraw': '💳 Withdraw via:',
        'rewards.friend.title': 'FOR YOUR FRIENDS',
        'rewards.friend.1.title': 'FREE Perplexity Pro',
        'rewards.friend.1.desc': '(Worth $20/month)',
        'rewards.friend.2.title': 'Full AI Features',
        'rewards.friend.2.desc': 'Access to all premium capabilities',
        'rewards.friend.3.title': 'No Credit Card Required',
        'rewards.friend.3.desc': '100% free, no strings attached',
        'rewards.friend.4.title': 'Instant Activation',
        'rewards.friend.4.desc': 'Pro benefits start immediately',
        'rewards.cta': '🚀 GET YOUR INVITE LINK - Start Earning Now',
        'rewards.notice': '⏰ <strong>Limited Time Offer</strong> - Program availability not guaranteed',

        // Testimonials
        'testimonials.title': '🌟 What People Are Saying on Twitter',

        // Download Section
        'download.title': '📥 How to Download Comet in <span class="text-success-green">3 Easy Steps</span>',
        'download.step1.title': '🔗 Click Your Invite Link',
        'download.step1.desc': 'Redirects to download page',
        'download.step2.title': '⚙️ Enable VPN TUN Mode',
        'download.step2.important': '⚠️ IMPORTANT:',
        'download.step2.desc': 'Set your VPN to TUN mode to avoid "connecting" issues',
        'download.step3.title': '✅ Sign In & Search',
        'download.step3.desc': 'Submit 1 query to activate rewards',
        'download.step3.done': '🎉 Done!',
        'download.tun.title': '💡 TUN Mode Setup Guide',
        'download.tun.clash': 'For Clash/ClashX Users:',
        'download.tun.shadowrocket': 'For Shadowrocket:',
        'download.tun.v2ray': 'For v2rayN:',
        'download.cta': '🎁 START DOWNLOADING NOW',
        'download.notice': '✅ No credit card required · ✅ 2-minute install · ✅ Works on Mac, Windows & Linux',

        // FAQ
        'faq.title': '❓ Frequently Asked Questions',
        'faq.1.q': 'Is Comet Browser really free?',
        'faq.1.a': 'Yes! Comet is 100% free forever. Plus, you get a free month of Perplexity Pro (worth $20) when you use an invite link. There are no hidden costs or subscriptions required.',
        'faq.2.q': 'How do I earn money with referrals?',
        'faq.3.q': 'What makes Comet different from Chrome?',
        'faq.4.q': 'Why does installation show "Connecting..."?',
        'faq.5.q': 'Which countries are supported?',
        'faq.6.q': 'How long does the referral program last?',

        // Final CTA
        'final.title': 'Ready to Experience the Future of Web Browsing?',
        'final.subtitle': 'Join 1,000,000+ users who\'ve already made the switch',
        'final.cta': '🎁 CLAIM FREE MONTH + DOWNLOAD COMET',
        'final.notice1': '✅ No credit card required',
        'final.notice2': '✅ Works on Mac, Windows & Linux',
        'final.notice3': '✅ Install in under 2 minutes',
        'final.stats.users': '👥 <strong>1,247,382</strong> users',
        'final.stats.rating': '⭐ <strong>4.8/5</strong> rating',
        'final.stats.rank': '🚀 <strong>#1</strong> AI Browser 2025',

        // Footer
        'footer.tagline': 'The first AI-powered browser that thinks for you.',
        'footer.quickLinks': 'Quick Links',
        'footer.resources': 'Resources',
        'footer.legal': 'Legal',
        'footer.copyright': '© 2025 Comet Invite Portal. All rights reserved.',
        'footer.disclaimer': 'This is an independent referral page. Not officially affiliated with Perplexity AI.',
    },

    zh: {
        // 导航
        'nav.features': '功能特性',
        'nav.rewards': '奖励计划',
        'nav.reviews': '用户评价',
        'nav.faq': '常见问题',
        'nav.getStarted': '立即开始',

        // Hero 部分
        'hero.title1': '🚀 首个AI驱动的浏览器',
        'hero.title2': '为你而思考',
        'hero.subtitle': '获得<strong>免费Perplexity Pro</strong> + AI浏览器',
        'hero.cta': '🎁 领取免费月度会员 + 下载Comet',
        'hero.bonus': '💰 <strong>额外奖励：</strong>推荐人每次可赚 <span class="text-reward-gold font-bold">$2-$20</span>',
        'hero.badge1.title': '4.8/5.0',
        'hero.badge1.subtitle': '2,450条评价',
        'hero.badge2.title': '隐私',
        'hero.badge2.subtitle': '优先',
        'hero.badge3.title': '100%免费',
        'hero.badge3.subtitle': '永久',

        // 功能部分
        'features.title': '为什么<span class="text-comet-blue">100万+用户</span>用Comet替代Chrome',
        'features.1.title': 'AI搜索引擎',
        'features.1.desc': '用自然语言提问，立即获得AI摘要，不再是10个蓝色链接。内置Perplexity AI。',
        'features.2.title': '后台助手',
        'features.2.desc': '在你浏览时自动运行任务。就像有一个助手团队为你工作。',
        'features.3.title': '闪电般快速',
        'features.3.desc': '以思维的速度浏览。性能和效率优化。',
        'features.4.title': '知识图谱',
        'features.4.desc': '连接标签页和搜索之间的信息。自动构建上下文。',
        'features.5.title': '隐私优先',
        'features.5.desc': '无跟踪。无广告。你的数据属于你。从核心构建隐私保护。',
        'features.6.title': '跨平台',
        'features.6.desc': '在Mac、Windows和Linux之间同步。随处体验。',

        // 奖励部分
        'rewards.title': '💎 限时<span class="text-warning-orange">邀请赚钱</span>计划',
        'rewards.inviter.title': '推荐人奖励',
        'rewards.inviter.subtitle': '通过PayPal赚取真金白银：',
        'rewards.inviter.withdraw': '💳 提现方式：',
        'rewards.friend.title': '被邀请人奖励',
        'rewards.friend.1.title': '免费Perplexity Pro',
        'rewards.friend.1.desc': '(价值$20/月)',
        'rewards.friend.2.title': '完整AI功能',
        'rewards.friend.2.desc': '访问所有高级功能',
        'rewards.friend.3.title': '无需信用卡',
        'rewards.friend.3.desc': '100%免费，无附加条件',
        'rewards.friend.4.title': '即时激活',
        'rewards.friend.4.desc': 'Pro权益立即生效',
        'rewards.cta': '🚀 获取邀请链接 - 立即开始赚钱',
        'rewards.notice': '⏰ <strong>限时优惠</strong> - 计划可用性不保证',

        // 用户评价
        'testimonials.title': '🌟 Twitter用户评价',

        // 下载部分
        'download.title': '📥 <span class="text-success-green">3步</span>下载Comet',
        'download.step1.title': '🔗 点击邀请链接',
        'download.step1.desc': '跳转到下载页面',
        'download.step2.title': '⚙️ 启用VPN TUN模式',
        'download.step2.important': '⚠️ 重要：',
        'download.step2.desc': '将VPN设置为TUN模式，避免"连接中"问题',
        'download.step3.title': '✅ 登录并搜索',
        'download.step3.desc': '提交1次查询以激活奖励',
        'download.step3.done': '🎉 完成！',
        'download.tun.title': '💡 TUN模式设置指南',
        'download.tun.clash': 'Clash/ClashX用户：',
        'download.tun.shadowrocket': 'Shadowrocket用户：',
        'download.tun.v2ray': 'v2rayN用户：',
        'download.cta': '🎁 立即开始下载',
        'download.notice': '✅ 无需信用卡 · ✅ 2分钟安装 · ✅ 支持Mac、Windows和Linux',

        // 常见问题
        'faq.title': '❓ 常见问题',
        'faq.1.q': 'Comet浏览器真的免费吗？',
        'faq.1.a': '是的！Comet永久100%免费。另外，使用邀请链接可获得免费一个月的Perplexity Pro（价值$20）。没有隐藏费用或订阅要求。',
        'faq.2.q': '如何通过推荐赚钱？',
        'faq.3.q': 'Comet与Chrome有什么不同？',
        'faq.4.q': '为什么安装时显示"连接中"？',
        'faq.5.q': '支持哪些国家？',
        'faq.6.q': '推荐计划会持续多久？',

        // 最终CTA
        'final.title': '准备好体验未来的网页浏览了吗？',
        'final.subtitle': '加入已经切换的100万+用户',
        'final.cta': '🎁 领取免费月度会员 + 下载COMET',
        'final.notice1': '✅ 无需信用卡',
        'final.notice2': '✅ 支持Mac、Windows和Linux',
        'final.notice3': '✅ 2分钟内完成安装',
        'final.stats.users': '👥 <strong>1,247,382</strong>位用户',
        'final.stats.rating': '⭐ <strong>4.8/5</strong>评分',
        'final.stats.rank': '🚀 <strong>#1</strong> AI浏览器 2025',

        // 页脚
        'footer.tagline': '首个为你思考的AI浏览器。',
        'footer.quickLinks': '快速链接',
        'footer.resources': '资源',
        'footer.legal': '法律',
        'footer.copyright': '© 2025 Comet邀请门户。保留所有权利。',
        'footer.disclaimer': '这是一个独立的推荐页面。非Perplexity AI官方。',
    },

    ja: {
        // ナビゲーション
        'nav.features': '機能',
        'nav.rewards': '報酬',
        'nav.reviews': 'レビュー',
        'nav.faq': 'よくある質問',
        'nav.getStarted': '始める',

        // ヒーローセクション
        'hero.title1': '🚀 最初のAI搭載ブラウザ',
        'hero.title2': 'あなたのために考える',
        'hero.subtitle': '<strong>無料Perplexity Pro</strong> + AIブラウザを入手',
        'hero.cta': '🎁 無料月間会員を請求 + Cometをダウンロード',
        'hero.bonus': '💰 <strong>ボーナス：</strong>紹介者は1人あたり<span class="text-reward-gold font-bold">$2-$20</span>を獲得',
        'hero.badge1.title': '4.8/5.0',
        'hero.badge1.subtitle': '2,450件のレビュー',
        'hero.badge2.title': 'プライバシー',
        'hero.badge2.subtitle': '優先',
        'hero.badge3.title': '100%無料',
        'hero.badge3.subtitle': '永遠に',

        // 機能セクション
        'features.title': 'なぜ<span class="text-comet-blue">100万人以上のユーザー</span>がChromeをCometに置き換えているのか',
        'features.1.title': 'AI検索エンジン',
        'features.1.desc': '自然言語で質問。10個の青いリンクの代わりに即座にAI要約を取得。Perplexity AI内蔵。',
        'features.2.title': 'バックグラウンドアシスタント',
        'features.2.desc': 'ブラウジング中に自律的にタスクを実行。あなたのために働くアシスタントチームのよう。',
        'features.3.title': '超高速',
        'features.3.desc': '思考の速度でブラウジング。パフォーマンスと効率のために最適化。',
        'features.4.title': 'ナレッジグラフ',
        'features.4.desc': 'タブと検索間で情報を接続。自動的にコンテキストを構築。',
        'features.5.title': 'プライバシー重視',
        'features.5.desc': '追跡なし。広告なし。あなたのデータはあなたのもの。コアからプライバシーで構築。',
        'features.6.title': 'クロスプラットフォーム',
        'features.6.desc': 'Mac、Windows、Linuxで同期。どこでもあなたのブラウジング体験。',

        // 報酬セクション
        'rewards.title': '💎 期間限定<span class="text-warning-orange">招待＆獲得</span>プログラム',
        'rewards.inviter.title': '紹介者向け',
        'rewards.inviter.subtitle': 'PayPal経由で現金を獲得：',
        'rewards.inviter.withdraw': '💳 出金方法：',
        'rewards.friend.title': '友達向け',
        'rewards.friend.1.title': '無料Perplexity Pro',
        'rewards.friend.1.desc': '($20/月相当)',
        'rewards.friend.2.title': '完全なAI機能',
        'rewards.friend.2.desc': 'すべてのプレミアム機能へのアクセス',
        'rewards.friend.3.title': 'クレジットカード不要',
        'rewards.friend.3.desc': '100%無料、条件なし',
        'rewards.friend.4.title': '即座にアクティベーション',
        'rewards.friend.4.desc': 'Pro特典がすぐに開始',
        'rewards.cta': '🚀 招待リンクを取得 - 今すぐ獲得開始',
        'rewards.notice': '⏰ <strong>期間限定オファー</strong> - プログラムの可用性は保証されません',

        // お客様の声
        'testimonials.title': '🌟 Twitterでの評判',

        // ダウンロードセクション
        'download.title': '📥 <span class="text-success-green">3つの簡単なステップ</span>でCometをダウンロード',
        'download.step1.title': '🔗 招待リンクをクリック',
        'download.step1.desc': 'ダウンロードページにリダイレクト',
        'download.step2.title': '⚙️ VPN TUNモードを有効にする',
        'download.step2.important': '⚠️ 重要：',
        'download.step2.desc': '"接続中"問題を回避するためにVPNをTUNモードに設定',
        'download.step3.title': '✅ サインイン＆検索',
        'download.step3.desc': '報酬を有効にするために1つのクエリを送信',
        'download.step3.done': '🎉 完了！',
        'download.tun.title': '💡 TUNモード設定ガイド',
        'download.tun.clash': 'Clash/ClashXユーザー：',
        'download.tun.shadowrocket': 'Shadowrocketユーザー：',
        'download.tun.v2ray': 'v2rayNユーザー：',
        'download.cta': '🎁 今すぐダウンロード開始',
        'download.notice': '✅ クレジットカード不要 · ✅ 2分でインストール · ✅ Mac、Windows、Linuxで動作',

        // よくある質問
        'faq.title': '❓ よくある質問',
        'faq.1.q': 'Cometブラウザは本当に無料ですか？',
        'faq.1.a': 'はい！Cometは永久に100%無料です。さらに、招待リンクを使用すると、Perplexity Proの無料1か月（$20相当）を取得できます。隠れた費用やサブスクリプションは必要ありません。',
        'faq.2.q': '紹介でどのようにお金を稼ぐのですか？',
        'faq.3.q': 'CometとChromeの違いは何ですか？',
        'faq.4.q': 'インストール時に"接続中"と表示されるのはなぜですか？',
        'faq.5.q': 'どの国がサポートされていますか？',
        'faq.6.q': '紹介プログラムはいつまで続きますか？',

        // 最終CTA
        'final.title': 'ウェブブラウジングの未来を体験する準備はできましたか？',
        'final.subtitle': 'すでに切り替えた100万人以上のユーザーに参加',
        'final.cta': '🎁 無料月間を請求 + COMETをダウンロード',
        'final.notice1': '✅ クレジットカード不要',
        'final.notice2': '✅ Mac、Windows、Linuxで動作',
        'final.notice3': '✅ 2分以内にインストール',
        'final.stats.users': '👥 <strong>1,247,382</strong>人のユーザー',
        'final.stats.rating': '⭐ <strong>4.8/5</strong>評価',
        'final.stats.rank': '🚀 <strong>#1</strong> AIブラウザ 2025',

        // フッター
        'footer.tagline': 'あなたのために考える最初のAI搭載ブラウザ。',
        'footer.quickLinks': 'クイックリンク',
        'footer.resources': 'リソース',
        'footer.legal': '法的',
        'footer.copyright': '© 2025 Comet招待ポータル。全著作権所有。',
        'footer.disclaimer': 'これは独立した紹介ページです。Perplexity AIの公式ではありません。',
    }
};

// Current language
let currentLang = localStorage.getItem('preferredLanguage') || 'en';

// Set initial language
document.documentElement.lang = currentLang;

// Function to translate the page
function translatePage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    localStorage.setItem('preferredLanguage', lang);

    const elements = document.querySelectorAll('[data-i18n]');

    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = translations[lang][key];

        if (translation) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else {
                element.innerHTML = translation;
            }
        }
    });

    console.log(`Page translated to: ${lang}`);
}

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { translations, translatePage, currentLang };
}
