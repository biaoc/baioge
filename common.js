// 花卉数据管理
let plants = [];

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
            notes: '喜欢温暖湿润的环境，避免阳光直射',
            image: null,
            status: '健康'
        },
        {
            id: Date.now() + 2,
            name: '多肉植物',
            type: '多肉',
            location: '阳台',
            waterFrequency: '每2周',
            lastWatered: '2026-02-25',
            notes: '喜欢充足的阳光，耐旱',
            image: null,
            status: '健康'
        }
    ];
    
    plants = defaultPlants;
    savePlants();
}

// 初始化数据
function initData() {
    loadPlants();
    if (plants.length === 0) {
        addDefaultPlants();
    }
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
        alert('已更新浇水记录！');
        return true;
    }
    return false;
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
            return true;
        }
    }
    return false;
}

// 删除花卉
function deletePlant(id) {
    if (confirm('确定要删除这个花卉吗？')) {
        plants = plants.filter(p => p.id !== id);
        savePlants();
        return true;
    }
    return false;
}

// 添加花卉
function addPlant(plant) {
    plant.id = Date.now();
    plants.push(plant);
    savePlants();
    return true;
}

// 获取所有植物
function getAllPlants() {
    return plants;
}

// 获取植物详情
function getPlantById(id) {
    return plants.find(p => p.id === id);
}

// 初始化数据
initData();
