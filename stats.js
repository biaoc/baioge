// 数据统计功能
function updateStats() {
    const plants = getAllPlants();
    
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
    
    // 植物类型分布
    const typeDistribution = document.getElementById('type-distribution');
    typeDistribution.innerHTML = '';
    
    const typeCount = {};
    plants.forEach(plant => {
        if (typeCount[plant.type]) {
            typeCount[plant.type]++;
        } else {
            typeCount[plant.type] = 1;
        }
    });
    
    Object.entries(typeCount).forEach(([type, count]) => {
        const typeElement = document.createElement('div');
        typeElement.className = 'type-item';
        typeElement.innerHTML = `
            <div class="type-name">${type}</div>
            <div class="type-bar-container">
                <div class="type-bar" style="width: ${(count / plants.length) * 100}%;"></div>
            </div>
            <div class="type-count">${count} 盆</div>
        `;
        typeDistribution.appendChild(typeElement);
    });
}

// 初始化统计数据
function initStats() {
    updateStats();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', initStats);
