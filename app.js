// 全局变量
let currentQuestionIndex = 0;
let answers = [];
let dimensionScores = {};

// 初始化维度分数
dimensions.forEach(dim => {
    dimensionScores[dim] = 0;
});

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    initTest();
});

function initTest() {
    // 渲染所有题目
    const container = document.getElementById('questionsContainer');
    questions.forEach((q, index) => {
        const questionCard = createQuestionCard(q, index);
        container.appendChild(questionCard);
    });
    
    // 显示第一题
    showQuestion(0);
    
    // 更新总题数
    document.getElementById('totalQ').textContent = questions.length;
    updateProgress();
}

function createQuestionCard(question, index) {
    const card = document.createElement('div');
    card.className = 'question-card';
    card.id = `question-${index}`;
    
    const questionText = document.createElement('div');
    questionText.className = 'question-text';
    questionText.textContent = `${index + 1}. ${question.question}`;
    card.appendChild(questionText);
    
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options';
    
    question.options.forEach((option, optionIndex) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option.text;
        optionDiv.onclick = () => selectOption(index, optionIndex);
        optionsDiv.appendChild(optionDiv);
    });
    
    card.appendChild(optionsDiv);
    return card;
}

function showQuestion(index) {
    // 隐藏所有题目
    document.querySelectorAll('.question-card').forEach(card => {
        card.classList.remove('active');
    });
    
    // 显示当前题目
    document.getElementById(`question-${index}`).classList.add('active');
    
    // 更新按钮状态
    document.getElementById('prevBtn').disabled = index === 0;
    
    // 如果已经选择过答案，高亮显示
    if (answers[index] !== undefined) {
        const options = document.querySelectorAll(`#question-${index} .option`);
        options[answers[index]].classList.add('selected');
        document.getElementById('nextBtn').disabled = false;
    } else {
        document.getElementById('nextBtn').disabled = true;
    }
    
    currentQuestionIndex = index;
    updateProgress();
}

function selectOption(questionIndex, optionIndex) {
    // 保存答案
    answers[questionIndex] = optionIndex;
    
    // 更新选中状态
    const options = document.querySelectorAll(`#question-${questionIndex} .option`);
    options.forEach(opt => opt.classList.remove('selected'));
    options[optionIndex].classList.add('selected');
    
    // 启用下一题按钮
    document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        showQuestion(currentQuestionIndex + 1);
    } else {
        // 所有题目完成，显示结果
        calculateResults();
        showResults();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        showQuestion(currentQuestionIndex - 1);
    }
}

function updateProgress() {
    const answeredCount = answers.filter(a => a !== undefined).length;
    const progress = (answeredCount / questions.length) * 100;
    
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('currentQ').textContent = answeredCount;
}

function calculateResults() {
    // 重置分数
    dimensions.forEach(dim => {
        dimensionScores[dim] = 0;
    });
    
    // 计算各维度分数
    answers.forEach((answerIndex, questionIndex) => {
        const question = questions[questionIndex];
        const selectedOption = question.options[answerIndex];
        
        for (let dim in selectedOption.dimensions) {
            dimensionScores[dim] += selectedOption.dimensions[dim];
        }
    });
    
    // 归一化分数（0-100）
    const maxScore = Math.max(...Object.values(dimensionScores));
    for (let dim in dimensionScores) {
        dimensionScores[dim] = Math.round((dimensionScores[dim] / maxScore) * 100);
    }
}

function determinePersonalityType() {
    // 优先检查"博学的吗喽"：如果第31题选了第一个选项，有40%概率判定为SCHOLAR
    if (answers[30] === 0) { // 第31题索引是30
        const scholarChance = Math.random();
        if (scholarChance < 0.4) {
            return "SCHOLAR";
        }
    }
    
    // 根据维度分数判定性格类型
    const inward = dimensionScores["内向"] || 0;
    const outward = dimensionScores["外向"] || 0;
    const rational = dimensionScores["理性"] || 0;
    const empathy = dimensionScores["同理心"] || 0;
    const adventure = dimensionScores["冒险"] || 0;
    const cautious = dimensionScores["谨慎"] || 0;
    const independent = dimensionScores["独立"] || 0;
    const social = dimensionScores["社交"] || 0;
    const leadership = dimensionScores["领导力"] || 0;
    const creative = dimensionScores["创造力"] || 0;
    const scholar = dimensionScores["博学"] || 0;
    
    // 如果博学维度得分很高，也可能是SCHOLAR
    if (scholar > 80) {
        return "SCHOLAR";
    }
    
    // 躺平摆烂组
    if (inward > 60 && adventure < 30 && leadership < 30) {
        if (cautious < 30) return "DEAD";
        if (rational < 40) return "MALO";
        if (social < 30) return "SOLO";
        if (outward < 30) return "NPC";
        return "WHATEVER";
    }
    
    // 情绪内耗组
    if (empathy > 60 && rational < 50) {
        if (inward > 60) return "IMSB";
        if (social < 40) return "EDGE";
        if (adventure > 50) return "SHIT";
        if (cautious < 30) return "CHAOS";
        return "CYNIC";
    }
    
    // 社交面具组
    if (social > 50 || outward > 50) {
        if (rational > 60) return "FAKER";
        if (empathy > 60) return "JOKER";
        if (cautious > 60) return "CLOWN";
        if (creative > 60) return "WITCH";
        if (outward > 70) return "SOCIAL";
        return "AVOID";
    }
    
    // 工具人 & 付出型
    if (empathy > 60 && independent < 50) {
        if (rational < 40) return "ATM";
        if (rational > 70) return "ROBOT";
        if (cautious > 70) return "MONK";
        return "BABE";
    }
    
    // 卷王 & 控制组
    if (leadership > 60) {
        if (adventure > 60) return "BOSS";
        return "CTRL";
    }
    
    // 异类 & 神秘组
    if (independent > 60 && social < 40) {
        if (rational > 70) return "ALIEN";
        if (inward > 70) return "OBSERVER";
        if (outward < 30) return "PHANTOM";
        if (adventure > 50) return "VAMP";
        return "DRUNK";
    }
    
    // 默认返回（随机选择一个）
    const allTypes = Object.keys(personalityTypes).filter(t => t !== "SCHOLAR");
    return allTypes[Math.floor(Math.random() * allTypes.length)];
}

function showResults() {
    // 隐藏题目页面
    document.getElementById('questionPage').style.display = 'none';
    
    // 显示结果页面
    const resultPage = document.getElementById('resultPage');
    resultPage.classList.add('active');
    
    // 确定性格类型
    const typeKey = determinePersonalityType();
    const type = personalityTypes[typeKey];
    
    // 计算匹配度（这里简化处理，实际可以用更复杂的算法）
    const matchScore = Math.round(70 + Math.random() * 25);
    
    // 显示结果（包含emoji头像和法语）
    document.getElementById('resultType').innerHTML = `
        <div style="font-size: 3em; margin-bottom: 10px;">${type.emoji}</div>
        ${typeKey}（${type.name}）<br>
        <span style="font-size: 0.5em; color: #999; font-style: italic;">${type.frenchName}</span>
    `;
    document.getElementById('resultMatch').textContent = matchScore;
    document.getElementById('descriptionText').textContent = type.description;
    
    // 绘制雷达图
    drawRadarChart();
}

function drawRadarChart() {
    const ctx = document.getElementById('radarChart').getContext('2d');
    
    const data = {
        labels: dimensions,
        datasets: [{
            label: '维度评分',
            data: dimensions.map(dim => dimensionScores[dim]),
            fill: true,
            backgroundColor: 'rgba(102, 126, 234, 0.2)',
            borderColor: 'rgb(102, 126, 234)',
            pointBackgroundColor: 'rgb(102, 126, 234)',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgb(102, 126, 234)'
        }]
    };
    
    new Chart(ctx, {
        type: 'radar',
        data: data,
        options: {
            elements: {
                line: {
                    borderWidth: 3
                }
            },
            scales: {
                r: {
                    angleLines: {
                        display: true
                    },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function restartTest() {
    // 重置所有数据
    currentQuestionIndex = 0;
    answers = [];
    dimensions.forEach(dim => {
        dimensionScores[dim] = 0;
    });
    
    // 重置界面
    document.getElementById('resultPage').classList.remove('active');
    document.getElementById('questionPage').style.display = 'block';
    
    // 清除所有选中状态
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // 显示第一题
    showQuestion(0);
}
