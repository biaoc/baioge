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
        const hasWatering = getAllPlants().some(plant => {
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
    
    const plantsWatered = getAllPlants().filter(plant => {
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

// 初始化日历
function initCalendar() {
    // 绑定日历按钮事件
    document.getElementById('prev-month').addEventListener('click', () => changeMonth(-1));
    document.getElementById('next-month').addEventListener('click', () => changeMonth(1));
    
    // 渲染日历
    renderCalendar();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', initCalendar);
