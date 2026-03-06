// 渲染花卉列表
function renderPlants() {
    const plantList = document.getElementById('plant-list');
    plantList.innerHTML = '';
    
    const plants = getAllPlants();
    
    if (plants.length === 0) {
        plantList.innerHTML = '<p>暂无花卉数据，请先添加花卉。</p>';
        return;
    }
    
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
                <button class="water-btn" onclick="handleWaterPlant(${plant.id})">浇水</button>
                <button class="status-btn" onclick="handleUpdateStatus(${plant.id})">更新状态</button>
                <button class="delete-btn" onclick="handleDeletePlant(${plant.id})">删除</button>
            </div>
        `;
        plantList.appendChild(plantCard);
    });
}

// 处理浇水功能
function handleWaterPlant(id) {
    if (waterPlant(id)) {
        renderPlants();
    }
}

// 处理更新状态功能
function handleUpdateStatus(id) {
    if (updateStatus(id)) {
        renderPlants();
    }
}

// 处理删除功能
function handleDeletePlant(id) {
    if (deletePlant(id)) {
        renderPlants();
    }
}

// 初始化页面
function init() {
    renderPlants();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);
