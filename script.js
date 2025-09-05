// 测评数据
const assessmentData = {
    'life-manual': {
        title: '《生命说明书》测评',
        questions: [
            {
                question: '当面对一个复杂的系统性问题时，你的第一反应是：',
                options: [
                    '立即开始收集相关信息，寻找问题背后的深层模式和规律',
                    '快速制定行动计划，边执行边调整优化',
                    '先与相关人员沟通，了解各方观点后再决策',
                    '回顾类似问题的解决经验，套用成熟方案'
                ]
            },
            {
                question: '在构建一个长期项目或愿景时，你最关注的是：',
                options: [
                    '这个项目能否为我关心的人群带来真正的价值和安全感',
                    '项目的创新性和对行业的颠覆潜力',
                    '实施的可行性和资源配置的合理性',
                    '项目的盈利模式和商业前景'
                ]
            },
            {
                question: '当你产生一个突破性想法时，你倾向于：',
                options: [
                    '先独自深入思考，将想法完善成完整的理论体系',
                    '立即开始小规模实验验证想法的可行性',
                    '与信任的人分享，获得反馈后再完善',
                    '研究市场需求，评估想法的商业价值'
                ]
            },
            {
                question: '在学习新知识时，你最享受的过程是：',
                options: [
                    '发现不同领域知识之间的内在联系，构建知识网络',
                    '快速掌握核心要点，立即应用到实际工作中',
                    '与专家或同行深度交流，获得多元化视角',
                    '系统性学习，确保知识结构的完整性'
                ]
            },
            {
                question: '在承担责任时，你的态度是：',
                options: [
                    '会为了确保完美结果而承担超出预期的责任',
                    '明确自己的职责范围，高效完成分内工作',
                    '愿意帮助团队成员，共同承担集体责任',
                    '根据能力和时间合理分配，避免过度承诺'
                ]
            },
            {
                question: '你理想中的影响力发挥方式是：',
                options: [
                    '通过分享深度思考和独特见解，成为思想领袖',
                    '通过实际行动和成果，证明自己的能力和价值',
                    '通过建立广泛的人际网络，整合各方资源',
                    '通过培养和指导他人，放大自己的影响力'
                ]
            },
            {
                question: '在面对不确定性和变化时，你的应对策略是：',
                options: [
                    '构建多种可能性的预案，为各种情况做好准备',
                    '保持敏捷反应，根据实际情况快速调整策略',
                    '寻求稳定的支撑点，在变化中维持核心不变',
                    '积极拥抱变化，将其视为成长和突破的机会'
                ]
            },
            {
                question: '你最希望通过工作实现的价值是：',
                options: [
                    '构建一个能够长期运行并持续创造价值的系统',
                    '解决复杂问题，为社会带来积极的改变',
                    '实现财务自由，为自己和家人提供安全保障',
                    '获得他人认可，在专业领域建立权威地位'
                ]
            }
        ]
    },
    'advantage': {
        title: '《个人优势挖掘》测评',
        questions: [
            {
                question: '当遇到一个全新的领域或概念时，你的反应是：',
                options: [
                    '兴奋地深入研究，享受掌握新知识的过程',
                    '思考如何将其与现有知识体系连接起来',
                    '立即开始实践，通过行动来理解',
                    '产生各种创新的应用想法和可能性'
                ]
            },
            {
                question: '在解决问题时，你最大的优势是：',
                options: [
                    '能够深入思考问题的本质和根源',
                    '善于发现事物之间的内在联系和规律',
                    '快速启动行动，在实践中寻找答案',
                    '不断产生新颖独特的解决思路'
                ]
            },
            {
                question: '你最享受的工作状态是：',
                options: [
                    '持续学习新技能，不断提升自己的能力',
                    '进行深度思考，探索复杂问题的答案',
                    '看到万事万物的相互关联，理解整体图景',
                    '将想法快速转化为行动，推动事情发生'
                ]
            },
            {
                question: '别人最常赞赏你的特质是：',
                options: [
                    '总是能提出令人眼前一亮的创新想法',
                    '善于发现别人忽略的重要联系和模式',
                    '一旦决定就立即行动，执行力超强',
                    '喜欢钻研，总能学会新的技能和知识'
                ]
            },
            {
                question: '在团队中，你最自然的贡献是：',
                options: [
                    '推动团队快速启动项目，避免拖延',
                    '帮助大家看到项目的深层意义和价值',
                    '提供源源不断的创意和解决方案',
                    '通过学习为团队带来新的方法和工具'
                ]
            },
            {
                question: '你最有成就感的时刻是：',
                options: [
                    '掌握了一项新技能或理解了复杂概念',
                    '通过深度思考找到了问题的根本解决方案',
                    '发现了看似无关事物之间的重要联系',
                    '一个想法从概念变成了现实'
                ]
            },
            {
                question: '在面对挑战时，你的第一反应是：',
                options: [
                    '寻找相关资料和最佳实践来学习',
                    '分析挑战的各个层面和影响因素',
                    '思考这个挑战与其他事物的关联',
                    '立即制定行动计划开始执行'
                ]
            },
            {
                question: '你最容易进入心流状态的活动是：',
                options: [
                    '学习新知识或掌握新技能',
                    '深度思考和理论探索',
                    '发现事物间的联系和规律',
                    '将想法付诸实践和行动'
                ]
            },
            {
                question: '在做决策时，你最依赖的是：',
                options: [
                    '通过学习获得的知识和信息',
                    '深入分析后的理性判断',
                    '对整体情况的直觉把握',
                    '快速试错和实践反馈'
                ]
            },
            {
                question: '你最引以为豪的能力是：',
                options: [
                    '快速学习和适应新环境的能力',
                    '深度思考和洞察本质的能力',
                    '整合资源和发现机会的能力',
                    '高效执行和推动结果的能力'
                ]
            },
            {
                question: '在工作中，你最看重的是：',
                options: [
                    '能够持续学习和成长的机会',
                    '有深度思考和创新的空间',
                    '能够整合各种资源和关系',
                    '能够快速看到行动的成果'
                ]
            },
            {
                question: '你认为自己最大的天赋是：',
                options: [
                    '对新知识的渴望和快速学习能力',
                    '深度思考和理论建构能力',
                    '发现联系和整合资源的能力',
                    '将想法转化为行动的执行力'
                ]
            }
        ]
    }
};

// 当前测评状态
let currentAssessment = null;
let currentQuestionIndex = 0;
let assessmentAnswers = {};
let completedAssessments = JSON.parse(localStorage.getItem('completedAssessments')) || {};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// 初始化应用
function initializeApp() {
    // 检查已完成的测评
    updateReportSection();
    
    // 绑定导航事件
    bindNavigationEvents();
}

// 绑定导航事件
function bindNavigationEvents() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            showSection(targetId);
            
            // 更新导航状态
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// 显示指定部分
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// 开始测评
function startAssessment(type) {
    currentAssessment = type;
    currentQuestionIndex = 0;
    assessmentAnswers[type] = [];
    
    showSection(type);
    loadQuestion(type, 0);
    updateProgress(type);
    updateNavigationButtons(type);
    
    // 更新导航状态
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + type) {
            link.classList.add('active');
        }
    });
}

// 加载问题
function loadQuestion(type, index) {
    const data = assessmentData[type];
    const question = data.questions[index];
    // 修正容器ID映射
    const containerIdMap = {
        'life-manual': 'life-questions',
        'advantage': 'advantage-questions'
    };
    const containerId = containerIdMap[type] || type + '-questions';
    const container = document.getElementById(containerId);
    
    // 检查容器是否存在
    if (!container) {
        console.error(`容器元素 ${type}-questions 不存在`);
        return;
    }
    
    container.innerHTML = `
        <div class="question active">
            <h3>${question.question}</h3>
            <div class="options">
                ${question.options.map((option, i) => `
                    <div class="option" onclick="selectOption(${i})" data-value="${i}">
                        ${option}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    // 如果已有答案，显示选中状态
    if (assessmentAnswers[type] && assessmentAnswers[type][index] !== undefined) {
        const selectedIndex = assessmentAnswers[type][index];
        const options = container.querySelectorAll('.option');
        options[selectedIndex].classList.add('selected');
    }
}

// 选择选项
function selectOption(optionIndex) {
    // 移除之前的选择
    const options = document.querySelectorAll('.option');
    options.forEach(option => option.classList.remove('selected'));
    
    // 添加新选择
    options[optionIndex].classList.add('selected');
    
    // 保存答案
    if (!assessmentAnswers[currentAssessment]) {
        assessmentAnswers[currentAssessment] = [];
    }
    assessmentAnswers[currentAssessment][currentQuestionIndex] = optionIndex;
    
    // 更新按钮状态
    updateNavigationButtons(currentAssessment);
}

// 下一题
function nextQuestion(type) {
    const data = assessmentData[type];
    
    if (currentQuestionIndex < data.questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion(type, currentQuestionIndex);
        updateProgress(type);
        updateNavigationButtons(type);
    }
}

// 上一题
function previousQuestion(type) {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion(type, currentQuestionIndex);
        updateProgress(type);
        updateNavigationButtons(type);
    }
}

// 更新进度条
function updateProgress(type) {
    const data = assessmentData[type];
    const progress = ((currentQuestionIndex + 1) / data.questions.length) * 100;
    // 修正进度条ID映射
    const progressIdMap = {
        'life-manual': 'life-progress',
        'advantage': 'advantage-progress'
    };
    const progressTextIdMap = {
        'life-manual': 'life-progress-text',
        'advantage': 'advantage-progress-text'
    };
    const progressId = progressIdMap[type] || type + '-progress';
    const progressTextId = progressTextIdMap[type] || type + '-progress-text';
    
    const progressBar = document.getElementById(progressId);
    const progressText = document.getElementById(progressTextId);
    
    progressBar.style.width = progress + '%';
    progressText.textContent = `第 ${currentQuestionIndex + 1} 题 / 共 ${data.questions.length} 题`;
}

// 更新导航按钮
function updateNavigationButtons(type) {
    const data = assessmentData[type];
    // 修正按钮ID映射
    const buttonIdMap = {
        'life-manual': {
            prev: 'life-prev',
            next: 'life-next',
            submit: 'life-submit'
        },
        'advantage': {
            prev: 'advantage-prev',
            next: 'advantage-next',
            submit: 'advantage-submit'
        }
    };
    const buttonIds = buttonIdMap[type] || {
        prev: type + '-prev',
        next: type + '-next',
        submit: type + '-submit'
    };
    
    const prevBtn = document.getElementById(buttonIds.prev);
    const nextBtn = document.getElementById(buttonIds.next);
    const submitBtn = document.getElementById(buttonIds.submit);
    
    // 检查按钮是否存在
    if (!prevBtn || !nextBtn || !submitBtn) {
        console.error(`按钮元素不存在: prev=${!!prevBtn}, next=${!!nextBtn}, submit=${!!submitBtn}`);
        return;
    }
    
    // 上一题按钮
    prevBtn.disabled = currentQuestionIndex === 0;
    
    // 下一题和提交按钮
    const hasAnswer = assessmentAnswers[type] && assessmentAnswers[type][currentQuestionIndex] !== undefined;
    
    if (currentQuestionIndex === data.questions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = hasAnswer ? 'inline-block' : 'none';
    } else {
        nextBtn.style.display = hasAnswer ? 'inline-block' : 'none';
        submitBtn.style.display = 'none';
        nextBtn.disabled = !hasAnswer;
    }
}

// 提交测评
function submitAssessment(type) {
    const data = assessmentData[type];
    const answers = assessmentAnswers[type];
    
    // 检查是否所有问题都已回答
    if (answers.length !== data.questions.length) {
        alert('请完成所有问题后再提交！');
        return;
    }
    
    // 保存测评结果
    completedAssessments[type] = {
        answers: answers,
        completedAt: new Date().toISOString(),
        result: generateAssessmentResult(type, answers)
    };
    
    localStorage.setItem('completedAssessments', JSON.stringify(completedAssessments));
    
    // 显示完成提示
    alert(`恭喜！您已完成${data.title}！`);
    
    // 更新报告页面
    updateReportSection();
    
    // 跳转到报告页面
    showSection('report');
    
    // 更新导航状态
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#report') {
            link.classList.add('active');
        }
    });
}

// 生成测评结果
function generateAssessmentResult(type, answers) {
    if (type === 'life-manual') {
        return generateLifeManualResult(answers);
    } else {
        return generateAdvantageResult(answers);
    }
}

// 生成生命说明书结果
function generateLifeManualResult(answers) {
    // 分析INTJ特征 (选项0偏向)
    const intjScore = answers.filter(answer => answer === 0).length;
    // 分析巨蟹+6号特征 (选项0偏向)
    const cancerSixScore = answers.filter(answer => answer === 0).length;
    // 分析战略思维 (选项0偏向)
    const strategicScore = answers.filter(answer => answer === 0).length;
    
    let personalityType, coreTraits, description;
    
    if (intjScore >= 5) {
        personalityType = "心怀天下的孤独战略家";
        description = "你是典型的INTJ建筑师人格，天生具备构建系统、洞察未来的能力。你的内在驱动来自于深度情感和安全需求，同时具备极致的责任感和完美主义。你不是为利益而战，而是为守护和完善某个体系、群体或愿景而战。";
        coreTraits = ['系统性思维', '模式识别能力', '长远战略规划', '深度责任感', '完美主义倾向'];
    } else if (intjScore >= 3) {
        personalityType = "理念驱动的构建者";
        description = "你具备强烈的理念驱动特质，善于将抽象思考转化为具体行动。你关注长远价值，希望通过自己的努力为关心的人群创造真正的价值和安全感。";
        coreTraits = ['理念导向', '价值驱动', '系统构建', '责任担当', '创新思维'];
    } else {
        personalityType = "平衡发展的实践者";
        description = "你展现出均衡的人格特质，既有理性的分析能力，也有感性的人文关怀。你善于在不同情况下灵活调整策略，是一个可靠的合作伙伴。";
        coreTraits = ['灵活适应', '平衡思维', '实用主义', '合作精神', '稳健发展'];
    }
    
    const suggestions = [
        '给自己留出充足的"洞穴时间"进行深度思考',
        '将宏大愿景分解为可执行的具体步骤',
        '学会授权，避免"全能自恋"的陷阱',
        '平衡逻辑分析与情感直觉的决策依据',
        '通过分享思想和见解建立个人影响力'
    ];
    
    return {
        type: 0,
        typeName: personalityType,
        scores: [intjScore, cancerSixScore, strategicScore, 0],
        description: description,
        traits: coreTraits,
        suggestions: suggestions
    };
}

// 生成优势才干结果
function generateAdvantageResult(answers) {
    // 统计各优势才干得分
    const learnerScore = answers.filter(answer => answer === 0).length;
    const intellectualScore = answers.filter(answer => answer === 1).length;
    const connectednessScore = answers.filter(answer => answer === 2).length;
    const activatorScore = answers.filter(answer => answer === 3).length;
    
    const scores = {
        '学习': learnerScore,
        '思维': intellectualScore, 
        '关联': connectednessScore,
        '行动': activatorScore
    };
    
    // 找出主导优势
    const dominantStrength = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
    
    const strengthProfiles = {
        '学习': {
            type: '持续学习者',
            description: '你对新知识有着天然的渴望，享受从无知到精通的学习过程。你能够快速掌握新技能，并将学习到的知识灵活运用到实际工作中。',
            traits: ['快速学习能力', '知识整合', '适应性强', '成长导向', '好奇心驱动'],
            suggestions: ['建立系统的知识管理体系', '定期更新技能组合', '分享学习成果扩大影响力', '将学习与实际应用结合']
        },
        '思维': {
            type: '深度思考者', 
            description: '你喜欢深入思考问题的本质，能够进行复杂的理论分析和逻辑推演。你的思考深度是你最大的竞争优势。',
            traits: ['深度分析', '逻辑推理', '理论建构', '本质洞察', '批判思维'],
            suggestions: ['为深度思考预留充足时间', '将思考成果系统化输出', '与实践者合作实现想法', '建立思想交流的圈子']
        },
        '关联': {
            type: '系统整合者',
            description: '你善于发现事物之间的内在联系，能够整合各种资源和信息，构建完整的认知图景。你是天然的系统思维者。',
            traits: ['系统思维', '资源整合', '模式识别', '全局视野', '连接能力'],
            suggestions: ['发挥桥梁作用连接不同领域', '构建个人的知识网络', '培养跨界合作能力', '用系统思维解决复杂问题']
        },
        '行动': {
            type: '高效执行者',
            description: '你具备强大的行动力，能够快速将想法转化为实际行动。你厌恶拖延，喜欢立即开始并推动事情向前发展。',
            traits: ['执行力强', '行动导向', '效率优先', '结果驱动', '催化能力'],
            suggestions: ['在行动前进行充分的战略思考', '学会优先级管理避免分散', '与深度思考者合作完善方案', '建立行动后的反思机制']
        }
    };
    
    const profile = strengthProfiles[dominantStrength];
    
    return {
        type: Object.keys(scores).indexOf(dominantStrength),
        typeName: profile.type,
        scores: [learnerScore, intellectualScore, connectednessScore, activatorScore],
        description: profile.description,
        traits: profile.traits,
        suggestions: profile.suggestions
    };
}

// 生成类型描述（保留兼容性）
function generateTypeDescription(assessmentType, resultType) {
    // 这个函数保留用于向后兼容，实际描述已整合到结果生成函数中
    return "详细描述请查看完整测评结果";
}

// 更新报告部分
function updateReportSection() {
    const reportContent = document.getElementById('report-content');
    
    // 如果元素不存在（比如在测试页面中），直接返回
    if (!reportContent) {
        return;
    }
    
    const lifeResult = completedAssessments['life-manual'];
    const advantageResult = completedAssessments['advantage'];
    
    if (!lifeResult && !advantageResult) {
        reportContent.innerHTML = `
            <div class="no-report">
                <p>你还没有完成测评，请先完成《生命说明书》和《个人优势挖掘》测评。</p>
                <button class="btn btn-primary" onclick="startAssessment('life-manual')">开始测评</button>
            </div>
        `;
        return;
    }
    
    let reportHTML = '';
    
    if (lifeResult) {
        reportHTML += `
            <div class="report-section">
                <h3>《生命说明书》测评结果</h3>
                <p><strong>你的类型：</strong>${lifeResult.result.typeName}</p>
                <p>${lifeResult.result.description}</p>
                ${lifeResult.result.traits ? `
                <div style="margin: 1rem 0;">
                    <strong>核心特质：</strong>
                    <ul>
                        ${lifeResult.result.traits.map(trait => `<li>${trait}</li>`).join('')}
                    </ul>
                </div>` : ''}
                ${lifeResult.result.suggestions ? `
                <div style="margin: 1rem 0;">
                    <strong>发展建议：</strong>
                    <ul>
                        ${lifeResult.result.suggestions.map(suggestion => `<li>${suggestion}</li>`).join('')}
                    </ul>
                </div>` : ''}
                <p><small>完成时间：${new Date(lifeResult.completedAt).toLocaleString()}</small></p>
            </div>
        `;
    }
    
    if (advantageResult) {
        reportHTML += `
            <div class="report-section">
                <h3>《个人优势挖掘》测评结果</h3>
                <p><strong>你的类型：</strong>${advantageResult.result.typeName}</p>
                <p>${advantageResult.result.description}</p>
                ${advantageResult.result.traits ? `
                <div style="margin: 1rem 0;">
                    <strong>核心优势：</strong>
                    <ul>
                        ${advantageResult.result.traits.map(trait => `<li>${trait}</li>`).join('')}
                    </ul>
                </div>` : ''}
                ${advantageResult.result.suggestions ? `
                <div style="margin: 1rem 0;">
                    <strong>发展建议：</strong>
                    <ul>
                        ${advantageResult.result.suggestions.map(suggestion => `<li>${suggestion}</li>`).join('')}
                    </ul>
                </div>` : ''}
                <p><small>完成时间：${new Date(advantageResult.completedAt).toLocaleString()}</small></p>
            </div>
        `;
    }
    
    if (lifeResult && advantageResult) {
        reportHTML += `
            <div class="report-section">
                <h3>综合分析报告</h3>
                <p>基于你的《生命说明书》(${lifeResult.result.typeName})和《个人优势挖掘》(${advantageResult.result.typeName})测评结果，我们为你生成了以下综合分析：</p>
                <p>${generateCombinedReport(lifeResult.result, advantageResult.result)}</p>
                <div style="margin-top: 2rem;">
                    <button class="btn btn-primary" style="margin-right: 1rem;">预约咨询师</button>
                    <button class="btn btn-secondary">参加《一页纸定位》培训营</button>
                </div>
            </div>
        `;
    } else {
        const missingTest = !lifeResult ? '《生命说明书》' : '《个人优势挖掘》';
        reportHTML += `
            <div class="report-section">
                <h3>完善你的测评</h3>
                <p>你还需要完成${missingTest}测评，才能获得完整的综合分析报告。</p>
                <button class="btn btn-primary" onclick="startAssessment('${!lifeResult ? 'life-manual' : 'advantage'}')">
                    完成${missingTest}测评
                </button>
            </div>
        `;
    }
    
    reportContent.innerHTML = reportHTML;
}

// 生成综合报告
function generateCombinedReport(lifeResult, advantageResult) {
    const report = {
        personalityProfile: {
            corePersonality: lifeResult.typeName,
            dominantStrength: advantageResult.typeName,
            combinedArchetype: getCombinedArchetype(lifeResult, advantageResult)
        },
        coreInsights: getCoreInsights(lifeResult, advantageResult),
        optimalWorkingStyle: getOptimalWorkingStyle(lifeResult, advantageResult),
        wealthCreationPath: getWealthCreationPath(lifeResult, advantageResult),
        growthChallenges: getGrowthChallenges(lifeResult, advantageResult),
        actionableSteps: getActionableSteps(lifeResult, advantageResult)
    };
    
    return formatCombinedReport(report);
}

// 获取组合原型
function getCombinedArchetype(lifeResult, advantageResult) {
    const lifeType = lifeResult.typeName;
    const strengthType = advantageResult.typeName;
    
    if (lifeType.includes('战略家') && strengthType.includes('思考者')) {
        return '深度战略思想家 - 你是天生的系统构建者，能够将深邃的思考转化为宏大的战略蓝图';
    } else if (lifeType.includes('战略家') && strengthType.includes('学习者')) {
        return '学习型战略家 - 你通过持续学习来完善战略思维，是知识驱动的变革者';
    } else if (lifeType.includes('构建者') && strengthType.includes('整合者')) {
        return '系统整合专家 - 你善于整合各种资源和理念，构建完整的解决方案';
    } else if (lifeType.includes('构建者') && strengthType.includes('执行者')) {
        return '行动导向的构建者 - 你不仅能构思宏伟蓝图，更能快速将其付诸实践';
    } else {
        return '独特的价值创造者 - 你拥有独特的人格组合，能够在多个维度创造价值';
    }
}

// 获取核心洞察
function getCoreInsights(lifeResult, advantageResult) {
    const insights = [];
    
    if (lifeResult.typeName.includes('战略家')) {
        insights.push('你的核心驱动力来自于构建完美系统和守护重要价值的使命感');
        insights.push('你需要在独立思考和团队协作之间找到最佳平衡点');
    }
    
    if (advantageResult.typeName.includes('学习者')) {
        insights.push('持续学习是你保持竞争优势的核心策略');
    } else if (advantageResult.typeName.includes('思考者')) {
        insights.push('深度思考是你最大的竞争优势，需要为此预留充足时间');
    } else if (advantageResult.typeName.includes('整合者')) {
        insights.push('你的价值在于连接和整合，而非单点突破');
    } else if (advantageResult.typeName.includes('执行者')) {
        insights.push('你的行动力是稀缺资源，需要与战略思维结合发挥最大价值');
    }
    
    insights.push('你的成功模式是深度思考 + 快速行动的组合');
    
    return insights;
}

// 获取最佳工作方式
function getOptimalWorkingStyle(lifeResult, advantageResult) {
    return {
        environment: '需要安静独立的思考空间，同时保持与核心团队的密切协作',
        rhythm: '深度工作时段用于思考和规划，集中时段用于沟通和执行',
        collaboration: '更适合小而精的团队，担任战略规划或核心决策角色',
        focus: '专注于少数高价值项目，避免精力分散在琐碎事务上'
    };
}

// 获取创富路径
function getWealthCreationPath(lifeResult, advantageResult) {
    const paths = [];
    
    if (lifeResult.typeName.includes('战略家')) {
        paths.push('专家型构建者：在专业领域构建独特的方法论和知识体系');
        paths.push('思想领袖：通过分享深度见解建立个人品牌和影响力');
    }
    
    if (advantageResult.typeName.includes('学习者')) {
        paths.push('知识产品化：将学习成果转化为课程、咨询或工具产品');
    } else if (advantageResult.typeName.includes('整合者')) {
        paths.push('平台型创业：整合各方资源，构建价值网络');
    } else if (advantageResult.typeName.includes('执行者')) {
        paths.push('项目型专家：通过高效执行复杂项目建立声誉');
    }
    
    paths.push('核心原则：构建资产而非出卖时间，让系统为你创造价值');
    
    return paths;
}

// 获取成长挑战
function getGrowthChallenges(lifeResult, advantageResult) {
    const challenges = [];
    
    if (lifeResult.typeName.includes('战略家')) {
        challenges.push('避免"全能自恋"，学会授权和信任他人');
        challenges.push('平衡完美主义与实用主义，适时交付成果');
    }
    
    if (advantageResult.typeName.includes('思考者')) {
        challenges.push('防止过度分析导致的行动瘫痪');
    } else if (advantageResult.typeName.includes('执行者')) {
        challenges.push('在行动前给思考留出足够时间');
    }
    
    challenges.push('管理多个想法和项目，避免精力过度分散');
    challenges.push('在保持独立性的同时建立有效的合作关系');
    
    return challenges;
}

// 获取可执行步骤
function getActionableSteps(lifeResult, advantageResult) {
    return {
        immediate: [
            '为自己安排每日的"深度思考时间"，不受打扰地进行战略思考',
            '识别并聚焦于1-2个最重要的核心项目',
            '建立个人知识管理系统，系统化积累专业见解'
        ],
        shortTerm: [
            '开始分享你的思考成果，建立个人影响力',
            '寻找能够互补你能力的合作伙伴',
            '将你的方法论和经验进行产品化包装'
        ],
        longTerm: [
            '构建一个能够持续运行的价值创造系统',
            '培养和指导他人，扩大你的影响力',
            '在你的专业领域建立权威地位和思想领导力'
        ]
    };
}

// 格式化综合报告
function formatCombinedReport(report) {
    let formattedReport = `<strong>个人定位分析：</strong>${report.personalityProfile.combinedArchetype}<br><br>`;
    
    formattedReport += `<strong>核心洞察：</strong><ul>`;
    report.coreInsights.forEach(insight => {
        formattedReport += `<li>${insight}</li>`;
    });
    formattedReport += `</ul>`;
    
    formattedReport += `<strong>最佳工作方式：</strong><ul>`;
    formattedReport += `<li>工作环境：${report.optimalWorkingStyle.environment}</li>`;
    formattedReport += `<li>工作节奏：${report.optimalWorkingStyle.rhythm}</li>`;
    formattedReport += `<li>协作方式：${report.optimalWorkingStyle.collaboration}</li>`;
    formattedReport += `<li>专注策略：${report.optimalWorkingStyle.focus}</li>`;
    formattedReport += `</ul>`;
    
    formattedReport += `<strong>创富路径建议：</strong><ul>`;
    report.wealthCreationPath.forEach(path => {
        formattedReport += `<li>${path}</li>`;
    });
    formattedReport += `</ul>`;
    
    formattedReport += `<strong>成长挑战：</strong><ul>`;
    report.growthChallenges.forEach(challenge => {
        formattedReport += `<li>${challenge}</li>`;
    });
    formattedReport += `</ul>`;
    
    formattedReport += `<strong>行动计划：</strong>`;
    formattedReport += `<div style="margin-left: 1rem;"><strong>立即行动：</strong><ul>`;
    report.actionableSteps.immediate.forEach(step => {
        formattedReport += `<li>${step}</li>`;
    });
    formattedReport += `</ul>`;
    
    formattedReport += `<strong>短期目标：</strong><ul>`;
    report.actionableSteps.shortTerm.forEach(step => {
        formattedReport += `<li>${step}</li>`;
    });
    formattedReport += `</ul>`;
    
    formattedReport += `<strong>长期愿景：</strong><ul>`;
    report.actionableSteps.longTerm.forEach(step => {
        formattedReport += `<li>${step}</li>`;
    });
    formattedReport += `</ul></div>`;
    
    return formattedReport;
}