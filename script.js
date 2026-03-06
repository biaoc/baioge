// 花卉数据管理
let plants = [];

// 初始化函数
function init() {
    // 从localStorage加载数据
    loadPlants();
    
    // 如果没有数据，添加预生成数据
    if (plants.length === 0) {
        addDefaultPlants();
    }
    
    // 渲染花卉列表
    renderPlants();
    
    // 绑定表单提交事件
    document.getElementById('plant-form').addEventListener('submit', handleFormSubmit);
}

// 从localStorage加载数据
function loadPlants() {
    const storedPlants = localStorage.getItem('plants');
    if (storedPlants) {
        plants = JSON.parse(storedPlants);
    }
}

// 保存数据到localStorage
function savePlants() {
    localStorage.setItem('plants', JSON.stringify(plants));
}

// 添加预生成数据
function addDefaultPlants() {
    const defaultPlants = [
        {
            id: Date.now() + 1,
            name: '绿萝',
            type: '观叶植物',
            location: '客厅',
            waterFrequency: '每3-5天',
            lastWatered: '2026-03-01',
            notes: '喜欢温暖湿润的环境，避免阳光直射'
        },
        {
            id: Date.now() + 2,
            name: '多肉植物',
            type: '多肉',
            location: '阳台',
            waterFrequency: '每2周',
            lastWatered: '2026-02-25',
            notes: '喜欢充足的阳光，耐旱'
        }
    ];
    
    plants = defaultPlants;
    savePlants();
}

// 处理表单提交
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const fileInput = document.getElementById('plant-image');
    
    if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const plant = {
                id: Date.now(),
                name: formData.get('name'),
                type: formData.get('type'),
                location: formData.get('location'),
                waterFrequency: formData.get('waterFrequency'),
                lastWatered: formData.get('lastWatered'),
                notes: formData.get('notes'),
                image: e.target.result,
                status: '健康'
            };
            
            plants.push(plant);
            savePlants();
            renderPlants();
            renderCalendar();
            updateStats();
            e.target.reset();
        };
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        const plant = {
            id: Date.now(),
            name: formData.get('name'),
            type: formData.get('type'),
            location: formData.get('location'),
            waterFrequency: formData.get('waterFrequency'),
            lastWatered: formData.get('lastWatered'),
            notes: formData.get('notes'),
            image: null,
            status: '健康'
        };
        
        plants.push(plant);
        savePlants();
        renderPlants();
        renderCalendar();
        updateStats();
        e.target.reset();
    }
}

// 渲染花卉列表
function renderPlants() {
    const plantList = document.getElementById('plant-list');
    plantList.innerHTML = '';
    
    plants.forEach(plant => {
        const plantCard = document.createElement('div');
        plantCard.className = 'plant-card';
        plantCard.innerHTML = `
            <h3>${plant.name}</h3>
            ${plant.image ? `<div class="plant-image"><img src="${plant.image}" alt="${plant.name}"></div>` : ''}
            <div class="plant-details">
                <p><strong>类型:</strong> ${plant.type}</p>
                <p><strong>位置:</strong> ${plant.location}</p>
                <p><strong>浇水频率:</strong> ${plant.waterFrequency}</p>
                <p><strong>上次浇水:</strong> ${plant.lastWatered}</p>
                <p><strong>状态:</strong> ${plant.status}</p>
                <p><strong>备注:</strong> ${plant.notes}</p>
            </div>
            <div class="plant-actions">
                <button class="water-btn" onclick="waterPlant(${plant.id})">浇水</button>
                <button class="status-btn" onclick="updateStatus(${plant.id})">更新状态</button>
                <button class="delete-btn" onclick="deletePlant(${plant.id})">删除</button>
            </div>
        `;
        plantList.appendChild(plantCard);
    });
}

// 浇水功能
function waterPlant(id) {
    const plant = plants.find(p => p.id === id);
    if (plant) {
        const now = new Date();
        const today = now.toISOString().split('T')[0];
        const time = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
        plant.lastWatered = `${today} ${time}`;
        savePlants();
        renderPlants();
        renderCalendar();
        updateStats();
        alert('已更新浇水记录！');
    }
}

// 更新状态功能
function updateStatus(id) {
    const plant = plants.find(p => p.id === id);
    if (plant) {
        const statusOptions = ['健康', '需要浇水', '生长良好', '有病虫害', '其他'];
        let newStatus = prompt('请选择植物状态:\n' + statusOptions.map((option, index) => `${index + 1}. ${option}`).join('\n'), plant.status);
        
        if (newStatus) {
            // 检查是否是数字选择
            const numStatus = parseInt(newStatus);
            if (!isNaN(numStatus) && numStatus >= 1 && numStatus <= statusOptions.length) {
                plant.status = statusOptions[numStatus - 1];
            } else {
                plant.status = newStatus;
            }
            savePlants();
            renderPlants();
        }
    }
}

// 删除花卉
function deletePlant(id) {
    if (confirm('确定要删除这个花卉吗？')) {
        plants = plants.filter(p => p.id !== id);
        savePlants();
        renderPlants();
        renderCalendar();
        updateStats();
    }
}

// 日历功能
let currentDate = new Date();

// 渲染日历
function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    document.getElementById('current-month').textContent = `${year}年${month + 1}月`;
    
    const calendarGrid = document.getElementById('calendar-grid');
    calendarGrid.innerHTML = '';
    
    // 添加上下文日期
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    // 创建日历网格
    for (let i = 0; i < 42; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);
        
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        if (date.getMonth() !== month) {
            dayElement.classList.add('other-month');
        }
        
        dayElement.textContent = date.getDate();
        
        // 检查是否有浇水记录
        const dateStr = date.toISOString().split('T')[0];
        const hasWatering = plants.some(plant => {
            if (plant.lastWatered) {
                const plantDate = plant.lastWatered.split(' ')[0];
                return plantDate === dateStr;
            }
            return false;
        });
        
        if (hasWatering) {
            dayElement.classList.add('has-watering');
        }
        
        // 添加点击事件
        dayElement.addEventListener('click', () => showDayDetails(date));
        
        calendarGrid.appendChild(dayElement);
    }
}

// 显示日期详情
function showDayDetails(date) {
    const dateStr = date.toISOString().split('T')[0];
    document.getElementById('selected-date').textContent = `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
    
    const dayPlants = document.getElementById('day-plants');
    dayPlants.innerHTML = '';
    
    const plantsWatered = plants.filter(plant => {
        if (plant.lastWatered) {
            const plantDate = plant.lastWatered.split(' ')[0];
            return plantDate === dateStr;
        }
        return false;
    });
    
    if (plantsWatered.length === 0) {
        dayPlants.innerHTML = '<p>当天没有浇水记录</p>';
    } else {
        dayPlants.innerHTML = `<p>当天共浇水 ${plantsWatered.length} 盆植物：</p>`;
        
        plantsWatered.forEach(plant => {
            const plantElement = document.createElement('div');
            plantElement.className = 'day-plant';
            plantElement.innerHTML = `
                <h4>${plant.name}</h4>
                ${plant.image ? `<div class="day-plant-image"><img src="${plant.image}" alt="${plant.name}"></div>` : ''}
                <div class="day-plant-details">
                    <p><strong>浇水时间:</strong> ${plant.lastWatered}</p>
                    <p><strong>植物类型:</strong> ${plant.type}</p>
                    <p><strong>放置位置:</strong> ${plant.location}</p>
                    <p><strong>状态:</strong> ${plant.status}</p>
                    ${plant.notes ? `<p><strong>备注:</strong> ${plant.notes}</p>` : ''}
                </div>
            `;
            dayPlants.appendChild(plantElement);
        });
    }
}

// 切换月份
function changeMonth(direction) {
    currentDate.setMonth(currentDate.getMonth() + direction);
    renderCalendar();
}

// 数据统计功能
function updateStats() {
    // 总植物数
    document.getElementById('total-plants').textContent = plants.length;
    
    // 本月浇水次数
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    
    let monthlyWaterings = 0;
    plants.forEach(plant => {
        if (plant.lastWatered) {
            const plantDate = new Date(plant.lastWatered.split(' ')[0]);
            if (plantDate.getFullYear() === currentYear && plantDate.getMonth() === currentMonth) {
                monthlyWaterings++;
            }
        }
    });
    document.getElementById('monthly-waterings').textContent = monthlyWaterings;
    
    // 最近7天养护情况
    const weeklyChart = document.getElementById('weekly-chart');
    weeklyChart.innerHTML = '';
    
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        days.push(date);
    }
    
    days.forEach(day => {
        const dateStr = day.toISOString().split('T')[0];
        const dayName = day.toLocaleDateString('zh-CN', { weekday: 'short' });
        
        const dayWaterings = plants.filter(plant => {
            if (plant.lastWatered) {
                const plantDate = plant.lastWatered.split(' ')[0];
                return plantDate === dateStr;
            }
            return false;
        }).length;
        
        const dayElement = document.createElement('div');
        dayElement.className = 'chart-day';
        dayElement.innerHTML = `
            <div class="chart-day-name">${dayName}</div>
            <div class="chart-bar-container">
                <div class="chart-bar" style="height: ${dayWaterings * 20}px;"></div>
            </div>
            <div class="chart-day-value">${dayWaterings}</div>
        `;
        weeklyChart.appendChild(dayElement);
    });
}

// 初始化日历和统计
function initCalendarAndStats() {
    // 绑定日历按钮事件
    document.getElementById('prev-month').addEventListener('click', () => changeMonth(-1));
    document.getElementById('next-month').addEventListener('click', () => changeMonth(1));
    
    // 渲染日历
    renderCalendar();
    
    // 更新统计数据
    updateStats();
}

// 初始化应用
init();
initCalendarAndStats();
