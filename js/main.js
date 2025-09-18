// 就農スタイル診断アプリ - メインJavaScript

// アプリケーション状態管理
class DiagnosisApp {
    constructor() {
        this.currentQuestion = 0;
        this.answers = [];
        this.questions = [
            {
                id: 1,
                text: "農業経験はありますか？",
                icon: "fas fa-tractor",
                description: "これまでに農業に関わった経験（家庭菜園含む）はありますか？"
            },
            {
                id: 2,
                text: "将来、自分の農園を持ちたいですか？",
                icon: "fas fa-home",
                description: "独立して自分自身が経営主として農業を行いたいと思いますか？"
            },
            {
                id: 3,
                text: "まずは農業を体験してみたいですか？",
                icon: "fas fa-seedling",
                description: "本格的に始める前に、農業の現場を体験してみたいですか？"
            },
            {
                id: 4,
                text: "就農時に収入の安定を重視しますか？",
                icon: "fas fa-coins",
                description: "農業を始める際に、安定した収入を得ることを最優先に考えますか？"
            },
            {
                id: 5,
                text: "実家や親族が農業を営んでいますか？",
                icon: "fas fa-users",
                description: "家族や親戚に農業を営んでいる方はいらっしゃいますか？"
            }
        ];
        
        // 診断結果のタイプ定義
        this.resultTypes = {
            independent: {
                name: "独立就農志向型",
                icon: "fas fa-rocket",
                color: "from-purple-500 to-pink-500",
                bgColor: "bg-purple-50",
                description: "経営主として独自の農業経営を行いたい意向が強いタイプです。",
                characteristics: [
                    "自分のビジョンで農業経営を行いたい",
                    "新しい農業技術や栽培方法にチャレンジしたい",
                    "将来的に事業拡大も視野に入れている"
                ],
                recommendations: [
                    {
                        title: "山梨県の農業特徴を学ぶ",
                        description: "山梨県の気候や土壌の特性、主要な農作物について理解を深めましょう。",
                        icon: "fas fa-mountain"
                    },
                    {
                        title: "チャレンジ農業体験",
                        description: "実際の農業現場で体験学習を行い、現実的な経営感覚を身につけましょう。",
                        icon: "fas fa-hand-paper"
                    },
                    {
                        title: "やまなしあぐりゼミナール研修",
                        description: "営農計画作成や経営ノウハウを学べる専門研修に参加しましょう。",
                        icon: "fas fa-graduation-cap"
                    }
                ],
                nextSteps: "まずは営農計画の作成から始め、必要な資金や技術について具体的に検討していきましょう。"
            },
            experience: {
                name: "体験優先型",
                icon: "fas fa-compass",
                color: "from-green-500 to-teal-500",
                bgColor: "bg-green-50",
                description: "農業経験が少なく、まず体験や情報収集を重視したいタイプです。",
                characteristics: [
                    "農業について具体的なイメージを持ちたい",
                    "様々な農業スタイルを知ってから決めたい",
                    "実際の農家の話を聞いてみたい"
                ],
                recommendations: [
                    {
                        title: "地域の農業取り組みを見学",
                        description: "山梨県内の先進的な農業事例を見学し、多様な農業スタイルを知りましょう。",
                        icon: "fas fa-eye"
                    },
                    {
                        title: "オンライン就農座談会",
                        description: "実際に就農した先輩たちの生の声を聞き、リアルな情報を収集しましょう。",
                        icon: "fas fa-comments"
                    },
                    {
                        title: "就農トレーニング塾",
                        description: "農業の基礎知識から実践的なスキルまで幅広く学べるプログラムです。",
                        icon: "fas fa-dumbbell"
                    }
                ],
                nextSteps: "まずは様々な体験プログラムに参加し、自分に合った農業スタイルを見つけることから始めましょう。"
            },
            employment: {
                name: "雇用就農志向型",
                icon: "fas fa-building",
                color: "from-blue-500 to-indigo-500",
                bgColor: "bg-blue-50",
                description: "安定した収入を優先し、農業法人での就職を希望するタイプです。",
                characteristics: [
                    "安定した収入を確保したい",
                    "組織の中で農業技術を学びたい",
                    "経営リスクを避けて農業に関わりたい"
                ],
                recommendations: [
                    {
                        title: "農業法人の情報収集",
                        description: "山梨県内の農業法人の特徴や求人情報について詳しく調べましょう。",
                        icon: "fas fa-search"
                    },
                    {
                        title: "農林大学校職業訓練農業科",
                        description: "農業法人での就職に必要な基礎技術と知識を体系的に学びましょう。",
                        icon: "fas fa-school"
                    },
                    {
                        title: "新規就農相談会",
                        description: "雇用就農に関する相談や農業法人とのマッチング機会を活用しましょう。",
                        icon: "fas fa-handshake"
                    }
                ],
                nextSteps: "農業法人での職場体験や説明会に参加し、自分に合った職場を見つけることから始めましょう。"
            },
            family: {
                name: "親元就農型",
                icon: "fas fa-home",
                color: "from-orange-500 to-red-500",
                bgColor: "bg-orange-50",
                description: "家族や親族の農業経営を継承することを目指すタイプです。",
                characteristics: [
                    "家族の農業を継承・発展させたい",
                    "既存の経営資源を活用できる",
                    "地域とのつながりを大切にしたい"
                ],
                recommendations: [
                    {
                        title: "就農までの道筋確認",
                        description: "家族との役割分担や経営継承のタイミングについて話し合いましょう。",
                        icon: "fas fa-route"
                    },
                    {
                        title: "就農準備資金の検討",
                        description: "親元就農でも利用できる支援制度について詳しく調べましょう。",
                        icon: "fas fa-piggy-bank"
                    },
                    {
                        title: "専門技術の習得",
                        description: "家族の農業をさらに発展させるための新しい技術や知識を学びましょう。",
                        icon: "fas fa-tools"
                    }
                ],
                nextSteps: "家族との十分な話し合いと、経営継承に向けた具体的な計画を立てることから始めましょう。"
            },
            preparation: {
                name: "独立準備型",
                icon: "fas fa-clipboard-list",
                color: "from-teal-500 to-cyan-500",
                bgColor: "bg-teal-50",
                description: "将来的に独立を目指すが、まだ準備や計画を明確にしたいタイプです。",
                characteristics: [
                    "独立への意欲はあるが具体的な計画がまだ不明確",
                    "農業内容や地域について詳しく知りたい",
                    "段階的に準備を進めたい"
                ],
                recommendations: [
                    {
                        title: "農業基礎講座の受講",
                        description: "農業全般の基礎知識から経営の基本まで体系的に学習しましょう。",
                        icon: "fas fa-book"
                    },
                    {
                        title: "地域農業の特徴研究",
                        description: "山梨県の各地域の農業特性や栽培品目について詳しく調べましょう。",
                        icon: "fas fa-map-marked-alt"
                    },
                    {
                        title: "先輩農家との交流",
                        description: "オンライン座談会や相談会で実際の体験談を聞きましょう。",
                        icon: "fas fa-user-friends"
                    }
                ],
                nextSteps: "まずは情報収集と基礎学習を行い、具体的な就農ビジョンを明確にしていきましょう。"
            }
        };
    }

    // 診断開始
    start() {
        document.getElementById('start-page').classList.add('hidden');
        document.getElementById('diagnosis-page').classList.remove('hidden');
        this.showQuestion();
    }

    // 質問表示
    showQuestion() {
        const question = this.questions[this.currentQuestion];
        const questionContainer = document.getElementById('question-container');
        
        // フェードアウト効果
        questionContainer.style.opacity = '0';
        
        setTimeout(() => {
            // 質問内容を更新
            document.getElementById('question-title').textContent = `質問 ${this.currentQuestion + 1}`;
            document.getElementById('question-text').textContent = question.text;
            document.getElementById('question-icon').innerHTML = `<i class="${question.icon} text-2xl text-blue-600"></i>`;
            
            // プログレスバー更新
            const progress = ((this.currentQuestion + 1) / this.questions.length) * 100;
            document.getElementById('progress-bar').style.width = progress + '%';
            document.getElementById('progress-text').textContent = `${this.currentQuestion + 1} / ${this.questions.length}`;
            
            // 戻るボタンの表示/非表示
            const backBtn = document.getElementById('back-btn');
            if (this.currentQuestion > 0) {
                backBtn.classList.remove('hidden');
            } else {
                backBtn.classList.add('hidden');
            }
            
            // フェードイン効果
            questionContainer.style.opacity = '1';
        }, 150);

        // イベントリスナーを設定
        this.setupQuestionListeners();
    }

    // 質問のイベントリスナー設定
    setupQuestionListeners() {
        const yesBtn = document.getElementById('yes-btn');
        const noBtn = document.getElementById('no-btn');
        
        // 既存のリスナーを削除
        yesBtn.replaceWith(yesBtn.cloneNode(true));
        noBtn.replaceWith(noBtn.cloneNode(true));
        
        // 新しいリスナーを設定
        document.getElementById('yes-btn').addEventListener('click', () => this.answer(true));
        document.getElementById('no-btn').addEventListener('click', () => this.answer(false));
    }

    // 回答処理
    answer(isYes) {
        this.answers[this.currentQuestion] = isYes;
        
        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.showQuestion();
        } else {
            this.showResult();
        }
    }

    // 前の質問に戻る
    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.showQuestion();
        }
    }

    // 診断結果の判定ロジック
    calculateResult() {
        const [hasExperience, wantsOwnFarm, wantsExperience, prioritizesStability, hasFamilyFarm] = this.answers;

        // PDFの診断フローに基づいた判定ロジック
        if (hasExperience) {
            if (wantsOwnFarm) {
                return 'independent'; // 独立就農志向型
            } else {
                if (prioritizesStability) {
                    return 'employment'; // 雇用就農志向型
                } else {
                    return 'preparation'; // 独立準備型
                }
            }
        } else {
            if (wantsExperience) {
                return 'experience'; // 体験優先型
            } else {
                if (hasFamilyFarm) {
                    return 'family'; // 親元就農型
                } else {
                    if (wantsOwnFarm) {
                        return 'independent'; // 独立就農志向型
                    } else {
                        return 'employment'; // 雇用就農志向型
                    }
                }
            }
        }
    }

    // 結果表示
    showResult() {
        document.getElementById('diagnosis-page').classList.add('hidden');
        document.getElementById('result-page').classList.remove('hidden');
        
        const resultType = this.calculateResult();
        const result = this.resultTypes[resultType];
        
        // 成功音とバイブレーション
        if (window.hapticFeedback) {
            window.hapticFeedback.success();
        }
        
        // セレブレーション効果
        setTimeout(() => {
            if (window.resultAnimations) {
                window.resultAnimations.celebrateCompletion();
            }
        }, 500);
        
        // 結果タイプの表示
        document.getElementById('result-type').textContent = result.name;
        document.getElementById('result-type').className = `inline-block bg-gradient-to-r ${result.color} text-white px-6 py-2 rounded-full text-lg font-semibold mb-4`;
        
        // アイコンの更新
        document.getElementById('result-icon').innerHTML = `<i class="${result.icon} text-4xl text-green-600"></i>`;
        
        // 結果コンテンツの生成
        const resultContent = document.getElementById('result-content');
        resultContent.innerHTML = `
            <div class="${result.bgColor} p-6 rounded-lg mb-6">
                <h3 class="text-xl font-bold text-gray-800 mb-3">${result.name}</h3>
                <p class="text-gray-700 mb-4">${result.description}</p>
                
                <h4 class="font-semibold text-gray-800 mb-2">このタイプの特徴：</h4>
                <ul class="space-y-1 text-sm text-gray-600 mb-4">
                    ${result.characteristics.map(char => `<li class="flex items-start"><i class="fas fa-check text-green-500 mr-2 mt-1"></i>${char}</li>`).join('')}
                </ul>
            </div>
            
            <div class="mb-6">
                <h4 class="text-lg font-semibold text-gray-800 mb-4">
                    <i class="fas fa-lightbulb text-yellow-500 mr-2"></i>
                    あなたにおすすめのアクション
                </h4>
                <div class="grid gap-4">
                    ${result.recommendations.map(rec => `
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <div class="flex items-start">
                                <i class="${rec.icon} text-blue-500 mr-3 mt-1"></i>
                                <div>
                                    <h5 class="font-semibold text-gray-800 mb-1">${rec.title}</h5>
                                    <p class="text-sm text-gray-600">${rec.description}</p>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="bg-blue-50 p-4 rounded-lg">
                <h4 class="font-semibold text-blue-800 mb-2">
                    <i class="fas fa-route text-blue-600 mr-2"></i>
                    次のステップ
                </h4>
                <p class="text-blue-700 text-sm">${result.nextSteps}</p>
            </div>
        `;

        // アニメーション効果
        resultContent.classList.add('slide-in');
        
        // 結果表示のアニメーション
        setTimeout(() => {
            if (window.resultAnimations) {
                window.resultAnimations.animateResult(resultContent);
            }
        }, 300);
    }

    // 診断リセット
    restart() {
        this.currentQuestion = 0;
        this.answers = [];
        
        document.getElementById('result-page').classList.add('hidden');
        document.getElementById('start-page').classList.remove('hidden');
        
        // プログレスバーリセット
        document.getElementById('progress-bar').style.width = '20%';
        document.getElementById('progress-text').textContent = '1 / 5';
    }
}

// グローバル変数としてアプリインスタンスを作成
let diagnosisApp;

// DOMが読み込まれた時の初期化
document.addEventListener('DOMContentLoaded', function() {
    diagnosisApp = new DiagnosisApp();
    
    // スムーススクロールの実装
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// グローバル関数（HTMLから呼び出し可能）
function startDiagnosis() {
    diagnosisApp.start();
}

function previousQuestion() {
    diagnosisApp.previousQuestion();
}

function restartDiagnosis() {
    diagnosisApp.restart();
}

// タッチ操作の改善（モバイル向け）
document.addEventListener('touchstart', function() {}, { passive: true });

// ページのパフォーマンス監視
window.addEventListener('load', function() {
    console.log('就農スタイル診断アプリが正常に読み込まれました 🌱');
});