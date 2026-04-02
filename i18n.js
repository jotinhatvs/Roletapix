/**
 * i18n - Sistema de tradução: Português Brasil, English, 中文
 */
(function() {
    const STORAGE_KEY = 'roleta_lang';

    const translations = {
        pt: {
            deposit: 'Depositar',
            withdraw: 'Sacar',
            history: 'Histórico',
            affiliate: 'Afiliado',
            affiliate_history: 'Histórico de Afiliado',
            logout: 'Sair',
            balance: 'Saldo',
            win: 'Ganho',
            spin: 'Giro',
            normal: 'NORMAL',
            flash: 'FLASH',
            congratulations: 'Parabéns!',
            not_this_time: 'Não foi dessa vez',
            you_won: 'Você ganhou',
            result: 'Resultado',
            continue_btn: 'Continuar',
            register: 'Cadastrar',
            play: 'Girar',
            language: 'Idioma',
            lang_pt: 'Português Brasil',
            lang_en: 'English',
            lang_zh: '中文',
            create_account: 'Crie sua conta',
            quick_free_safe: 'Rápido, gratuito e seguro.',
            full_name: 'Nome completo',
            email: 'E-mail',
            cpf: 'CPF',
            password: 'Senha',
            confirm_password: 'Confirmar senha',
            register_btn: 'Cadastrar',
            have_account: 'Já tem conta?',
            login_link: 'Entrar',
            login_title: 'Entre na sua conta',
            login_btn: 'Entrar',
            no_account: 'Não tem conta?',
            deposit_modal: 'Depósito PIX',
            amount: 'Valor',
            min_deposit: 'Depósito mínimo',
            deposit_btn: 'Depositar',
            withdraw_modal: 'Saque PIX',
            withdraw_btn: 'Sacar',
            balance_label: 'Saldo disponível',
            your_balance: 'Seu Saldo',
            history_title: 'Histórico de Jogos',
            no_history: 'Nenhum jogo encontrado no seu histórico.',
            affiliate_title: 'Painel de Afiliado',
            invite_link: 'Seu Link de Convite',
            copy: 'Copiar',
            your_stats: 'Suas Estatísticas',
            invited: 'Convidados',
            depositors: 'Depositantes',
            earnings: 'Ganhos',
            commission: 'Comissão',
            close: 'Fechar',
            loading: 'Carregando...',
            welcome_back: 'Bem-vindo de volta',
            login_sub: 'Entre na sua conta para continuar',
            create_free: 'Criar gratuitamente',
            create_account_btn: 'Criar conta',
            account_created: 'Conta criada!',
            welcome_redirect: 'Bem-vindo! Redirecionando...',
            login_success: 'Login realizado!',
            welcome_back_msg: 'Bem-vindo de volta.',
            error_title: 'Ops!',
            no_connection: 'Sem conexão',
            check_internet: 'Verifique sua internet e tente novamente.',
            qr_generated: 'PIX gerado',
            qr_scan: 'Escaneie o QR Code ou copie o código Pix',
            payment_confirmed: 'Pagamento Confirmado',
            balance_added: 'Saldo adicionado à sua conta',
            withdraw_amount: 'Valor do saque',
            pix_key: 'Chave PIX',
            generate_qr: 'Gerar QR Code PIX',
            request_withdraw: 'Solicitar Saque',
            name_label: 'Nome',
            rollover_notice: 'Você ainda precisa apostar'
        },
        en: {
            deposit: 'Deposit',
            withdraw: 'Withdraw',
            history: 'History',
            affiliate: 'Affiliate',
            affiliate_history: 'Affiliate History',
            logout: 'Logout',
            balance: 'Balance',
            win: 'Win',
            spin: 'Spin',
            normal: 'NORMAL',
            flash: 'FLASH',
            congratulations: 'Congratulations!',
            not_this_time: 'Not this time',
            you_won: 'You won',
            result: 'Result',
            continue_btn: 'Continue',
            register: 'Register',
            play: 'Spin',
            language: 'Language',
            lang_pt: 'Português Brasil',
            lang_en: 'English',
            lang_zh: '中文',
            create_account: 'Create your account',
            quick_free_safe: 'Quick, free and secure.',
            full_name: 'Full name',
            email: 'E-mail',
            cpf: 'CPF',
            password: 'Password',
            confirm_password: 'Confirm password',
            register_btn: 'Register',
            have_account: 'Already have an account?',
            login_link: 'Login',
            login_title: 'Login to your account',
            login_btn: 'Login',
            no_account: "Don't have an account?",
            deposit_modal: 'PIX Deposit',
            amount: 'Amount',
            min_deposit: 'Minimum deposit',
            deposit_btn: 'Deposit',
            withdraw_modal: 'PIX Withdraw',
            withdraw_btn: 'Withdraw',
            balance_label: 'Available balance',
            your_balance: 'Your Balance',
            history_title: 'Game History',
            no_history: 'No games found in your history.',
            affiliate_title: 'Affiliate Panel',
            invite_link: 'Your Invite Link',
            copy: 'Copy',
            your_stats: 'Your Statistics',
            invited: 'Invited',
            depositors: 'Depositors',
            earnings: 'Earnings',
            commission: 'Commission',
            close: 'Close',
            loading: 'Loading...',
            welcome_back: 'Welcome back',
            login_sub: 'Login to your account to continue',
            create_free: 'Create for free',
            create_account_btn: 'Create account',
            account_created: 'Account created!',
            welcome_redirect: 'Welcome! Redirecting...',
            login_success: 'Login successful!',
            welcome_back_msg: 'Welcome back.',
            error_title: 'Oops!',
            no_connection: 'No connection',
            check_internet: 'Check your internet and try again.',
            qr_generated: 'PIX Generated',
            qr_scan: 'Scan the QR Code or copy the Pix code',
            payment_confirmed: 'Payment Confirmed',
            balance_added: 'Balance added to your account',
            withdraw_amount: 'Withdrawal amount',
            pix_key: 'PIX Key',
            generate_qr: 'Generate PIX QR Code',
            request_withdraw: 'Request Withdrawal',
            name_label: 'Name',
            rollover_notice: 'You still need to wager'
        },
        zh: {
            deposit: '存款',
            withdraw: '提现',
            history: '历史',
            affiliate: '联盟',
            affiliate_history: '联盟历史',
            logout: '退出',
            balance: '余额',
            win: '赢得',
            spin: '旋转',
            normal: '普通',
            flash: '快速',
            congratulations: '恭喜！',
            not_this_time: '下次再来',
            you_won: '您赢得了',
            result: '结果',
            continue_btn: '继续',
            register: '注册',
            play: '旋转',
            language: '语言',
            lang_pt: 'Português Brasil',
            lang_en: 'English',
            lang_zh: '中文',
            create_account: '创建账户',
            quick_free_safe: '快速、免费、安全。',
            full_name: '姓名',
            email: '邮箱',
            cpf: 'CPF',
            password: '密码',
            confirm_password: '确认密码',
            register_btn: '注册',
            have_account: '已有账户？',
            login_link: '登录',
            login_title: '登录账户',
            login_btn: '登录',
            no_account: '没有账户？',
            deposit_modal: 'PIX 存款',
            amount: '金额',
            min_deposit: '最低存款',
            deposit_btn: '存款',
            withdraw_modal: 'PIX 提现',
            withdraw_btn: '提现',
            balance_label: '可用余额',
            your_balance: '您的余额',
            history_title: '游戏历史',
            no_history: '暂无游戏记录。',
            affiliate_title: '联盟面板',
            invite_link: '邀请链接',
            copy: '复制',
            your_stats: '统计数据',
            invited: '邀请人数',
            depositors: '存款人数',
            earnings: '收益',
            commission: '佣金',
            close: '关闭',
            loading: '加载中...',
            welcome_back: '欢迎回来',
            login_sub: '登录您的账户以继续',
            create_free: '免费注册',
            create_account_btn: '创建账户',
            account_created: '账户已创建！',
            welcome_redirect: '欢迎！正在跳转...',
            login_success: '登录成功！',
            welcome_back_msg: '欢迎回来。',
            error_title: '出错了！',
            no_connection: '无法连接',
            check_internet: '请检查网络后重试。',
            qr_generated: 'PIX已生成',
            qr_scan: '扫描二维码或复制Pix代码',
            payment_confirmed: '支付已确认',
            balance_added: '余额已入账',
            withdraw_amount: '提现金额',
            pix_key: 'PIX密钥',
            generate_qr: '生成PIX二维码',
            request_withdraw: '申请提现',
            name_label: '姓名',
            rollover_notice: '您仍需投注'
        }
    };

    let currentLang = 'pt';

    function getStoredLang() {
        try {
            return localStorage.getItem(STORAGE_KEY) || 'pt';
        } catch (e) { return 'pt'; }
    }

    function setStoredLang(lang) {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {}
    }

    window.t = function(key) {
        const dict = translations[currentLang] || translations.pt;
        return dict[key] !== undefined ? dict[key] : (translations.pt[key] || key);
    };

    window.setLanguage = function(lang) {
        if (!translations[lang]) lang = 'pt';
        currentLang = lang;
        setStoredLang(lang);
        applyTranslations();
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : (lang === 'en' ? 'en' : 'pt-BR');
        if (typeof window.onLanguageChange === 'function') window.onLanguageChange(lang);
    };

    window.getLanguage = function() {
        return currentLang;
    };

    function applyTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(function(el) {
            const key = el.getAttribute('data-i18n');
            const placeholder = el.getAttribute('data-i18n-placeholder');
            if (key) {
                const text = window.t(key);
                if (placeholder) {
                    el.placeholder = text;
                } else {
                    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                        if (el.type === 'submit' || el.type === 'button') el.value = text;
                        else if (!el.placeholder) el.placeholder = text;
                    } else {
                        el.textContent = text;
                    }
                }
            }
        });
    }

    window.applyTranslations = applyTranslations;

    // Inicializa
    currentLang = getStoredLang();
    if (!translations[currentLang]) currentLang = 'pt';
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : (currentLang === 'en' ? 'en' : 'pt-BR');
})();
